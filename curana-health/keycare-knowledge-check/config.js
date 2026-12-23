/* KeyCare Knowledge Check: name, 1 scenario on the practice Benefits Hub (blind tasks with an optional hint), a 8-question quiz (70% to pass), results, and a printable certificate. */
(function () {
  var K0 = CurKit({"member": "Test0202", "program": "OTCKC60", "qty": 1, "groups": [], "svc": "HSAN", "cat": "OTC Items"});
  var S = K0.S;
  function newOf(H, mid, prog, svc) { return H.member(mid).referrals.filter(function (r) { return r.program === prog && r.received === H.TM.CONFIG.today && r.svc === svc; })[0]; }
  function doneOf(H, mid, prog, svc, hrs) { var r = newOf(H, mid, prog, svc); return H.route().name === 'member' && !!r && (!hrs || r.hours === hrs) && S(H).cart.length === 0; }
  function startTarget(mid, tile, prog) {
    return function (H, doc) { var r = H.route();
      if (r.name === 'home') return doc.querySelector('#memberSearch');
      if (r.name === 'member') return S(H).tile[mid] !== H.authId(mid, prog) ? doc.querySelector('.tile[title="' + tile + '"]') : doc.querySelector('[data-add-ref]');
      return null; };
  }
  function startTag(mid, prog) {
    return function (H) { var r = H.route();
      if (r.name === 'home') return 'Type ' + mid;
      if (r.name === 'member') return S(H).tile[mid] !== H.authId(mid, prog) ? 'Select this benefit' : 'Select Add Referral';
      return ''; };
  }
  function svcHint(H, doc, key) { var f = H.form(); if (f && f.svcOpen && doc.querySelector('[data-pick-svc="' + key + '"]')) return doc.querySelector('[data-pick-svc="' + key + '"]'); return (f && f.cat && f.cat !== 'All Categories') ? doc.querySelector('#svcSearch') : doc.querySelector('#catSel'); }
  function svcTag(H) { var f = H.form(); if (f && f.svcOpen) return 'Select the service'; return (f && f.cat && f.cat !== 'All Categories') ? 'Select to search' : 'Choose a category'; }
  function finishTarget(H, doc) {
    var r = H.route();
    if (r.name === 'cart') return doc.querySelector('#thanksOk') || doc.querySelector('#confirmCo') || doc.querySelector('#checkout');
    return doc.querySelector('#addToCart'); }
  function finishTag(H) { var r = H.route(); if (r.name === 'cart') return H.q('#thanksOk') ? 'Select Continue' : H.q('#confirmCo') ? 'Select Confirm' : 'Select Checkout'; return 'Select Add to Cart'; }

  var Q = [{"eyebrow": "Finding a member", "q": "You don't have a member's number, so you use Advanced Search. What does it require?", "opts": ["Last name only.", "Last name and phone number.", "First name, last name, and date of birth. All three are required.", "Any one of first name, last name, or date of birth."], "ok": 2, "explain": "You normally search with the member number. When you do not have it, Advanced Search needs the first name, last name, and date of birth. All three are required."}, {"eyebrow": "Reading the member page", "q": "You want to see what changed recently for a member without opening a benefit. Where do you look?", "opts": ["The Plan Allowance box.", "The Recent Activity panel next to the overview.", "The Service Category list.", "The shopping cart."], "ok": 1, "explain": "Recent Activity shows the member's last authorization update and recent referral activity."}, {"eyebrow": "Ordering and escalating", "q": "A KeyCare member has a 60-point allowance. You add two items at 5 points each to the cart and check out. What do you see?", "opts": ["Two referrals, Pending 10 and Remaining 50", "No referrals until the provider accepts", "One referral, Remaining 55"], "ok": 0, "explain": "Each item becomes its own referral. Pending shows 10 and Remaining shows 50."}, {"eyebrow": "Ordering and escalating", "q": "Where do you find limits or details about an OTC item?", "opts": ["Only in the member portal", "The item description on the item details screen", "You cannot see them"], "ok": 1, "explain": "The item details show the points and description. Read them before adding to the cart."}, {"eyebrow": "Ordering and escalating", "q": "Which benefit tile do KeyCare members have?", "opts": ["In-Home Support", "Over the Counter items only", "Transportation"], "ok": 1, "explain": "KeyCare is an OTC-only benefit."}, {"eyebrow": "Ordering and escalating", "q": "A referral shows the wrong status. What do you do?", "opts": ["Open a Zendesk ticket", "Add a note and wait", "Change the status yourself on the referral"], "ok": 0, "explain": "Case managers cannot edit referral status. Zendesk is the default route, and a note does not alert THB."}, {"eyebrow": "Ordering and escalating", "q": "You notice the service address in the cart is wrong, after you have already checked out. What now?", "opts": ["Delete the member and start over", "Edit the address on the referral", "Open a Zendesk ticket so THB can close the referral, then submit it again"], "ok": 2, "explain": "A service address cannot be edited after the referral is created."}, {"eyebrow": "Ordering and escalating", "q": "When should you email your Account Coordinator?", "opts": ["For every issue", "Only if the request is urgent, and include the Zendesk ticket number", "Never"], "ok": 1, "explain": "Zendesk first. Email is only for urgent requests, with the ticket number."}];
  var quizScreens = Q.map(function (q) {
    return { t: 'quiz', eyebrow: q.eyebrow, q: q.q, opts: q.opts.map(function (o, k) { return { label: o, correct: k === q.ok }; }), explain: q.explain };
  });

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html',
    audioDir: '../assets/audio/',
    logo: '../assets/img/bee-icon.png',
    finishHref: '../Begin-Training.html',
    scenarios: [],
    certificate: {
      org: 'The Helper Bees &middot; Curana Partner Training',
      desc: 'has successfully completed the Curana KeyCare Benefits Hub training, including all training modules and the final knowledge check.',
      congrats: 'You have completed the Curana KeyCare Benefits Hub training. Save or print your certificate below. When you need a refresher later, the Resource Library has quick-reference job aids and the FAQ for day-to-day questions.',
      libraryHref: '../library.html'
    },
    cover: {
      badge: 'Benefits Hub', title: 'Knowledge Check',
      sub: "Put what you learned to work. You will handle one scenario on the practice Benefits Hub, then answer a short quiz and earn your certificate of completion.",
      meta: [['~10 minutes', 'self-paced'], ['70% to pass', 'unlimited attempts']],
      au: 'CKP-00.mp3'
    },
    screens: [
      { t: 'cover' },
      { t: 'name', au: 'CKP-01.mp3' },
      { t: 'intro', eyebrow: 'Put it all together', h: "One scenario, then a quiz",
        sub: 'In each scenario you will do the task in Benefits Hub yourself. The screens stay in front of you, and the pointer stays off. If you get stuck, select <b>Need a hint</b>. The forms are partly filled in, so the test is about the decisions, not the typing.',
        cards: [{"n": 1, "b": "Over the Counter items", "s": "Choose the item, stay within the allowance, and submit."}], au: 'CKP-02.mp3' },
      { id: "s1-start", blind: true, label: "Scenario 1 of 1 · Task 1 of 3", kicker: "Scenario 1 · Over the Counter items", au: "CKP-S1A.mp3",
        h: "Start the referral",
        sub: "A case manager needs <b>hand sanitizer</b> for the member with ID <b>Test0202</b>. Find the member and start a referral for the benefit that fits. Stop when you reach the Add Referral page.",
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: startTarget("Test0202", "Over the Counter items", "OTCKC60"), tag: startTag("Test0202", "OTCKC60"),
        done: function (H) { return (function () { var r = H.route(); return r.name === 'add' && r.id === "Test0202" && r.auth === H.authId("Test0202", "OTCKC60"); })(); } },
      { id: "s1-service", blind: true, keep: true, label: "Scenario 1 of 1 · Task 2 of 3", kicker: "Scenario 1 · Over the Counter items", au: "CKP-S1B.mp3",
        h: "Choose the service",
        sub: "Use the <b>Service Category</b> list to find the right category, then choose <b>Hand sanitizer</b>.",
        enter: function (H) { K0.clean(H); K0.ensureAdd(H, false); },
        target: function (H, doc) { return svcHint(H, doc, "HSAN"); }, tag: svcTag,
        done: function (H) { return doneOf(H, "Test0202", "OTCKC60", "HSAN") || !!(H.form() && H.form().svc === "HSAN"); } },
      { id: "s1-submit", blind: true, keep: true, label: "Scenario 1 of 1 · Task 3 of 3", kicker: "Scenario 1 · Over the Counter items", au: "CKP-S1D.mp3",
        h: "Add to cart and submit",
        sub: "Check the order details and the service address, then add to cart, check out, and confirm. Select <b>Continue</b> when Benefits Hub confirms.",
        enter: function (H) { if (H.q('#thanksOk')) return; if (K0.cartHas(H) && !K0.newRef(H)) return; K0.clean(H); K0.ensureAdd(H, true); },
        target: finishTarget, tag: finishTag,
        done: function (H) { return doneOf(H, "Test0202", "OTCKC60", "HSAN"); } },
      { t: 'intro', eyebrow: 'Knowledge check', h: 'Nice work on the scenarios',
        sub: 'Now a short quiz: 8 questions, and you need <b>6</b> correct to pass. There is no limit on attempts.', au: 'CKP-03.mp3' }
    ].concat(quizScreens, [
      { t: 'results', auPass: 'CK-02A.mp3', auFail: 'CK-02B.mp3' },
      { t: 'certificate', au: 'CKP-04.mp3' }
    ])
  };
})();
