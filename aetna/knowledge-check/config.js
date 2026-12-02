/* Aetna Knowledge Check: name, four scenarios on the live Benefits Hub screens (Recovery at Home, Post Discharge,
   Personal Care, Companion Care), a 10-question quiz (70% to pass), results, and a printable certificate.
   Tasks are "blind": no pointer until the learner asks for a hint. Forms are partly filled in so the test is about decisions, not typing.
   `say` = narration script. */
(function () {
  function pcSecondaryOk(a) { var s = a.secondaryNeeds; return !!(s && s.some(function (x) { return x !== a.primaryNeed; })); }
  var contact = ['bestNumber', 'pp1_name', 'pp1_rel', 'pp1_phi'], dates = ['hospital', 'anticipatedDischarge', 'dischargeDate', 'careNeeded'];
  var R = GuideKit({ member: 'TEST-1001', program: 'RAH60', qty: 60, groups: [contact, dates, ['dx', 'conditions'], ['supportNeeds']] });
  var B = GuideKit({ member: 'TEST-1005', program: 'PD12', qty: 12, groups: [contact, dates, ['dxPd', 'conditions'], ['supportNeeds']] });
  var P = GuideKit({ member: 'TEST-1002', program: 'IHSPC80', qty: 80, groups: [contact, ['primaryNeed', 'secondaryNeeds']] });
  var C = GuideKit({ member: 'TEST-1006', program: 'CC40', qty: 8, groups: [['facility', 'facilityContact'], ['facilityPhone'], ['prefDates', 'prefTimes'], ['facilityRules'], ['ssbci']] });
  var S = R.S;

  function rahRef(H) { return H.member(R.MID).referrals.filter(function (r) { return r.program === 'RAH60'; })[0]; }
  function has(a, v) { return !!a && a.indexOf(v) >= 0; }

  /* pointer used only if the learner asks for a hint: home -> member -> tile -> Add Referral -> prompt -> service */
  function startTarget(K, tileTitle) {
    return function (H, doc) {
      var r = H.route();
      if (doc.querySelector('[data-tu="yes"]')) return doc.querySelector('[data-tu="yes"]');
      if (r.name === 'home') return doc.querySelector('#memberSearch');
      if (r.name === 'member') return S(H).tile[K.MID] !== H.authId(K.MID, K.PROG) ? doc.querySelector('.tile[title="' + tileTitle + '"]') : doc.querySelector('[data-add-ref]');
      if (r.name === 'add') return K.svcTarget(H);
      return null; };
  }
  function startTag(K) {
    return function (H) {
      var r = H.route();
      if (H.q('[data-tu="yes"]')) return 'Select Yes';
      if (r.name === 'home') return 'Type ' + K.MID;
      if (r.name === 'member') return S(H).tile[K.MID] !== H.authId(K.MID, K.PROG) ? 'Select this benefit' : 'Select Add Referral';
      return H.form() && H.form().svcOpen ? 'Select the service' : 'Select to search'; };
  }
  /* pointer for the "change service address" task */
  function addrTarget(K) {
    return function (H, doc) {
      if (doc.querySelector('#saveAddr')) {
        var m = H.member(K.MID), a1 = doc.querySelector('#a1'), a3 = doc.querySelector('#a3'), a4 = doc.querySelector('#a4'), a5 = doc.querySelector('#a5');
        if (a1.value === m.addr) return a1; if (a3.value === m.city) return a3; if (a4.value === m.state) return a4; if (a5.value === m.zip) return a5; return doc.querySelector('#saveAddr'); }
      return doc.querySelector('[data-addr]'); };
  }
  /* pointer for "add to cart, check out" (Aetna: one item at the full allotment, nothing to type) */
  function finishTarget(H, doc) {
    var r = H.route(), f = H.form();
    if (r.name === 'cart') return doc.querySelector('#confirmCo') || doc.querySelector('#checkout');
    if (r.name === 'add' && f && f.qty >= 1) return doc.querySelector('#addToCart');
    return doc.querySelector('#addToCart'); }
  function finishTag(H) { var r = H.route(), f = H.form(); if (r.name === 'cart') return H.q('#confirmCo') ? 'Select Confirm' : 'Select Checkout'; if (r.name === 'add' && f && f.qty >= 1) return 'Select Add to Cart'; return 'Select Add to Cart'; }

  /* the Recovery at Home referral, created for the learner and backdated so a discharge date can be entered after it */
  function ensureRah(H) {
    H.TM.closeDialog(); H.qa('.menu').forEach(function (m) { m.remove(); });
    if (!rahRef(H)) R.submit(H);
    var r = rahRef(H); r.received = '2027-03-02'; r.expires = '2027-04-01'; if (r.discharge) { r.discharge = ''; }
    if (!(S(H).route.name === 'member' && S(H).route.id === R.MID)) H.openMember(R.MID);
    delete S(H).tile[R.MID]; S(H).expanded = null; H.TM.render(); }
  function dischargeTarget(H, doc) {
    if (doc.querySelector('#dDate')) return doc.querySelector('#dDate').value ? doc.querySelector('#saveD') : doc.querySelector('#dDate');
    if (doc.querySelector('.menu [data-act="discharge"]')) return doc.querySelector('.menu [data-act="discharge"]');
    if (S(H).tile[R.MID] !== H.authId(R.MID, 'RAH60')) return doc.querySelector('.tile[title="Recovery at Home Program"]');
    if (S(H).expanded !== rahRef(H).id) return doc.querySelector('[data-expand]');
    return doc.querySelector('.actbtn.add'); }
  function dischargeTag(H) {
    if (H.q('#dDate')) return H.q('#dDate').value ? 'Select Save' : 'Enter 3/8/2027';
    if (H.q('.menu')) return 'Select Discharge date';
    if (S(H).tile[R.MID] !== H.authId(R.MID, 'RAH60')) return 'Select this benefit';
    if (S(H).expanded !== rahRef(H).id) return 'Expand the referral';
    return 'Select Add'; }

  var Q = [
    { eyebrow: 'Recovery at Home Program', q: 'You submit a Recovery at Home Program referral for a member who has an open In-Home Support Personal Care Services referral. What happens to the In-Home Support Personal Care Services referral?', opts: ['It is closed as Eligibility Failed.', 'It goes On Hold, and resumes when the Recovery at Home Program referral ends.', 'It keeps running alongside the Recovery at Home Program referral.', 'Its unused hours move to the Recovery at Home Program referral.'], ok: 1, explain: 'Recovery at Home Program hours apply first. The In-Home Support Personal Care Services referral goes on hold automatically and resumes when the Recovery at Home Program referral ends. You do not need to do anything.', say: 'Question one. You submit a Recovery at Home Program referral for a member who has an open In-Home Support Personal Care Services referral. What happens to the In-Home Support Personal Care Services referral?' },
    { eyebrow: 'Recovery at Home Program', q: 'A Recovery at Home Program referral was submitted on March 2, and THB has not entered the actual discharge date yet. When does it expire?', opts: ['30 days after submission, on April 1.', '30 days after the anticipated discharge date.', 'At the end of the quarter, on March 31.', 'On December 31.'], ok: 0, explain: 'Until THB enters the actual discharge date, a Recovery at Home Program referral expires 30 days after submission, and never later than 12/31. Once THB enters the actual discharge date, it moves to 30 days after discharge.', say: 'Question two. A Recovery at Home Program referral was submitted on March 2, and the actual discharge date has not been entered yet. When does it expire?' },
    { eyebrow: 'Recovery at Home Program', q: 'Who enters the actual discharge date on a Recovery at Home Program referral?', opts: ['The case manager, under Add > Discharge date, after the member goes home.', 'The case manager, by editing the anticipated discharge date.', 'The Helper Bees, after contacting the member. The referral then expires 30 days after discharge.', 'No one. The anticipated discharge date sets the expiration.'], ok: 2, explain: 'You enter the anticipated discharge date when you submit the referral. The Helper Bees confirm the actual discharge date with the member and enter it. That date moves the expiration to 30 days after discharge. You do not enter it yourself.', say: 'Question three. Who enters the actual discharge date on a Recovery at Home Program referral?' },
    { eyebrow: 'In-Home Support Post-Discharge', q: 'A member has used all 12 In-Home Support Post-Discharge hours and has a new discharge. Benefits Hub asks, "Does this member need a new In-Home Support Post-Discharge referral?" What do you answer?', opts: ['Close the old referral first, then answer.', 'Yes, new discharge. Hours go back to 12, and leftover hours do not add on top.', 'No, use remaining hours.', 'Neither. Submit a Zendesk ticket.'], ok: 1, explain: 'Answer Yes, new discharge. The hours go back to 12 for the new discharge. When no hours are left, the option to use remaining hours is hidden.', say: 'Question four. A member has used all 12 In-Home Support Post-Discharge hours and has a new discharge. Benefits Hub asks whether this member needs a new referral. What do you answer?' },
    { eyebrow: 'In-Home Support Post-Discharge', q: 'A member was readmitted while an In-Home Support Post-Discharge referral was still open, and has now been discharged again. You submit the new referral. What happens to the old one?', opts: ['It stays open next to the new one.', 'You must close it yourself before you submit.', 'It is marked Completed, and the unused hours return to the member.', 'Benefits Hub closes it as Eligibility Failed. Its unused hours expire.'], ok: 3, explain: 'You do not close the old referral. The cart warns you, and when you submit, Benefits Hub closes it as Eligibility Failed. Its unused hours expire and do not go back to the member.', say: 'Question five. A member was readmitted while an In-Home Support Post-Discharge referral was still open, and has now been discharged again. You submit the new referral. What happens to the old one?' },
    { eyebrow: 'In-Home Support Personal Care Services', q: 'What does an In-Home Support Personal Care Services referral require for support needs?', opts: ['A primary ADL and at least one different secondary ADL, so at least two ADLs.', 'At least one ADL. Everything else is optional.', 'All six ADLs.', 'Nothing. Support needs are optional.'], ok: 0, explain: 'The member must need help with at least two activities of daily living (ADLs). In-Home Support Personal Care Services asks for one primary ADL and at least one secondary ADL, which must be different from the primary.', say: 'Question six. What does an In-Home Support Personal Care Services referral require for support needs?' },
    { eyebrow: 'Companion Care', q: 'Which statement about Companion Care is true?', opts: ['A member can have one referral per month, and the facility questions are optional.', 'The facility questions are required, but the SSBCI condition is optional.', 'A member can have several active referrals in a quarter if the hours add up to their plan\'s allotment.', 'A member can have one active referral per calendar quarter. Every facility question is required, and at least one SSBCI chronic condition must be chosen.'], ok: 3, explain: 'Companion Care allows one active referral per member per calendar quarter, and that referral uses the plan\'s full quarterly allotment (40, 45, or 50 hours, depending on the plan), so a second one is stopped. All six facility questions are required open text, and at least one SSBCI condition must be chosen.', say: 'Question seven. Which statement about Companion Care is true?' },
    { eyebrow: 'Service address', q: 'Care will take place at a relative\'s home, not the address on file. When and how do you set that address?', opts: ['After checkout, by editing the referral.', 'By updating the address in the member\'s Overview.', 'On Add Referral, select (change service address) and enter it before you add to cart.', 'In the referral narrative.'], ok: 2, explain: 'Use (change service address) on the Add Referral page, before you add to cart. You cannot edit the address on the checkout screen, and the member\'s address on file does not change. After checkout the address cannot be edited, and any change then takes a Zendesk ticket.', say: 'Question eight. Care will take place at a relative\'s home, not the address on file. When and how do you set that address?' },
    { eyebrow: 'Notes', q: 'You add a note to a referral because a provider has not responded. What happens?', opts: ['The provider is notified.', 'The note is recorded on the referral, but it does not alert The Helper Bees. If something needs action, submit a Zendesk ticket.', 'The Helper Bees are alerted right away.', 'The referral is escalated automatically.'], ok: 1, explain: 'Notes record information within the referral. Adding a note does not alert The Helper Bees. If something needs action, submit a Zendesk ticket.', say: 'Question nine. You add a note to a referral because a provider has not responded. What happens?' },
    { eyebrow: 'Recovery at Home Program & In-Home Support Post-Discharge', q: 'On a Recovery at Home Program or In-Home Support Post-Discharge referral, the qualifying diagnosis and the chronic conditions questions both offer an N/A option. Which is correct?', opts: ['Choose N/A for both when you are not sure.', 'Both questions are required, and only one can be N/A. Choose a real diagnosis or at least one real chronic condition.', 'Only the diagnosis question is required.', 'Leave both blank and explain in the narrative.'], ok: 1, explain: 'Both questions are required, and a referral must be based on something real: a qualifying diagnosis (Recovery at Home Program) or at least one chronic condition (In-Home Support Post-Discharge). Choose N/A for one of them, never for both.', say: 'Question ten. Which statement about the diagnosis and chronic conditions questions is correct?' }
  ];
  var quizScreens = Q.map(function (q, n) {
    return { t: 'quiz', eyebrow: q.eyebrow, q: q.q, opts: q.opts.map(function (o, k) { return { label: o, correct: k === q.ok }; }), explain: q.explain };   // questions read on screen (no narration clip per question)
  });

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html',
    logo: '../assets/img/bee-icon.png',
    finishHref: '../Begin-Training.html',
    scenarios: [],
    certificate: {
      org: 'The Helper Bees &middot; Aetna Partner Training',
      desc: 'has successfully completed the Aetna Benefits Hub training, including all training modules and the final knowledge check.',
      congrats: 'You\'ve completed the Aetna Benefits Hub training. Save or print your certificate below. When you need a refresher later, the Resource Library has quick-reference job aids and FAQ for day-to-day questions.',
      libraryHref: '../library.html'
    },
    cover: {
      badge: 'Benefits Hub', title: 'Knowledge Check',
      sub: 'Put what you learned to work. You will handle four scenarios on the real Benefits Hub screens, one for each Aetna benefit, then answer a short quiz and earn your certificate of completion.',
      meta: [['~25 minutes', 'self-paced'], ['70% to pass', 'unlimited attempts']],
      au: 'kc_00_cover.mp3',
      say: 'This is the knowledge check, your chance to put everything together. You\'ll handle four realistic scenarios in Benefits Hub, one for each Aetna benefit, then take a short quiz, and earn your certificate. Think of it like your first week on the job: a member needs something, and you decide what to do. You\'ll use training members, so nothing here is real.'
    },

    screens: [
      { t: 'cover' },
      { t: 'name', au: 'kc_01_name.mp3', say: 'Before we start, enter your name. It goes on your certificate of completion, and it stays in your browser for this session, so it isn\'t sent anywhere.' },
      { t: 'intro', eyebrow: 'Put it all together', h: 'Four scenarios, then a quiz',
        sub: 'In each scenario you will do the task in Benefits Hub yourself. The screens stay in front of you, and the pointer stays off. If you get stuck, select <b>Need a hint</b>. The forms are partly filled in, so the test is about the decisions, not the typing.',
        cards: [
          { n: 1, b: 'Recovery at Home Program', s: 'Refer a member who is still in the hospital.' },
          { n: 2, b: 'In-Home Support Post-Discharge', s: 'Handle a readmission while a referral is open.' },
          { n: 3, b: 'In-Home Support Personal Care Services', s: 'Set up care at a different address, with the right support needs.' },
          { n: 4, b: 'Companion Care', s: 'Answer the facility questions for a member who lives in a partner facility.' }],
        au: 'kc_02_intro.mp3',
        say: 'Here\'s how this works. You\'ll handle four scenarios, one for each benefit. In each one, you do the task in Benefits Hub yourself, and the pointer stays off, so it\'s up to you to decide where to click. If you get stuck, select Need a hint, and the pointer will appear. Using a hint doesn\'t affect your result. The forms are partly filled in for you, so the point isn\'t typing. It\'s the decisions: which benefit, which choices, and what to watch for.' },

      /* ---------- Scenario 1: Recovery at Home ---------- */
      { id: 's1-start', blind: true, label: 'Scenario 1 of 4 · Task 1 of 3', kicker: 'Scenario 1 · Recovery at Home Program', au: 'kc_03_s1_start.mp3',
        h: 'Start the referral',
        sub: '<b>TEST-1001</b> was just admitted to the hospital with pneumonia and will need help at home afterward. Find the member and start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        say: 'Scenario one. A member has just been admitted to the hospital with pneumonia, and the care team expects they\'ll need help at home afterward. Find the member, then start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: startTarget(R, 'Recovery at Home Program'), tag: startTag(R),
        done: function (H) { var r = H.route(); return r.name === 'add' && r.id === R.MID && r.auth === H.authId(R.MID, 'RAH60'); } },

      { id: 's1-service', blind: true, label: 'Scenario 1 of 4 · Task 2 of 3', kicker: 'Scenario 1 · Recovery at Home Program', au: 'kc_04_s1_service.mp3',
        h: 'Choose the service and the diagnosis',
        sub: 'Choose the service, then the qualifying diagnosis: <b>pneumonia</b>. The other questions are filled in for you.',
        say: 'Choose the service, and then choose the qualifying diagnosis, which here is pneumonia. We\'ve filled in the other questions for you, so you can focus on those two.',
        enter: function (H) { R.ensureAdd(H, false); R.fill(H, 3); delete S(H).form.answers.dx; H.TM.render(); },
        target: function (H, doc) { return !(H.form() && H.form().svc) ? R.svcTarget(H) : doc.querySelector('#q-dx'); },
        tag: function (H) { return !(H.form() && H.form().svc) ? R.svcTag('Recovery at home - Aetna')(H) : 'Choose the diagnosis'; },
        done: function (H) { var f = H.form(); return !!(f && f.svc && f.svc !== 'PD' && /^Pneumonia/.test(f.answers.dx || '')); } },

      { id: 's1-submit', blind: true, label: 'Scenario 1 of 4 · Task 3 of 3', kicker: 'Scenario 1 · Recovery at Home Program', au: 'kc_05_s1_submit.mp3',
        h: 'Add to cart and submit',
        sub: 'Check the order details (one item, <b>60</b> points), then add to cart, check out, and confirm.',
        say: 'Check the order details. It\'s one item for the full sixty points. Then add the referral to the cart, check out, and confirm.',
        enter: function (H) { R.ensureForm(H, 3); },
        target: finishTarget, tag: finishTag,
        done: function (H) { var r = R.newRef(H); return R.submittedDone(H) && !!r && r.hours === 60; } },

      { id: 's2-start', blind: true, label: 'Scenario 2 of 4 · Task 1 of 2', kicker: 'Scenario 2 · In-Home Support Post-Discharge', au: 'kc_07_s2_start.mp3',
        h: 'Start the new referral',
        sub: '<b>TEST-1005</b> had an open In-Home Support Post-Discharge referral, was <b>readmitted</b> to the hospital, and has now been <b>discharged again</b>. They need help at home. Open the member and start a new referral for the benefit that fits. Answer any prompt that appears. Stop when you reach the Add Referral page.',
        say: 'Scenario two. This member had an open In-Home Support Post-Discharge referral, went back into the hospital, and has now been discharged again. They need help at home. Open the member, and start a new referral for the benefit that fits. If a question appears along the way, answer it based on what you\'ve learned. Stop when you reach the Add Referral page.',
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: startTarget(B, 'In-Home Support Post-Discharge'), tag: startTag(B),
        done: function (H) { var r = H.route(); return r.name === 'add' && r.id === B.MID && r.auth === H.authId(B.MID, 'PD12') && (B.auth(H).topUps || 0) >= 1; } },

      { id: 's2-submit', blind: true, label: 'Scenario 2 of 4 · Task 2 of 2', kicker: 'Scenario 2 · In-Home Support Post-Discharge', au: 'kc_08_s2_submit.mp3',
        h: 'Submit the new referral',
        sub: 'The questions are filled in for you. Add to cart, and read the cart notice. Then check out and confirm.',
        say: 'The questions are filled in, so go straight to the cart. Add the referral to the cart, and read the cart carefully before you check out, because there\'s something in there worth noticing. Then check out and confirm.',
        enter: function (H) { B.ensureForm(H, 3); },
        target: finishTarget, tag: finishTag,
        done: B.submittedDone },

      /* ---------- Scenario 3: Personal Care, different address ---------- */
      { id: 's3-start', blind: true, label: 'Scenario 3 of 4 · Task 1 of 3', kicker: 'Scenario 3 · In-Home Support Personal Care Services', au: 'kc_09_s3_start.mp3',
        h: 'Start the referral',
        sub: '<b>TEST-1002</b> needs help with <b>bathing</b> and <b>dressing</b>. Find the member and start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        say: 'Scenario three. This member needs help with bathing and dressing. Find the member, and start a referral for the benefit that fits. Stop when you reach the Add Referral page.',
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: startTarget(P, 'In-Home Support Personal Care Services'), tag: startTag(P),
        done: function (H) { var r = H.route(); return r.name === 'add' && r.id === P.MID && r.auth === H.authId(P.MID, 'IHSPC80'); } },

      { id: 's3-address', blind: true, label: 'Scenario 3 of 4 · Task 2 of 3', kicker: 'Scenario 3 · In-Home Support Personal Care Services', au: 'kc_10_s3_address.mp3',
        h: 'Set where care will take place',
        sub: 'For the next few weeks she is staying at her daughter\'s home: <b>12 Sample Road, Faketon, FL 33101</b>. Make sure care is set up at that address.',
        say: 'Here\'s a detail from the call: for the next few weeks, she\'s staying at her daughter\'s home, at twelve Sample Road, Faketon, Florida, three three one zero one. Make sure care is set up at that address.',
        enter: function (H) { P.ensureAdd(H, false); },
        target: addrTarget(P), tag: function (H) { return H.q('#saveAddr') ? 'Enter the new address' : 'Select to change'; },
        done: function (H) { var f = H.form(); return !!(f && /12 sample road/i.test(f.addr || '') && f.zip === '33101'); } },

      { id: 's3-submit', blind: true, label: 'Scenario 3 of 4 · Task 3 of 3', kicker: 'Scenario 3 · In-Home Support Personal Care Services', au: 'kc_11_s3_submit.mp3',
        h: 'Answer the support needs and submit',
        sub: 'The contact questions are filled in. Choose the service, then record her support needs: <b>bathing</b> as the primary need and <b>dressing</b> as a secondary need. Then add to cart, check out, and confirm.',
        say: 'Now choose the service, and record her support needs: bathing as the primary need, and dressing as a secondary need. The contact questions are filled in. Then add the referral to the cart, check out, and confirm.',
        enter: function (H) { P.ensureAdd(H, false); P.fill(H, 0); delete S(H).form.answers.primaryNeed; delete S(H).form.answers.secondaryNeeds; H.TM.render(); },
        target: function (H, doc) { var f = H.form(), r = H.route(); if (r.name === 'add' && !f.svc) return P.svcTarget(H); if (r.name === 'add' && !f.answers.primaryNeed) return doc.querySelector('#q-primaryNeed'); if (r.name === 'add' && !pcSecondaryOk(f.answers)) return doc.querySelector('#q-secondaryNeeds'); return finishTarget(H, doc); },
        tag: function (H) { var f = H.form(), r = H.route(); if (r.name === 'add' && !f.svc) return P.svcTag('Personal Care')(H); if (r.name === 'add' && !f.answers.primaryNeed) return 'Choose the primary need'; if (r.name === 'add' && !pcSecondaryOk(f.answers)) return 'Choose a secondary need'; return finishTag(H); },
        done: function (H) { var r = P.newRef(H); if (!(P.submittedDone(H) && r && r.hours === 80)) return false; var all = [r.answers.primaryNeed].concat(r.answers.secondaryNeeds || []); return has(all, 'ADL: Bathing & personal hygiene') && has(all, 'ADL: Dressing & grooming'); } },

      /* ---------- Scenario 4: Companion Care ---------- */
      { id: 's4-start', blind: true, label: 'Scenario 4 of 4 · Task 1 of 3', kicker: 'Scenario 4 · Companion Care', au: 'kc_12_s4_start.mp3',
        h: 'Start the referral',
        sub: '<b>TEST-1006</b> lives at <b>Sample Partner Facility</b> and has dementia. Find the member, start a referral for the benefit that fits, and choose the service.',
        say: 'Scenario four. This member lives at Sample Partner Facility, and has dementia. Find the member, start a referral for the benefit that fits, and choose the service.',
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: startTarget(C, 'Companion Care'), tag: startTag(C),
        done: function (H) { var r = H.route(), f = H.form(); return r.name === 'add' && r.id === C.MID && r.auth === H.authId(C.MID, 'CC40') && !!(f && f.svc); } },

      { id: 's4-questions', blind: true, label: 'Scenario 4 of 4 · Task 2 of 3', kicker: 'Scenario 4 · Companion Care', au: 'kc_13_s4_questions.mp3',
        h: 'Answer the facility questions',
        sub: 'Use these details and answer every question. <b>Facility:</b> Sample Partner Facility. <b>Contact:</b> Jordan Sample, Activities Director. <b>Phone and email:</b> 555-0150, sample@example.test. <b>Dates:</b> any weekday next week. <b>Times:</b> mornings between 9 and 11 AM. <b>Rules:</b> visitors check in at the front desk. <b>Condition:</b> dementia.',
        say: 'Now the facility questions. Use these details from the call. The facility is Sample Partner Facility. The contact is Jordan Sample, the activities director, and their number is five five five, zero one five zero, with the email sample at example dot test. Any weekday next week works, in the mornings, between nine and eleven. Visitors check in at the front desk. And the member has dementia. Answer every question.',
        enter: function (H) { C.ensureForm(H, -1); },
        target: function (H) { return C.missing(H, ['facility', 'facilityContact', 'facilityPhone', 'prefDates', 'prefTimes', 'facilityRules', 'ssbci']); }, tag: 'Answer this question',
        done: function (H) { var a = H.form().answers; return C.answered(H, ['facility', 'facilityContact', 'facilityPhone', 'prefDates', 'prefTimes', 'facilityRules']) && has(a.ssbci, 'Dementia'); } },

      { id: 's4-submit', blind: true, label: 'Scenario 4 of 4 · Task 3 of 3', kicker: 'Scenario 4 · Companion Care', au: 'kc_14_s4_submit.mp3',
        h: 'Add to cart and submit',
        sub: 'Check the order details (one item, <b>40</b> points), then add to cart, check out, and confirm.',
        say: 'Check the order details. It\'s one item for the full forty points. Add the referral to the cart, check out, and confirm.',
        enter: function (H) { C.ensureForm(H, 5); },
        target: finishTarget, tag: finishTag,
        done: function (H) { var r = C.newRef(H); return C.submittedDone(H) && !!r && r.hours === 40; } },

      /* ---------- quiz ---------- */
      { t: 'intro', eyebrow: 'Knowledge check', h: 'Nice work on the scenarios',
        sub: 'You handled a referral for each of the four Aetna benefits. Now a short quiz: 10 questions, and you need <b>7</b> correct to pass. There is no limit on attempts.',
        au: 'kc_15_quiz_intro.mp3',
        say: 'Nice work on the scenarios. You handled a referral for each Aetna benefit. Now a short quiz. There are ten questions, you need seven correct to pass, and you can retake it as many times as you need. After each answer, you\'ll see an explanation, so even the ones you miss are a chance to learn.' }
    ].concat(quizScreens, [
      { t: 'results', auPass: 'kc_16_results_pass.mp3', auFail: 'kc_17_results_fail.mp3',
        sayPass: 'Nice work, you passed! Continue to see your certificate of completion. You can print it, or save it as a P-D-F.',
        sayFail: 'Almost there. You need at least seven out of ten to pass, and you can try again as many times as you like. Review the explanations, and give it another go.' },
      { t: 'certificate', au: 'kc_18_certificate.mp3', say: 'Congratulations! You\'ve completed the Aetna Benefits Hub training. Save or print your certificate. And whenever you need a refresher, the Resource Library has job aids and an F-A-Q for day-to-day questions.' }
    ])
  };
})();
