using System.Text.Json.Serialization;
using System.Threading.RateLimiting;
using IvaoHub.Core.Airspace;
using IvaoHub.Core.Atc;
using IvaoHub.Core.Auth;
using IvaoHub.Core.Awards;
using IvaoHub.Core.Content;
using IvaoHub.Core.Data;
using IvaoHub.Core.Data.Crud;
using IvaoHub.Core.Division;
using IvaoHub.Core.Ivao;
using IvaoHub.Core.Jobs;
using IvaoHub.Core.Localization;
using IvaoHub.Core.Modules;
using IvaoHub.Core.Notifications;
using IvaoHub.Core.Preferences;
using IvaoHub.Core.Privacy;
using IvaoHub.Core.Services;
using IvaoHub.Core.Translation;
using IvaoHub.Core.Weather;
using IvaoHub.Web;
using IvaoHub.Web.E2E;
using IvaoHub.Web.Endpoints;
using IvaoHub.Web.OpenApi;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.Extensions.Options;
using Scalar.AspNetCore;
using Serilog;

// How long each step of the start takes, counted from the creation of the process: a visitor waits for all of it
// when the host starts the hub for their request (note 2026-09-28-l-avvio-a-freddo). Written to diagnostics/starts.txt.
var timings = StartupTimings.Begin();

// Where config/, locales/, secrets/, hub-keys/, logs/ and diagnostics/ are. In production they sit
// next to the application; during development they are at the root of the repository. Found before
// the host exists, from the working directory and then from the folder of this assembly, because a
// host may start the process from anywhere (note 2026-09-27-l-avvio-da-qualunque-cartella).
var paths = HubPaths.Resolve(Directory.GetCurrentDirectory(), AppContext.BaseDirectory);

// From here on a start that fails also says why in diagnostics/startup-error.txt, which an
// installation served by FTP alone can read; standard output alone is the host's.
var startupWatch = StartupFailureWatch.Arm(paths);

var builder = WebApplication.CreateBuilder(new WebApplicationOptions
{
    Args = args,

    // Found from the folder of the application, the process was started somewhere else: wwwroot/ and
    // appsettings.json are next to the application too, so the content root follows. Otherwise it
    // stays where it always was, the web project during development.
    ContentRootPath = paths.Source == HubRootSource.ApplicationFolder ? AppContext.BaseDirectory : null,
});

startupWatch?.Attach(builder.Configuration, builder.Environment.EnvironmentName);

// Precedence: appsettings < secrets/*.json < config/ivao-oauth.json < environment variables.
foreach (var secretFile in paths.SecretFiles())
{
    builder.Configuration.AddJsonFile(secretFile, optional: true, reloadOnChange: true);
}

builder.Configuration.AddJsonFile(paths.OAuthFile, optional: true, reloadOnChange: true);
builder.Configuration.AddEnvironmentVariables();

// The token of the scheduled task's address never reaches the log, whatever level an installation sets (JobTokenLogMask).
builder.Services.AddSerilog((services, logger) => logger
    .ReadFrom.Configuration(builder.Configuration)
    .ReadFrom.Services(services)
    .Enrich.FromLogContext()
    .Enrich.With<JobTokenLogMask>()
    .WriteTo.Console()
    .WriteTo.File(
        Path.Combine(paths.Logs, "hub-.log"),
        rollingInterval: RollingInterval.Day,
        retainedFileCountLimit: 30,
        shared: true));

// The behaviour of the division is its own configuration file: it never mixes with the settings of
// the application, and a key of one can never shadow a key of the other.
builder.Services.AddSingleton(paths);

// The headers of every response, from their own file for the same reason the division has one: it
// is a decision of an installation, not a setting of the application, and Vite's preview server
// reads the very same file so that the smoke suite runs under the real policy.
builder.Services.AddOptions<SecurityHeadersOptions>()
    .Bind(new ConfigurationBuilder().AddJsonFile(paths.SecurityFile, optional: true).Build());

