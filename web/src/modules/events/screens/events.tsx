import { Button, Tabs } from '@ivao/atmosphere-react';
import { useQuery } from '@tanstack/react-query';
import { useBlocker, useNavigate, useParams, useRouteContext, useSearch } from '@tanstack/react-router';
import { Plus } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { RouterAnchor } from '../../../app/layouts/RouterAnchor';
import { readBody } from '../../../blocks';
import { BodyEditor } from '../../../features/content/BodyEditor';
import { mediaPickerQuery } from '../../../features/media/queries';
import {
  holdsPermissionUnscoped,
  writableDepartments,
  type Bootstrap,
  type Department,
} from '../../../shared/api/bootstrap';
import { ApiError } from '../../../shared/api/problem';
import { SchemaForm, describeProblem, languageNames } from '../../../shared/forms';
import { useLocalized } from '../../../shared/i18n/useLocalized';
import { useMoment } from '../../../shared/i18n/useMoment';
import { DataList, ListFilter, col, type ColumnSpec } from '../../../shared/list';
import { ConfirmDialog, Notice, PageShell } from '../../../shared/ui';
import {
  eventQuery,
  eventToFormValues,
  eventsListQuery,
  kindPresetsQuery,
  useCancelEvent,
  useDeleteEvent,
  useDuplicateEvent,
  usePublishEvent,
  useSaveEvent,
  type EventDetailDto,
  type EventListDto,
} from '../api';
import { EVENTS_EDIT } from '../permissions';
import {
  EVENT_VIEWS,
  cancelSchema,
  duplicateSchema,
  emptyEvent,
  eventEditorSearchSchema,
  eventKinds,
  eventSchema,
  eventsSearchSchema,
  kindChoices,
  presetSwitches,
  type EventEditorTab,
  type EventFormValues,
  type EventView,
  type EventsSearch,
  type KindPreset,
} from '../schemas';

import { ActivitiesTab, SeatsTab } from './activities';
import { AirportsTab } from './airports';
import { AtcPanel } from './atc';
import { GatesPanel } from './gates';
import { BookingsTab } from './bookings';
import { eventHref } from './cards';
import { QuestionsTab } from './questions';
import { RegistrationsTab } from './registrations';
import { AwardRulesTab } from './awardRules';
import { RoutesTab } from './routes';
import { SlotsTab } from './slots';
import { ReportsTab } from './reports';
import { StatsTab } from './stats';

/**
 * The events in the staff's back office (design M4 §7.2, E3a): the list of every event with the views of its state — drafts,
 * upcoming, in progress, ended, cancelled —; the page of one, with its settings as a generated form, its description written
 * with the editor of the content as a tour's briefing is, its airports with their capacity, its routes (E4) and its slots (E5), the questions and the registrations of an event
 * in person (E16), the ATC of an event with a roster (E11a), and the way to
 * its page on the site; and what happens to it without its form — publishing it (E3b), cancelling it with a note, duplicating it
 * onto a new date (E8b), deleting one nobody took part in.
 *
 * The switches of an event are preset by its kind (§1.12): choosing a kind in the form sets them to what the division's
 * settings say of that kind, and the staff changes them before saving or afterwards. Everything else is the server's answer:
 * a refusal comes back field by field.
 */

export const EVENTS = '/staff/events';

/**
 * Whether the reader may create an event: `Events.Edit` held without a row scope, on a department they reach. A new event is never a row
 * a grant names (E10i), so a grant on one event does not draw «New event» (#427).
 */
function mayCreateEvents(bootstrap: Bootstrap): boolean {
  return (
    holdsPermissionUnscoped(bootstrap, EVENTS_EDIT) && writableDepartments(bootstrap, EVENTS_EDIT).length > 0
  );
}

