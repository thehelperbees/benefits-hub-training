/* Managing a Referral. Follows the SME mock, including the "Keep the referral up to date" scenario.
   Part 1 (TEST-1001, In-Home Support Personal Care Services): read a referral. Part 2: keep it up to date (narrative, document, email, View SDQ).
   Per Aetna (11/20 and 11/24): the tracking link is not available at launch, and THB (not case managers) enters the Recovery at Home Program discharge date.
   Status meanings come from the validated status glossary in the earlier Aetna Module 5, plus On Hold and Eligibility Failed.
   `say` = narration script, `sub` = on-screen caption. */
(function () {
  var MID = 'TEST-1001', PC = 'IHSPC80', RAH = 'RAH60';
  var R = GuideKit({ member: MID, program: RAH, qty: 60,
    groups: [['bestNumber', 'pp1_name', 'pp1_rel', 'pp1_phi'], ['hospital', 'anticipatedDischarge', 'dischargeDate', 'careNeeded'], ['dx'], ['supportNeeds']] });

  function S(H) { return H.TM.S; }
  function pcRef(H) { return H.member(MID).referrals.filter(function (r) { return r.program === PC; })[0]; }
  function rahRef(H) { return H.member(MID).referrals.filter(function (r) { return r.program === RAH; })[0]; }
  function tidy(H) { H.TM.closeDialog(); H.qa('.menu').forEach(function (m) { m.remove(); }); S(H).editing = null; S(H).editNarr = null; }

  /* put the app on the member page, Personal Care tile selected, referral expanded or not */
  function freshPC(H, tile, expand) {
    tidy(H);
    if (rahRef(H) || !(S(H).route.name === 'member' && S(H).route.id === MID)) { H.TM.reset(); H.openMember(MID); }
    var s = S(H);
    if (tile) H.selectTile(MID, PC); else { delete s.tile[MID]; s.expanded = null; }
    s.expanded = expand ? pcRef(H).id : null; H.TM.render();
  }
  /* same for the Recovery at Home referral (created for the learner and backdated, as if submitted a few days ago) */
  function ensureRah(H, tile, expand) {
    tidy(H);
    if (!rahRef(H)) { R.submit(H); var r = rahRef(H); r.received = '2027-03-02'; r.expires = '2027-04-01'; }
    if (!(S(H).route.name === 'member' && S(H).route.id === MID)) H.openMember(MID);
    var s = S(H);
    if (tile) H.selectTile(MID, RAH); else { delete s.tile[MID]; }
    s.expanded = expand ? rahRef(H).id : null; H.TM.render();
  }
  function openDischarge(H) { if (!H.q('#dDate')) { tidy(H); H.TM.refAction(H.member(MID), rahRef(H), 'discharge'); } }
  function ensureDischargeSaved(H) { var r = rahRef(H); if (!r.discharge) { r.discharge = '2027-03-08'; r.expires = '2027-04-07'; } }

  /* pointer helpers: Add / View buttons, then the menu item, then whatever the dialog needs */
  function btnThenItem(btn, act) { return function (H, doc) { return doc.querySelector('.menu [data-act="' + act + '"]') || doc.querySelector(btn); }; }
  function btnTag(btnLabel, itemLabel) { return function (H) { return H.q('.menu') ? 'Select ' + itemLabel : 'Select ' + btnLabel; }; }
  function byText(sel, rx) { return function (H, doc) { return Array.prototype.slice.call(doc.querySelectorAll(sel)).filter(function (e) { return rx.test(e.textContent); })[0] || null; }; }
  function kvValue(label) { return function (H, doc) { var k = Array.prototype.slice.call(doc.querySelectorAll('.kv .k')).filter(function (e) { return e.textContent.trim() === label; })[0]; return k ? k.nextElementSibling : null; }; }

  var narrBase = '';
  var STATUS_CARD = '<span class="ct">What each status means</span><div class="gg">' + [
    ['New', 'Referral has been created and is awaiting approval.'],
    ['Approved', 'The system recognizes the referral but it hasn\'t been assigned to a local provider yet.'],
    ['Assigned to Provider', 'A provider was found in the service area and alerted (they have 3 days to respond).'],
    ['Accepted By Provider', 'The provider has accepted. Contact info can be shared with the member.'],
    ['Unable to Contact', 'The provider couldn\'t reach the member after 3 attempts.'],
    ['Member Declined Services', 'The member declined the provider that reached out.'],
    ['Completed', 'All rate types have been invoiced and billed for the service.'],
    ['Closed', 'The service was refunded and the referral is now inactive.'],
    ['On Hold', 'In-Home Support Personal Care Services is paused while a Recovery at Home Program referral is open. It resumes when the Recovery at Home Program referral ends.'],
    ['Eligibility Failed', 'The referral was closed. On a readmission, Benefits Hub closes the old referral this way when you submit the new one, and its unused hours expire.']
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
      meta: [['~15 minutes', 'self-paced'], ['2 parts', 'read and update']],
      au: 'mr_00_cover.mp3',
      say: 'Creating a referral is only the beginning. After that, you\'ll be reading referrals and keeping them current. This module covers both, in two parts. We\'ll start with a member who has an active In-Home Support Personal Care Services referral, read it from top to bottom, and then practice keeping it up to date. As always, it\'s a training member, so nothing here is real.'
    },

    steps: [
      /* ---------------- Part 1: read a referral ---------------- */
      { id: 'tile', au: 'mr_01_tile.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the In-Home Support Personal Care Services benefit',
        sub: 'Start with a member who already has an In-Home Support Personal Care Services referral. This is <b>TEST-1001</b>. Select the <b>In-Home Support Personal Care Services</b> tile.',
        say: 'Let\'s start with a member who already has an In-Home Support Personal Care Services referral. Click that tile.',
        enter: function (H) { freshPC(H, false, false); },
        target: '.tile[title="In-Home Support Personal Care Services"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, PC); } },

      { id: 'expand', au: 'mr_02_expand.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the referral',
        sub: 'The referral is listed under the authorization. Select the <b>arrow</b> at the end of its row to expand the details.',
        say: 'The referral is listed under the authorization. To see everything about it, click the arrow at the end of its row.',
        enter: function (H) { freshPC(H, true, false); },
        target: '[data-expand]', tag: 'Expand the referral',
        done: function (H) { return S(H).expanded === pcRef(H).id; } },

      { id: 'status', au: 'mr_03_status.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Understand the status',
        sub: 'The <b>Status</b> shows where the referral is. This one is <b>Accepted By Provider</b>. The card shows what each status means.',
        say: 'The first thing to check on any referral is its status, because it tells you where things stand. This one says Accepted by Provider, which means a provider has taken the referral, and contact information can be shared with the member. The card shows every status and what it means, so take a moment to read through it. Two are worth noticing. On Hold means In-Home Support Personal Care Services is paused while a Recovery at Home Program referral is open. And Eligibility Failed is what you saw when a readmission closed an older referral.',
        enter: function (H) { freshPC(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.exp .kv .chip'); }, tag: 'Status',
        callout: STATUS_CARD, calloutWidth: 760 },

      { id: 'provider', au: 'mr_04_provider.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Check the provider',
        sub: '<b>Service Provider</b> shows who is assigned to the member. Once the status is <b>Accepted By Provider</b>, the provider\'s contact information can be shared with the member.',
        say: 'Next, the service provider, which shows who is assigned to the member. Once a referral is Accepted by Provider, that provider\'s contact information can be shared with the member. Before that point, don\'t tell the member that services are scheduled, because a provider hasn\'t confirmed yet.',
        enter: function (H) { freshPC(H, true, true); },
        target: kvValue('Service Provider'), tag: 'Service Provider' },

      { id: 'balance', au: 'mr_05_balance.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Check the hours and key dates',
        sub: '<b>Encounter Summary</b> shows the hours <b>Allowed</b>, <b>Used</b>, and <b>Remaining</b> on this referral. <b>Key Dates</b> shows when it was received, assigned, and accepted. On a Recovery at Home Program referral, Key Dates also shows the <b>Date Discharged</b> once THB enters it.',
        say: 'Now the numbers. Encounter summary shows how many hours are allowed, used, and remaining on this referral. Here, eighty are allowed and eighteen are used. Key dates shows the referral\'s timeline: when it was received, assigned, and accepted. On a Recovery at Home Program referral, you\'ll also see the date discharged here, once the Helper Bees confirm it with the member and enter it. That date is what moves the referral\'s expiration to thirty days after discharge, and you don\'t need to enter it yourself.',
        enter: function (H) { freshPC(H, true, true); },
        target: '.exp .enc', tag: 'Hours' },

      { id: 'encounters', au: 'mr_06_encounters.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Review the encounters',
        sub: '<b>Encounters</b> lists each completed visit with its date, status, and hours. This member has six visits of 3 hours each, which adds up to the 18 hours used.',
        say: 'At the bottom, encounters lists every completed visit, with the date, status, and hours. This member has six visits of three hours each, which adds up to the eighteen hours used. If a member or family asks what\'s been delivered so far, this is where you find the answer.',
        enter: function (H) { freshPC(H, true, true); },
        target: function (H, doc) { var h = byText('.exp h3', /^Encounters$/)(H, doc); return h ? (h.nextElementSibling || h) : null; }, tag: 'Visits' },

      /* ---------------- Part 2: keep it up to date ---------------- */
      { id: 'narrative', au: 'mr_07_narrative.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'Update the referral narrative',
        sub: 'You can write and edit the <b>referral narrative</b>, up to 250 characters. Select the <b>pencil</b>, change the text, and select <b>Save</b>. The first line, which points providers to the Service Detail Questions, is added for you and stays in place.',
        say: 'Now, keeping the referral current. First, the narrative. Care managers can write and edit it, up to two hundred fifty characters. Click the pencil, change the text, and click Save. The first line, which points providers to the service questions, is added for you and stays in place. Use the narrative for context that helps whoever is working the referral, like a change in the member\'s situation.',
        enter: function (H) { freshPC(H, true, true); narrBase = pcRef(H).narrative; },
        target: function (H, doc) {
          if (S(H).editNarr == null) return doc.querySelector('[data-edit-narr]');
          var ta = doc.querySelector('#narrInput'); return ta && ta.value !== ta.defaultValue ? doc.querySelector('[data-save-narr]') : ta; },
        tag: function (H) { if (S(H).editNarr == null) return 'Select the pencil'; var ta = H.q('#narrInput'); return ta && ta.value !== ta.defaultValue ? 'Select Save' : 'Change the text'; },
        done: function (H) { return S(H).editNarr == null && pcRef(H).narrative !== narrBase; } },

      { id: 'document', au: 'mr_09_document.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'Add a document',
        sub: 'Select <b>Add</b>, then <b>Add Document</b>. Use it for proof of POA or TPA, a discharge summary, or authorization paperwork. <b>Documents are visible to the THB coordinator.</b> In this training you can select <b>Upload</b> without choosing a file.',
        say: 'Documents let you attach paperwork to the referral. Click Add, then Add Document. Typical examples are proof of P-O-A or T-P-A paperwork, a discharge summary, or authorization paperwork. These documents are visible to the Helper Bees coordinator. In this training, you can click Upload without choosing a file.',
        enter: function (H) { freshPC(H, true, true); },
        target: function (H, doc) { return doc.querySelector('#saveDoc') || btnThenItem('.actbtn.add', 'doc')(H, doc); },
        tag: function (H) { return H.q('#saveDoc') ? 'Select Upload' : btnTag('Add', 'Add Document')(H); },
        done: function (H) { return pcRef(H).docs.length > 0; } },

      { id: 'email', au: 'mr_11_email.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'Add the member\'s email',
        sub: 'In the member\'s <b>Overview</b>, select the <b>pencil</b> next to <b>Email</b>, type an address, and select the <b>check mark</b>. You can add or correct a member\'s email at any time.',
        say: 'You can also keep the member\'s contact details current. In the Overview at the top of the page, click the pencil next to email, type the address, and click the check mark. Care managers can add or correct a member\'s email, so if you notice it\'s missing, this is how you fix it.',
        enter: function (H) { freshPC(H, true, false); H.member(MID).email = ''; H.TM.render(); },
        target: function (H, doc) { if (S(H).editing !== MID + ':email') return doc.querySelector('[data-edit-contact="email"]'); var i = doc.querySelector('#ed-email'); return i && i.value.trim() ? doc.querySelector('[data-save-contact="email"]') : i; },
        tag: function (H) { if (S(H).editing !== MID + ':email') return 'Select the pencil'; var i = H.q('#ed-email'); return i && i.value.trim() ? 'Select the check mark' : 'Type an email address'; },
        done: function (H) { return !!H.member(MID).email; } },

      { id: 'sdq', au: 'mr_21_sdq.mp3', kicker: 'Part 2 · Keep it up to date',
        h: 'See the answers submitted',
        sub: 'Select <b>View</b>, then <b>View SDQ</b> to see the answers submitted with the referral, including the <b>best number to reach the member</b>. Providers use these answers too. <b>View Notes</b> and <b>View Documents</b> in the same menu list the notes and documents on the referral.',
        say: 'One last tool. To see the answers that were submitted with a referral, click View, then View S-D-Q. S-D-Q stands for service detail questions. That\'s where you\'ll find details like the best number to reach the member, and providers review these same answers when they reach out. In that same menu, View Notes and View Documents show the notes and documents on the referral.',
        enter: function (H) { freshPC(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="sdq"]') || doc.querySelector('.actbtn.view'); },
        tag: function (H) { return H.q('.menu') ? 'Select View SDQ' : 'Select View'; },
        done: function (H) { var l = H.q('#layer'); return !!(l && /SDQ Answers/.test(l.textContent)); } }
    ],

    outro: {
      eyebrow: 'All set',
      title: 'You can manage a referral.',
      sub: 'You read an In-Home Support Personal Care Services referral and kept it up to date with a narrative, a document, and the member\'s email, and you checked the answers submitted with it.',
      au: 'mr_22_outro.mp3',
      say: 'You can now read a referral and keep it current with the narrative, documents, and the member\'s email, and you know where to find the answers submitted with it. Next, what to do when something can\'t be solved inside Benefits Hub.'
    }
  };
})();
