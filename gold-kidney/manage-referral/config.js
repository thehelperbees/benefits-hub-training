/* Managing a Referral. Member TEST-2001, Personal Care referral (30 hours, 12 used).
   Part 1: read a referral. Part 2: read the details (View Notes, View SDQ).
   DRAFT: the status glossary is the platform glossary and still needs confirming for Gold Kidney. `say` = narration script, `sub` = on-screen caption. */
(function () {
  var DT = window.GK_DT;
  var MID = 'TEST-2001', PC = 'IHS60';
  function S(H) { return H.TM.S; }
  function pcRef(H) { return H.member(MID).referrals.filter(function (r) { return r.program === PC; })[0]; }
  function tidy(H) { H.TM.closeDialog(); H.qa('.menu').forEach(function (m) { m.remove(); }); S(H).editing = null; S(H).editNarr = null; }
  function freshPC(H, tile, expand) {
    tidy(H);
    if (!(S(H).route.name === 'member' && S(H).route.id === MID)) { H.TM.reset(); H.openMember(MID); }
    var s = S(H);
    if (tile) H.selectTile(MID, PC); else { delete s.tile[MID]; s.expanded = null; }
    s.expanded = expand ? pcRef(H).id : null; H.TM.render();
  }
  function btnThenItem(btn, act) { return function (H, doc) { return doc.querySelector('.menu [data-act="' + act + '"]') || doc.querySelector(btn); }; }
  function btnTag(btnLabel, itemLabel) { return function (H) { return H.q('.menu') ? 'Select ' + itemLabel : 'Select ' + btnLabel; }; }
  function byText(sel, rx) { return function (H, doc) { return Array.prototype.slice.call(doc.querySelectorAll(sel)).filter(function (e) { return rx.test(e.textContent); })[0] || null; }; }
  function kvValue(label) { return function (H, doc) { var k = Array.prototype.slice.call(doc.querySelectorAll('.sd .k')).filter(function (e) { return e.textContent.trim() === label; })[0]; return k ? k.nextElementSibling : null; }; }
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
    ['Expired', 'The referral has passed its expiration date and can\'t be reopened. If the member still needs care, create a new referral.']
  ].map(function (r) { return '<div class="gi"><b>' + r[0] + '</b>' + r[1] + '</div>'; }).join('') + '</div>' +
    '';

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html', logo: '../assets/img/bee-icon.png', finishHref: '../Begin-Training.html',
    scenarios: ['Keep the referral up to date'],
    cover: {
      badge: 'Benefits Hub', title: 'Managing a Referral',
      sub: 'Once a referral exists, you read it and check on it. In this module you will do that in the Gold Kidney Benefits Hub.',
      meta: [['~15 minutes', 'self-paced'], ['2 parts', 'read and update']],
      au: 'mr_00_cover.mp3',
      say: "Creating a referral is only the beginning. After that, you'll be reading referrals to follow how they're going. We'll start with a member who has an active Personal Care referral, read it from top to bottom, and then look at its notes and service questions. As always, it's a training member, so nothing here is real."
    },
    steps: [
      { id: 'tile', au: 'mr_01_tile.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the Personal Care benefit',
        sub: 'Start with a member who already has a Personal Care referral. This is <b>TEST-2001</b>. Select the <b>Personal Care</b> tile.',
        say: "Let's start with a member who already has a Personal Care referral. Click that tile.",
        enter: function (H) { freshPC(H, false, false); },
        target: '.tile[title="Personal Care"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, PC); } },

      { id: 'enccount', au: 'mr_01b_enccount.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Spot the encounters',
        sub: 'An <b>encounter</b> is a visit the provider has completed. On the referral row, the <b>Encounters</b> column shows how many have been recorded and <b>Points Used</b> shows the hours they add up to.',
        say: "An encounter is a visit the provider has completed. On the referral row, the encounters column shows how many visits have been recorded, and points used shows the hours they add up to.",
        enter: function (H) { freshPC(H, false, false); },
        target: byText('th', /^Encounters$/), tag: 'Encounters' },

      { id: 'expand', au: 'mr_02_expand.mp3', kicker: 'Part 1 · Read a referral',
        h: 'Open the referral',
        sub: 'The referral is listed under the authorization. Select the <b>arrow</b> at the end of its row to expand the details.',
        say: "The referral is listed under the authorization. To see everything about it, click the arrow at the end of its row.",
        enter: function (H) { freshPC(H, true, false); },
        target: '[data-expand]', tag: 'Expand the referral',
        done: function (H) { return S(H).expanded === pcRef(H).id; } },

      { id: 'status', au: 'mr_03_status.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Understand the status',
        sub: 'The <b>Status</b> shows where the referral is. This one is <b>Accepted By Provider</b>. New referrals start as <b>Approved</b>. The card shows what each status means.',
        say: "The first thing to check on any referral is its status, because it tells you where things stand. This one says Accepted by Provider, which means a provider has taken the referral, and contact information can be shared with the member. The card shows every status and what it means, so take a moment to read through it.",
        enter: function (H) { freshPC(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.exp .sd .v'); }, tag: 'Status',
        callout: STATUS_CARD, calloutWidth: 760 },

      { id: 'provider', au: 'mr_04_provider.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Check the provider',
        sub: '<b>Service Provider</b> shows who is assigned to the member. Once the status is <b>Accepted By Provider</b>, the provider\'s contact information can be shared with the member.',
        say: "Next, the service provider, which shows who is assigned to the member. Once a referral is Accepted by Provider, that provider's contact information can be shared with the member. Before that point, don't tell the member that services are scheduled, because a provider hasn't confirmed yet.",
        enter: function (H) { freshPC(H, true, true); },
        target: kvValue('Service Provider'), tag: 'Service Provider' },

      { id: 'balance', au: 'mr_05_balance.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Check the hours and key dates',
        sub: '<b>Encounter Summary</b> shows the hours <b>Allowed</b>, <b>Used</b>, and <b>Remaining</b> on this referral. <b>Key Dates</b> shows when it was received, assigned, and accepted.',
        say: "Now the numbers. Encounter summary shows how many hours are allowed, used, and remaining on this referral. Here, thirty are allowed and twelve are used. Key dates shows the referral's timeline: when it was received, assigned, and accepted.",
        enter: function (H) { freshPC(H, true, true); },
        target: '.exp .enc', tag: 'Hours' },

      { id: 'encounters', au: 'mr_06b_encounters.mp3', info: true, kicker: 'Part 1 · Read a referral',
        h: 'Review the encounters',
        sub: 'To review the visits, open the referral and scroll to <b>Encounters</b>. Each row is one visit, with its <b>Date</b>, <b>Status</b>, <b>Hours</b> and <b>Type</b>. This member has four completed visits of 3 hours each, which adds up to the 12 hours <b>Used</b> above. If the visits and the hours used do not match, submit a support form.',
        say: "To review the visits, open the referral and scroll down to encounters. Each row is one visit, with the date, status, hours, and type. This member has four completed visits of three hours each, which adds up to the twelve hours used above. Check that the visits add up to the hours used. If a member or family asks what's been delivered so far, this is where you find the answer.",
        enter: function (H) { freshPC(H, true, true); },
        target: function (H, doc) { var h = byText('.exp h3', /^Encounters$/)(H, doc); return h ? (h.nextElementSibling || h) : null; }, tag: 'Visits' },

      { id: 'viewnotes', au: 'mr_08_viewnotes.mp3', kicker: 'Part 2 · Read the details',
        h: 'See the notes on a referral',
        sub: 'Select <b>View</b>, then <b>View Notes</b> to see every note on the referral: its type, the text, who created it, and when. <b>Case managers don\'t add notes.</b> If you need to reach The Helper Bees, submit a support form. <b>View Documents</b> lists the documents the same way.',
        say: "To read the notes on a referral, click View, then View Notes. You'll see each note's type, the text, who created it, and when. Case managers don't add notes. If you need to reach The Helper Bees, submit a support form. View Documents works the same way for the documents on the referral.",
        enter: function (H) { freshPC(H, true, true); var r = pcRef(H); if (!r.notes.length) r.notes.push({ t: 'Training note', ty: 'General', d: H.TM.CONFIG.today, by: 'Casey Trainer' }); H.TM.render(); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="notes"]') || doc.querySelector('.actbtn.view'); },
        tag: function (H) { return H.q('.menu') ? 'Select View Notes' : 'Select View'; },
        done: function (H) { var l = H.q('#layer'); return !!(l && /Referral Notes/.test(l.textContent)); } },

      { id: 'sdq', au: 'mr_21_sdq.mp3', kicker: 'Part 2 · Read the details',
        h: 'See the service questions',
        sub: 'Select <b>View</b>, then <b>View SDQ</b> to see the <b>service detail questions</b> answered when the referral was created. Personal Care has none, so the window says so. <b>Gold Assist (Dialysis Assist)</b> referrals show their three answers here.',
        say: "One last tool. To see the answers that were submitted with a referral, click View, then View S-D-Q. S-D-Q stands for service detail questions. Personal Care doesn't ask any, so this window tells you there are none. For Gold Assist referrals, you'll find the facility, the dialysis schedule, and the confirmation here.",
        enter: function (H) { freshPC(H, true, true); },
        target: function (H, doc) { return doc.querySelector('.menu [data-act="sdq"]') || doc.querySelector('.actbtn.view'); },
        tag: function (H) { return H.q('.menu') ? 'Select View SDQ' : 'Select View'; },
        done: function (H) { var l = H.q('#layer'); return !!(l && /Service Detail Questions/.test(l.textContent)); } }
    ],
    outro: {
      eyebrow: 'All set', title: 'You can manage a referral.',
      sub: 'You read a Personal Care referral, reviewed its encounters, and checked its notes and service questions.',
      au: 'mr_22b_outro.mp3',
      say: "You can now read a referral, review its encounters, and you know where to find its notes and service questions. Next, what to do when something can't be solved inside Benefits Hub."
    }
  };
})();