const columns: readonly ColumnSpec<EventListDto>[] = [
  col.localized('title'),
  col.localized('kindLabel'),
  col.badge('state', 'events:events'),
  col.date('startsAtUtc', { sortable: true }),
  col.date('endsAtUtc', { sortable: true }),
  col.date('updatedAt', { sortable: true }),
];

function NewEventButton() {
  const { t } = useTranslation();

  return (
    <Button asChild>
      <RouterAnchor href={`${EVENTS}/new`}>
        <Plus aria-hidden className="mr-2 size-4" />
        {t('events:events.create')}
      </RouterAnchor>
    </Button>
  );
}

export function EventsPage() {
  const { t, i18n } = useTranslation();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const navigate = useNavigate();
  const search = eventsSearchSchema.parse(useSearch({ strict: false }));

  const onSearchChange = (patch: Partial<EventsSearch>) =>
    void navigate({
      search: ((previous: EventsSearch) => ({ ...previous, ...patch })) as never,
      to: '.',
    });

  // A new event is never a row a grant names (E10i): «New event» asks the permission held without a row scope (#427).
  const create = mayCreateEvents(bootstrap) ? <NewEventButton /> : null;

  return (
    <PageShell
      title={t('events:events.title')}
      description={t('events:events.description')}
      breadcrumb={[{ label: t('events:nav.section') }, { label: t('events:events.title') }]}
      actions={create ?? undefined}
    >
      <DataList
        columns={columns}
        query={eventsListQuery(search)}
        labels="events:events"
        locale={i18n.language}
        defaultLocale={bootstrap.division.defaultLocale}
        timezone={bootstrap.division.timezone}
        search={search}
        onSearchChange={onSearchChange}
        toolbar={
          <ListFilter
            id="events-view"
            label={t('events:events.filters.view')}
            none={t('events:events.filters.anyView')}
            value={search.view}
            onChange={(view) => onSearchChange({ view: view as EventView | undefined, page: 1 })}
            items={EVENT_VIEWS.map((view) => ({ value: view, label: t(`events:events.views.${view}`) }))}
          />
        }
        actions={(row) => (
          <Button asChild variant="ghost" size="sm">
            <RouterAnchor href={`${EVENTS}/${row.id}`}>{t('events:events.open')}</RouterAnchor>
          </Button>
        )}
        // The events are a section of their own, not a department's (plan 0.72): an empty list says what will be there (#224).
        emptyDescription={t('events:events.empty')}
        {...(create === null ? {} : { emptyAction: create })}
      />
    </PageShell>
  );
}

/**
 * The settings of an event as a generated form. The kinds offered are the events' — the ones with a preset, every kind of the
 * calendar while there is none (`eventKinds`) —, and choosing one presets the switches (§1.12): the form follows what is written
 * as it is written, and when the kind changes it is drawn again with the same values and the switches the kind presets — the
 * generator is handed defaults, and draws them once. `onEdited` tells the page the moment somebody writes in it (E4): until it
 * is saved, «Publish» would publish the row as it was.
 */
