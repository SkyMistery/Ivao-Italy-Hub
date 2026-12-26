import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';

import type { Bootstrap } from '../../shared/api/bootstrap';

import { staffDestinations } from './staffDestinations';

/**
 * Two departments are told apart by their mark, and the mark is the code.
 *
 * ⚠️ They were not. All nine carried the same `ShieldCheck`, so the back office drew nine identical
 * shields and only the words beside them said which was which — an icon that carries no information
 * is an icon that costs a reader time. Decided after the demo of M1: no icon for a department, the
 * code is the sign (`decisions/2026-09-07-dopo-la-demo.md`).
 *
 * The test mounts what the sidebar mounts rather than comparing two component references, because
 * "these are different" is not the property that matters: what matters is that the code is what
 * ends up on screen.
 */

const bootstrap = {
  user: {
    vid: 704798,
    firstName: 'Test',
    lastName: 'User',
    positions: [],
    isStaff: true,
    isSuperadmin: false,
    hasAllDepartments: false,
    locale: 'en',
    departments: ['WD', 'ED'],
    firs: [],
    tokenAudiences: [],
  },
  permissions: [],
  division: {
    code: 'XX',
    name: { en: 'IVAO Example' },
    locales: ['en'],
    defaultLocale: 'en',
    timezone: 'UTC',
    dateFormat: 'dd/mm/yyyy',
    logoUrl: null,
    faviconUrl: null,
    firStaffScope: 'all',
    siteDepartment: 'WD',
    contentApproval: ['Page'],
    tagline: {},
    builtBy: [],
  },
  modules: [],
  navigation: { public: [], footer: [], staff: [] },
  registries: { blocks: [], permissions: [], screens: [] },
  calendarKinds: [],
  translation: false,
  version: '0.0.0-test',
  commit: null,
} satisfies Bootstrap;

test('a department is marked by its own code and not by an icon every one of them shares', () => {
  const groups = staffDestinations(bootstrap, (key) => key);

  // By the code, which is what the square draws; the heading beside it says the department's name
  // since 11 September 2026.
  const departments = groups.filter((group) => ['WD', 'ED'].includes(group.code ?? ''));
  expect(departments).toHaveLength(2);

  for (const group of departments) {
    const { unmount } = render(<group.Icon />);
    expect(screen.getByText(group.code!)).toBeInTheDocument();
    expect(group.title).toBe(`departments.${group.code}`);
    unmount();
  }
});

test('the content of every department is one group, and a department opens the same screens filtered', () => {
  // Note 2026-09-13-contenuti-centralizzati: one screen per object, not one per department. The
  // first group opens them on every department; under a department they carry its code.
  const groups = staffDestinations(
    {
      ...bootstrap,
      permissions: [
        { name: 'Content.View', department: 'ED', resourceScope: null, fir: null, fromOutside: false },
        { name: 'Content.View', department: 'WD', resourceScope: null, fir: null, fromOutside: false },
        {
          name: 'Content.ManageTemplates',
          department: 'WD',
          resourceScope: null,
          fir: null,
          fromOutside: false,
        },
        { name: 'Links.View', department: 'ED', resourceScope: null, fir: null, fromOutside: false },
        { name: 'Media.View', department: 'ED', resourceScope: null, fir: null, fromOutside: false },
      ],
    },
    (key) => key,
  );

  const content = groups.find((group) => group.title === 'backOffice.content');
  expect(content?.items.map((item) => item.href)).toEqual([
    '/staff/content?kind=Page',
    '/staff/content?kind=News',
    '/staff/content?kind=Document',
    '/staff/content?kind=Template',
    '/staff/links',
    '/staff/media',
  ]);

  const events = groups.find((group) => group.code === 'ED');
  const hrefs = events?.items.map((item) => item.href) ?? [];
  expect(hrefs).toContain('/staff/content?kind=News&department=ED');
  expect(hrefs).toContain('/staff/links?department=ED');
  // Templates only where they may be changed: Web yes, Events no.
  expect(hrefs).not.toContain('/staff/content?kind=Template&department=ED');
  expect(groups.find((group) => group.code === 'WD')?.items.map((item) => item.href)).toContain(
    '/staff/content?kind=Template&department=WD',
  );
  // Nothing of the old addresses is left.
  expect(hrefs.some((href) => /\/staff\/ed\/(content|news|documents|templates|links|media)/.test(href))).toBe(
    false,
  );
});

test('somebody who works in one department is not offered the same entries twice', () => {
  const groups = staffDestinations(
    {
      ...bootstrap,
      user: { ...bootstrap.user, departments: ['ED'] },
      permissions: [
        { name: 'Content.View', department: 'ED', resourceScope: null, fir: null, fromOutside: false },
      ],
    },
    (key) => key,
  );

  expect(groups.find((group) => group.title === 'backOffice.content')).toBeUndefined();
  expect(groups.find((group) => group.code === 'ED')?.items.map((item) => item.href)).toContain(
    '/staff/content?kind=Page&department=ED',
  );
});

