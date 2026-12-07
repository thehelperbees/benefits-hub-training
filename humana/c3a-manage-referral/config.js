/* Managing C3A referrals. Member Test999 (Member Test9) has two seeded training referrals: #2385 Urinal (Completed, with one encounter and its service tasks)
   and #2384 Incontinence underwear for women (Expired). Nothing is submitted in this module.
   Part 1: read the referral. Part 2: keep it up to date (note, view notes, encounter notes, documents). Part 3: spot an expired referral.
   Status meanings reuse the validated Aetna glossary; the Expired meaning is confirmed by the SME.
   `say` = narration script, `sub` = on-screen caption. */
(function () {
  var MID = 'Test999', PROG = 'C3A500', REF = 2385, EXP = 2384;
  var K = GuideKit({ member: MID, program: PROG, qty: 1, groups: [] });
  function S(H) { return H.TM.S; }
  function ref(H) { return H.member(MID).referrals.filter(function (r) { return r.id === REF; })[0]; }
  function tidy(H) { H.TM.closeDialog(); H.qa('.menu').forEach(function (m) { m.remove(); }); }
  /* the member page for Test1414 with the referral already submitted; optional tile, optionally expanded */
  function fresh(H, tile, expand) {
    tidy(H);
    if (!(S(H).route.name === 'member' && S(H).route.id === MID)) H.openMember(MID);
    var s = S(H);
    if (tile) H.selectTile(MID, PROG); else { delete s.tile[MID]; s.expanded = null; }
    s.expanded = tile && expand ? REF : null;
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
    ['Completed', 'All rate types have been invoiced and billed for the service.'],
    ['Expired', 'The referral reached the end of its effective period without being completed.']
  ].map(function (r) { return '<div class="gi"><b>' + r[0] + '</b>' + r[1] + '</div>'; }).join('') + '</div>';

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html',
    logo: '../assets/img/bee-icon.png',
    finishHref: '../Begin-Training.html',
    scenarios: ['Read and update a C3A referral'],

    cover: {
      badge: 'Benefits Hub',
      title: 'Managing C3A Referrals',
      sub: 'Once a referral is submitted, you can follow it from Benefits Hub: read its status, details, and encounter, and add notes and documents. You will work with two training referrals for a C3A member.',
      meta: [['~9 minutes', 'self-paced'], ['3 parts', 'read, update, expired']],
      au: 'cm_00_cover.mp3',
      say: 'After a referral is submitted, you\'ll want to follow it. In this module, you\'ll read a completed C3A referral, including its encounter and service tasks, add a note, and look at the notes and documents. Then you\'ll look at an expired referral. It\'s a training member, so nothing here is real.'
    },

    steps: [
      { id: 'tile', au: 'cm_01_tile.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the C3A benefit',
        sub: 'This member\'s page is open. Select the <b>C3A</b> tile.',
        say: 'We\'re back on the member\'s page. Click the C3A tile.',
        enter: function (H) { fresh(H, false, false); },
        target: '.tile[title="C3A"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, PROG); } },

      { id: 'auth', au: 'cm_02_auth.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Read the authorization',
        sub: 'The <b>Plan Allowance</b> is 500.00 points. <b>Used</b> shows the points already spent on referrals, and <b>Remaining</b> is what is left for new ones.',
        say: 'First, the authorization. The plan allowance is five hundred points. Used shows the points already spent on referrals, and remaining is what\'s left for new ones.',
        enter: function (H) { fresh(H, true, false); },
        target: '.authrow', tag: 'Points' },

      { id: 'expand', au: 'cm_03_expand.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the referral',
        sub: 'The table lists each referral with its <b>Received</b> date, <b>Status</b>, <b>Service</b>, <b>Provider</b>, and the number of <b>Notes</b> and <b>Encounters</b>. Select the <b>arrow</b> at the end of the first row, <b>Incontinence underwear for men</b>, to expand the details.',
        say: 'The referrals are listed under the authorization. This member has two training referrals. To see everything about the incontinence underwear referral, click the arrow at the end of its row.',
        enter: function (H) { fresh(H, true, false); },
        target: function (H, doc) { return doc.querySelector('tr[data-expand="' + REF + '"] button[data-expand]') || doc.querySelector('button[data-expand]'); }, tag: 'Expand the referral',
        done: function (H) { return S(H).expanded === REF; } },

      { id: 'status', au: 'cm_04_status.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Understand the status',
        sub: 'The <b>Status</b> shows where the referral is. This one is <b>Completed</b>. The card shows what the statuses you will see most often mean.',
        say: 'The first thing to check on any referral is its status. This one is Completed. The card shows the statuses you\'ll see most often and what each one means, so take a moment to read it.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.exp .xl .chip'); }, tag: 'Status',
        callout: STATUS_CARD, calloutWidth: 720 },

      { id: 'details', au: 'cm_05_details.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Check the service details',
        sub: '<b>Service Details</b> shows the service, the <b>Service Provider</b> and <b>Provider ID</b>, the <b>Plan code/option</b>, the <b>Effective Period</b>, and the <b>Service Address</b>. The address is the one the referral was created with, and it can\'t be edited.',
        say: 'Service details tells you what was ordered and who is fulfilling it. You\'ll see the service provider and provider ID, the plan code, and the effective period. The service address is the address the referral was created with, and as you learned, it can\'t be edited after the referral is created.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.exp .xl'); }, tag: 'Service details' },

      { id: 'summary', au: 'cm_06_summary.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Read the Encounter Summary and Key Dates',
        sub: '<b>Encounter Summary</b> shows <b>1</b> Allowed, <b>1</b> Used and <b>0</b> Remaining for this item. <b>Key Dates</b> shows when the referral was received, accepted, and assigned. Declined shows <b>N/A</b>.',
        say: 'On the right, encounter summary counts the encounters on the referral. One is allowed, one is used, and none remain. Key dates shows when the referral was received, accepted, and assigned. Declined shows N-A because this one wasn\'t declined.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { var e = doc.querySelector('.exp .enc'); return e ? e.parentElement : null; }, tag: 'Encounters and dates' },

      { id: 'encounters', au: 'cm_07_encounters.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the encounter',
        sub: 'The <b>Encounters</b> section lists each encounter. Select the encounter row to see its <b>Service Tasks</b>: the <b>Projected Delivery Date</b>, the <b>Tracking</b> number, and the <b>Payment type</b>, each marked <b>Required</b> and showing its result.',
        say: 'At the bottom, encounters lists each one recorded on the referral. Click the encounter to see its service tasks. For an item that\'s delivered, the tasks are the projected delivery date, the tracking number, and the payment type. Each one is required, and each shows its result.',
        enter: function (H) { fresh(H, true, true); S(H).encOpen = null; H.TM.render(); },
        target: 'tr[data-enc]', tag: 'Open the encounter',
        done: function (H) { return S(H).encOpen === 1351; } },

      { id: 'note', au: 'cm_08_note.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'Add a note',
        sub: 'Select <b>Add</b>, then <b>Add Note</b>. Choose a <b>Note Type</b>, write your note, and select <b>Add Note</b>. <b>Adding a note does not alert The Helper Bees.</b> If something needs action, submit a Zendesk ticket.',
        say: 'Notes record what\'s happening on a referral. Click Add, then Add Note. Choose a note type, write your note, and click Add Note. One important thing: adding a note does not alert The Helper Bees. A note is a record, not a request. If something needs someone to act, submit a Zendesk ticket.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) {
          if (doc.querySelector('#saveNote')) { var ty = doc.querySelector('#noteType'), tx = doc.querySelector('#noteText'); return !ty.value ? ty : (!tx.value.trim() ? tx : doc.querySelector('#saveNote')); }
          return btnThenItem('.actbtn.add', 'note')(H, doc); }, tag: function (H) {
          if (H.q('#saveNote')) { if (!H.q('#noteType').value) return 'Choose a note type'; return H.q('#noteText').value.trim() ? 'Select Add Note' : 'Write a note'; }
          return btnTag('Add', 'Add Note')(H); },
        done: function (H) { return ref(H).notes.length > 0; } },

      { id: 'viewnotes', au: 'cm_09_viewnotes.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'View the notes',
        sub: 'The <b>Notes</b> count is now 1. Select <b>View</b>, then <b>View Notes</b> to see each note\'s type, text, who created it, and when.',
        say: 'The notes count is now one. To read the notes on a referral, click View, then View Notes. Each note shows its type, the text, who created it, and when.',
        enter: function (H) { fresh(H, true, true); var r = ref(H); if (!r.notes.length) r.notes.push({ t: 'Training', ty: 'General', d: H.TM.CONFIG.today, by: 'Casey T' }); H.TM.render(); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="notes"]') || doc.querySelector('.actbtn.view'); }, tag: function (H) { return H.q('.menu') ? 'Select View Notes' : 'Select View'; },
        done: modalOpen(/Referral Notes/) },

      { id: 'encnotes', au: 'cm_10_encnotes.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'View encounter notes',
        sub: 'Select <b>View</b>, then <b>View Encounter Notes</b>. These are notes tied to the encounters on the referral. This referral has none.',
        say: 'Encounter notes are separate from referral notes. They\'re tied to the encounters on the referral. Click View, then View Encounter Notes. This referral doesn\'t have any.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="encnotes"]') || doc.querySelector('.actbtn.view'); }, tag: function (H) { return H.q('.menu') ? 'Select View Encounter Notes' : 'Select View'; },
        done: modalOpen(/Encounter Notes/) },

      { id: 'docs', au: 'cm_11_docs.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'View documents',
        sub: 'Select <b>View</b>, then <b>View Documents</b>. Documents attached to the referral are listed here, and <b>Upload Document</b> adds a new one. <b>Add Document</b> in the <b>Add</b> menu is another way to add one.',
        say: 'Documents work the same way. Click View, then View Documents to see what\'s attached to the referral. This one has nothing yet. The Upload Document button adds a new file, and Add Document in the Add menu is another way to get there.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="docs"]') || doc.querySelector('.actbtn.view'); }, tag: function (H) { return H.q('.menu') ? 'Select View Documents' : 'Select View'; },
        done: modalOpen(/Referral Documents/) },

      { id: 'ex-open', au: 'cm_12_ex_open.mp3', kicker: 'Part 3 · Spot an expired referral',
        h: 'Find the expired referral',
        sub: 'The second referral in the table, <b>Incontinence underwear for women</b>, has the status <b>Expired</b>. It has no provider, no notes, and no encounters. Select the <b>arrow</b> to open it.',
        say: 'The other referral in the table has the status Expired. It never got a provider, and it has no notes or encounters. Open it with the arrow at the end of its row.',
        enter: function (H) { fresh(H, true, false); },
        target: function (H, doc) { return doc.querySelector('tr[data-expand="' + EXP + '"] button[data-expand]') || doc.querySelector('button[data-expand]'); }, tag: 'Expand the referral',
        done: function (H) { return S(H).expanded === EXP; } },

      { id: 'ex-details', au: 'cm_13_ex_details.mp3', info: true, kicker: 'Part 3 · Spot an expired referral',
        h: 'Read what expired means',
        sub: 'An <b>Expired</b> referral reached the end of its <b>Effective Period</b> without being completed. Check the status and dates first. If a member still needs the item, create a new referral.',
        say: 'An expired referral reached the end of its effective period without being completed. When you see one, check the status and the dates first. If the member still needs the item, create a new referral.',
        enter: function (H) { fresh(H, true, false); S(H).expanded = EXP; H.TM.render(); },
        target: function (H, doc) { return doc.querySelector('.exp .xl'); }, tag: 'Expired' }
    ],

    outro: {
      eyebrow: 'All set',
      title: 'You can follow a C3A referral.',
      sub: 'You read the status, service details, and encounter, added a note, checked notes and documents, and looked at an expired referral.',
      links: [{ href: '../library.html', label: 'Resource library' }],
      au: 'cm_14_outro.mp3',
      say: 'You can now follow a C3A referral: you read the status, service details, and encounter, added a note, checked notes and documents, and looked at an expired referral. The resource library is linked here. Next, learn how to get help when something goes wrong.'
    }
  };
})();