function EventForm({
  event,
  presets,
  department,
  editable,
  onEdited,
  onSaved,
}: {
  event: EventDetailDto | null;
  presets: readonly KindPreset[];
  department: Department;
  editable: boolean;
  onEdited: () => void;
  onSaved: (saved: EventDetailDto) => void;
}) {
  const { t } = useTranslation();
  const read = useLocalized();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const locales = bootstrap.division.locales;
  const save = useSaveEvent(event?.id ?? null);

  const [drawn, setDrawn] = useState(() => ({
    key: 0,
    values: event === null ? emptyEvent(locales) : eventToFormValues(event, locales),
  }));
  // What the form holds now: the kind it was last drawn or written with is the one a change is measured against.
  const written = useRef<EventFormValues>(drawn.values);

  const calendar = bootstrap.calendarKinds.map((kind) => ({
    value: kind.key,
    label: read(kind.label) || kind.key,
  }));

  return (
    <SchemaForm
      key={drawn.key}
      schema={eventSchema({
        kinds: kindChoices(eventKinds(calendar, presets, event?.kind), event === null ? [] : [event]),
      })}
      defaults={drawn.values}
      locales={locales}
      labels="events:events"
      // The banner comes from the library of the department, where it was uploaded.
      mediaLibrary={mediaPickerQuery(department)}
      division={{ defaultLocale: bootstrap.division.defaultLocale, timezone: bootstrap.division.timezone }}
      {...(editable
        ? {
            onChange: (values: EventFormValues) => {
              onEdited();
              const before = written.current.kind;
              written.current = values;

              if (values.kind !== before) {
                const preset = { ...values, ...presetSwitches(presets, values.kind) };
                written.current = preset;
                setDrawn((current) => ({ key: current.key + 1, values: preset }));
              }
            },
            onSubmit: async (values: EventFormValues) => {
              onSaved(await save.mutateAsync({ values }));
            },
            submitLabel: t('common.save'),
            secondaryAction: (
              <Button asChild variant="ghost">
                <RouterAnchor href={EVENTS}>{t('common.cancel')}</RouterAnchor>
              </Button>
            ),
          }
        : {})}
    />
  );
}

/**
 * The description of an event (design M4 §1.2): the editor of the content's body, saved with the event's own `PUT` — as a
 * tour's briefing is —, by a press and not by itself, because the event's other fields travel in the same request.
 */
function EventDescription({ event }: { event: EventDetailDto }) {
  const { t, i18n } = useTranslation();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const locales = bootstrap.division.locales;
  const save = useSaveEvent(event.id);

  const [initial] = useState(() => readBody(event.body));
  const [body, setBody] = useState(initial);
  // What was last stored, as one string: the description is dirty while the one on screen says something else.
  const [stored, setStored] = useState(() => JSON.stringify(initial));
  const [saved, setSaved] = useState(false);
  const dirty = JSON.stringify(body) !== stored;

  // On the way out — another tab, another screen, the browser's tab closed — a description not saved is asked about, in the
  // words the editor of the content uses.
  const leaving = useRef(dirty);
  useEffect(() => {
    leaving.current = dirty;
  });
  useBlocker({
    shouldBlockFn: () => leaving.current && !window.confirm(t('content.editor.autosave.leave')),
    enableBeforeUnload: () => leaving.current,
  });

  const refusal = describeProblem(save.error, t, i18n.language);

  return (
    <BodyEditor
      initial={initial}
      onChange={(next) => {
        setBody(next);
        setSaved(false);
      }}
      locales={locales}
      division={{ defaultLocale: bootstrap.division.defaultLocale, timezone: bootstrap.division.timezone }}
      // The pictures come from the library, like the banner.
      mediaLibrary={mediaPickerQuery(event.ownerDepartment)}
      // ⚠️ No block that asks for a permission belongs in a description: the only one that does, the interactive block,
      // runs in a frame the server builds for a row of the content alone.
      holds={() => false}
      // An event is not published through the content's publication, the only thing that captures a data block: every one
      // stays live here, as in a tour's briefing.
      captures={false}
      toolbar={(tools) => (
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            disabled={save.isPending || !dirty}
            onClick={() => {
              const sent = body;
              save.mutate(
                // The event as it stands, with this description: the row's version is the latest the cache has.
                { values: eventToFormValues(event, locales), body: sent },
                {
                  onSuccess: () => {
                    setStored(JSON.stringify(sent));
                    setSaved(true);
                  },
                },
              );
            }}
          >
            {t('events:events.body.save')}
          </Button>
          {tools}
        </div>
      )}
      header={
        refusal !== null ? (
          <Notice tone="error" title={refusal} />
        ) : saved && !dirty ? (
          <Notice tone="success" title={t('events:events.body.saved')} />
        ) : dirty ? (
          <p role="status" className="text-muted-foreground text-sm">
            {t('events:events.body.unsaved')}
          </p>
        ) : null
      }
    />
  );
}