test('the pages waiting for approval are offered to whoever may approve them, and to nobody else', () => {
  // G19: once, at the top of the content of every department, and only while the division
  // publishes some kind by approval.
  const permissions = [
    { name: 'Content.View', department: 'ED', resourceScope: null, fir: null, fromOutside: false },
    { name: 'Content.View', department: 'WD', resourceScope: null, fir: null, fromOutside: false },
  ];
  const toApprove = (value: Bootstrap) =>
    staffDestinations(value, (key) => key)
      .flatMap((group) => group.items)
      .filter((item) => item.href.includes('status=Ready'))
      .map((item) => item.href);

  expect(toApprove({ ...bootstrap, permissions })).toEqual([]);

  const approver = {
    ...bootstrap,
    permissions: [
      ...permissions,
      { name: 'Content.Approve', department: null, resourceScope: null, fir: null, fromOutside: false },
    ],
  };
  expect(toApprove(approver)).toEqual(['/staff/content?kind=Page&status=Ready']);

  expect(toApprove({ ...approver, division: { ...approver.division, contentApproval: [] } })).toEqual([]);
});

test('each module is a section of its own, between the content and the departments', () => {
  // M2, note 2026-09-13-moduli-non-subordinati-ai-dipartimenti 3.1: events, tours and training are
  // areas of their own, not pieces of a department, and the back office says so.
  const groups = staffDestinations(
    {
      ...bootstrap,
      permissions: [
        { name: 'Content.View', department: 'ED', resourceScope: null, fir: null, fromOutside: false },
      ],
      navigation: {
        ...bootstrap.navigation,
        staff: [
          { key: 'nav.staff', path: '/staff', label: null, icon: null, children: [] },
          {
            key: 'events.nav.list',
            path: '/staff/events',
            label: null,
            icon: null,
            children: [],
            module: 'events',
          },
          {
            key: 'tours.nav.list',
            path: '/staff/tours',
            label: null,
            icon: null,
            children: [],
            module: 'tours',
          },
          {
            key: 'events.nav.bookings',
            path: '/staff/events/bookings',
            label: null,
            icon: null,
            children: [],
            module: 'events',
          },
        ],
      },
    },
    (key) => key,
  );

  const titles = groups.map((group) => group.title);
  expect(titles.indexOf('events:nav.section')).toBeGreaterThan(titles.indexOf('backOffice.content'));
  expect(titles.indexOf('events:nav.section')).toBeLessThan(titles.indexOf('departments.WD'));
  expect(titles.indexOf('tours:nav.section')).toBeLessThan(titles.indexOf('departments.WD'));

  const events = groups.find((group) => group.title === 'events:nav.section');
  expect(events?.items.map((item) => item.href)).toEqual(['/staff/events', '/staff/events/bookings']);
});

test('a department offers its calendar, collections and messages only to whoever may read them there (#389)', () => {
  const hrefsOf = (permissions: Bootstrap['permissions']) =>
    staffDestinations(
      {
        ...bootstrap,
        user: { ...bootstrap.user, departments: ['TD'] },
        permissions,
      },
      (key) => key,
    )
      .find((group) => group.code === 'TD')
      ?.items.map((item) => item.href);

  // A trainer: the training's permissions and nothing of these three. The department's home stays, nothing else.
  expect(
    hrefsOf([
      { name: 'Training.View', department: 'TD', resourceScope: null, fir: null, fromOutside: false },
      { name: 'Training.Conduct', department: 'TD', resourceScope: null, fir: null, fromOutside: false },
    ]),
  ).toEqual(['/staff/td']);

  // Each entry follows the permission its screen is behind, on this department.
  expect(
    hrefsOf([
      { name: 'Calendar.View', department: 'TD', resourceScope: null, fir: null, fromOutside: false },
    ]),
  ).toEqual(['/staff/td', '/staff/td/calendar']);
  expect(
    hrefsOf([
      { name: 'Contacts.View', department: 'TD', resourceScope: null, fir: null, fromOutside: false },
    ]),
  ).toEqual(['/staff/td', '/staff/td/contacts']);
  expect(
    hrefsOf([{ name: 'Content.View', department: 'TD', resourceScope: null, fir: null, fromOutside: false }]),
  ).toContain('/staff/td/categories');

  // The permission on another department opens nothing here; one on every department (`null`) does.
  expect(
    hrefsOf([
      { name: 'Calendar.View', department: 'ED', resourceScope: null, fir: null, fromOutside: false },
    ]),
  ).toEqual(['/staff/td']);
  expect(
    hrefsOf([
      { name: 'Calendar.View', department: null, resourceScope: null, fir: null, fromOutside: false },
    ]),
  ).toContain('/staff/td/calendar');
});
