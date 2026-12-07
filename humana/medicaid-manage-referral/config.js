/* Managing a Medicaid Referral. Member TESTIS333 (Member Test3), who has a Completed Meals referral (2382) and a Completed
   Fall Prevention Kit referral (1352 encounter / ref 2380), as seeded in the mock from the Humana UAT captures (Dec 2026).
   Part 1: read a Meals referral. Part 2: keep it up to date (note, view notes, encounter notes, documents, SDQ). Part 3: the Fall Kit.
   Status meanings reuse the validated Aetna glossary for Approved, Accepted By Provider and Completed (Medicaid wording still to be confirmed).
   `say` = narration script, `sub` = on-screen caption. */
(function () {
  var MID = 'TESTIS333', MEALS = 'MEALS_MI', FALL = 'FALL_MI';
  var K = GuideKit({ member: MID, program: MEALS, qty: 252, groups: [] });
  function S(H) { return H.TM.S; }
  function ref(H, prog) { return H.member(MID).referrals.filter(function (r) { return r.program === prog; })[0]; }
  function tidy(H) { H.TM.closeDialog(); H.qa('.menu').forEach(function (m) { m.remove(); }); }
  /* member page for TESTIS333, optional tile, optionally expanded, optionally with the encounter's service tasks open */
  function fresh(H, prog, expand, enc) {
    tidy(H);
    if (!(S(H).route.name === 'member' && S(H).route.id === MID)) { H.TM.reset(); H.openMember(MID); }
    var s = S(H);
    if (prog) H.selectTile(MID, prog); else { delete s.tile[MID]; s.expanded = null; }
    var r = prog ? ref(H, prog) : null;
    s.expanded = expand && r ? r.id : null;
    s.encOpen = enc && r ? r.enc.id : null;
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
    scenarios: ['Read and update a Meals referral', 'Compare it with a Fall Prevention Kit referral'],

    cover: {
      badge: 'Benefits Hub',
      title: 'Managing a Medicaid Referral',
      sub: 'Once a referral is submitted, you can follow it from Benefits Hub: read its status and details, see what the provider has recorded, and add notes and documents. You will do this for a Meals referral, then compare it with a Fall Prevention Kit referral.',
      meta: [['~12 minutes', 'self-paced'], ['3 parts', 'read, update, compare']],
      au: 'mm_00_cover.mp3',
      say: 'After a referral is submitted, you\'ll want to follow it. In this module, you\'ll read a Meals referral, see what the provider has recorded, add a note, and look at the documents and service questions. Then you\'ll compare it with a Fall Prevention Kit referral. It\'s a training member, so nothing here is real.'
    },

    steps: [
      /* ---------------- Part 1: read a referral ---------------- */
      { id: 'tile', au: 'mm_01_tile.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the Medicaid Meals benefit',
        sub: 'This member\'s page is open. Select the <b>Medicaid Meals</b> tile.',
        say: 'We\'re on the member\'s page. Click the Medicaid Meals tile.',
        enter: function (H) { fresh(H, null, false, false); },
        target: '.tile[title="Medicaid Meals"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, MEALS); } },

      { id: 'auth', au: 'mm_02_auth.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Read the authorization',
        sub: 'This member\'s <b>Plan Allowance</b> is 252 points, and all 252 are <b>Used</b>. <b>Pending</b> and <b>Remaining</b> are 0, because the one referral below is complete.',
        say: 'First, the authorization. The plan allowance is two hundred fifty-two points, and all two hundred fifty-two are used. Pending and remaining are both zero, because the one referral below has been completed.',
        enter: function (H) { fresh(H, MEALS, false, false); },
        target: '.authrow', tag: 'Points' },

      { id: 'expand', au: 'mm_03_expand.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the referral',
        sub: 'The row shows the <b>Received</b> date, <b>Status</b>, <b>Service</b>, <b>Provider</b>, and the number of <b>Notes</b> and <b>Encounters</b>. Select the <b>arrow</b> at the end of the row to expand the details.',
        say: 'The referral is listed under the authorization. To see everything about it, click the arrow at the end of its row.',
        enter: function (H) { fresh(H, MEALS, false, false); },
        target: 'button[data-expand]', tag: 'Expand the referral',
        done: function (H) { return S(H).expanded === ref(H, MEALS).id; } },

      { id: 'status', au: 'mm_04_status.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Understand the status',
        sub: 'The <b>Status</b> shows where the referral is. This one is <b>Completed</b>. The card shows what the statuses you will see most often mean.',
        say: 'The first thing to check on any referral is its status. This one is Completed. The card shows the statuses you\'ll see most often and what each one means, so take a moment to read it.',
        enter: function (H) { fresh(H, MEALS, true, false); },
        target: function (H, doc) { return doc.querySelector('.exp .xl .chip'); }, tag: 'Status',
        callout: STATUS_CARD, calloutWidth: 720 },

      { id: 'details', au: 'mm_05_details.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Check the service details',
        sub: '<b>Service Details</b> shows the service, the <b>Service Provider</b> and its ID, the <b>Plan code/option</b>, the <b>Effective Period</b>, and the <b>Service Address</b>. The address is the one the referral was created with, and it can\'t be edited.',
        say: 'Service details tells you what was ordered and who is fulfilling it: the service, the provider and the provider I-D, the plan code, and the effective period. The service address is the address the referral was created with, and as you learned, it can\'t be edited after the referral is created.',
        enter: function (H) { fresh(H, MEALS, true, false); },
        target: function (H, doc) { return doc.querySelector('.exp .xl'); }, tag: 'Service details' },

      { id: 'summary', au: 'mm_06_summary.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Read the Encounter Summary and Key Dates',
        sub: '<b>Encounter Summary</b> counts encounters: 1 <b>Allowed</b>, 1 <b>Used</b>, 0 <b>Remaining</b>. <b>Key Dates</b> shows when the referral was received, accepted, and assigned.',
        say: 'On the right, encounter summary counts encounters, not points. Here, one is allowed, one is used, and none remain. Key dates shows when the referral was received, accepted, and assigned.',
        enter: function (H) { fresh(H, MEALS, true, false); },
        target: function (H, doc) { var e = doc.querySelector('.exp .enc'); return e ? e.parentElement : null; }, tag: 'Encounters and dates' },

      { id: 'encounter', au: 'mm_07_encounter.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the encounter',
        sub: 'The <b>Encounters</b> table lists each encounter with its status, date, and rendering provider. Select the encounter row to see its <b>Service Tasks</b>.',
        say: 'At the bottom, encounters lists each one with its status, date, and the provider who rendered the service. Click the encounter to open its service tasks.',
        enter: function (H) { fresh(H, MEALS, true, false); },
        target: 'tr[data-enc]', tag: 'Open the encounter',
        done: function (H) { return !!S(H).encOpen; } },

      { id: 'tasks', au: 'mm_08_tasks.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Read the service tasks',
        sub: '<b>Service Tasks</b> are the steps recorded for this encounter, such as <b>Delivery Status</b>, <b>Ship Date</b>, <b>Delivery Date</b>, <b>Tracking Number</b>, and <b>Carrier</b>. A check mark means the task is complete, and <b>Required</b> marks the ones that must be done.',
        say: 'Service tasks are the steps recorded for the encounter. For a meal delivery, you\'ll see things like delivery status, ship date, delivery date, the tracking number, and the carrier. A check mark means the task is complete, and the required tag shows which tasks must be done. This is where you look when someone asks where a delivery is.',
        enter: function (H) { fresh(H, MEALS, true, true); },
        target: '.tasks', tag: 'Service tasks' },

      /* ---------------- Part 2: keep it up to date ---------------- */
      { id: 'note', au: 'mm_09_note.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'Add a note',
        sub: 'Select <b>Add</b>, then <b>Add Note</b>. Choose a <b>Note Type</b>, write your note, and select <b>Add Note</b>. <b>Adding a note does not alert The Helper Bees.</b> If something needs action, submit a Zendesk ticket.',
        say: 'Notes record what\'s happening on a referral. Click Add, then Add Note. Choose a note type, write your note, and click Add Note. One important thing: adding a note does not alert The Helper Bees. A note is a record, not a request. If something needs someone to act, submit a Zendesk ticket.',
        enter: function (H) { fresh(H, MEALS, true, false); },
        target: function (H, doc) {
          if (doc.querySelector('#saveNote')) { var ty = doc.querySelector('#noteType'), tx = doc.querySelector('#noteText'); return !ty.value ? ty : (!tx.value.trim() ? tx : doc.querySelector('#saveNote')); }
          return btnThenItem('.actbtn.add', 'note')(H, doc); },
        tag: function (H) {
          if (H.q('#saveNote')) { if (!H.q('#noteType').value) return 'Choose a note type'; return H.q('#noteText').value.trim() ? 'Select Add Note' : 'Write a note'; }
          return btnTag('Add', 'Add Note')(H); },
        done: function (H) { return ref(H, MEALS).notes.length > 0; } },

      { id: 'viewnotes', au: 'mm_10_viewnotes.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'View the notes',
        sub: 'The <b>Notes</b> count is now 1. Select <b>View</b>, then <b>View Notes</b> to see each note\'s type, text, who created it, and when.',
        say: 'The notes count is now one. To read the notes on a referral, click View, then View Notes. Each note shows its type, the text, who created it, and when.',
        enter: function (H) { fresh(H, MEALS, true, false); var r = ref(H, MEALS); if (!r.notes.length) r.notes.push({ t: 'Training', ty: 'General', d: H.TM.CONFIG.today, by: 'Casey T' }); H.TM.render(); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="notes"]') || doc.querySelector('.actbtn.view'); },
        tag: function (H) { return H.q('.menu') ? 'Select View Notes' : 'Select View'; },
        done: modalOpen(/Referral Notes/) },

      { id: 'encnotes', au: 'mm_11_encnotes.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'View encounter notes',
        sub: 'Select <b>View</b>, then <b>View Encounter Notes</b>. These are notes tied to the encounters on the referral. This referral has none.',
        say: 'Encounter notes are separate from referral notes. They\'re tied to the encounters on the referral. Click View, then View Encounter Notes. This referral doesn\'t have any.',
        enter: function (H) { fresh(H, MEALS, true, false); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="encnotes"]') || doc.querySelector('.actbtn.view'); },
        tag: function (H) { return H.q('.menu') ? 'Select View Encounter Notes' : 'Select View'; },
        done: modalOpen(/Encounter Notes/) },

      { id: 'docs', au: 'mm_12_docs.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'View documents',
        sub: 'Select <b>View</b>, then <b>View Documents</b>. Documents attached to the referral are listed here, and <b>Upload Document</b> adds a new one. <b>Add Document</b> in the <b>Add</b> menu is another way to add one.',
        say: 'Documents work the same way. Click View, then View Documents to see what\'s attached to the referral. This one has nothing yet. The Upload Document button adds a new file, and Add Document in the Add menu is another way to get there.',
        enter: function (H) { fresh(H, MEALS, true, false); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="docs"]') || doc.querySelector('.actbtn.view'); },
        tag: function (H) { return H.q('.menu') ? 'Select View Documents' : 'Select View'; },
        done: modalOpen(/Referral Documents/) },

      { id: 'sdq', au: 'mm_13_sdq.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'See the answers submitted',
        sub: 'Select <b>View</b>, then <b>View SDQ</b> to see the <b>Service Detail Questions</b> answered when the referral was created, such as the dietary meal type and allergens.',
        say: 'One last tool. To see the answers that were submitted with the referral, click View, then View S-D-Q. S-D-Q stands for service detail questions. For meals, that\'s the dietary meal type, the allergens, and any special delivery instructions.',
        enter: function (H) { fresh(H, MEALS, true, false); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="sdq"]') || doc.querySelector('.actbtn.view'); },
        tag: function (H) { return H.q('.menu') ? 'Select View SDQ' : 'Select View'; },
        done: modalOpen(/Service Detail Questions/) },

      /* ---------------- Part 3: compare with the Fall Prevention Kit ---------------- */
      { id: 'fk-tile', au: 'mm_14_fk_tile.mp3', kicker: 'Part 3 · Compare a Fall Prevention Kit',
        h: 'Open the Fall Prevention Kit benefit',
        sub: 'Now compare a different service. Select the <b>Fall Prevention Kit</b> tile.',
        say: 'Now let\'s compare a different service. Click the Fall Prevention Kit tile.',
        enter: function (H) { fresh(H, null, false, false); },
        target: '.tile[title="Fall Prevention Kit"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, FALL); } },

      { id: 'fk-open', au: 'mm_15_fk_open.mp3', kicker: 'Part 3 · Compare a Fall Prevention Kit',
        h: 'Open the referral',
        sub: 'Select the <b>arrow</b> at the end of the row to expand the referral.',
        say: 'Open the referral the same way, with the arrow at the end of the row.',
        enter: function (H) { fresh(H, FALL, false, false); },
        target: 'button[data-expand]', tag: 'Expand the referral',
        done: function (H) { return S(H).expanded === ref(H, FALL).id; } },

      { id: 'fk-compare', au: 'mm_16_fk_compare.mp3', info: true, kicker: 'Part 3 · Compare a Fall Prevention Kit',
        h: 'Compare the details',
        sub: 'The layout is the same, but the <b>Service Tasks</b> are different: <b>Order Placed</b> and <b>Tracking</b>. Each service has its own tasks, so read them for the service you are checking.',
        say: 'The layout is the same, but look at the service tasks. For a Fall Prevention Kit, the tasks are order placed and tracking. Each service has its own tasks, so always read the ones for the service you\'re checking.',
        enter: function (H) { fresh(H, FALL, true, true); },
        target: '.tasks', tag: 'Different tasks' }
    ],

    outro: {
      eyebrow: 'All set',
      title: 'You can manage a Medicaid referral.',
      sub: 'You read a Meals referral and its service tasks, added a note, looked at notes, documents, and service questions, and compared a Fall Prevention Kit referral. Next, what to do when something can\'t be solved inside Benefits Hub.',
      links: [{ href: '../library.html', label: 'Resource library' }],
      au: 'mm_17_outro.mp3',
      say: 'You can now read a Medicaid referral, check its service tasks, add notes, and find its documents and service questions. The resource library is linked here. Next, what to do when something can\'t be solved inside Benefits Hub.'
    }
  };
})();