// The division file, with the host of this installation on top when it has one of its own: a test
// installation is the same division at another address (note 2026-09-27-l-installazione-di-prova).
// Read through the options pipeline and not here, so that the installation's settings are the
// final ones — a test host adds its own after this line.
var divisionConfiguration = HubConfiguration.DivisionFile(paths);
builder.Services.AddOptions<DivisionOptions>()
    .Configure<IConfiguration>((division, configuration) =>
        HubConfiguration.Division(divisionConfiguration, configuration).Bind(division))
    .ValidateDataAnnotations()
    .ValidateOnStart();

// What this installation says about itself, next to AllowedHosts: whether it is private.
builder.Services.AddOptions<InstallationOptions>()
    .Bind(builder.Configuration.GetSection(InstallationOptions.SectionName));

// Which modules exist is the explicit list, so the validator can say that division.json names one
// this build does not have. Every module, not only the enabled ones: naming a module in order to
// switch it off is the whole point of the key.
builder.Services.AddSingleton<IValidateOptions<DivisionOptions>>(provider => new DivisionOptionsValidator(
    [.. Modules.All.Select(module => module.Key)],
    provider.GetService<ILogger<DivisionOptionsValidator>>()));

var oauth = builder.Services.AddOptions<IvaoOAuthOptions>()
    .Bind(builder.Configuration.GetSection(IvaoOAuthOptions.SectionName));
builder.Services.AddSingleton<IValidateOptions<IvaoOAuthOptions>, IvaoOAuthOptionsValidator>();

if (!HubConfiguration.IsOpenApiDocumentGeneration)
{
    // An installation without an OAuth client must not come up. Describing the API is the one
    // case where there is no client to have: the tool reads the endpoints and never signs anybody in.
    oauth.ValidateOnStart();
}

// Persistent keys: losing them logs everybody out and makes the stored IVAO tokens unreadable,
// which the code treats as absent (plan section 16.14). They are never deleted by a deploy.
Directory.CreateDirectory(paths.DataProtectionKeys);
builder.Services.AddDataProtection()
    .PersistKeysToFileSystem(new DirectoryInfo(paths.DataProtectionKeys))
    .SetApplicationName("IvaoHub");

// A localized field crosses the API as { "en": …, "it": … } and an enum as its name: registered
// once, so no DTO has to remember it and every endpoint speaks the same shape.
builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.Converters.Add(new LocalizedJsonConverterFactory());
    options.SerializerOptions.Converters.Add(new JsonStringEnumConverter());

    // A number is a number. The web defaults also accept "5" for 5, which makes every integer in
    // the contract "integer or string" and every generated TypeScript field `number | string`;
    // our own client has no reason to send one, so the contract says so.
    options.SerializerOptions.NumberHandling = JsonNumberHandling.Strict;
});

builder.Services.AddHubDbContext();
builder.Services.AddHubCrud();

// The modules of this build, and everything they contribute: permissions into the one catalogue,
// blocks (dashboard tiles included) into the one block registry, their own services.
// It comes before the pieces that read those registries, and it is the only place the core is told
// that modules exist at all (design M0 section 6.1).
builder.Services.AddHubModules(
    Modules.All,
    builder.Configuration,
    divisionConfiguration.Get<DivisionOptions>() ?? new DivisionOptions());

// The block registry, the providers that answer for data blocks, publication and the seeder of the
// system templates. A module adds its blocks to the same registry, below.
builder.Services.AddHubContent();
builder.Services.AddSingleton<IClock, SystemClock>();
builder.Services.AddScoped<HubDatabaseInitializer>();

// The mark of the last complete initialisation, and the timings of this start, which say whether it was skipped
// (note 2026-09-28-il-marcatore-d-inizializzazione).
builder.Services.AddScoped<InitialisationMarker>();
builder.Services.AddSingleton(timings);

// Erasing a person's data: the core's half, and each module's IPersonalDataEraser (note 2026-09-25-la-cancellazione-dei-dati-di-una-persona).
builder.Services.AddScoped<PersonalDataErasure>();
builder.Services.AddIvaoAuthentication();
builder.Services.AddDiscordLink();

// The FIRs and airports of the division, and the job that keeps their snapshot fresh. It reads
// nothing at this point: the time zone of the schedule and the choice between the real client and
// the fixtures are both resolved when the objects are built.
builder.Services.AddIvaoIntegration();

