/* PHCS and Post Discharge Knowledge Check: name, two scenarios on the live Benefits Hub screens (PHCS Personal Care, Post Discharge),
   a 10-question quiz (70% to pass), results, and a printable certificate.
   Tasks are "blind": no pointer until the learner asks for a hint. Forms are partly filled in so the test is about decisions, not typing.
   Scenario 1 uses Test1414 (PHCS, 80 hours). Scenario 2 uses Test1515 (Post Discharge, 44 hours). `say` = narration script. */
(function () {
  var P = GuideKit({ member: 'Test1414', program: 'PHCS80', qty: 80, groups: [['pcNarr'], ['pcBathing', 'pcDressing', 'pcToileting', 'pcTransferring', 'pcMobility']] });
  var D = GuideKit({ member: 'Test1515', program: 'PD44', qty: 44, groups: [['pdNarr', 'pdDischarge'], ['pdBathing', 'pdDressing', 'pdToileting', 'pdTransferring', 'pdMobility']] });
  var S = P.S;
  var PC_ADL = ['pcBathing', 'pcDressing', 'pcToileting', 'pcTransferring', 'pcMobility'];
  var PD_ADL = ['pdBathing', 'pdDressing', 'pdToileting', 'pdTransferring', 'pdMobility'];
  function yn(v) { return String(v || '').trim().toLowerCase(); }
  function adlOk(a, keys, yesKeys) { return keys.every(function (k) { return yn(a[k]) === (yesKeys.indexOf(k) >= 0 ? 'yes' : 'no'); }); }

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
  function newAddr(f) { return !!f && /12 sample road/i.test(f.addr || '') && f.zip === '33102'; }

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
    { eyebrow: 'Hours', q: 'Right after you submit a referral, its hours show as Pending. What does Pending mean?',
      opts: ['The hours were used and can\'t be returned.', 'The referral was denied.', 'The hours are being held while the referral is in progress.', 'The hours were lost.'], ok: 2,
      explain: 'Pending means the hours are temporarily held against the benefit while the referral is in progress. They are not available for other referrals, which helps prevent overuse of the benefit.',
      say: 'Question five. Right after you submit a referral, its hours show as pending. What does pending mean?' },
    { eyebrow: 'PHCS', q: 'How should you handle the five help questions on a PHCS or Post Discharge referral?',
      opts: ['They are all optional.', 'Ask each one as written and record the member\'s actual answers.', 'Suggest answers so the member qualifies.', 'Skip the questions the member doesn\'t seem to need.'], ok: 1,
      explain: 'The five help questions are required. Ask each one as written and record the member\'s actual answers, and never suggest or lead them. The benefit is for members who need help with at least one of these areas, so the referral can only move forward when the answers show that need. This applies to both benefits.',
      say: 'Question six. How should you handle the five help questions on a PHCS or Post Discharge referral?' },
    { eyebrow: 'Post Discharge', q: 'What does a Post Discharge referral ask for that a PHCS referral does not, and what must be true of it?',
      opts: ['The patient\'s discharge date, within the last 30 days.', 'A second service address.', 'The member\'s date of birth.', 'A provider name.'], ok: 0,
      explain: 'A Post Discharge referral requires the patient\'s discharge date. The member must have been discharged, or be getting discharged, from a facility within the last 30 days. PHCS doesn\'t ask for one.',
      say: 'Question seven. What does a Post Discharge referral ask for that a PHCS referral does not, and what must be true of it?' },
    { eyebrow: 'Allowance', q: 'A member has the full 80-hour PHCS allowance. How many referrals does it take to use all of the hours?',
      opts: ['One. One referral uses the whole allowance.', 'Eighty, one per hour.', 'Two, one for each half.', 'One per month.'], ok: 0,
      explain: 'All of the hours are attached to one referral, so a single PHCS referral uses the full 80-hour allowance. Post Discharge works the same way with its 44 hours.',
      say: 'Question eight. A member has the full eighty-hour PHCS allowance. How many referrals does it take to use all of the hours?' },
    { eyebrow: 'Request form', q: 'Which statement about the PHCS and Post Discharge Case Manager Request Form is true?',
      opts: ['Every field is required, including Attachments.', 'Your email, Member Name, Member ID, Issue Type, Subject, and Additional comments are required. Attachments are optional.', 'It has no Issue Type field.', 'You must select the state.'], ok: 1,
      explain: 'Your email, Member Name, Member ID, Issue Type, Subject, and Additional comments are required. Attachments are optional. Choose the Issue Type that matches the issue you need resolved.',
      say: 'Question nine. Which statement about the PHCS and Post Discharge Case Manager Request Form is true?' },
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
      org: 'The Helper Bees &middot; Humana PHCS and Post Discharge Partner Training',
      desc: 'has successfully completed the Humana PHCS and Post Discharge Benefits Hub training, including all training modules and the final knowledge check.',
      congrats: 'You\'ve completed the Humana PHCS and Post Discharge Benefits Hub training. Save or print your certificate below. When you need a refresher later, the Resource Library has quick-reference job aids and FAQ for day-to-day questions.',
      libraryHref: '../library.html'
    },
    cover: {
      badge: 'Benefits Hub', title: 'Knowledge Check',
      sub: 'Put what you learned to work. You will handle two scenarios on the real Benefits Hub screens, one PHCS referral and one Post Discharge referral, then answer a short quiz and earn your certificate of completion.',
      meta: [['~15 minutes', 'self-paced'], ['70% to pass', 'unlimited attempts']],
      au: 'pk_00_cover.mp3',
      say: 'This is the knowledge check, your chance to put everything together. You\'ll handle two realistic scenarios in Benefits Hub, a PHCS referral and a Post Discharge referral, then take a short quiz, and earn your certificate. Think of it like your first week on the job: a member needs something, and you decide what to do. You\'ll use training members, so nothing here is real.'
    },

    screens: [
      { t: 'cover' },
      { t: 'name', au: 'kc_01_name.mp3', say: 'Before we start, enter your name. It goes on your certificate of completion, and it stays in your browser for this session, so it isn\'t sent anywhere.' },
      { t: 'intro', eyebrow: 'Put it all together', h: 'Two scenarios, then a quiz',
        sub: 'In each scenario you will do the task in Benefits Hub yourself. The screens stay in front of you, and the pointer stays off. If you get stuck, select <b>Need a hint</b>. The forms are partly filled in, so the test is about the decisions, not the typing.',
        cards: [
          { n: 1, b: 'PHCS', s: 'Refer a member for Personal Care, with the right answers to the help questions.' },
          { n: 2, b: 'Post Discharge', s: 'Use a different service address, enter the discharge date, and submit.' }],
        au: 'pk_02_intro.mp3',
        say: 'Here\'s how this works. You\'ll handle two scenarios. In each one, you do the task in Benefits Hub yourself, and the pointer stays off, so it\'s up to you to decide where to click. If you get stuck, select Need a hint, and the pointer will appear. Using a hint doesn\'t affect your result. The forms are partly filled in for you, so the point isn\'t typing. It\'s the decisions.' },

      /* ---------- Scenario 1: PHCS ---------- */
      { id: 's1-start', blind: true, label: 'Scenario 1 of 2 · Task 1 of 3', kicker: 'Scenario 1 · PHCS', au: 'pk_03_s1_start.mp3',
        h: 'Start the referral',
        sub: 'A care manager wants in-home <b>personal care</b> for the member with ID <b>Test1414</b>. Find the member and start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        say: 'Scenario one. A care manager wants in-home personal care for the member whose I-D is Test fourteen fourteen. Find the member, and start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: startTarget(P, 'PHCS'), tag: startTag(P),
        done: function (H) { var r = H.route(); return r.name === 'add' && r.id === P.MID && r.auth === H.authId(P.MID, 'PHCS80'); } },

      { id: 's1-service', blind: true, label: 'Scenario 1 of 2 · Task 2 of 3', kicker: 'Scenario 1 · PHCS', au: 'pk_04_s1_service.mp3',
        h: 'Choose the service and answer the questions',
        sub: 'Choose the service. The care manager says the member needs help with <b>bathing</b> and <b>toileting</b>, and nothing else. Answer the five help questions to match.',
        say: 'Choose the service. The care manager says the member needs help with bathing and toileting, and nothing else. Answer the five help questions to match.',
        enter: function (H) { P.ensureAdd(H, false); var a = S(H).form.answers; PC_ADL.forEach(function (k) { delete a[k]; }); H.TM.render(); },
        target: function (H, doc) { var f = H.form(); if (!(f && f.svc)) return P.svcTarget(H); return P.missing(H, PC_ADL) || doc.querySelector('#q-pcBathing'); },
        tag: function (H) { var f = H.form(); if (!(f && f.svc)) return P.svcTag('In Home Support')(H); return 'Answer each question'; },
        done: function (H) { var f = H.form(); return !!(f && f.svc && adlOk(f.answers, PC_ADL, ['pcBathing', 'pcToileting'])); } },

      { id: 's1-submit', blind: true, label: 'Scenario 1 of 2 · Task 3 of 3', kicker: 'Scenario 1 · PHCS', au: 'pk_05_s1_submit.mp3',
        h: 'Add to cart and submit',
        sub: 'Check the order details, then add to cart, check out, and confirm. Select <b>Continue</b> when Benefits Hub confirms.',
        say: 'Check the order details. Then add the referral to the cart, check out, and confirm. When Benefits Hub confirms the referral was submitted, click Continue.',
        enter: function (H) { P.ensureForm(H, P.GROUPS.length); var a = S(H).form.answers; a.pcBathing = 'Yes'; a.pcToileting = 'Yes'; a.pcDressing = 'No'; a.pcTransferring = 'No'; a.pcMobility = 'No'; H.TM.render(); },
        target: finishTarget, tag: finishTag,
        done: function (H) { var r = P.newRef(H); return P.submittedDone(H) && !!r && yn(r.answers.pcBathing) === 'yes'; } },

      /* ---------- Scenario 2: Post Discharge, different address ---------- */
      { id: 's2-start', blind: true, label: 'Scenario 2 of 2 · Task 1 of 4', kicker: 'Scenario 2 · Post Discharge', au: 'pk_06_s2_start.mp3',
        h: 'Start the referral',
        sub: 'A care manager has a member with ID <b>Test1515</b> who just came home from the hospital and needs help at home. Find the member and start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        say: 'Scenario two. A care manager has a member whose I-D is Test fifteen fifteen, who just came home from the hospital and needs help at home. Find the member, and start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: startTarget(D, 'Post Discharge'), tag: startTag(D),
        done: function (H) { var r = H.route(); return r.name === 'add' && r.id === D.MID && r.auth === H.authId(D.MID, 'PD44'); } },

      { id: 's2-address', blind: true, label: 'Scenario 2 of 2 · Task 2 of 4', kicker: 'Scenario 2 · Post Discharge', au: 'pk_07_s2_address.mp3',
        h: 'Set where the care will happen, and choose the service',
        sub: 'The member is recovering at a relative\'s home for now, at <b>12 Sample Road, Faketon, FL 33102</b>. Make sure the care goes to that address, then choose the service.',
        say: 'Here\'s a detail from the call: the member is recovering at a relative\'s home, at twelve Sample Road, Faketon, Florida, three three one zero two. Make sure the care goes to that address, and then choose the service.',
        enter: function (H) { D.ensureAdd(H, false); },
        target: function (H, doc) { var f = H.form(); if (newAddr(f)) return D.svcTarget(H); return addrTarget(D)(H, doc); },
        tag: function (H) { var f = H.form(); if (newAddr(f)) return D.svcTag('Post Discharge')(H); return H.q('#saveAddr') ? 'Enter the new address' : 'Select to change'; },
        done: function (H) { var f = H.form(); return !!(f && newAddr(f) && f.svc); } },

      { id: 's2-questions', blind: true, label: 'Scenario 2 of 2 · Task 3 of 4', kicker: 'Scenario 2 · Post Discharge', au: 'pk_08_s2_questions.mp3',
        h: 'Answer the service questions',
        sub: 'The member was discharged on <b>12/01/2026</b>. The care manager says they need help with <b>bathing</b> and <b>dressing</b>, and nothing else. Enter the discharge date and answer the five help questions to match.',
        say: 'The member was discharged on December first, twenty twenty-six. The care manager says they need help with bathing and dressing, and nothing else. Enter the discharge date, and answer the five help questions to match.',
        enter: function (H) { D.ensureAdd(H, true); var f = S(H).form; if (!newAddr(f)) { f.addr = '12 Sample Road'; f.city = 'Faketon'; f.state = 'FL'; f.zip = '33102'; } var a = f.answers; delete a.pdDischarge; PD_ADL.forEach(function (k) { delete a[k]; }); H.TM.render(); },
        target: function (H, doc) { var a = S(H).form.answers; if (!a.pdDischarge) return doc.querySelector('#q-pdDischarge'); return D.missing(H, PD_ADL) || doc.querySelector('#q-pdBathing'); },
        tag: function (H) { return !S(H).form.answers.pdDischarge ? 'Enter the discharge date' : 'Answer each question'; },
        done: function (H) { var a = S(H).form.answers; return a.pdDischarge === '2026-12-01' && adlOk(a, PD_ADL, ['pdBathing', 'pdDressing']); } },

      { id: 's2-submit', blind: true, label: 'Scenario 2 of 2 · Task 4 of 4', kicker: 'Scenario 2 · Post Discharge', au: 'pk_09_s2_submit.mp3',
        h: 'Add to cart and submit',
        sub: 'Check the order details and the service address in the cart, then check out and confirm. Select <b>Continue</b> when Benefits Hub confirms.',
        say: 'Add the referral to the cart. In the cart, check the service address, because it can\'t be edited after checkout. Then check out, confirm, and click Continue.',
        enter: function (H) { D.ensureForm(H, D.GROUPS.length); var f = S(H).form; if (!newAddr(f)) { f.addr = '12 Sample Road'; f.city = 'Faketon'; f.state = 'FL'; f.zip = '33102'; } var a = f.answers; a.pdDischarge = '2026-12-01'; a.pdBathing = 'Yes'; a.pdDressing = 'Yes'; a.pdToileting = 'No'; a.pdTransferring = 'No'; a.pdMobility = 'No'; H.TM.render(); },
        target: finishTarget, tag: finishTag,
        done: function (H) { var r = D.newRef(H); return D.submittedDone(H) && !!r; } },

      /* ---------- quiz ---------- */
      { t: 'intro', eyebrow: 'Knowledge check', h: 'Nice work on the scenarios',
        sub: 'You handled a PHCS referral and a Post Discharge referral. Now a short quiz: 10 questions, and you need <b>7</b> correct to pass. There is no limit on attempts.',
        au: 'pk_10_quiz_intro.mp3',
        say: 'Nice work on the scenarios. You handled a PHCS referral and a Post Discharge referral. Now a short quiz. There are ten questions, you need seven correct to pass, and you can retake it as many times as you need. After each answer, you\'ll see an explanation, so even the ones you miss are a chance to learn.' }
    ].concat(quizScreens, [
      { t: 'results', auPass: 'kc_16_results_pass.mp3', auFail: 'kc_17_results_fail.mp3',
        sayPass: 'Nice work, you passed! Continue to see your certificate of completion. You can print it, or save it as a P-D-F.',
        sayFail: 'Almost there. You need at least seven out of ten to pass, and you can try again as many times as you like. Review the explanations, and give it another go.' },
      { t: 'certificate', au: 'pk_13_certificate.mp3', say: 'Congratulations! You\'ve completed the Humana PHCS and Post Discharge Benefits Hub training. Save or print your certificate. And whenever you need a refresher, the Resource Library has job aids and an F-A-Q for day-to-day questions.' }
    ])
  };
})();
