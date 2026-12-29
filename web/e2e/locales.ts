import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * The English language file of the division, read from disk.
 *
 * Read rather than imported because Playwright's ESM loader wants an import attribute for JSON that
 * the rest of the toolchain does not; and read rather than retyped because a test carrying its own
 * copy of a sentence passes while the screen shows a raw key. It is the same file the browser
 * fetches from `/locales/en/common.json`.
 */
interface CommonStrings {
  readonly footer: { readonly rights: string };
  readonly theme: { readonly toggle: string };
  readonly nav: {
    readonly staff: string;
    readonly modules: string;
    readonly menu: string;
    readonly sidebar: { readonly staff: string; readonly collapse: string; readonly expand: string };
  };
  readonly auth: { readonly login: string; readonly logout: string };
  readonly common: {
    readonly edit: string;
    readonly save: string;
    readonly delete: string;
    readonly close: string;
    readonly breadcrumb: string;
  };
  readonly forbidden: { readonly title: string };
  readonly departments: { readonly WD: string; readonly ED: string };
  readonly liveStatus: { readonly title: string; readonly updatedAt: string };
  readonly search: {
    readonly title: string;
    readonly label: string;
    readonly open: string;
    readonly empty: string;
    readonly termsTooShort: string;
  };
  readonly menu: {
    readonly title: string;
    readonly create: string;
    readonly fields: {
      readonly label: string;
      readonly path: string;
      readonly sort: string;
      readonly visibility: string;
    };
    readonly screensGroup: string;
    readonly linksGroup: string;
    readonly screens: Readonly<Record<string, string>>;
  };
  readonly form: {
    readonly addEntry: string;
    readonly translate: { readonly privacy: string };
    readonly suggest: { readonly emptyClosed: string };
    readonly busy: { readonly open: string; readonly legend: string; readonly blocks: string };
    readonly markdown: {
      readonly bar: string;
      readonly bold: string;
      readonly strike: string;
      readonly bullets: string;
      readonly link: string;
      readonly linkAddress: string;
      readonly linkApply: string;
      readonly colour: string;
      readonly colours: { readonly brand: string; readonly ocean: string };
    };
  };
  readonly awards: { readonly create: string; readonly fields: { readonly name: string } };
  readonly awardAssignments: {
    readonly create: string;
    readonly assign: string;
    readonly revoke: string;
    readonly fields: { readonly awardId: string };
  };
  readonly dashboard: { readonly edit: string };
  readonly list: {
    readonly file: string;
    readonly search: string;
    readonly pages: { readonly label: string; readonly previous: string; readonly next: string };
  };
  readonly calendar: {
    readonly title: string;
    readonly create: string;
    readonly projected: string;
    readonly fields: { readonly kind: string };
  };
  readonly calendarKinds: { readonly title: string };
  readonly admin: { readonly title: string };
  readonly links: {
    readonly title: string;
    readonly create: string;
    readonly fields: { readonly url: string };
  };
  readonly media: {
    readonly title: string;
    readonly upload: string;
    readonly fields: { readonly category: string };
    readonly options: { readonly category: { readonly Document: string; readonly Logo: string } };
    readonly picker: {
      readonly label: string;
      readonly search: string;
      readonly more: string;
      readonly noMatch: string;
      readonly upload: string;
      readonly dropHint: string;
      readonly anyCategory: string;
      readonly altToWrite: string;
    };
    readonly replace: { readonly action: string };
    readonly archive: { readonly notice: string; readonly restore: string };
  };
  readonly notFound: { readonly title: string };
  readonly news: { readonly title: string; readonly create: string };
  readonly documents: { readonly title: string };
  readonly categories: {
    readonly title: string;
    readonly create: string;
    readonly fields: { readonly key: string };
  };
  readonly content: {
    readonly title: string;
    readonly create: string;
    readonly slugPlaceholder: string;
    readonly fields: {
      readonly template: string;
      readonly slug: string;
      readonly title: string;
      readonly visibility: string;
      readonly pinned: string;
      readonly parentId: string;
    };
    readonly changes: { readonly first: string };
    readonly versions: { readonly title: string };
    readonly draftPreview: { readonly notice: string; readonly refresh: string };
    readonly claude: {
      readonly download: { readonly label: string; readonly hint: string };
    };
    readonly import: {
      readonly label: string;
      readonly refused: string;
      readonly conflict: string;
      readonly failed: string;
      readonly notFromInstructions: string;
      readonly draftChanged: string;
      readonly startedOver: string;
      readonly startedOverConfirm: string;
      readonly versionLine: string;
      readonly pending: { readonly pictureCount_one: string };
    };
    readonly settings: {
      readonly open: string;
      readonly title: string;
      readonly fields: { readonly stylePageId: string; readonly guidePageId: string };
      readonly none: string;
      readonly saved: string;
    };
    readonly guide: { readonly link: string; readonly hint: string };
    readonly review: {
      readonly title: string;
      readonly ready: string;
      readonly readyDialog: { readonly confirm: string };
      readonly note: string;
      readonly withdraw: string;
      readonly sections: string;
      readonly change: { readonly Changed: string; readonly Unchanged: string };
      readonly approve: string;
      readonly approveDialog: { readonly confirm: string };
      readonly menu: { readonly label: string; readonly parent: string; readonly top: string };
    };
    readonly address: {
      readonly label: string;
      readonly state: { readonly Free: string };
      readonly takenNew: string;
      readonly useSuggestion: string;
    };
    readonly options: {
      readonly parentId: { readonly none: string };
      readonly visibility: { readonly Public: string };
      readonly kind: { readonly Page: string; readonly Document: string };
      readonly source: { readonly Page: string; readonly Screen: string };
    };
    readonly view: { readonly label: string; readonly tree: string; readonly list: string };
    readonly tree: { readonly newHere: string };
    readonly section: {
      readonly fields: {
        readonly title: string;
        readonly key: string;
        readonly allowedBlocks: string;
        readonly padding: string;
      };
      readonly options: {
        readonly background: { readonly accent: string };
        readonly padding: { readonly none: string };
      };
      readonly howToDivide: string;
    };
    readonly editor: {
      readonly saveDraft: string;
      readonly addBand: { readonly start: string; readonly end: string };
      readonly tileWidth: { readonly label: string; readonly options: { readonly '6': string } };
      readonly align: {
        readonly label: string;
        readonly options: { readonly left: string; readonly center: string; readonly right: string };
      };
      readonly publish: string;
      readonly publishDialog: {
        readonly changelog: string;
        readonly confirm: string;
      };
      readonly page: string;
      readonly setKey: string;
      readonly addBlock: string;
      readonly addSection: string;
      readonly insertSection: string;
      readonly insertRow: string;
      readonly addRow: string;
      readonly sectionAbove: string;
      readonly sectionBelow: string;
      readonly rowAbove: string;
      readonly rowBelow: string;
      readonly components: string;
      readonly outline: string;
      readonly undo: string;
      readonly redo: string;
      readonly translateMissing: { readonly button: string; readonly confirm: string };
      readonly onThePage: string;
      readonly componentsHint: string;
      readonly searchComponents: string;
      readonly structure: string;
      readonly properties: string;
      readonly preview: string;
      readonly previewWidths: { readonly phone: string; readonly desktop: string };
      readonly previewLanguage: string;
      readonly openPreview: { readonly label: string; readonly notSaved: string };
      readonly panelWidth: { readonly palette: string; readonly properties: string };
      readonly autosave: {
        readonly title: string;
        readonly saved: string;
        readonly unsaved: string;
        readonly stopped: string;
      };
      readonly dropHere: string;
      readonly remove: string;
      readonly removeSection: string;
      readonly reorder: string;
      readonly template: {
        readonly differences: string;
        readonly added: string;
        readonly apply: { readonly added: string; readonly removed: string };
      };
    };
  };
  readonly templates: { readonly title: string; readonly create: string };
  readonly blocks: {
    readonly groups: {
      readonly content: string;
      readonly layout: string;
      readonly interactive: string;
      readonly structure: string;
      readonly data: string;
    };
    readonly subgroups: {
      readonly text: string;
      readonly media: string;
      readonly tables: string;
      readonly grids: string;
      readonly containers: string;
    };
    readonly networkStats: {
      // Spelled out rather than an index signature: a caption read from a record is
      // `string | undefined`, and a spec asserting on `undefined` is a spec asserting on nothing.
      readonly captions: { readonly divisionAtc: string; readonly divisionPilots: string };
    };
    readonly staffList: { readonly rosterNote: string };
    readonly stats: { readonly label: string };
    readonly bands: {
      readonly start: string;
      readonly end: string;
      readonly composing: { readonly start: string; readonly end: string };
    };
    readonly siteMap: { readonly empty: string };
    readonly myWork: {
      readonly sentBack: string;
      readonly titles: { readonly drafts: string };
      readonly empty: { readonly drafts: string };
    };
    readonly calendar: { readonly label: string; readonly fields: { readonly 'kinds.kind': string } };
    readonly accordion: { readonly label: string; readonly fields: { readonly numbered: string } };
    readonly buttonGroup: {
      readonly label: string;
      readonly fields: { readonly 'buttons.href': string; readonly 'buttons.label': string };
    };
    readonly cardGrid: { readonly label: string; readonly fields: { readonly 'cards.href': string } };
    readonly logoGrid: { readonly label: string; readonly fields: { readonly 'items.href': string } };
    readonly hero: { readonly label: string };
    readonly cta: { readonly label: string; readonly fields: { readonly href: string } };
    readonly heading: {
      readonly label: string;
      readonly fields: { readonly text: string; readonly level: string };
      readonly options: { readonly level: Readonly<Record<string, string>> };
    };
    readonly text: {
      readonly label: string;
      readonly about: string;
      readonly fields: { readonly markdown: string };
    };
    readonly image: {
      readonly label: string;
      readonly enlargeNamed: string;
      readonly fields: { readonly widthPercent: string };
    };
    readonly gallery: {
      readonly label: string;
      readonly previous: string;
      readonly next: string;
      readonly position: string;
    };
    readonly table: {
      readonly tools: { readonly paste: string };
      readonly grid: { readonly open: string; readonly title: string; readonly apply: string };
    };
    readonly callout: {
      readonly label: string;
      readonly fields: { readonly tone: string; readonly title: string; readonly text: string };
      readonly options: { readonly tone: Readonly<Record<string, string>> };
    };
    readonly frequencyTable: {
      readonly label: string;
      readonly fields: {
        readonly 'stations.callsign': string;
        readonly 'stations.name': string;
        readonly 'stations.frequency': string;
      };
      readonly columns: { readonly name: string };
    };
  };
  /** The words of the ATC positions, which name IVAO and so live in its own group (design of the editor, §5.8). */
  readonly atcPositions: {
    readonly pending: string;
    readonly realign: string;
    readonly drift: string;
    readonly change: string;
  };
  readonly connections: {
    readonly title: string;
    readonly run: string;
    readonly outcomes: { readonly Ok: string; readonly Failed: string };
    readonly errors: { readonly AccessDenied: string };
    readonly migrations: { readonly upToDate: string };
  };
}