/** The refusals of «Publish» field by field, or null for any other answer: what the event still needs to be published. */
function publishProblems(error: unknown): [string, string[]][] | null {
  if (!(error instanceof ApiError) || error.status !== 400) {
    return null;
  }

  const entries = Object.entries(error.problem?.errors ?? {});
  return entries.length === 0 ? null : entries;
}

/**
 * What stands between a draft and «Publish» (§2.2), as the server answered the press: one line per field, the missing
 * languages named. The airports are rows of their own, named after their tab.
 */
function PublishProblems({ error }: { error: unknown }) {
  const { t, i18n } = useTranslation();
  const entries = publishProblems(error);

  if (entries === null || !(error instanceof ApiError)) {
    return null;
  }

  return (
    <Notice
      tone="warning"
      title={t('events:events.publish.problems')}
      description={
        <ul className="list-disc pl-5">
          {entries.map(([field, keys]) => {
            const missing = error.problem?.localized?.[field] ?? [];
            const sentence =
              missing.length > 0
                ? t('errors.localized.missingIn', { locales: languageNames([...missing], i18n.language) })
                : keys.map((key) => t(key)).join(' ');

            // A refusal of the event as a whole — published already, cancelled — has no field to name.
            return (
              <li key={field}>
                {field === 'id' ? sentence : `${t(`events:events.fields.${field}`)}: ${sentence}`}
              </li>
            );
          })}
        </ul>
      }
    />
  );
}

/**
 * The bar of an event that exists: what happens to it without its form — published, cancelled with a note, duplicated onto a new
 * date (E8b), or deleted.
 * «Publish» publishes the event as it is saved, so it waits while the settings hold changes nobody saved (`edited`, E4): pressed
 * then, the form would be drawn again on the published row and the changes lost without a word (E3b's ⚠️). And it is asked once
 * more (E6b, dalberone after the bench): a published event is on the site, in the calendar and in the search, and never goes back
 * to a draft — it can only be cancelled. Blue, not red: nothing is lost. «Duplicate» is offered in every state: last year's event,
 * ended, is the one it exists for. Which of them the reader has is the server's answer on the event (`actions`, #427): a grant on one event
 * draws them on that event alone.
 */
function EventActions({ event, edited }: { event: EventDetailDto; edited: boolean }) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const publish = usePublishEvent(event.id);
  const remove = useDeleteEvent();

  // A draft is published once; a cancelled one never; one cancelled or over is not cancelled again — the server says so with the rest.
  const { canPublish: publishable, canCancel: cancellable, canDuplicate: duplicable } = event.actions;
  // Deleting asks for Events.Delete on the event, which only the base department's heads hold (§6.3).
  const deletable = event.actions.canDelete;
  // What «Publish» still needs is listed below the bar; any other answer is one sentence.
  const refusal = describeProblem(
    remove.error ?? (publishProblems(publish.error) === null ? publish.error : null),
    t,
    i18n.language,
  );

  if (!publishable && !cancellable && !duplicable && !deletable) {
    return null;
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <div className="flex flex-wrap justify-end gap-2">
        {publishable ? (
          <ConfirmDialog
            triggerText={t('events:events.actions.publish')}
            triggerVariant="secondary"
            title={t('events:events.publish.confirmTitle')}
            description={t('events:events.publish.confirmDescription')}
            confirmText={t('events:events.actions.publish')}
            confirmVariant="primary"
            disabled={publish.isPending || edited}
            onConfirm={() => publish.mutate(event.rowVersion)}
          />
        ) : null}
        {cancellable ? (
          <Button asChild variant="outline">
            <RouterAnchor href={`${EVENTS}/${event.id}/cancel`}>
              {t('events:events.actions.cancel')}
            </RouterAnchor>
          </Button>
        ) : null}
        {duplicable ? (
          <Button asChild variant="outline">
            <RouterAnchor href={`${EVENTS}/${event.id}/duplicate`}>
              {t('events:events.actions.duplicate')}
            </RouterAnchor>
          </Button>
        ) : null}
        {deletable ? (
          <ConfirmDialog
            triggerText={t('common.delete')}
            title={t('events:events.delete.title')}
            description={t('events:events.delete.description')}
            confirmText={t('common.delete')}
            disabled={remove.isPending}
            onConfirm={() => remove.mutate(event.id, { onSuccess: () => void navigate({ href: EVENTS }) })}
          />
        ) : null}
      </div>
      {publishable && edited ? (
        <p role="status" className="text-muted-foreground text-sm">
          {t('events:events.publish.saveFirst')}
        </p>
      ) : null}
      {refusal === null ? null : <Notice tone="error" title={refusal} />}
      <PublishProblems error={publish.error} />
    </div>
  );
}