// The weather, for the tours. Which providers answer, and in what order, is decided inside that
// one folder and nowhere else, so that a module only ever asks for the weather (plan section 4.2).
builder.Services.AddWeather();

// Translation on request, from the server only and only with a key in secrets/ (design 14-design-fase-7 §4.2): without one the
// hub offers no translation and is otherwise the same.
builder.Services.AddTranslation();

// The outlines of the flight information regions, and the weekly job that keeps them.
builder.Services.AddAirspace();

// The archive of ATC sessions, when division.json names one (atcData); a division without one gets
// «not available» and nothing else changes (note 2026-09-14-dati-condivisi-con-vipi).
builder.Services.AddAtcActivity();

// The one notification service, and the job that empties its queue. Nothing else in the hub ever
// talks to a mail server: a module publishes an intent (plan section 9.7).
builder.Services.AddHubNotifications();

// The mail to whoever assigns the awards, about the signals every module writes into the core's queue (M4, E10d).
builder.Services.AddHubAwards();

// Every scheduled job, the core's and the modules', once per occurrence whichever process is alive: one runner across
// processes, the runs lost while the host kept the hub stopped made up after a start, and the address the host's scheduled
// task calls (note 2026-10-09-i-job-che-recuperano).
builder.Services.AddHubJobs();

// The login is the one place an outsider can make the server do work before proving anything; the address of the host's
// scheduled task, which refuses a wrong token, is limited the same way, so that refusals cannot fill the log. The writing
// verbs of members are limited too, each member apart, by the core's policy a module applies by name (note
// 2026-10-19-il-limite-dei-verbi-dei-membri); every limit answers with the same ProblemDetails.
builder.Services.AddMemberWriteLimit();
builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.OnRejected = HubRateLimits.RejectAsync;
    options.AddMemberWritesPolicy();
    options.AddPolicy(AuthEndpoints.RateLimitPolicy, context => RateLimitPartition.GetFixedWindowLimiter(
        HubRateLimits.AddressPartition(context.Connection.RemoteIpAddress),
        _ => new FixedWindowRateLimiterOptions
        {
            PermitLimit = 10,
            Window = TimeSpan.FromMinutes(1),
        }));
});

// Strict transport security: written out rather than inherited, like the cookie flags.
// Thirty days and not a year, and without includeSubDomains: this hub is one host under a domain
// it shares with the rest of the division, and an HSTS policy is only as reversible as its longest
// max-age. Preload is deliberately absent for the same reason.
builder.Services.AddHsts(options =>
{
    options.MaxAge = TimeSpan.FromDays(30);
    options.IncludeSubDomains = false;
    options.Preload = false;
});

// Where the time of every request goes, written to diagnostics/requests-YYYYMMDD.txt with a summary for every day that
// is over; on in the hub's own process, never under a test host unless it asks (note 2026-10-18-i-tempi-delle-richieste).
builder.Services.AddRequestTimings(
    builder.Configuration,
    hubProcess: System.Reflection.Assembly.GetEntryAssembly() == typeof(Program).Assembly);

builder.Services.AddHealthChecks().AddCheck<DatabaseHealthCheck>("database");
builder.Services.AddSingleton(BuildInfo.FromAssembly(typeof(Program).Assembly));

// The contract of the API, written to artifacts/openapi/ on every build and turned into the typed
// client of the SPA. The transformer is what tells the form generator that a field is localized.
builder.Services.AddOpenApi(options => options.AddSchemaTransformer(new LocalizedSchemaTransformer()));

if (HubConfiguration.IsOpenApiDocumentGeneration)
{
    // The tool starts the host to read the endpoints out of it, so an ephemeral loopback port
    // keeps a build out of the way of a development server that may well be running.
    builder.WebHost.UseUrls("http://127.0.0.1:0");
}

if (builder.Environment.IsProduction() && !HubConfiguration.IsOpenApiDocumentGeneration)
{
    HubConfiguration.RequireAllowedHosts(builder.Configuration);
}

// A way of signing in as staff without IVAO exists only on the end to end bench. The check runs
// everywhere, including here, because what it is watching for is that flag turning up somewhere it
// was never meant to be.
HubConfiguration.RequireE2EEnvironment(builder.Configuration, builder.Environment);

