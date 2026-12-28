/* C3A Knowledge Check: name, two scenarios on the live Benefits Hub screens (incontinence underwear item, Bill Pay), a 10-question quiz (70% to pass),
   results, and a printable certificate. Tasks are "blind": no pointer until the learner asks for a hint. Forms are partly filled in so the test is
   about decisions, not typing. Both scenarios use member Test999 (C3A, 500 points). `say` = narration script. */
(function () {
  var U = GuideKit({ member: 'Test999', program: 'C3A500', qty: 1, svc: 'UWM', cat: 'OTC Items', groups: [] });
  var B = GuideKit({ member: 'Test999', program: 'C3A500', qty: 1, svc: 'BILLPAY', cat: 'Financial Assistance', groups: [['bpDx', 'bpInvoice', 'bpPayeeCost', 'bpExpedite'], ['bpAmount', 'bpVendor'], ['bpPayee', 'bpPayeeAddr', 'bpPayeePhone', 'bpAcct'], ['bpMemberPhone', 'bpAttest', 'bpLandlord', 'bpInfo', 'bpDates']] });
  var S = U.S;
  function yn(v) { return String(v || '').trim().toLowerCase(); }
  function newOf(H, svc) { return H.member('Test999').referrals.filter(function (r) { return r.program === 'C3A500' && r.received === H.TM.CONFIG.today && r.svc === svc; })[0]; }
  function doneOf(H, svc) { return H.route().name === 'member' && !!newOf(H, svc) && S(H).cart.length === 0; }

  /* pointer used only if the learner asks for a hint: home -> member -> tile -> Add Referral -> category -> service */
  function startTarget(key) {
    return function (H, doc) {
      var r = H.route();
      if (r.name === 'home') return doc.querySelector('#memberSearch');
      if (r.name === 'member') return S(H).tile['Test999'] !== H.authId('Test999', 'C3A500') ? doc.querySelector('.tile[title="C3A"]') : doc.querySelector('[data-add-ref]');
      if (r.name === 'add') return svcHint(H, doc, key);
      return null; };
  }
  function startTag(key) {
    return function (H) {
      var r = H.route();
      if (r.name === 'home') return 'Type Test999';
      if (r.name === 'member') return S(H).tile['Test999'] !== H.authId('Test999', 'C3A500') ? 'Select this benefit' : 'Select Add Referral';
      return svcTag(H); };
  }
  function svcHint(H, doc, key) { var f = H.form(); if (f && f.svcOpen && doc.querySelector('[data-pick-svc="' + key + '"]')) return doc.querySelector('[data-pick-svc="' + key + '"]'); return (f && f.cat && f.cat !== 'All Categories') ? doc.querySelector('#svcSearch') : doc.querySelector('#catSel'); }
  function svcTag(H) { var f = H.form(); if (f && f.svcOpen) return 'Select the service'; return (f && f.cat && f.cat !== 'All Categories') ? 'Select to search' : 'Choose a category'; }
  function finishTarget(H, doc) {
    var r = H.route();
    if (doc.querySelector('#thanksOk')) return doc.querySelector('#thanksOk');
    if (r.name === 'cart') return doc.querySelector('#confirmCo') || doc.querySelector('#checkout');
    return doc.querySelector('#addToCart'); }
  function finishTag(H) { var r = H.route(); if (H.q('#thanksOk')) return 'Select Continue'; if (r.name === 'cart') return H.q('#confirmCo') ? 'Select Confirm' : 'Select Checkout'; return 'Select Add to Cart'; }

  var Q = [
    { eyebrow: 'Finding a member', q: 'You don\'t have a member\'s ID, so you use Advanced Search. What does it require?',
      opts: ['Last name only.', 'Last name and phone number.', 'First name, last name, and date of birth. All three are required.', 'Any one of first name, last name, or date of birth.'], ok: 2,
      explain: 'Always search with the member\'s H number when you have it, because it protects the member\'s personal information. Only when you don\'t have it, Advanced Search needs the first name, last name, and date of birth. All three are required.',
      say: 'Question one. You don\'t have a member\'s I-D, so you use Advanced Search. What does it require?' },
    { eyebrow: 'Service address', q: 'After checkout, you realize the service address on a referral is wrong. What do you do?',
      opts: ['Edit the address on the referral.', 'Call the member and ask them to update it.', 'Submit a Case Manager Request Form to close the referral, then submit a new one.', 'Update the address in the member\'s Overview.'], ok: 2,
      explain: 'The service address can\'t be edited after the referral is created. Submit a Case Manager Request Form to have the referral closed, then submit a new referral with the correct address. Wait until the referral is closed before you create the new one.',
      say: 'Question two. After checkout, you realize the service address on a referral is wrong. What do you do?' },
    { eyebrow: 'Cart', q: 'You have two referrals in the cart and select Checkout, then Confirm. What happens?',
      opts: ['Only the first referral is submitted.', 'Both referrals are submitted at the same time.', 'Each referral must be checked out separately.', 'Both are held until The Helper Bees approves them.'], ok: 1,
      explain: 'Everything in the cart is submitted together when you confirm. Check each item, and its service address, before you check out.',
      say: 'Question three. You have two referrals in the cart and select Checkout, then Confirm. What happens?' },
    { eyebrow: 'Getting help', q: 'Something on a referral needs action from The Helper Bees. What do you do?',
      opts: ['Add a note to the referral.', 'Submit a Case Manager Request Form with the Issue Type that matches the issue.', 'Wait for the provider to notice.', 'Edit the referral details yourself.'], ok: 1,
      explain: 'Case managers don\'t use notes to reach The Helper Bees. Submit a Case Manager Request Form, and choose the Issue Type that matches the issue you need resolved.',
      say: 'Question four. Something on a referral needs action from The Helper Bees. What do you do?' },
    { eyebrow: 'Points', q: 'Right after you submit a referral, its points show as Pending. What does Pending mean?',
      opts: ['The points were used and can\'t be returned.', 'The referral was denied.', 'The points are being held while the referral is in progress.', 'The points were lost.'], ok: 2,
      explain: 'Pending means the points are temporarily held against the benefit while the referral is in progress. They are not available for other referrals, which helps prevent overuse of the benefit.',
      say: 'Question five. Right after you submit a referral, its points show as pending. What does pending mean?' },
    { eyebrow: 'Service category', q: 'C3A has many services. What does the Service Category list do on the Add Referral page?',
      opts: ['It sets the number of points.', 'It narrows the list of services to the category you choose.', 'It changes the service address.', 'It picks the provider.'], ok: 1,
      explain: 'Choose a category, such as OTC Items, Transportation, or Financial Assistance, and the services list shows only that category. Then choose the service.',
      say: 'Question six. C3A has many services. What does the service category list do on the Add Referral page?' },
    { eyebrow: 'Bill Pay', q: 'How are the points set for a Bill Pay referral?',
      opts: ['A fixed 60 points for every bill.', 'By the Total Expected Transaction Amount you enter in the service questions.', 'By the Invoice date.', 'By the payee\'s phone number.'], ok: 1,
      explain: 'Bill Pay is priced by the amount. The Total Expected Transaction Amount you enter sets the points for the referral, so the points show as 0.00 until you enter it.',
      say: 'Question seven. How are the points set for a bill pay referral?' },
    { eyebrow: 'Transportation', q: 'You are creating a One-way Health-related Rideshare referral. What should you allow when you choose the ride date?',
      opts: ['One business day for booking.', 'Thirty days for approval.', 'Nothing. Rides are booked instantly.', 'The member\'s next discharge date.'], ok: 0,
      explain: 'The Ride date question asks you to allow one business day for booking.',
      say: 'Question eight. You are creating a one-way health-related rideshare referral. What should you allow when you choose the ride date?' },
    { eyebrow: 'Request form', q: 'Which statement about the C3A Case Manager Request Form is true?',
      opts: ['Every field is required, including Attachments.', 'Your email, Member Name, Member ID, Issue Type, Subject, and Additional comments are required. Referral ID is for when it applies, and Attachments are optional.', 'It has no Issue Type field.', 'You must select the state.'], ok: 1,
      explain: 'Your email, Member Name, Member ID, Issue Type, Subject, and Additional comments are required. Include the Referral ID if applicable. Attachments are optional. Choose the Issue Type that matches the issue you need resolved.',
      say: 'Question nine. Which statement about the C3A Case Manager Request Form is true?' },
    { eyebrow: 'Issue Types', q: 'How should you choose the Issue Type on a Case Manager Request Form?',
      opts: ['Pick the one that reaches the team you want.', 'Pick the one that matches the issue you need resolved.', 'Always pick the first one in the list.', 'Leave it blank.'], ok: 1,
      explain: 'Choose the Issue Type by the issue you need resolved, not by the team you want to reach. Once you submit, no email or follow-up is needed from you.',
      say: 'Question ten. How should you choose the Issue Type on a Case Manager Request Form?' }
  ];
  var quizScreens = Q.map(function (q) {
    return { t: 'quiz', eyebrow: q.eyebrow, q: q.q, opts: q.opts.map(function (o, k) { return { label: o, correct: k === q.ok }; }), explain: q.explain };
  });

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html',
    logo: '../assets/img/bee-icon.png',
    finishHref: '../Begin-Training.html',
    scenarios: [],
    certificate: {
      org: 'The Helper Bees &middot; Humana C3A Partner Training',
      desc: 'has successfully completed the Humana C3A Benefits Hub training, including all training modules and the final knowledge check.',
      congrats: 'You\'ve completed the Humana C3A Benefits Hub training. Save or print your certificate below. When you need a refresher later, the Resource Library has quick-reference job aids and FAQ for day-to-day questions.',
      libraryHref: '../library.html'
    },
    cover: {
      badge: 'Benefits Hub', title: 'Knowledge Check',
      sub: 'Put what you learned to work. You will handle two scenarios on the real Benefits Hub screens, one Items referral and one Bill Pay referral, then answer a short quiz and earn your certificate of completion.',
      meta: [['~15 minutes', 'self-paced'], ['70% to pass', 'unlimited attempts']],
      au: 'ck_00_cover.mp3',
      say: 'This is the knowledge check, your chance to put everything together. You\'ll handle two realistic scenarios in Benefits Hub, an items referral and a bill pay referral, then take a short quiz, and earn your certificate. Think of it like your first week on the job: a member needs something, and you decide what to do. You\'ll use training members, so nothing here is real.'
    },

    screens: [
      { t: 'cover' },
      { t: 'name', au: 'kc_01_name.mp3', say: 'Before we start, enter your name. It goes on your certificate of completion, and it stays in your browser for this session, so it isn\'t sent anywhere.' },
      { t: 'intro', eyebrow: 'Put it all together', h: 'Two scenarios, then a quiz',
        sub: 'In each scenario you will do the task in Benefits Hub yourself. The screens stay in front of you, and the pointer stays off. If you get stuck, select <b>Need a hint</b>. The forms are partly filled in, so the test is about the decisions, not the typing.',
        cards: [
          { n: 1, b: 'Items', s: 'Find the right category, choose the incontinence underwear item, and submit.' },
          { n: 2, b: 'Bill Pay', s: 'Choose Bill Pay, enter the amount that sets the points, and submit.' }],
        au: 'ck_02_intro.mp3',
        say: 'Here\'s how this works. You\'ll handle two scenarios. In each one, you do the task in Benefits Hub yourself, and the pointer stays off, so it\'s up to you to decide where to click. If you get stuck, select Need a hint, and the pointer will appear. Using a hint doesn\'t affect your result. The forms are partly filled in for you, so the point isn\'t typing. It\'s the decisions.' },

      /* ---------- Scenario 1: Items ---------- */
      { id: 's1-start', blind: true, label: 'Scenario 1 of 2 · Task 1 of 3', kicker: 'Scenario 1 · Items', au: 'ck_03_s1_start.mp3',
        h: 'Start the referral',
        sub: 'A care manager wants <b>incontinence underwear for men</b> delivered to the home of the member with ID <b>Test999</b>. Find the member and start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        say: 'Scenario one. A care manager wants incontinence underwear for men delivered to the home of the member whose I-D is Test nine nine nine. Find the member, and start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: startTarget('UWM'), tag: startTag('UWM'),
        done: function (H) { var r = H.route(); return r.name === 'add' && r.id === 'Test999' && r.auth === H.authId('Test999', 'C3A500'); } },

      { id: 's1-service', blind: true, label: 'Scenario 1 of 2 · Task 2 of 3', kicker: 'Scenario 1 · Items', au: 'ck_04_s1_service.mp3',
        h: 'Choose the service',
        sub: 'Use the <b>Service Category</b> list to find the right category, then choose the <b>Pull on Disposable Incontinence Brief for Men</b> item (heavy absorbency, Lg/XL).',
        say: 'Use the service category list to find the right category, and then choose the pull-on disposable incontinence brief for men, heavy absorbency, large or extra large.',
        enter: function (H) { U.ensureAdd(H, false); },
        target: function (H, doc) { return svcHint(H, doc, 'UWM'); }, tag: svcTag,
        done: function (H) { var f = H.form(); return !!(f && f.svc === 'UWM'); } },

      { id: 's1-submit', blind: true, label: 'Scenario 1 of 2 · Task 3 of 3', kicker: 'Scenario 1 · Items', au: 'ck_05_s1_submit.mp3',
        h: 'Add to cart and submit',
        sub: 'Check the order details and the service address, then add to cart, check out, and confirm. Select <b>Continue</b> when Benefits Hub confirms.',
        say: 'Check the order details and the service address. Then add the referral to the cart, check out, and confirm. When Benefits Hub confirms the referral was submitted, click Continue.',
        enter: function (H) { U.ensureForm(H, 0); },
        target: finishTarget, tag: finishTag,
        done: function (H) { return doneOf(H, 'UWM'); } },

      /* ---------- Scenario 2: Bill Pay ---------- */
      { id: 's2-start', blind: true, label: 'Scenario 2 of 2 · Task 1 of 4', kicker: 'Scenario 2 · Bill Pay', au: 'ck_06_s2_start.mp3',
        h: 'Start the referral',
        sub: 'The same member needs help with an approved expense, an <b>electric bill</b> of $120.00. Start another referral for the member with ID <b>Test999</b>. Stop when you reach the Add Referral page.',
        say: 'Scenario two. The same member needs help with an approved expense, an electric bill of one hundred twenty dollars. Start another referral for the member whose I-D is Test nine nine nine. Stop when you reach the Add Referral page.',
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: startTarget('BILLPAY'), tag: startTag('BILLPAY'),
        done: function (H) { var r = H.route(); return r.name === 'add' && r.id === 'Test999' && r.auth === H.authId('Test999', 'C3A500'); } },

      { id: 's2-service', blind: true, label: 'Scenario 2 of 2 · Task 2 of 4', kicker: 'Scenario 2 · Bill Pay', au: 'ck_07_s2_service.mp3',
        h: 'Choose the service',
        sub: 'Find the category for financial assistance, then choose the <b>Bill Pay</b> service.',
        say: 'Find the category for financial assistance, and then choose the bill pay service.',
        enter: function (H) { B.ensureAdd(H, false); },
        target: function (H, doc) { return svcHint(H, doc, 'BILLPAY'); }, tag: svcTag,
        done: function (H) { var f = H.form(); return !!(f && f.svc === 'BILLPAY'); } },

      { id: 's2-amount', blind: true, label: 'Scenario 2 of 2 · Task 3 of 4', kicker: 'Scenario 2 · Bill Pay', au: 'ck_08_s2_amount.mp3',
        h: 'Enter the amount',
        sub: 'The rest of the questions are filled in for you. Enter the <b>Total Expected Transaction Amount</b> for the $120.00 bill. This amount sets the points.',
        say: 'The rest of the questions are filled in for you. Enter the total expected transaction amount for the one hundred twenty dollar bill. This amount sets the points for the referral.',
        enter: function (H) { B.ensureForm(H, B.GROUPS.length - 1); var a = S(H).form.answers; delete a.bpAmount; H.TM.render(); },
        target: function (H, doc) { return doc.querySelector('#q-bpAmount'); }, tag: 'Enter the amount',
        done: function (H) { var a = S(H).form.answers; return parseFloat(a.bpAmount) === 120; } },

      { id: 's2-submit', blind: true, label: 'Scenario 2 of 2 · Task 4 of 4', kicker: 'Scenario 2 · Bill Pay', au: 'ck_09_s2_submit.mp3',
        h: 'Add to cart and submit',
        sub: 'Check the points in Order Details, then add to cart, check out, and confirm. Select <b>Continue</b> when Benefits Hub confirms.',
        say: 'Check the points in order details. Then add the referral to the cart, check out, and confirm. When Benefits Hub confirms, click Continue.',
        enter: function (H) { B.ensureForm(H, B.GROUPS.length); S(H).form.answers.bpAmount = '120'; H.TM.render(); },
        target: finishTarget, tag: finishTag,
        done: function (H) { var r = newOf(H, 'BILLPAY'); return doneOf(H, 'BILLPAY') && !!r && parseFloat(r.answers.bpAmount) === 120; } },

      /* ---------- quiz ---------- */
      { t: 'intro', eyebrow: 'Knowledge check', h: 'Nice work on the scenarios',
        sub: 'You handled an Items referral and a Bill Pay referral. Now a short quiz: 10 questions, and you need <b>7</b> correct to pass. There is no limit on attempts.',
        au: 'ck_10_quiz_intro.mp3',
        say: 'Nice work on the scenarios. You handled an items referral and a bill pay referral. Now a short quiz. There are ten questions, you need seven correct to pass, and you can retake it as many times as you need. After each answer, you\'ll see an explanation, so even the ones you miss are a chance to learn.' }
    ].concat(quizScreens, [
      { t: 'results', auPass: 'kc_16_results_pass.mp3', auFail: 'kc_17_results_fail.mp3',
        sayPass: 'Nice work, you passed! Continue to see your certificate of completion. You can print it, or save it as a P-D-F.',
        sayFail: 'Almost there. You need at least seven out of ten to pass, and you can try again as many times as you like. Review the explanations, and give it another go.' },
      { t: 'certificate', au: 'ck_13_certificate.mp3', say: 'Congratulations! You\'ve completed the Humana C3A Benefits Hub training. Save or print your certificate. And whenever you need a refresher, the Resource Library has job aids and an F-A-Q for day-to-day questions.' }
    ])
  };
})();
