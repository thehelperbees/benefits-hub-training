/* Knowledge check: two blind scenarios (Personal Care TEST-2008, Gold Assist TEST-2004), a 10-question quiz (pass 7), certificate.
   Scenario steps reuse GKFlow with the pointer off (blind: true); "Need a hint?" turns the pointer on. No narration: the page is silent until clips are recorded. */
(function () {
  var A = GKFlow({ id: 'kc1', member: 'TEST-2008', program: 'IHS60', label: 'Personal Care', svcName: 'Personal Care', svcKey: 'IHS60', qty: 1, groups: [],
    authSub: '', authSay: '', orderSub: '', orderSay: '', afterSub: '', afterSay: '' });
  var G = GKFlow({ id: 'kc2', member: 'TEST-2004', program: 'GA', label: 'Gold Assist', svcName: 'Dialysis Assist', svcKey: 'GA', qty: 12,
    groups: [['gaFacility', 'gaSchedule', 'gaConfirm']], qs: { h: '', sub: '', say: '', keys: ['gaFacility', 'gaSchedule', 'gaConfirm'] },
    authSub: '', authSay: '', orderSub: '', orderSay: '', afterSub: '', afterSay: '' });

  function pick(F, text, kicker) {
    var out = [];
    Object.keys(text).forEach(function (k) {
      var s = F.steps.filter(function (x) { return x.id.slice(-k.length - 1) === '_' + k; })[0];
      if (!s) throw new Error('missing step ' + k);
      s.h = text[k][0]; s.sub = text[k][1]; s.blind = true; s.kicker = kicker; delete s.au; delete s.say; delete s.info;
      out.push(s);
    });
    return out;
  }
  var s1 = pick(A, {
    search: ['Find the member', 'A care manager tells you a member needs help at home with bathing and dressing. The training member\'s Member ID is <b>TEST-2008</b>. Find the member.'],
    tile: ['Choose the benefit', 'Open the tile for the benefit that fits.'],
    auth: ['Check, then start the referral', 'Read the authorization and the existing referrals, then start a new referral.'],
    service: ['Choose the service', 'Choose the service for this benefit.'],
    order: ['Set the hours', 'The member\'s plan and need call for one 30-hour block. Enter 1.'],
    cart: ['Add it to the cart', 'Add the referral to the cart.'],
    opencart: ['Open the cart', 'Open your cart.'],
    checkout: ['Submit the referral', 'Check out, confirm, and click Continue.']
  }, 'Scenario 1 of 2 · Personal Care');
  var s2 = pick(G, {
    search: ['Find the member', 'A member who dialyzes at home needs dialysis support. The training member\'s Member ID is <b>TEST-2004</b>. Find the member.'],
    tile: ['Choose the benefit', 'Open the tile for the benefit that fits.'],
    auth: ['Check, then start the referral', 'Read the authorization, then start a new referral.'],
    service: ['Choose the service', 'Choose the service for this benefit.'],
    questions: ['Answer the service questions', 'Answer every required question. Use these details: Sample Dialysis Center, three treatments a week of 4 hours each, and confirm that you updated the hours.'],
    order: ['Set the hours', 'Enter the hours. For this practice, one hour is enough.'],
    cart: ['Add it to the cart', 'Add the referral to the cart.'],
    opencart: ['Open the cart', 'Open your cart.'],
    checkout: ['Submit the referral', 'Check out, confirm, and click Continue.']
  }, 'Scenario 2 of 2 · Gold Assist');

  function Q(eyebrow, q, opts, ok, explain) {
    return { t: 'quiz', eyebrow: eyebrow, q: q, opts: opts.map(function (o, i) { return { label: o, correct: i === ok }; }), explain: explain };
  }
  var quiz = [
    Q('Plan Allowance', 'An Assessments tile shows a Plan Allowance of 9999. What does that number tell you?',
      ['It is the number of assessments the member can have this year.', 'It is a system placeholder, so you check the existing referrals and submit what the plan and need call for.', 'It is the member\'s remaining hours for the year.', 'It means the benefit has no limit at all.'], 1,
      '9999 is a placeholder, not a benefit limit. Look at the referral list under the authorization before you add anything, so the member does not get a duplicate.'),
    Q('Personal Care hours', 'On the Personal Care tile, each unit of quantity is 30 points. What does entering a quantity of 1 mean?',
      ['30 hours', '1 hour', '60 hours', '1 visit of any length'], 0,
      'Each unit is 30 points, which is 30 hours. The yearly maximum is 60 hours across all of the member\'s referrals.'),
    Q('Gold Assist', 'How do you decide how many hours to enter on a Gold Assist referral?',
      ['Enter the maximum shown on the authorization.', 'Always enter 51 hours.', 'Follow the member\'s individual dialysis orders. There is no fixed limit.', 'Leave the hours for The Helper Bees to fill in.'], 2,
      'Gold Assist has no fixed hour or treatment limit. The hours follow the member\'s dialysis orders, and you enter them.'),
    Q('Service address', 'You notice the service address is wrong after you have checked out. What do you do?',
      ['Edit the address on the referral.', 'Wait for the provider to correct it.', 'Add a note to the referral.', 'Submit a support form to have the referral closed, then create a new one.'], 3,
      'The address cannot be edited once the referral is created. Check it on the Add Referral screen and the Referrals Summary before you check out.'),
    Q('After you submit', 'You submit a referral. What status does it show, and who has it?',
      ['Approved, with no provider yet', 'Completed, with the provider assigned', 'Accepted By Provider', 'Closed'], 0,
      'A new referral shows Approved with no provider yet. After that it moves on to Assigned to Provider, then Accepted By Provider.'),
    Q('Same service name', 'Personal Care and ESRD Personal Care both use a service called Personal Care. How does Benefits Hub know which benefit you are using?',
      ['By the member\'s name', 'By the tile you opened', 'By the quantity you enter', 'By the Issue Type you pick on the support form'], 1,
      'Each benefit has its own authorization and its own referrals. The tile you opened decides which benefit you are using.'),
    Q('Insufficient Points', 'You try to add a referral and Benefits Hub says Insufficient Points. What does it mean?',
      ['The system is down.', 'The member has no hours left on that authorization.', 'You skipped a service question.', 'The provider declined the referral.'], 1,
      'The authorization has no points left for what you asked for. Hours do not roll over, so a new plan year starts fresh.'),
    Q('Health Education', 'After you submit a Health Education referral, what do you do next?',
      ['Assign the session to a provider.', 'Call the member to book the session.', 'Nothing more. The session is arranged for the member.', 'Resubmit it as a Gold Assist referral.'], 2,
      'Care managers submit the referral, and the session is arranged for the member. You do not need to assign it.'),
    Q('Reaching The Helper Bees', 'You have a question about a referral\'s status that you cannot answer from Benefits Hub. What is the right move?',
      ['Add a note to the referral.', 'Submit a support form.', 'Create a duplicate referral.', 'Wait 30 days.'], 1,
      'Case managers do not add notes. To reach The Helper Bees, submit a support form with the member and referral details.'),
    Q('Support form', 'On the support form, how do you choose the Issue Type?',
      ['The first one in the list', 'Always Report system issue/outage', 'By the action you need, not just the topic you mention', 'Leave it blank'], 2,
      'The Issue Type routes your ticket to the right team, so match the action you need. You do not need to email anyone after you submit.')
  ];

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html', logo: '../assets/img/bee-icon.png', finishHref: '../Begin-Training.html', scenarios: [],
    cover: { badge: 'Benefits Hub', title: 'Knowledge Check',
      sub: 'Put it all together. You will handle two realistic referrals in Benefits Hub, take a short quiz, and earn your certificate of completion. You will use training members, so nothing here is real.',
      meta: [['~15 minutes', 'self-paced'], ['2 scenarios + 10 questions', '7 correct to pass']] },
    certificate: { org: 'Gold Kidney &amp; The Helper Bees', libraryHref: '../library.html',
      desc: 'has completed the Gold Kidney 2027 Case Manager Benefits Hub training.',
      congrats: 'You completed the Gold Kidney 2027 Case Manager Benefits Hub training. Save or print your certificate below.' },
    screens: [{ t: 'cover' }, { t: 'name' },
      { t: 'intro', eyebrow: 'How this works', h: 'Two scenarios, then a quiz',
        sub: 'In each scenario, you do the task in Benefits Hub yourself. The pointer stays off, so it is up to you to decide where to click. If you get stuck, select <b>Need a hint?</b> and the pointer will appear. Using a hint does not affect your result.',
        cards: [{ n: 1, b: 'Scenario 1', s: 'A Personal Care referral' }, { n: 2, b: 'Scenario 2', s: 'A Gold Assist referral' }, { n: 3, b: 'Quiz', s: '10 questions, 7 to pass' }] }
    ].concat(s1, s2, [{ t: 'intro', eyebrow: 'Nice work', h: 'Now a short quiz',
        sub: 'You handled a Personal Care referral and a Gold Assist referral. There are ten questions, you need seven correct to pass, and you can retake the quiz as many times as you need. After each answer you will see an explanation, so even the ones you miss are a chance to learn.' }],
      quiz, [{ t: 'results' }, { t: 'certificate' }])
  };
})();
