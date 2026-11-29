/* ══ iSlay Studios — seasonal promo schedule ══════════════════════════════
 *
 * One entry per promo. The engine (js/promos.js) picks the FIRST entry whose
 * window contains the current time, evaluated as wall-clock time in
 * America/Chicago — not the visitor's time zone, not UTC.
 *
 *   id      unique slug. Also the sessionStorage key for "intro already seen".
 *   alias   short name for the preview override: ?promo=<alias or id>
 *   start   'YYYY-MM-DDTHH:MM' Chicago time, inclusive.
 *   end     'YYYY-MM-DDTHH:MM' Chicago time, inclusive through that minute
 *           ('2026-11-15T23:59' = live until 11:59:59 PM, off at midnight).
 *   theme   optional. Adds class "theme-<name>" to <html> before first paint
 *           (CSS lives in index.html, search "THEME:"); a matching entry in
 *           THEMES in promos.js can add decorations (e.g. falling snow).
 *   banner  optional. Scrolling ticker across the top of the page. Leave it
 *           out and the banner strip is hidden (nav moves up to top:0).
 *   intro   optional. Overlay shown once per browser session on first load.
 *
 * Preview any state (works on any host; affects only the visitor whose URL
 * carries the param):
 *   ?promo=christmas | ?promo=none
 *   ?promo_now=2026-12-20T09:00   time-travel, Chicago wall-clock
 * A forced ?promo= always replays the intro, even if already seen.
 *
 * Elements anywhere in the page can carry data-show-until / data-show-from
 * (same date format) and are removed outside that window.
 */
window.ISLAY_PROMOS = [
  {
    id: 'christmas-2026',
    alias: 'christmas',
    start: '2026-11-28T00:00',
    end:   '2026-12-26T23:59',
    theme: 'christmas',
    banner: {
      ariaLabel: 'Merry Christmas from iSlay Studios',
      sep: '❄',
      pills: [
        { em: 'Merry Christmas from the iSlay Family', text: 'Get Fresh for the Holidays' },
        { em: 'Holiday Chairs Fill Fast', text: 'Book Your Christmas Look Today' }
      ]
    },
    intro: {
      variant: 'christmas',
      eyebrow: 'Merry Christmas',
      hero: 'Stay Fresh',
      title: 'From the iSlay Family to Yours',
      subtitle: 'Parties, photos, family time: show up looking your best. December books up fast, so lock in your holiday look now.',
      ctas: [
        { label: 'Book Your Holiday Look →', scrollTo: '#team', kind: 'primary' },
        { label: 'Call the Studio · (314) 227-5264', href: 'tel:+13142275264', kind: 'ghost' }
      ],
      note: { text: 'Walk-ins welcome with Jaaslycezz · (636) 673-4864', href: 'tel:+16366734864' },
      confetti: { glyphs: ['❄', '❅', '❆', '✦'], direction: 'fall' }
    }
  }
];