export function EventEditor() {
  const { t } = useTranslation();
  const read = useLocalized();
  const moment = useMoment();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const navigate = useNavigate();
  const id = String(useParams({ strict: false }).id ?? 'new');
  const isNew = id === 'new';
  const search = eventEditorSearchSchema.parse(useSearch({ strict: false }));
  const tab: EventEditorTab = search.tab ?? 'settings';
  const [saved, setSaved] = useState(false);
  // Somebody wrote in the settings since they were drawn or saved: «Publish» waits for the save (E4).
  const [edited, setEdited] = useState(false);

  const event = useQuery({ ...eventQuery(Number(id)), enabled: !isNew }).data ?? null;
  // The presets are read by whoever writes the event, the only ones whose form follows a change of kind: on an event, the server's answer
  // on it (#427); on a new one, the permission held without a row scope.
  const writer = isNew ? mayCreateEvents(bootstrap) : event?.actions.canEdit === true;
  const presets = useQuery({ ...kindPresetsQuery(), enabled: writer }).data;

  const department = event?.ownerDepartment ?? writableDepartments(bootstrap, EVENTS_EDIT)[0];

  if ((!isNew && event === null) || department === undefined || (writer && presets === undefined)) {
    return null;
  }

  const editable = event === null || event.actions.canEdit;
  const title = event === null ? t('events:events.create') : read(event.title) || t('events:events.edit');

  const settings = (
    <div className="flex flex-col gap-6">
      {saved ? <Notice tone="success" title={t('events:events.saved')} /> : null}
      {editable ? null : <Notice tone="info" title={t('events:events.readOnly')} />}
      <EventForm
        // A new form when the row changes underneath, so it draws what the server now holds.
        key={event?.rowVersion ?? 'new'}
        event={event}
        presets={presets ?? []}
        department={department}
        editable={editable}
        onEdited={() => setEdited(true)}
        onSaved={(row) => {
          setEdited(false);
          if (event === null) {
            void navigate({ href: `${EVENTS}/${row.id}` });
          } else {
            setSaved(true);
          }
        }}
      />
    </div>
  );

  return (
    <PageShell
      title={title}
      // The state stays on screen: in the back office a description is only the title's tooltip.
      {...(event === null ? {} : { note: t(`events:events.options.state.${event.state}`) })}
      breadcrumb={[
        { label: t('events:nav.section') },
        { label: t('events:events.title'), to: EVENTS },
        { label: title },
      ]}
      // Drawn again when the row changes, so what a press answered goes with the version it was about.
      actions={
        event === null ? undefined : <EventActions key={event.rowVersion} event={event} edited={edited} />
      }
    >
      <div className="flex flex-col gap-6">
        {event === null || event.cancelledAt === null ? null : (
          <Notice
            tone="warning"
            title={t('events:events.cancelled', { date: moment(event.cancelledAt, { time: false }) })}
            description={read(event.cancellationNote ?? {})}
          />
        )}
        {event === null ? null : (
          // The page the site shows (E4): the staff of the events read it in every state, a draft included.
          <RouterAnchor href={eventHref(event.slug)} className="text-sm underline">
            {t('events:events.publicPage')}
          </RouterAnchor>
        )}
        {event === null ? (
          settings
        ) : (
          // The open tab is in the address, so a reload or a link lands on it; only the open tab is mounted.
          <Tabs
            // ⚠️ `w-full` is not decoration: Atmosphere pins `Tabs` to `w-[400px]`.
            className="w-full"
            value={tab}
            onValueChange={(next) => {
              setSaved(false);
              // Only the open tab is mounted: the settings left behind are drawn again from the row.
              setEdited(false);
              void navigate({
                search: ((previous: Record<string, unknown>) => ({ ...previous, tab: next })) as never,
                to: '.',
              });
            }}
            tabs={{
              settings: {
                trigger: t('events:events.tabs.settings'),
                content: <div className="pt-4">{settings}</div>,
              },
              // The description is written by whoever writes the event; the page of the event shows it to the others (E4).
              ...(editable
                ? {
                    description: {
                      trigger: t('events:events.tabs.description'),
                      content: (
                        <div className="pt-4">
                          <EventDescription event={event} />
                        </div>
                      ),
                    },
                  }
                : {}),
              // An event about the whole division has no airports of its own (§1.2).
              ...(event.wholeDivision
                ? {}
                : {
                    airports: {
                      trigger: t('events:events.tabs.airports'),
                      content: (
                        <div className="pt-4">
                          <AirportsTab event={event} editable={editable} />
                        </div>
                      ),
                    },
                  }),
              // The routes are an area of their own (§1.4, E4): whoever reads them — the flight operations, from a grant on the
              // events department — has the tab, and whoever writes them its button, whether or not they write the event.
              ...(event.actions.canReadRoutes
                ? {
                    routes: {
                      trigger: t('events:events.tabs.routes'),
                      content: (
                        <div className="pt-4">
                          <RoutesTab event={event} editable={event.actions.canWriteRoutes} />
                        </div>
                      ),
                    },
                  }
                : {}),
              // The rules of award (§1.9, E14b) are the event's own area: whoever reads the event reads them, whoever writes it writes them. An
              // event in person takes no report of support, so it has none.
              ...(event.inPerson
                ? {}
                : {
                    awards: {
                      trigger: t('events:events.tabs.awards'),
                      content: (
                        <div className="pt-4">
                          <AwardRulesTab event={event} editable={editable} />
                        </div>
                      ),
                    },
                  }),
              // The slots are the bookings' area (§1.5, E5), on an event with slots and airports of its own: whoever reads the
              // bookings has the tab, whoever writes them its buttons.
              ...(!event.wholeDivision &&
              (event.publicSlots || event.privateSlots) &&
              event.actions.canReadBookings
                ? {
                    slots: {
                      trigger: t('events:events.tabs.slots'),
                      content: (
                        <div className="pt-4">
                          <SlotsTab event={event} editable={event.actions.canWriteBookings} />
                        </div>
                      ),
                    },
                  }
                : {}),
              // The bookings of its slots (§7.2, E6b), the same area: who booked what, and «take away» for whoever writes them.
              ...(!event.wholeDivision &&
              (event.publicSlots || event.privateSlots) &&
              event.actions.canReadBookings
                ? {
                    bookings: {
                      trigger: t('events:events.tabs.bookings'),
                      content: (
                        <div className="pt-4">
                          <BookingsTab event={event} editable={event.actions.canWriteBookings} />
                        </div>
                      ),
                    },
                  }
                : {}),
              // An event in person (§4-bis, E16): its questions, written with the event and read with it, with their sums; and its
              // registrations, the bookings' area — who registered and what they answered, and «take away» for whoever writes them.
              ...(event.inPerson
                ? {
                    questions: {
                      trigger: t('events:events.tabs.questions'),
                      content: (
                        <div className="pt-4">
                          <QuestionsTab event={event} editable={editable} />
                        </div>
                      ),
                    },
                  }
                : {}),
              ...(event.inPerson && event.actions.canReadBookings
                ? {
                    registrations: {
                      trigger: t('events:events.tabs.registrations'),
                      content: (
                        <div className="pt-4">
                          <RegistrationsTab event={event} editable={event.actions.canWriteBookings} />
                        </div>
                      ),
                    },
                  }
                : {}),
              // Its parallel activities and their seats (§4-bis, E17), the bookings' area as its registrations: whoever reads them has
              // the tabs, whoever writes them the activities.
              ...(event.inPerson && event.actions.canReadBookings
                ? {
                    activities: {
                      trigger: t('events:events.tabs.activities'),
                      content: (
                        <div className="pt-4">
                          <ActivitiesTab event={event} editable={event.actions.canWriteBookings} />
                        </div>
                      ),
                    },
                    seats: {
                      trigger: t('events:events.tabs.seats'),
                      content: (
                        <div className="pt-4">
                          <SeatsTab event={event} />
                        </div>
                      ),
                    },
                  }
                : {}),
              // An event with a roster (§4, E11a): its positions and who is available on them, the ATC's area — the ATC operations
              // and the staff of the FIRs hold it, the latter on their FIR, as the server says.
              ...(event.hasRoster && event.actions.canReadAtc
                ? {
                    atc: {
                      trigger: t('events:events.tabs.atc'),
                      content: (
                        <div className="pt-4">
                          <AtcPanel eventId={event.id} />
                        </div>
                      ),
                    },
                  }
                : {}),
              // An event with slots (design of phase 8, §6, 8.4): the gates of its flights at each airport, an area of their own — the events
              // department and the staff of the FIRs hold it, the latter on their airports, as the server says.
              ...(!event.wholeDivision &&
              (event.publicSlots || event.privateSlots) &&
              event.actions.canReadGates
                ? {
                    gates: {
                      trigger: t('events:events.tabs.gates'),
                      content: (
                        <div className="pt-4">
                          <GatesPanel eventId={event.id} search={search} />
                        </div>
                      ),
                    },
                  }
                : {}),
              // After the end (§1.10, §7.2, E13a): what the checks found and the numbers, to whoever reads the event; «Recalculate» to whoever
              // writes it. A cancelled event has no statistics.
              ...(event.state === 'Ended'
                ? {
                    stats: {
                      trigger: t('events:events.tabs.stats'),
                      content: (
                        <div className="pt-4">
                          <StatsTab event={event} editable={editable} />
                        </div>
                      ),
                    },
                  }
                : {}),
              // After the end (§5.3, §7.2, E14a): the members' reports of support with the check of each item, to whoever reads them on the
              // event's care — the members' department validates them —; «Decide» where the server says the reader may.
              ...(event.state === 'Ended' && event.actions.canReadReports
                ? {
                    reports: {
                      trigger: t('events:events.tabs.reports'),
                      content: (
                        <div className="pt-4">
                          <ReportsTab event={event} />
                        </div>
                      ),
                    },
                  }
                : {}),
            }}
          />
        )}
      </div>
    </PageShell>
  );
}

