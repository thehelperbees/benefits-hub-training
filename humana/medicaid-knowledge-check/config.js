/* Medicaid Knowledge Check: name, two scenarios on the live Benefits Hub screens (Meals, Fall Prevention Kit),
   a 10-question quiz (70% to pass), results, and a printable certificate.
   Tasks are "blind": no pointer until the learner asks for a hint. Forms are partly filled in so the test is about decisions, not typing.
   Both scenarios use TESTIS444 (Member Test4). `say` = narration script. */
(function () {
  var M = GuideKit({ member: 'TESTIS444', program: 'MEALS_MI', qty: 252, groups: [['mealDietary', 'mealAllergens']] });
  var F = GuideKit({ member: 'TESTIS444', program: 'FALL_MI', qty: 1, groups: [] });
  var S = M.S;
  function has(a, v) { return !!a && a.indexOf(v) >= 0; }

  /* pointer used only if the learner asks for a hint: home -> member -> tile -> Add Referral -> service */
  function startTarget(K, tileTitle) {
    return function (H, doc) {
      var r = H.route();
      if (r.name === 'home') return doc.querySelector('#memberSearch');
      if (r.name === 'member') return S(H).tile[K.MID] !== H.authId(K.MID, K.PROG) ? doc.querySelector('.tile[title="' + tileTitle + '"]') : doc.querySelector('[data-add-ref]');
      if (r.name === 'add') return K.svcTarget(H);
      return null; };
  }
  function startTag(K) {
    return function (H) {
      var r = H.route();
      if (r.name === 'home') return 'Type ' + K.MID;
      if (r.name === 'member') return S(H).tile[K.MID] !== H.authId(K.MID, K.PROG) ? 'Select this benefit' : 'Select Add Referral';
      return H.form() && H.form().svcOpen ? 'Select the service' : 'Select to search'; };
  }
  function addrTarget(K) {
    return function (H, doc) {
      if (doc.querySelector('#saveAddr')) {
        var m = H.member(K.MID), a1 = doc.querySelector('#a1'), a3 = doc.querySelector('#a3'), a4 = doc.querySelector('#a4'), a5 = doc.querySelector('#a5');
        if (a1.value === m.addr) return a1; if (a3.value === m.city) return a3; if (a4.value === m.state) return a4; if (a5.value === m.zip) return a5; return doc.querySelector('#saveAddr'); }
      return doc.querySelector('[data-addr]'); };
  }
  /* add to cart, check out, confirm, continue */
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
      explain: 'The service address can\'t be edited after the referral is created. Submit a Case Manager Request Form to have the referral closed, then submit a new referral with the correct address.',
      say: 'Question two. After checkout, you realize the service address on a referral is wrong. What do you do?' },
    { eyebrow: 'Cart', q: 'You have two referrals in the cart and select Checkout, then Confirm. What happens?',
      opts: ['Only the first referral is submitted.', 'Both referrals are submitted at the same time.', 'Each referral must be checked out separately.', 'Both are held until The Helper Bees approves them.'], ok: 1,
      explain: 'Everything in the cart is submitted together when you confirm. Check each item, and its service address, before you check out.',
      say: 'Question three. You have two referrals in the cart and select Checkout, then Confirm. What happens?' },
    { eyebrow: 'Getting help', q: 'Something on a referral needs action from The Helper Bees. What do you do?',
      opts: ['Add a note to the referral.', 'Submit a Case Manager Request Form with the Issue Type that matches the issue.', 'Wait for the provider to notice.', 'Edit the referral details yourself.'], ok: 1,
      explain: 'Case managers don\'t use notes to reach The Helper Bees. Submit a Case Manager Request Form, and choose the Issue Type that matches the issue you need resolved.',
      say: 'Question four. Something on a referral needs action from The Helper Bees. What do you do?' },
    { eyebrow: 'Referral status', q: 'Right after you submit a referral, its allowance shows as Pending. What does Pending mean?',
      opts: ['The allowance was used and can\'t be returned.', 'The referral was denied.', 'The allowance is being held while the referral is in progress.', 'The allowance was lost.'], ok: 2,
      explain: 'Pending means the allowance is temporarily held against the benefit while the referral is in progress. They are not available for other referrals, which helps prevent overuse of the benefit. They show as Used once the service is complete.',
      say: 'Question five. Right after you submit a referral, its allowance shows as pending. What does pending mean?' },
    { eyebrow: 'Meals', q: 'Which service questions are required on a Meals referral?',
      opts: ['None. All three are optional.', 'Dietary Meal Type and Allergens. Special Delivery Instructions is optional.', 'Only Allergens.', 'All three are required.'], ok: 1,
      explain: 'Dietary Meal Type and Allergens are required. Special Delivery Instructions/Allergens/Food Preferences is optional. If an allergen is anywhere in the meal kit, that meal won\'t be available to the member.',
      say: 'Question six. Which service questions are required on a Meals referral?' },
    { eyebrow: 'Fall Prevention Kit', q: 'How many Fall Prevention Kits can a member receive, and are there service questions to answer?',
      opts: ['One per lifetime, and there are no service questions.', 'One per year, and there are no service questions.', 'One per lifetime, with the same questions as Meals.', 'As many as the allowance allows.'], ok: 0,
      explain: 'A member gets one Fall Prevention Kit in their lifetime. The service has no service questions, so you choose it, check the order details, and add it to the cart.',
      say: 'Question seven. How many Fall Prevention Kits can a member receive, and are there service questions to answer?' },
    { eyebrow: 'Tracking a delivery', q: 'A care manager asks where a Meals delivery is. Where do you look in Benefits Hub?',
      opts: ['In the member\'s Overview.', 'In the referral\'s Key Dates.', 'In the referral\'s encounter, under Service Tasks, which show the delivery and tracking details.', 'In the cart.'], ok: 2,
      explain: 'Expand the referral, then open the encounter. Service Tasks show the delivery status, dates, tracking number, and carrier.',
      say: 'Question eight. A care manager asks where a Meals delivery is. Where do you look in Benefits Hub?' },
    { eyebrow: 'Request form', q: 'Which statement about the Medicaid Case Manager Request Form is true?',
      opts: ['Every field is required, including Attachments.', 'You must select the state, and every field except Attachments is required.', 'It has no Issue Type field.', 'The state is optional.'], ok: 1,
      explain: 'Your email, Member Name, Member ID, state (Illinois or Michigan), Issue Type, Subject, and Additional comments are required. Attachments are optional.',
      say: 'Question nine. Which statement about the Medicaid Case Manager Request Form is true?' },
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
      org: 'The Helper Bees &middot; Humana Medicaid Partner Training',
      desc: 'has successfully completed the Humana Medicaid Benefits Hub training, including all training modules and the final knowledge check.',
      congrats: 'You\'ve completed the Humana Medicaid Benefits Hub training. Save or print your certificate below. When you need a refresher later, the Resource Library has quick-reference job aids and FAQ for day-to-day questions.',
      libraryHref: '../library.html'
    },
    cover: {
      badge: 'Benefits Hub', title: 'Knowledge Check',
      sub: 'Put what you learned to work. You will handle two scenarios on the real Benefits Hub screens, one Meals referral and one Fall Prevention Kit referral, then answer a short quiz and earn your certificate of completion.',
      meta: [['~15 minutes', 'self-paced'], ['70% to pass', 'unlimited attempts']],
      au: 'mk_00_cover.mp3',
      say: 'This is the knowledge check, your chance to put everything together. You\'ll handle two realistic scenarios in Benefits Hub, a Meals referral and a Fall Prevention Kit referral, then take a short quiz, and earn your certificate. Think of it like your first week on the job: a member needs something, and you decide what to do. You\'ll use training members, so nothing here is real.'
    },

    screens: [
      { t: 'cover' },
      { t: 'name', au: 'kc_01_name.mp3', say: 'Before we start, enter your name. It goes on your certificate of completion, and it stays in your browser for this session, so it isn\'t sent anywhere.' },
      { t: 'intro', eyebrow: 'Put it all together', h: 'Two scenarios, then a quiz',
        sub: 'In each scenario you will do the task in Benefits Hub yourself. The screens stay in front of you, and the pointer stays off. If you get stuck, select <b>Need a hint</b>. The forms are partly filled in, so the test is about the decisions, not the typing.',
        cards: [
          { n: 1, b: 'Meals', s: 'Refer a member for meals, with the right dietary type and allergens.' },
          { n: 2, b: 'Fall Prevention Kit', s: 'Send a kit to a different address.' }],
        au: 'mk_02_intro.mp3',
        say: 'Here\'s how this works. You\'ll handle two scenarios. In each one, you do the task in Benefits Hub yourself, and the pointer stays off, so it\'s up to you to decide where to click. If you get stuck, select Need a hint, and the pointer will appear. Using a hint doesn\'t affect your result. The forms are partly filled in for you, so the point isn\'t typing. It\'s the decisions.' },

      /* ---------- Scenario 1: Meals ---------- */
      { id: 's1-start', blind: true, label: 'Scenario 1 of 2 · Task 1 of 3', kicker: 'Scenario 1 · Meals', au: 'mk_03_s1_start.mp3',
        h: 'Start the referral',
        sub: 'A care manager wants <b>meals</b> for the member with ID <b>TESTIS444</b>. Find the member and start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        say: 'Scenario one. A care manager wants meals for the member whose I-D is T-E-S-T-I-S four four four. Find the member, and start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: startTarget(M, 'Medicaid Meals'), tag: startTag(M),
        done: function (H) { var r = H.route(); return r.name === 'add' && r.id === M.MID && r.auth === H.authId(M.MID, 'MEALS_MI'); } },

      { id: 's1-service', blind: true, label: 'Scenario 1 of 2 · Task 2 of 3', kicker: 'Scenario 1 · Meals', au: 'mk_04_s1_service.mp3',
        h: 'Choose the service and answer the questions',
        sub: 'Choose the service. The member\'s care team asks for <b>Diabetes-Friendly</b> meals, and the member is allergic to <b>shellfish</b>. Answer the service questions to match.',
        say: 'Choose the service. The member\'s care team asks for diabetes-friendly meals, and the member is allergic to shellfish. Answer the service questions to match.',
        enter: function (H) { M.ensureAdd(H, false); var a = S(H).form.answers; delete a.mealDietary; delete a.mealAllergens; H.TM.render(); },
        target: function (H, doc) { var f = H.form(); if (!(f && f.svc)) return M.svcTarget(H); return !f.answers.mealDietary ? doc.querySelector('#q-mealDietary') : doc.querySelector('#q-mealAllergens'); },
        tag: function (H) { var f = H.form(); if (!(f && f.svc)) return M.svcTag('Hive to Table 21 Meals per Week')(H); return !f.answers.mealDietary ? 'Choose the meal type' : 'Choose the allergen'; },
        done: function (H) { var f = H.form(); return !!(f && f.svc && f.answers.mealDietary === 'Diabetes-Friendly' && has(f.answers.mealAllergens, 'Shellfish') && !has(f.answers.mealAllergens, 'None')); } },

      { id: 's1-submit', blind: true, label: 'Scenario 1 of 2 · Task 3 of 3', kicker: 'Scenario 1 · Meals', au: 'mk_05_s1_submit.mp3',
        h: 'Add to cart and submit',
        sub: 'Check the order details, then add to cart, check out, and confirm. Select <b>Continue</b> when Benefits Hub confirms.',
        say: 'Check the order details. Then add the referral to the cart, check out, and confirm. When Benefits Hub confirms the referral was submitted, click Continue.',
        enter: function (H) { M.ensureForm(H, M.GROUPS.length); var a = S(H).form.answers; a.mealDietary = 'Diabetes-Friendly'; a.mealAllergens = ['Shellfish']; H.TM.render(); },
        target: finishTarget, tag: finishTag,
        done: function (H) { var r = M.newRef(H); return M.submittedDone(H) && !!r && r.answers.mealDietary === 'Diabetes-Friendly'; } },

      /* ---------- Scenario 2: Fall Prevention Kit, different address ---------- */
      { id: 's2-start', blind: true, label: 'Scenario 2 of 2 · Task 1 of 3', kicker: 'Scenario 2 · Fall Prevention Kit', au: 'mk_06_s2_start.mp3',
        h: 'Start the referral',
        sub: 'A care manager is concerned that the member with ID <b>TESTIS444</b> is at risk for falls. Find the member and start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        say: 'Scenario two. A care manager is concerned that the same member is at risk for falls. Find the member, and start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: startTarget(F, 'Fall Prevention Kit'), tag: startTag(F),
        done: function (H) { var r = H.route(); return r.name === 'add' && r.id === F.MID && r.auth === H.authId(F.MID, 'FALL_MI'); } },

      { id: 's2-address', blind: true, label: 'Scenario 2 of 2 · Task 2 of 3', kicker: 'Scenario 2 · Fall Prevention Kit', au: 'mk_07_s2_address.mp3',
        h: 'Set where the kit will go, and choose the service',
        sub: 'The member is staying with a relative for now, at <b>12 Sample Road, Faketon, MI 48080</b>. Make sure the kit goes to that address, then choose the service.',
        say: 'Here\'s a detail from the call: the member is staying with a relative, at twelve Sample Road, Faketon, Michigan, four eight zero eight zero. Make sure the kit goes to that address, and then choose the service.',
        enter: function (H) { F.ensureAdd(H, false); },
        target: function (H, doc) { var f = H.form(); if (f && /12 sample road/i.test(f.addr || '') && f.zip === '48080') return F.svcTarget(H); return addrTarget(F)(H, doc); },
        tag: function (H) { var f = H.form(); if (f && /12 sample road/i.test(f.addr || '') && f.zip === '48080') return F.svcTag('Fall Prevention Kit')(H); return H.q('#saveAddr') ? 'Enter the new address' : 'Select to change'; },
        done: function (H) { var f = H.form(); return !!(f && /12 sample road/i.test(f.addr || '') && f.zip === '48080' && f.svc); } },

      { id: 's2-submit', blind: true, label: 'Scenario 2 of 2 · Task 3 of 3', kicker: 'Scenario 2 · Fall Prevention Kit', au: 'mk_08_s2_submit.mp3',
        h: 'Add to cart and submit',
        sub: 'Check the order details and the service address in the cart, then check out and confirm. Select <b>Continue</b> when Benefits Hub confirms.',
        say: 'Add the referral to the cart. In the cart, check the service address, because it can\'t be edited after checkout. Then check out, confirm, and click Continue.',
        enter: function (H) { F.ensureAdd(H, true); var f = S(H).form; if (!/12 sample road/i.test(f.addr || '')) { f.addr = '12 Sample Road'; f.city = 'Faketon'; f.state = 'MI'; f.zip = '48080'; } H.TM.render(); },
        target: finishTarget, tag: finishTag,
        done: function (H) { var r = F.newRef(H); return F.submittedDone(H) && !!r; } },

      /* ---------- quiz ---------- */
      { t: 'intro', eyebrow: 'Knowledge check', h: 'Nice work on the scenarios',
        sub: 'You handled a Meals referral and a Fall Prevention Kit referral. Now a short quiz: 10 questions, and you need <b>7</b> correct to pass. There is no limit on attempts.',
        au: 'mk_09_quiz_intro.mp3',
        say: 'Nice work on the scenarios. You handled a Meals referral and a Fall Prevention Kit referral. Now a short quiz. There are ten questions, you need seven correct to pass, and you can retake it as many times as you need. After each answer, you\'ll see an explanation, so even the ones you miss are a chance to learn.' }
    ].concat(quizScreens, [
      { t: 'results', auPass: 'kc_16_results_pass.mp3', auFail: 'kc_17_results_fail.mp3',
        sayPass: 'Nice work, you passed! Continue to see your certificate of completion. You can print it, or save it as a P-D-F.',
        sayFail: 'Almost there. You need at least seven out of ten to pass, and you can try again as many times as you like. Review the explanations, and give it another go.' },
      { t: 'certificate', au: 'mk_12_certificate.mp3', say: 'Congratulations! You\'ve completed the Humana Medicaid Benefits Hub training. Save or print your certificate. And whenever you need a refresher, the Resource Library has job aids and an F-A-Q for day-to-day questions.' }
    ])
  };
})();