if (builder.Environment.IsEnvironment(HubEnvironments.E2E))
{
    builder.Services.AddE2ESignIn(builder.Configuration);

    // And, behind the same locks, a job run now and sessions on the network for its people (E10w).
    builder.Services.AddE2EBenchRuns();
}

// Cloudflare and nginx sit in front, so the address of the caller arrives in a header. Which
// senders of that header are believed is declared, never "anybody": the login rate limiter and the
// address recorded in hub_audit_log both rest on the answer. In production the list is required.
//
// Not while the OpenAPI document is being generated, though, and for the same reason AllowedHosts
// is exempt above: that tool runs this file to read the endpoints out of it, with no environment
// set and therefore as Production, on a machine that has no proxy in front of anything. Demanding
// a real deployment's configuration in order to write a JSON file would only mean a build that
// cannot run without production secrets.
var trustedProxies = HubConfiguration.TrustedProxies(
    builder.Configuration,
    required: builder.Environment.IsProduction() && !HubConfiguration.IsOpenApiDocumentGeneration);

if (trustedProxies.Count > 0)
{
    builder.Services.Configure<ForwardedHeadersOptions>(options =>
    {
        options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;

        // No limit on the hops: the middleware walks the chain back from the right while the one who
        // wrote the entry sits in the list, and stops at the first address that does not. One hop, the
        // default, believed the web server in front of Passenger, 127.0.0.1, for every visitor (note
        // 2026-09-28-la-catena-dei-proxy). The two headers can carry a different number of entries
        // there (three addresses, two schemes), which is why RequireHeaderSymmetry stays false.
        options.ForwardLimit = null;
        options.RequireHeaderSymmetry = false;
        options.KnownIPNetworks.Clear();
        options.KnownProxies.Clear();

        foreach (var network in trustedProxies)
        {
            options.KnownIPNetworks.Add(network);
        }
    });
}

var app = builder.Build();
timings.Step("services");

if (startupWatch is not null)
{
    app.Lifetime.ApplicationStarted.Register(startupWatch.Started);
}

// One line per start and per stop in diagnostics/starts.txt, and the requests counted in between: first in the
// pipeline, so that it counts them all (notes 2026-09-28-i-job-quando-passenger-spegne-l-hub, 2026-09-28-un-avvio-piu-veloce).
StartsWatch.Arm(app, paths, timings);

// The requests running in the process, always: the STOP line above, the line of each request below, and the first check of
// the jobs that are due, which waits for none to be running (issue #399), read the one counter.
app.UseRequestsInFlight();

// Right after them, so that the time of every middleware below counts in the line of the request.
app.UseRequestTimings(timings);

// Before the forwarded headers, which rewrite what they read: the diagnostics of the request show it as it arrived
// (note 2026-09-28-l-indirizzo-del-visitatore-dietro-i-proxy). It copies one address's request and nothing else.
app.UseRequestDiagnosticsCapture();

if (trustedProxies.Count > 0)
{
    app.UseForwardedHeaders();
}

// First of the three, so that everything below it leaves as problem details -- including a
// redirection that throws. The two the domain raises on its own become the 403 and the 409 the
// API promises.
app.UseExceptionHandler();

// After the forwarded headers, never before: both of these judge the request by its scheme, and
// until that line has run the scheme is the one of the hop from the proxy, not the one the
// browser used.
if (app.Environment.IsProduction())
{
    app.UseHsts();

    if (HubConfiguration.RedirectToHttps(app.Configuration))
    {
        app.UseHttpsRedirection();
    }
}

// Before everything it can reach: a static file, an error page and an API answer all carry them.
app.UseSecurityHeaders();

app.UseCorrelationId();
// A healthy check of /health leaves no line: the keep-warm Worker sends one every few seconds (HubPipeline.RequestLogLevel).
app.UseSerilogRequestLogging(options => options.GetLevel = HubPipeline.RequestLogLevel);
app.UseNoStoreForApi();

app.UseDefaultFiles();
app.UseStaticFiles();

// Before authentication: a request that cannot prove it came from our own client is refused
// whatever it carries.
app.UseCrossSiteRequestGuard();