/**
 * "Duplicate" (§2.3-bis, E8b): the start and the address of the new draft — the start proposed is the event's, so whoever keeps the
 * hour changes the day —, and its public slots too, asked only of an event that takes some; then the new event's page. What comes with
 * the copy and what does not is said above the form, and for an event with private slots how they are made again. A copy whose private
 * slots the generator refused stays here a moment, to say so and why, with the way to it (the review of #249, point 3).
 */
export function EventDuplicatePage() {
  const { t } = useTranslation();
  const read = useLocalized();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const navigate = useNavigate();
  const id = Number(useParams({ strict: false }).id);

  const event = useQuery(eventQuery(id)).data;
  const duplicate = useDuplicateEvent(id);
  const [withoutPrivateSlots, setWithoutPrivateSlots] = useState<{ copy: number; why: string } | null>(null);

  if (event === undefined) {
    return null;
  }

  const title = t('events:duplicate.title');
  const back = `${EVENTS}/${event.id}`;

  return (
    <PageShell
      title={title}
      description={t('events:duplicate.description')}
      breadcrumb={[
        { label: t('events:nav.section') },
        { label: t('events:events.title'), to: EVENTS },
        { label: read(event.title) || t('events:events.edit'), to: back },
        { label: title },
      ]}
    >
      {withoutPrivateSlots === null ? (
        <div className="flex flex-col gap-6">
          {event.privateSlots ? <Notice tone="info" title={t('events:duplicate.privateSlots')} /> : null}
          <SchemaForm
            schema={duplicateSchema(event.publicSlots)}
            defaults={{ startsAtUtc: event.startsAtUtc, slug: '', publicSlots: event.publicSlots }}
            locales={bootstrap.division.locales}
            labels="events:duplicate"
            division={{
              defaultLocale: bootstrap.division.defaultLocale,
              timezone: bootstrap.division.timezone,
            }}
            onSubmit={async (values) => {
              const { event: copy, privateSlotsNotGenerated } = await duplicate.mutateAsync(values);
              if (privateSlotsNotGenerated === null) {
                void navigate({ href: `${EVENTS}/${copy.id}` });
              } else {
                setWithoutPrivateSlots({ copy: copy.id, why: privateSlotsNotGenerated });
              }
            }}
            submitLabel={t('events:duplicate.submit')}
            secondaryAction={
              <Button asChild variant="ghost">
                <RouterAnchor href={back}>{t('common.cancel')}</RouterAnchor>
              </Button>
            }
          />
        </div>
      ) : (
        // Made, without what the generator refused: its own words say what to put right, and «Generate» on the copy says it again.
        <div className="flex flex-col items-start gap-4">
          <Notice
            tone="warning"
            title={t('events:duplicate.privateSlotsNotGenerated')}
            description={t(withoutPrivateSlots.why)}
          />
          <Button asChild>
            <RouterAnchor href={`${EVENTS}/${withoutPrivateSlots.copy}`}>
              {t('events:duplicate.openCopy')}
            </RouterAnchor>
          </Button>
        </div>
      )}
    </PageShell>
  );
}