/**
 * The words the system templates and the seeded pages are written with. They are what the template
 * picker shows, and — since M1 G8 — what a visitor actually reads on a page nobody has rewritten
 * yet, so a spec asserting on a seeded page reads them from here rather than retyping them.
 */
interface SeedStrings {
  readonly seed: {
    readonly templates: Readonly<
      Record<
        string,
        {
          readonly title: string;
          readonly hero?: { readonly heading: string };
          readonly welcome?: { readonly heading: string };
          /** The free section of a template, which is the one a page adds its own blocks to. */
          readonly body?: { readonly section: string };
        }
      >
    >;
    readonly pages: Readonly<
      Record<string, { readonly title: string; readonly intro?: { readonly heading: string } }>
    >;
    /**
     * The words of the calendar the seed gives every installation (M4, E1: the four of the events).
     * Spelled out for the reason the captions of `networkStats` are: a word read from a record is
     * `string | undefined`, and a spec asserting on `undefined` asserts on nothing.
     */
    readonly calendarKinds: {
      readonly rfe: string;
      readonly rfo: string;
      readonly mse: string;
      readonly onlineDay: string;
    };
  };
}

export const englishCommon = JSON.parse(
  readFileSync(fileURLToPath(new URL('../../locales/en/common.json', import.meta.url)), 'utf8'),
) as CommonStrings;

export const englishSeed = JSON.parse(
  readFileSync(fileURLToPath(new URL('../../locales/en/seed.json', import.meta.url)), 'utf8'),
) as SeedStrings;
