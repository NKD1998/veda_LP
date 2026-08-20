/* ─────────────────────────────────────────────────────────────
   VEDA · single source of truth for project facts
   Stable Evershine Builders Pvt. Ltd.

   HOW TO USE
   Replace any `null` with the approved value and save.
   Every `[TBC]` on the page is driven from this file — nothing
   else needs to be touched. Leave a value as `null` and the page
   keeps showing its [TBC] placeholder.

   Strings only. No markup.
   ───────────────────────────────────────────────────────────── */

export const veda = {
  /* ── Identity ───────────────────────────────────────────── */
  project: 'Veda',
  developer: 'Stable Evershine',
  developerLegal: 'Stable Evershine Builders Pvt. Ltd.',

  /* ── Address & approvals ────────────────────────────────── */
  location: null,          // e.g. 'Andheri West, Mumbai'
  locationShort: null,     // e.g. 'Andheri West'
  addressFull: null,       // sales gallery address
  rera: null,              // e.g. 'P51800012345'
  reraAuthority: 'MahaRERA',

  /* ── Project scale ──────────────────────────────────────── */
  configurations: null,    // e.g. '2 & 3 bed residences'
  storeys: null,           // e.g. '18 storeys'
  landArea: null,          // e.g. '1.4 acres'
  possession: null,        // e.g. 'December 2028'
  pricing: 'On request',

  /* ── Contact ────────────────────────────────────────────── */
  salesPhone: null,        // display, e.g. '+91 98200 00000'
  salesPhoneHref: null,    // dial, e.g. '+919820000000'
  whatsapp: null,          // digits only, e.g. '919820000000'
  brochureUrl: null,       // link to the approved PDF

  /* ── Location · chapter 07 ──────────────────────────────────
     Order is fixed. Replace `label` with the approved
     destination name and `value` with the approved distance.  */
  distances: [
    { label: 'Business district',    value: null },
    { label: 'Metro station',        value: null },
    { label: 'International airport',value: null },
    { label: 'Schools',              value: null },
    { label: 'Hospital',             value: null },
    { label: 'Retail & dining',      value: null }
  ],

  /* ── Residences · chapter 04 ────────────────────────────────
     `image` = approved plan render in /uploads.
     Leave `image: null` and the plan shows the editorial
     [PLAN ASSET REQUIRED] frame instead of a fabricated plan.  */
  plans: [
    { label: 'Plan 01', config: null, carpet: null, image: 'img/veda-floorplan.jpg' },
    { label: 'Plan 02', config: null, carpet: null, image: null },
    { label: 'Plan 03', config: null, carpet: null, image: null }
  ],

  /* ── Assets still to be supplied ────────────────────────────
     Documented here so the gap is tracked, not invented.       */
  pendingAssets: [
    'Monochrome Stable Evershine logo (SVG) — for navigation & footer',
    'Floor-plan renders for Plan 02 and Plan 03',
    'Masterplan / site plan drawing',
    'Bathroom and entrance-lobby renders',
    'Developer track record & completed-project imagery'
  ]
};

export default veda;