/** "Cancel" (§2.3): the note, in every language of the division, and back to the event. */
export function EventCancelPage() {
  const { t } = useTranslation();
  const read = useLocalized();
  const { bootstrap } = useRouteContext({ from: '/_staff' });
  const navigate = useNavigate();
  const id = Number(useParams({ strict: false }).id);
  const locales = bootstrap.division.locales;

  const event = useQuery(eventQuery(id)).data;
  const cancel = useCancelEvent(id);

  if (event === undefined) {
    return null;
  }

  const title = t('events:cancel.title');
  const back = `${EVENTS}/${event.id}`;

  return (
    <PageShell
      title={title}
      description={t('events:cancel.description')}
      breadcrumb={[
        { label: t('events:nav.section') },
        { label: t('events:events.title'), to: EVENTS },
        { label: read(event.title) || t('events:events.edit'), to: back },
        { label: title },
      ]}
    >
      <SchemaForm
        schema={cancelSchema}
        defaults={{
          note: Object.fromEntries(locales.map((locale) => [locale, ''])),
          rowVersion: event.rowVersion,
        }}
        locales={locales}
        labels="events:cancel"
        onSubmit={async (values) => {
          await cancel.mutateAsync(values);
          void navigate({ href: back });
        }}
        submitLabel={t('events:cancel.submit')}
        secondaryAction={
          <Button asChild variant="ghost">
            <RouterAnchor href={back}>{t('common.cancel')}</RouterAnchor>
          </Button>
        }
      />
    </PageShell>
  );
}
