/* Managing a Referral (Companion Care). Follows the SME mock, including the "Keep the referral up to date" scenario.
   Part 1 (TEST-1003, Companion Care): read a referral. Part 2: keep it up to date (narrative, document, View SDQ).
   Per Aetna (11/20 and 11/24): the tracking link is not available at launch.
   Status meanings come from the validated status glossary in the Aetna training.
   `say` = narration script, `sub` = on-screen caption. */
(function () {
  var MID = 'TEST-1003', CC = 'CC40';

  function S(H) { return H.TM.S; }
  function ccRef(H) { return H.member(MID).referrals.filter(function (r) { return r.program === CC; })[0]; }
  function tidy(H) { H.TM.closeDialog(); H.qa('.menu').forEach(function (m) { m.remove(); }); S(H).editing = null; S(H).editNarr = null; }

  /* put the app on the member page, Companion Care tile selected or not, referral expanded or not */
  function fresh(H, tile, expand) {
    tidy(H);
    if (!(S(H).route.name === 'member' && S(H).route.id === MID)) { H.TM.reset(); H.openMember(MID); }
    var s = S(H);
    if (tile) H.selectTile(MID, CC); else { delete s.tile[MID]; s.expanded = null; }
    s.expanded = expand ? ccRef(H).id : null; H.TM.render();
  }

  /* pointer helpers: Add / View buttons, then the menu item, then whatever the dialog needs */
  function btnThenItem(btn, act) { return function (H, doc) { return doc.querySelector('.menu [data-act="' + act + '"]') || doc.querySelector(btn); }; }
  function btnTag(btnLabel, itemLabel) { return function (H) { return H.q('.menu') ? 'Select ' + itemLabel : 'Select ' + btnLabel; }; }
  function byText(sel, rx) { return function (H, doc) { return Array.prototype.slice.call(doc.querySelectorAll(sel)).filter(function (e) { return rx.test(e.textContent); })[0] || null; }; }
  function kvValue(label) { return function (H, doc) { var k = Array.prototype.slice.call(doc.querySelectorAll('.kv .k')).filter(function (e) { return e.textContent.trim() === label; })[0]; return k ? k.nextElementSibling : null; }; }

  var narrBase = '';
  var STATUS_CARD = '<span class="ct">What each status means</span><div class="gg">' + [
    ['New', 'Referral has been created and is awaiting approval.'],
    ['Outreach in Progress', 'The Helper Bees is contacting the member to go over the benefit before a provider is assigned. No action needed.'],
    ['Approved', 'The system recognizes the referral but it hasn\'t been assigned to a local provider yet.'],
    ['Assigned to Provider', 'A provider was found in the service area and alerted (they have 3 days to respond).'],
    ['Accepted By Provider', 'The provider has accepted. Contact info can be shared with the member.'],
    ['Unable to Contact', 'The provider couldn\'t reach the member after 3 attempts.'],
    ['Member Declined Services', 'The member declined the provider that reached out.'],
    ['Completed', 'All rate types have been invoiced and billed for the service.'],
    ['Closed', 'The service was refunded and the referral is now inactive.'],
    ['Expired', 'The referral has passed its expiration date and can\'t be reopened. If the member still needs care, create a new referral.']
  ].map(function (r) { return '<div class="gi"><b>' + r[0] + '</b>' + r[1] + '</div>'; }).join('') + '</div>';

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html',
    logo: '../assets/img/bee-icon.png',
    finishHref: '../Begin-Training.html',
    scenarios: ['Keep the referral up to date'],

    cover: {
      badge: 'Benefits Hub',
      title: 'Managing a Referral',
      sub: 'Once a referral exists, you read it and keep it up to date. In this module you will do both on the real Benefits Hub screens.',
      meta: [['~12 minutes', 'self-paced'], ['2 parts', 'read and update']],
      au: 'mr_00_cover.mp3',
      say: 'Creating a referral is only the beginning. After that, you\'ll be reading referrals and keeping them current. This module covers both, in two parts. We\'ll start with a member who has an active Companion Care referral, read it from top to bottom, and then practice keeping it up to date. As always, it\'s a training member, so nothing here is real.'
    },

    steps: [
      /* ---------------- Part 1: read a referral ---------------- */
      { id: 'tile', au: 'mr_01_tile.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the Companion Care benefit',
        sub: 'Start with a member who already has a Companion Care referral. This is <b>TEST-1003</b>. Select the <b>Companion Care</b> tile.',
        say: 'Let\'s start with a member who already has a Companion Care referral. Click that tile.',
        enter: function (H) { fresh(H, false, false); },
        target: '.tile[title="Companion Care"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, CC); } },

      { id: 'expand', au: 'mr_02_expand.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the referral',
        sub: 'The referral is listed under the authorization. Select the <b>arrow</b> at the end of its row to expand the details.',
        say: 'The referral is listed under the authorization. To see everything about it, click the arrow at the end of its row.',
        enter: function (H) { fresh(H, true, false); },
        target: '[data-expand]', tag: 'Expand the referral',
        done: function (H) { return S(H).expanded === ccRef(H).id; } },

      { id: 'status', au: 'mr_03_status.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Understand the status',
        sub: 'The <b>Status</b> shows where the referral is. This one is <b>Accepted By Provider</b>. The card shows what each status means.',
        say: 'The first thing to check on any referral is its status, because it tells you where things stand. This one says Accepted by Provider, which means a provider has taken the referral, and contact information can be shared with the member. The card shows every status and what it means, so take a moment to read through it.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.exp .kv .chip'); }, tag: 'Status',
        callout: STATUS_CARD, calloutWidth: 760 },

      { id: 'provider', au: 'mr_04_provider.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Check the provider',
        sub: '<b>Service Provider</b> shows who is assigned to the member. Once the status is <b>Accepted By Provider</b>, the provider\'s contact information can be shared with the member.',
        say: 'Next, the service provider, which shows who is assigned to the member. Once a referral is Accepted by Provider, that provider\'s contact information can be shared with the member. Before that point, don\'t tell the member that services are scheduled, because a provider hasn\'t confirmed yet.',
        enter: function (H) { fresh(H, true, true); },
        target: kvValue('Service Provider'), tag: 'Service Provider' },

      { id: 'balance', au: 'mr_05_balance.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Check the hours and key dates',
        sub: '<b>Encounter Summary</b> shows the hours <b>Allowed</b>, <b>Used</b>, and <b>Remaining</b> on this referral. <b>Key Dates</b> shows when it was received, assigned, and accepted.',
        say: 'Now the numbers. Encounter summary shows how many hours are allowed, used, and remaining on this referral. Here, forty are allowed and twelve are used. Key dates shows the referral\'s timeline: when it was received, assigned, and accepted.',
        enter: function (H) { fresh(H, true, true); },
        target: '.exp .enc', tag: 'Hours' },

      { id: 'encounters', au: 'mr_06_encounters.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Review the encounters',
        sub: '<b>Encounters</b> lists each completed visit with its date, status, and hours. This member has four visits of 3 hours each, which adds up to the 12 hours used.',
        say: 'At the bottom, encounters lists every completed visit, with the date, status, and hours. This member has four visits of three hours each, which adds up to the twelve hours used. If a member or family asks what\'s been delivered so far, this is where you find the answer.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { var h = byText('.exp h3', /^Encounters$/)(H, doc); return h ? (h.nextElementSibling || h) : null; }, tag: 'Visits' },

      /* ---------------- Part 2: keep it up to date ---------------- */
      { id: 'narrative', au: 'mr_07_narrative.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'Update the referral narrative',
        sub: 'You can write and edit the <b>referral narrative</b>, up to 180 characters. Select the <b>pencil</b>, change the text, and select <b>Save</b>. The first line, which points providers to the Service Detail Questions, is added for you when the referral is created. It stays in place so providers know to check the service questions, and you can\'t edit or remove it.',
        say: 'Now, keeping the referral current. First, the narrative. Care managers can write and edit it, up to one hundred eighty characters. Click the pencil, change the text, and click Save. The first line, which points providers to the service questions, is added for you when the referral is created. It stays in place so providers know to check the service questions, and you can\'t edit or remove it. Use the narrative for context that helps whoever is working the referral, like a change in the member\'s situation.',
        enter: function (H) { fresh(H, true, true); narrBase = ccRef(H).narrative; },
        target: function (H, doc) {
          if (S(H).editNarr == null) return doc.querySelector('[data-edit-narr]');
          var ta = doc.querySelector('#narrInput'); return ta && ta.value !== ta.defaultValue ? doc.querySelector('[data-save-narr]') : ta; },
        tag: function (H) { if (S(H).editNarr == null) return 'Select the pencil'; var ta = H.q('#narrInput'); return ta && ta.value !== ta.defaultValue ? 'Select Save' : 'Change the text'; },
        done: function (H) { return S(H).editNarr == null && ccRef(H).narrative !== narrBase; } },

      { id: 'document', au: 'mr_09_document.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'Add a document',
        sub: 'Select <b>Add</b>, then <b>Add Document</b>. Use it for proof of POA or TPA paperwork, or authorization paperwork. <b>Documents are visible to the THB coordinator.</b> In this training you can select <b>Upload</b> without choosing a file.',
        say: 'Documents let you attach paperwork to the referral. Click Add, then Add Document. Typical examples are proof of P-O-A or T-P-A paperwork, or authorization paperwork. These documents are visible to the Helper Bees coordinator. In this training, you can click Upload without choosing a file.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { return doc.querySelector('#saveDoc') || btnThenItem('.actbtn.add', 'doc')(H, doc); },
        tag: function (H) { return H.q('#saveDoc') ? 'Select Upload' : btnTag('Add', 'Add Document')(H); },
        done: function (H) { return ccRef(H).docs.length > 0; } },

      { id: 'sdq', au: 'mr_21_sdq.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'See the answers submitted',
        sub: 'Select <b>View</b>, then <b>View SDQ</b> to see the answers submitted with the referral, including the <b>facility name</b> and <b>who the provider should contact there</b>. Providers use these answers too. <b>View Notes</b> and <b>View Documents</b> in the same menu list the notes and documents on the referral.',
        say: 'One last tool. To see the answers that were submitted with a referral, click View, then View S-D-Q. S-D-Q stands for service detail questions. That\'s where you\'ll find details like the facility name and who the provider should contact there, and providers review these same answers when they reach out. In that same menu, View Notes and View Documents show the notes and documents on the referral.',
        enter: function (H) { fresh(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="sdq"]') || doc.querySelector('.actbtn.view'); },
        tag: function (H) { return H.q('.menu') ? 'Select View SDQ' : 'Select View'; },
        done: function (H) { var l = H.q('#layer'); return !!(l && /SDQ Answers/.test(l.textContent)); } }
    ],

    outro: {
      eyebrow: 'All set',
      title: 'You can manage a referral.',
      sub: 'You read a Companion Care referral and kept it up to date with a narrative and a document, and you checked the answers submitted with it.',
      au: 'mr_22_outro.mp3',
      say: 'You can now read a referral and keep it current with the narrative and documents, and you know where to find the answers submitted with it. Next, what to do when something can\'t be solved inside Benefits Hub.'
    }
  };
})();