app.UseAuthentication();

// After authentication, so that the members' limit counts a member by VID; before authorization, so that a refused call is
// counted too.
app.UseRateLimiter();

app.UseAuthorization();

// A module closed for maintenance answers reads and refuses writes. After authentication so that
// the refusal is written in the language of whoever is asking, and before routing so that a write
// to an address the module does not even have is refused too.
app.UseModuleMaintenance();

// The contract is public in the repository, but an installation answers only what it needs to (security checklist §6):
// in Production the document is not served (issue #320, item 8). The build writes it from the host, not from this address.
if (!app.Environment.IsProduction() || HubConfiguration.IsOpenApiDocumentGeneration)
{
    app.MapOpenApi();
}

if (app.Environment.IsDevelopment())
{
    // A reader for the document while developing; the document itself is a build artefact.
    app.MapScalarApiReference();
}

app.MapHealthChecks(HubPipeline.HealthPath);
app.MapAuthEndpoints();
app.MapMeEndpoints();
app.MapLocaleEndpoints();
app.MapLinksEndpoints();
app.MapMediaEndpoints();
app.MapMediaFileEndpoint();
app.MapTileEndpoints();
app.MapContentEndpoints();
app.MapContentSettingsEndpoints();
app.MapEmbedEndpoints();
app.MapTranslationEndpoints();
app.MapCategoriesEndpoints();
app.MapMenuEndpoints();
app.MapCalendarEndpoints();
app.MapCalendarKindEndpoints();
app.MapContactsEndpoints();
app.MapNotificationPreferenceEndpoints();
app.MapDiscordLinkEndpoints();
app.MapUserPreferenceEndpoints();
app.MapModuleSettingsEndpoints();
app.MapAircraftTypeEndpoints();
app.MapAirportEndpoints();
app.MapDivisionAtcPositionEndpoints();
app.MapAwardEndpoints();
app.MapBlockDataEndpoint();
app.MapSeoEndpoints();
app.MapSearchEndpoint();

// The administration of the hub itself: who holds which permission, who administers the system,
// what happened, which modules are open, how a request reaches the hub, and whether the hub reaches its databases. Three of
// them are the CRUD engine in global mode; the last two are read by a super administrator installing the hub.
app.MapGrantEndpoints();
app.MapPersonalTokenEndpoints();
app.MapSuperadminEndpoints();
app.MapErasureEndpoints();
app.MapAuditEndpoints();
app.MapModuleAdminEndpoints();
app.MapRequestDiagnosticsEndpoints(forwardedHeadersInPipeline: trustedProxies.Count > 0);
app.MapConnectionCheckEndpoints();

// The scheduled task of the host: runs the jobs that are due inside its request, with the installation's token in a
// header (POST) or, for a panel that can only fetch an address, in the address (GET).
app.MapJobRunEndpoints().RequireRateLimiting(AuthEndpoints.RateLimitPolicy);

// Last, so that a module cannot shadow a route of the core by mapping the same pattern first.
app.MapModuleEndpoints();

// Named, because this file is in no namespace: everywhere else MapGet is already the deferred one.
IvaoHub.DeferredEndpoints.MapGet(app, "/api/version", (BuildInfo build) => TypedResults.Ok(
    new VersionResponse(build.Version, build.Commit, build.BuiltAt, build.Dotnet)));

if (app.Environment.IsEnvironment(HubEnvironments.E2E))
{
    app.MapE2ESignIn();
    app.MapE2EBenchRuns();
}

app.MapSpaFallback();
timings.Step("endpoints");

// Migrations, super administrator bootstrap and diagnostics: everything that needs a database, and
// therefore everything the build time OpenAPI tool must not do.
if (!HubConfiguration.IsOpenApiDocumentGeneration)
{
    await app.InitializeAsync(paths, timings);
}

app.Run();

/// <summary>What was deployed. Anonymous, and never cached, so a report can quote a build.</summary>
internal sealed record VersionResponse(string Version, string Commit, DateTime BuiltAt, string Dotnet);

/// <summary>Entry point marker, referenced by the integration tests through WebApplicationFactory.</summary>
public partial class Program;
