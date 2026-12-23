/* Perennial Knowledge Check: name, 2 scenarios on the practice Benefits Hub (blind tasks with an optional hint), a 13-question quiz (70% to pass), results, and a printable certificate. */
(function () {
  var K0 = CurKit({"member": "Test0606", "program": "IHS60", "qty": 1, "groups": [], "svc": "PC", "cat": "In Home Support", "qtyN": 60});
  var K1 = CurKit({"member": "Test0606", "program": "OTCD40", "qty": 1, "groups": [], "svc": "HSAN", "cat": "OTC Items"});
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

  var Q = [{"eyebrow": "Finding a member", "q": "You don't have a member's number, so you use Advanced Search. What does it require?", "opts": ["Last name only.", "Last name and phone number.", "First name, last name, and date of birth. All three are required.", "Any one of first name, last name, or date of birth."], "ok": 2, "explain": "You normally search with the member number. When you do not have it, Advanced Search needs the first name, last name, and date of birth. All three are required."}, {"eyebrow": "Reading the member page", "q": "You want to see what changed recently for a member without opening a benefit. Where do you look?", "opts": ["The Plan Allowance box.", "The Recent Activity panel next to the overview.", "The Service Category list.", "The shopping cart."], "ok": 1, "explain": "Recent Activity shows the member's last authorization update and recent referral activity."}, {"eyebrow": "Ordering and escalating", "q": "A member needs two rides of the same ride type with different destinations. What do you do?", "opts": ["Put both in one cart", "Check out each ride separately", "Order one ride and add a note for the second"], "ok": 1, "explain": "When the same service is in a cart twice with different answers, Benefits Hub can keep only the last answers. Check them out one at a time."}, {"eyebrow": "Ordering and escalating", "q": "Add to Cart is grayed out on a ride. What is most likely missing?", "opts": ["A provider", "THB approval", "A required answer, marked with a red asterisk"], "ok": 2, "explain": "Add to Cart stays disabled until every required service question is answered."}, {"eyebrow": "Ordering and escalating", "q": "How many hours does one point of In-Home Support buy?", "opts": ["1 point = $1", "1 point = 1 hour", "1 point = 15 minutes"], "ok": 1, "explain": "For In-Home Support, 1 point equals 1 hour."}, {"eyebrow": "Ordering and escalating", "q": "A member has 60 hours of In-Home Support. How should you order?", "opts": ["10 hours now, more later", "The full 60 hours", "1 hour at a time"], "ok": 1, "explain": "Order the full allowance. The member schedules hours with the provider all year."}, {"eyebrow": "Ordering and escalating", "q": "An OTC cart is over the member's dollar balance. What happens at checkout?", "opts": ["Checkout is blocked with an error", "The extra is charged to the member", "It goes through and THB adjusts it"], "ok": 0, "explain": "The cart cannot go over the balance. Remove items or lower quantities."}, {"eyebrow": "Ordering and escalating", "q": "Which question must you answer on a Rent/Mortgage referral?", "opts": ["The provider name", "The ride date", "The month the reimbursement applies to"], "ok": 2, "explain": "The Rent/Mortgage service asks one required question: the month the reimbursement applies to."}, {"eyebrow": "Ordering and escalating", "q": "After you check out a Rent/Mortgage referral, the tile shows Pending 75.00 and Remaining 0.00. What does this mean?", "opts": ["The referral failed", "The referral committed the whole allowance, as expected", "You must delete it and order again"], "ok": 1, "explain": "The referral uses the whole allowance. Pending holds the points and Remaining goes to 0.00."}, {"eyebrow": "Ordering and escalating", "q": "You add a note to a referral. Does THB get an alert?", "opts": ["No. Open a Zendesk ticket if someone needs to act", "Only for urgent notes", "Yes"], "ok": 0, "explain": "Adding a note does not alert THB."}, {"eyebrow": "Ordering and escalating", "q": "A referral shows the wrong status. What do you do?", "opts": ["Add a note and wait", "Change the status yourself on the referral", "Open a Zendesk ticket"], "ok": 2, "explain": "Case managers cannot edit referral status. Zendesk is the default route, and a note does not alert THB."}, {"eyebrow": "Ordering and escalating", "q": "You notice the service address in the cart is wrong, after you have already checked out. What now?", "opts": ["Edit the address on the referral", "Open a Zendesk ticket so THB can close the referral, then submit it again", "Delete the member and start over"], "ok": 1, "explain": "A service address cannot be edited after the referral is created."}, {"eyebrow": "Ordering and escalating", "q": "When should you email your Account Coordinator?", "opts": ["Only if the request is urgent, and include the Zendesk ticket number", "Never", "For every issue"], "ok": 0, "explain": "Zendesk first. Email is only for urgent requests, with the ticket number."}];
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
      desc: 'has successfully completed the Curana Perennial Benefits Hub training, including all training modules and the final knowledge check.',
      congrats: 'You have completed the Curana Perennial Benefits Hub training. Save or print your certificate below. When you need a refresher later, the Resource Library has quick-reference job aids and the FAQ for day-to-day questions.',
      libraryHref: '../library.html'
    },
    cover: {
      badge: 'Benefits Hub', title: 'Knowledge Check',
      sub: "Put what you learned to work. You will handle two scenarios on the practice Benefits Hub, then answer a short quiz and earn your certificate of completion.",
      meta: [['~15 minutes', 'self-paced'], ['70% to pass', 'unlimited attempts']],
      au: 'CKP-00.mp3'
    },
    screens: [
      { t: 'cover' },
      { t: 'name', au: 'CKP-01.mp3' },
      { t: 'intro', eyebrow: 'Put it all together', h: "Two scenarios, then a quiz",
        sub: 'In each scenario you will do the task in Benefits Hub yourself. The screens stay in front of you, and the pointer stays off. If you get stuck, select <b>Need a hint</b>. The forms are partly filled in, so the test is about the decisions, not the typing.',
        cards: [{"n": 1, "b": "In-Home Support", "s": "Start the referral, choose the service, enter the full allowance, and submit."}, {"n": 2, "b": "Over the Counter items", "s": "Choose the item, stay within the allowance, and submit."}], au: 'CKP-02.mp3' },
      { id: "s1-start", blind: true, label: "Scenario 1 of 2 · Task 1 of 4", kicker: "Scenario 1 · In-Home Support", au: "CKP-S1A.mp3",
        h: "Start the referral",
        sub: "A case manager needs <b>In-Home Support hours</b> for the member with ID <b>Test0606</b>. Find the member and start a referral for the benefit that fits. Stop when you reach the Add Referral page.",
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: startTarget("Test0606", "In-Home Support", "IHS60"), tag: startTag("Test0606", "IHS60"),
        done: function (H) { return (function () { var r = H.route(); return r.name === 'add' && r.id === "Test0606" && r.auth === H.authId("Test0606", "IHS60"); })(); } },
      { id: "s1-service", blind: true, keep: true, label: "Scenario 1 of 2 · Task 2 of 4", kicker: "Scenario 1 · In-Home Support", au: "CKP-S1B.mp3",
        h: "Choose the service",
        sub: "Use the <b>Service Category</b> list to find the right category, then choose <b>Personal Care</b>.",
        enter: function (H) { K0.clean(H); K0.ensureAdd(H, false); },
        target: function (H, doc) { return svcHint(H, doc, "PC"); }, tag: svcTag,
        done: function (H) { return doneOf(H, "Test0606", "IHS60", "PC", 60) || !!(H.form() && H.form().svc === "PC"); } },
      { id: "s1-hours", blind: true, keep: true, label: "Scenario 1 of 2 · Task 3 of 4", kicker: "Scenario 1 · In-Home Support", au: "CKP-S1C.mp3",
        h: "Enter the hours",
        sub: "The member should use the <b>full allowance</b> of <b>60 hours</b>. Type it in the <b>Quantity</b> box.",
        enter: function (H) { K0.clean(H); K0.ensureAdd(H, true); K0.setN(H, 0); },
        target: '#qty', tag: 'Enter the hours',
        done: function (H) { return doneOf(H, "Test0606", "IHS60", "PC", 60) || K0.nIs(60)(H); } },
      { id: "s1-submit", blind: true, keep: true, label: "Scenario 1 of 2 · Task 4 of 4", kicker: "Scenario 1 · In-Home Support", au: "CKP-S1D.mp3",
        h: "Add to cart and submit",
        sub: "Check the order details and the service address, then add to cart, check out, and confirm. Select <b>Continue</b> when Benefits Hub confirms.",
        enter: function (H) { if (H.q('#thanksOk')) return; if (K0.cartHas(H) && !K0.newRef(H)) return; K0.clean(H); K0.ensureAdd(H, true); K0.setN(H, 60); },
        target: finishTarget, tag: finishTag,
        done: function (H) { return doneOf(H, "Test0606", "IHS60", "PC", 60); } },
      { id: "s2-start", blind: true, label: "Scenario 2 of 2 · Task 1 of 3", kicker: "Scenario 2 · Over the Counter items", au: "CKP-S2A.mp3",
        h: "Start the referral",
        sub: "A case manager needs <b>hand sanitizer</b> for the member with ID <b>Test0606</b>. Find the member and start a referral for the benefit that fits. Stop when you reach the Add Referral page.",
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: startTarget("Test0606", "Over the Counter items", "OTCD40"), tag: startTag("Test0606", "OTCD40"),
        done: function (H) { return (function () { var r = H.route(); return r.name === 'add' && r.id === "Test0606" && r.auth === H.authId("Test0606", "OTCD40"); })(); } },
      { id: "s2-service", blind: true, keep: true, label: "Scenario 2 of 2 · Task 2 of 3", kicker: "Scenario 2 · Over the Counter items", au: "CKP-S2B.mp3",
        h: "Choose the service",
        sub: "Use the <b>Service Category</b> list to find the right category, then choose <b>Hand sanitizer</b>.",
        enter: function (H) { K1.clean(H); K1.ensureAdd(H, false); },
        target: function (H, doc) { return svcHint(H, doc, "HSAN"); }, tag: svcTag,
        done: function (H) { return doneOf(H, "Test0606", "OTCD40", "HSAN") || !!(H.form() && H.form().svc === "HSAN"); } },
      { id: "s2-submit", blind: true, keep: true, label: "Scenario 2 of 2 · Task 3 of 3", kicker: "Scenario 2 · Over the Counter items", au: "CKP-S2D.mp3",
        h: "Add to cart and submit",
        sub: "Check the order details and the service address, then add to cart, check out, and confirm. Select <b>Continue</b> when Benefits Hub confirms.",
        enter: function (H) { if (H.q('#thanksOk')) return; if (K1.cartHas(H) && !K1.newRef(H)) return; K1.clean(H); K1.ensureAdd(H, true); },
        target: finishTarget, tag: finishTag,
        done: function (H) { return doneOf(H, "Test0606", "OTCD40", "HSAN"); } },
      { t: 'intro', eyebrow: 'Knowledge check', h: 'Nice work on the scenarios',
        sub: 'Now a short quiz: 13 questions, and you need <b>10</b> correct to pass. There is no limit on attempts.', au: 'CKP-03.mp3' }
    ].concat(quizScreens, [
      { t: 'results', auPass: 'CK-02A.mp3', auFail: 'CK-02B.mp3' },
      { t: 'certificate', au: 'CKP-04.mp3' }
    ])
  };
})();
