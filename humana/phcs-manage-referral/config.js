/* Managing PHCS and Post Discharge referrals. PHCS: member Test1414 (Member Test14). Post Discharge (Part 3): member Test1515 (Member Test15). The module first submits a Personal Care referral for the member the same way
   the create module does (80 hours, answers as in the Humana UAT captures, Dec 2026), then reads it and keeps it up to date.
   Part 1: read the referral. Part 2: keep it up to date (note, view notes, encounter notes, documents, SDQ). Part 3: compare a Post Discharge referral.
   Status meanings reuse the validated Aetna glossary (PHCS wording still to be confirmed). The Encounter Notes and Documents windows match the
   PHCS and Post Discharge UAT captures.
   Lines identical to the Medicaid manage module reuse its recorded clips (pm_03, pm_08 to pm_11).
   `say` = narration script, `sub` = on-screen caption. */
(function () {
  var MID = 'Test1414', PROG = 'PHCS80', PDM = 'Test1515', PDP = 'PD44';
  var K = GuideKit({ member: MID, program: PROG, qty: 80, groups: [['pcNarr'], ['pcBathing', 'pcDressing', 'pcToileting', 'pcTransferring', 'pcMobility']] });
  var KD = GuideKit({ member: PDM, program: PDP, qty: 44, groups: [['pdNarr', 'pdDischarge'], ['pdBathing', 'pdDressing', 'pdToileting', 'pdTransferring', 'pdMobility']] });
  function refD(H) { return H.member(PDM).referrals.filter(function (r) { return r.program === PDP; })[0]; }
  /* the Post Discharge member's page, referral already submitted, optionally with the tile selected and the referral expanded */
  function freshD(H, tile, expand) {
    tidy(H);
    if (!refD(H)) KD.submit(H);
    if (!(S(H).route.name === 'member' && S(H).route.id === PDM)) H.openMember(PDM);
    var s = S(H);
    if (tile) H.selectTile(PDM, PDP); else { delete s.tile[PDM]; s.expanded = null; }
    s.expanded = tile && expand ? refD(H).id : null;
    s.encOpen = null;
    H.TM.render();
  }
  function S(H) { return H.TM.S; }
  function ref(H) { return H.member(MID).referrals.filter(function (r) { return r.program === PROG; })[0]; }
  function tidy(H) { H.TM.closeDialog(); H.qa('.menu').forEach(function (m) { m.remove(); }); }
  /* the member page for Test1414 with the referral already submitted; optional tile, optionally expanded */
  function fresh(H, tile, expand) {
    tidy(H);
    if (!ref(H)) K.submit(H);
    if (!(S(H).route.name === 'member' && S(H).route.id === MID)) H.openMember(MID);
    var s = S(H);
    if (tile) H.selectTile(MID, PROG); else { delete s.tile[MID]; s.expanded = null; }
    s.expanded = tile && expand ? ref(H).id : null;
    s.encOpen = null;
    H.TM.render();
  }
  function btnThenItem(btn, act) { return function (H, doc) { return doc.querySelector('.menu [data-act="' + act + '"]') || doc.querySelector(btn); }; }
  function btnTag(btnLabel, itemLabel) { return function (H) { return H.q('.menu') ? 'Select ' + itemLabel : 'Select ' + btnLabel; }; }
  function byText(sel, rx) { return function (H, doc) { return Array.prototype.slice.call(doc.querySelectorAll(sel)).filter(function (e) { return rx.test(e.textContent); })[0] || null; }; }
  function modalOpen(rx) { return function (H) { var l = H.q('#layer'); return !!(l && rx.test(l.textContent)); }; }

  var STATUS_CARD = '<span class="ct">What each status means</span><div class="gg">' + [
    ['Approved', 'The system recognizes the referral but it hasn\'t been assigned to a local provider yet.'],
    ['Accepted By Provider', 'The provider has accepted. Contact info can be shared with the member.'],
    ['Completed', 'All rate types have been invoiced and billed for the service.']
  ].map(function (r) { return '<div class="gi"><b>' + r[0] + '</b>' + r[1] + '</div>'; }).join('') + '</div>';

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html',
    logo: '../assets/img/bee-icon.png',
    finishHref: '../Begin-Training.html',
    scenarios: ['Read and update a PHCS referral'],

    cover: {
      badge: 'Benefits Hub',
      title: 'Managing PHCS and Post Discharge Referrals',
      sub: 'Once a referral is submitted, you can follow it from Benefits Hub: read its status and details, and add notes and documents. You will do this for a PHCS Personal Care referral, then compare it with a Post Discharge referral.',
      meta: [['~11 minutes', 'self-paced'], ['3 parts', 'read, update, compare']],
      au: 'pm_00_cover.mp3',
      say: 'After a referral is submitted, you\'ll want to follow it. In this module, you\'ll read the Personal Care referral from the last module, add a note, and look at the notes, documents, and service questions. Then you\'ll compare it with a Post Discharge referral. It\'s a training member, so nothing here is real.'
    },

    steps: [
      /* ---------------- Part 1: read a referral ---------------- */
      { id: 'tile', au: 'pm_01_tile.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the PHCS benefit',
        sub: 'This member\'s page is open. Select the <b>PHCS</b> tile.',
        say: 'We\'re back on the member\'s page. Click the PHCS tile.',
        enter: function (H) { fresh(H, false, false); },
        target: '.tile[title="PHCS"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, PROG); } },

      { id: 'auth', au: 'pm_02_auth.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Read the authorization',
        sub: 'The <b>Plan Allowance</b> is 80 hours. <b>Pending</b> is now 80.00 and <b>Remaining</b> is 0.00, because the referral below has the full 80 hours.',
        say: 'First, the authorization. The plan allowance is eighty hours. Pending is now eighty, and remaining is zero, because the referral below holds all of the hours.',
        enter: function (H) { fresh(H, true, false); },
        target: '.authrow', tag: 'Hours' },

      { id: 'expand', au: 'pm_03_expand.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the referral',
        sub: 'The row shows the <b>Received</b> date, <b>Status</b>, <b>Service</b>, <b>Provider</b>, and the number of <b>Notes</b> and <b>Encounters</b>. Select the <b>arrow</b> at the end of the row to expand the details.',
        say: 'The referral is listed under the authorization. To see everything about it, click the arrow at the end of its row.',
        enter: function (H) { fresh(H, true, false); },
        target: 'button[data-expand]', tag: 'Expand the referral',
        done: function (H) { return S(H).expanded === ref(H).id; } },

      { id: 'status', au: 'pm_04_status.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Understand the status',
        sub: 'The <b>Status</b> shows where the referral is. This one is <b>Approved</b>. The card shows what the statuses you will see most often mean.',
        say: 'The first thing to check on any referral is its status. This one is Approved. The card shows the statuses you\'ll see most often and what each one means, so take a moment to read it.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.exp .xl .chip'); }, tag: 'Status',
        callout: STATUS_CARD, calloutWidth: 720 },

      { id: 'details', au: 'pm_05_details.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Check the service details',
        sub: '<b>Service Details</b> shows the service, the <b>Service Provider</b>, the <b>Plan code/option</b>, the <b>Effective Period</b>, and the <b>Service Address</b>. The provider shows <b>N/A</b> until one is assigned. The address is the one the referral was created with, and it can\'t be edited.',
        say: 'Service details tells you what was ordered and who is fulfilling it. The service provider shows N-A until a provider is assigned. You\'ll also see the plan code and the effective period. The service address is the address the referral was created with, and as you learned, it can\'t be edited after the referral is created.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.exp .xl'); }, tag: 'Service details' },

      { id: 'summary', au: 'pm_06_summary.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Read the Encounter Summary and Key Dates',
        sub: '<b>Encounter Summary</b> shows hours: 80.00 <b>Allowed</b>, 0.00 <b>Used</b>, 80.00 <b>Remaining</b>. <b>Key Dates</b> shows when the referral was received. Accepted, assigned, and declined show <b>N/A</b> until they happen.',
        say: 'On the right, encounter summary shows hours. Eighty are allowed, none are used, and eighty remain. Key dates shows when the referral was received. Accepted, assigned, and declined show N-A until those things happen.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { var e = doc.querySelector('.exp .enc'); return e ? e.parentElement : null; }, tag: 'Hours and dates' },

      { id: 'encounters', au: 'pm_07_encounters.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Check the encounters',
        sub: 'The <b>Encounters</b> section lists each encounter on the referral. This referral has none yet: <b>No encounters found for this referral.</b>',
        say: 'At the bottom, encounters lists each one recorded on the referral. This one doesn\'t have any yet.',
        enter: function (H) { fresh(H, true, true); },
        target: byText('.exp div', /No encounters found/), tag: 'No encounters yet' },

      /* ---------------- Part 2: keep it up to date ---------------- */
      { id: 'note', au: 'pm_08_note.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'Add a note',
        sub: 'Select <b>Add</b>, then <b>Add Note</b>. Choose a <b>Note Type</b>, write your note, and select <b>Add Note</b>. <b>Adding a note does not alert The Helper Bees.</b> If something needs action, submit a Zendesk ticket.',
        say: 'Notes record what\'s happening on a referral. Click Add, then Add Note. Choose a note type, write your note, and click Add Note. One important thing: adding a note does not alert The Helper Bees. A note is a record, not a request. If something needs someone to act, submit a Zendesk ticket.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) {
          if (doc.querySelector('#saveNote')) { var ty = doc.querySelector('#noteType'), tx = doc.querySelector('#noteText'); return !ty.value ? ty : (!tx.value.trim() ? tx : doc.querySelector('#saveNote')); }
          return btnThenItem('.actbtn.add', 'note')(H, doc); },
        tag: function (H) {
          if (H.q('#saveNote')) { if (!H.q('#noteType').value) return 'Choose a note type'; return H.q('#noteText').value.trim() ? 'Select Add Note' : 'Write a note'; }
          return btnTag('Add', 'Add Note')(H); },
        done: function (H) { return ref(H).notes.length > 0; } },

      { id: 'viewnotes', au: 'pm_09_viewnotes.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'View the notes',
        sub: 'The <b>Notes</b> count is now 1. Select <b>View</b>, then <b>View Notes</b> to see each note\'s type, text, who created it, and when.',
        say: 'The notes count is now one. To read the notes on a referral, click View, then View Notes. Each note shows its type, the text, who created it, and when.',
        enter: function (H) { fresh(H, true, true); var r = ref(H); if (!r.notes.length) r.notes.push({ t: 'Training', ty: 'General', d: H.TM.CONFIG.today, by: 'Casey T' }); H.TM.render(); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="notes"]') || doc.querySelector('.actbtn.view'); },
        tag: function (H) { return H.q('.menu') ? 'Select View Notes' : 'Select View'; },
        done: modalOpen(/Referral Notes/) },

      { id: 'encnotes', au: 'pm_10_encnotes.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'View encounter notes',
        sub: 'Select <b>View</b>, then <b>View Encounter Notes</b>. These are notes tied to the encounters on the referral. This referral has none.',
        say: 'Encounter notes are separate from referral notes. They\'re tied to the encounters on the referral. Click View, then View Encounter Notes. This referral doesn\'t have any.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="encnotes"]') || doc.querySelector('.actbtn.view'); },
        tag: function (H) { return H.q('.menu') ? 'Select View Encounter Notes' : 'Select View'; },
        done: modalOpen(/Encounter Notes/) },

      { id: 'docs', au: 'pm_11_docs.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'View documents',
        sub: 'Select <b>View</b>, then <b>View Documents</b>. Documents attached to the referral are listed here, and <b>Upload Document</b> adds a new one. <b>Add Document</b> in the <b>Add</b> menu is another way to add one.',
        say: 'Documents work the same way. Click View, then View Documents to see what\'s attached to the referral. This one has nothing yet. The Upload Document button adds a new file, and Add Document in the Add menu is another way to get there.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="docs"]') || doc.querySelector('.actbtn.view'); },
        tag: function (H) { return H.q('.menu') ? 'Select View Documents' : 'Select View'; },
        done: modalOpen(/Referral Documents/) },

      { id: 'sdq', au: 'pm_12_sdq.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'See the answers submitted',
        sub: 'Select <b>View</b>, then <b>View SDQ</b> to see the <b>Service Detail Questions</b> answered when the referral was created: the <b>Referral Narrative</b> and the five Yes/No help questions.',
        say: 'One last tool. To see the answers that were submitted with the referral, click View, then View S-D-Q. S-D-Q stands for service detail questions. For Personal Care, that\'s the referral narrative, and the five yes or no questions about help with bathing, dressing, toileting, transferring, and walking or mobility.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="sdq"]') || doc.querySelector('.actbtn.view'); },
        tag: function (H) { return H.q('.menu') ? 'Select View SDQ' : 'Select View'; },
        done: modalOpen(/Service Detail Questions/) },

      /* ---------------- Part 3: compare a Post Discharge referral ---------------- */
      { id: 'pd-tile', au: 'pm_13_pd_tile.mp3', kicker: 'Part 3 · Compare a Post Discharge referral',
        h: 'Open the Post Discharge benefit',
        sub: 'Now compare a different benefit, for a different training member. Select the <b>Post Discharge</b> tile.',
        say: 'Now let\'s compare a different benefit, for a different training member. Click the Post Discharge tile.',
        enter: function (H) { freshD(H, false, false); },
        target: '.tile[title="Post Discharge"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[PDM] === H.authId(PDM, PDP); } },

      { id: 'pd-open', au: 'pm_14_pd_open.mp3', kicker: 'Part 3 · Compare a Post Discharge referral',
        h: 'Open the referral',
        sub: 'Select the <b>arrow</b> at the end of the row to expand the referral.',
        say: 'Open the referral the same way, with the arrow at the end of the row.',
        enter: function (H) { freshD(H, true, false); },
        target: 'button[data-expand]', tag: 'Expand the referral',
        done: function (H) { return S(H).expanded === refD(H).id; } },

      { id: 'pd-compare', au: 'pm_15_pd_compare.mp3', info: true, kicker: 'Part 3 · Compare a Post Discharge referral',
        h: 'Compare the details',
        sub: 'The layout is the same, with <b>Hours</b> in the Encounter Summary. The difference is the <b>Effective Period</b>: a Post Discharge referral expires 60 days from the discharge date, instead of at the end of the plan year.',
        say: 'The layout is the same, with hours in the encounter summary. The difference is the effective period. A Post Discharge referral expires sixty days from the discharge date, so its end date is much sooner than a PHCS referral\'s.',
        enter: function (H) { freshD(H, true, true); },
        target: byText('.exp .xl > div', /Effective Period/), tag: 'Expires sooner' },

      { id: 'pd-sdq', au: 'pm_16_pd_sdq.mp3', kicker: 'Part 3 · Compare a Post Discharge referral',
        h: 'See the discharge date',
        sub: 'Select <b>View</b>, then <b>View SDQ</b>. The service questions for Post Discharge include the <b>discharge date</b>, the <b>Referral Narrative</b>, and the five help questions.',
        say: 'One more difference is in the service questions. Click View, then View S-D-Q. For Post Discharge, the answers include the discharge date, along with the referral narrative and the five help questions.',
        enter: function (H) { freshD(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="sdq"]') || doc.querySelector('.actbtn.view'); },
        tag: function (H) { return H.q('.menu') ? 'Select View SDQ' : 'Select View'; },
        done: modalOpen(/Service Detail Questions/) }
    ],

    outro: {
      eyebrow: 'All set',
      title: 'You can manage PHCS and Post Discharge referrals.',
      sub: 'You read a Personal Care referral, added a note, looked at notes, documents, and service questions, and compared a Post Discharge referral. Next, what to do when something can\'t be solved inside Benefits Hub.',
      links: [{ href: '../library.html', label: 'Resource library' }],
      au: 'pm_17_outro.mp3',
      say: 'You can now read a PHCS or Post Discharge referral, add notes, and find its documents and service questions. The resource library is linked here. Next, what to do when something can\'t be solved inside Benefits Hub.'
    }
  };
})();
