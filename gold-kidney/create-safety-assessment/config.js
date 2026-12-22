/* Assessments. Part 1: In-Home Safety Assessment (TEST-2001). Part 2: check before you add (TEST-2006). Part 3: In-Home Safety and General Health Assessment (TEST-2001, short).
   Both assessments are services under ONE tile, "Assessments" (captured from the UAT Benefits Hub, Dec 21 2026). Plan Allowance shows 9999, a system placeholder, so the CM checks existing referrals.
   Rules (Dec 16 2026 brief): IHSA up to 2 per year, $0 copay, referral required, no prior authorization; CM/plan can initiate.
   Combined assessment: 1 per year, $0 copay, plan/Care Manager creates it; THB does not. */
(function () {
  var DT = window.GK_DT;
  var A = GKFlow({
    id: 'sa1', member: 'TEST-2001', program: 'ASSESS', label: 'Assessments', svcName: 'In-Home Safety Assessment', svcKey: 'IHSA',
    qty: 1, kicker: 'Part 1 · In-Home Safety Assessment', groups: [],
    intro: { h: 'The Assessments benefit',
      sub: 'Both safety assessments sit under one tile, <b>Assessments</b>. The <b>In-Home Safety Assessment</b> is up to <b>2 per year</b>, with a <b>$0 copay</b>. A <b>referral is required</b>, and <b>no prior authorization</b> is needed. Care Managers can create the referral. <b>Check for existing referrals first</b> so the member does not get a duplicate.',
      say: "Both safety assessments sit under one tile, called Assessments. The In-Home Safety Assessment is available up to two times per year, with a zero dollar copay. A referral is required, but no prior authorization is needed. As a care manager, you can create this referral. Before you do, always check the member's existing referrals, so the member doesn't get a duplicate.",
      tag: 'Benefit tiles' },
    authSub: 'The authorization shows a Plan Allowance of <b>9999</b>. That is a <b>system placeholder, not the benefit limit</b>, so it does not tell you how many assessments the member can have. <b>Submit what the member\'s plan and need call for, and look at the referral list below the authorization before you add anything.</b> This member has no assessment referrals yet. Select <b>Add Referral</b>.',
    authSay: "Below the tile is the authorization. The plan allowance shows nine thousand nine hundred ninety-nine. That number is a placeholder in the system. It is not the benefit limit, so it doesn't tell you how many assessments this member can have. Submit what the member's plan and need call for. Before you add anything, look at the referral list below the authorization. That's how you avoid a duplicate. This member has no assessment referrals yet, so click Add Referral.",
    orderSub: 'Under <b>Order Details</b>, the <b>Quantity</b> box starts <b>empty</b> and <b>Add to Cart</b> is off. Select <b>+</b> once to enter <b>1</b>. <b>Total Points</b> becomes <b>1</b>: one assessment. This service has <b>no service questions</b>.',
    orderSay: "Under Order Details, the quantity box starts empty, and Add to Cart is turned off. Click the plus once to enter a quantity of one. Total points becomes one, because this referral is for one assessment. This service has no service questions to answer.",
    afterSub: 'The referral is on the member page with status <b>Approved</b> and no provider yet. <b>Pending</b> on the authorization now shows <b>1.00</b>. Expand the row to see the effective period, which ends 12/31/2027, the end of the plan year. Unused benefits expire at year-end and do not roll over.',
    afterSay: "The referral is on the member page with the status Approved and no provider yet. Pending on the authorization now shows one. Expand the row to see the effective period, which runs through the end of the plan year. Unused benefits expire at year-end and don't roll over to the next year."
  });

  /* Part 2: a member who already has two assessments. Nothing in the system stops a third, so the Care Manager checks. */
  var K2 = GuideKit({ member: 'TEST-2006', program: 'ASSESS', qty: 1, groups: [] }), S2 = K2.S;
  var L = [
    { id: 'sa2_lim_tile', au: 'sa2_lim_tile.mp3', h: 'A member who may already have assessments',
      sub: 'Now a different member, <b>TEST-2006</b>, who already has two In-Home Safety Assessment referrals this year. Select the <b>Assessments</b> tile.',
      say: "Now let's look at a different member. This member already has two In-Home Safety Assessment referrals this year. Click the Assessments tile.",
      enter: function (H) { K2.ensureMember(H, false); }, target: '.tile[title="Assessments"]', tag: 'Select this benefit', done: function (H) { return S2(H).tile['TEST-2006'] === H.authId('TEST-2006', 'ASSESS'); } },
    { id: 'sa2_lim_list', au: 'sa2_lim_list.mp3', info: true, h: 'Read the referral list',
      sub: 'The referral list shows <b>two In-Home Safety Assessment referrals</b>: one <b>Completed</b> and one <b>Accepted By Provider</b>. That is already the <b>2 per year</b> the benefit allows.',
      say: "Look at the referral list. There are two In-Home Safety Assessment referrals: one is completed, and one has been accepted by a provider. That's already the two per year this benefit allows.",
      enter: function (H) { K2.ensureMember(H, true); }, target: '.tscroll', tag: 'Two existing referrals' },
    { id: 'sa2_lim_rule', au: 'sa2_lim_rule.mp3', info: true, h: 'Do not add a third',
      sub: 'The Plan Allowance still shows <b>9999</b>, so the screen gives <b>no warning</b>. <b>You</b> are the check: do not add a third assessment. If the member needs more, contact Gold Kidney. ' + DT + 'Confirm whether Benefits Hub or the plan blocks a duplicate on its own.',
      say: "The plan allowance still shows nine thousand nine hundred ninety-nine, so the screen won't warn you. You are the check. Don't add a third assessment. If the member needs more than the benefit allows, contact Gold Kidney.",
      enter: function (H) { K2.ensureMember(H, true); }, target: '.authrow', tag: 'Placeholder allowance' }
  ];

  var B = GKFlow({
    id: 'sa3', member: 'TEST-2001', program: 'ASSESS', label: 'Assessments', svcName: 'In Home Safety and General Health Assessment', svcKey: 'IHSGHA',
    qty: 1, short: true, kicker: 'Part 3 · In-Home Safety and General Health Assessment', groups: [],
    intro: { h: 'A different assessment: safety and general health',
      sub: 'The <b>In Home Safety and General Health Assessment</b> is the second service under the same <b>Assessments</b> tile. It is <b>1 per year</b> with a <b>$0 copay</b>. The plan or Care Manager creates this referral, and <b>THB does not</b>. <b>Do not confuse it with the standalone In-Home Safety Assessment.</b> The names are close, so read the service name.',
      say: "There's a second assessment with a similar name: the In Home Safety and General Health Assessment. It sits under the same Assessments tile. It's available once per year, with a zero dollar copay. The plan or care manager creates this referral, and the Helper Bees do not. Don't confuse it with the standalone In-Home Safety Assessment. The names are close, so read the service name carefully.",
      tag: 'Benefit tiles' },
    authH: 'Open the tile and add a referral',
    authSub: 'The same <b>Assessments</b> tile holds this service. Select <b>Add Referral</b>.',
    authSay: "It's the same Assessments tile. Click Add Referral.",
    orderSub: 'Select <b>+</b> once to enter a quantity of <b>1</b>. Total Points is <b>1</b>: one assessment. There are no service questions.',
    orderSay: "Click the plus once to enter a quantity of one. Total points is one, for the one assessment this member gets each year.",
    afterSub: 'The referral is on the member page with status <b>Approved</b>. There is only one of these per year, so check the member\'s referral list before you add another.',
    afterSay: "The referral shows up on the member page with the status Approved. There's only one of these per year, so check the referral list before you add another."
  });
  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html', logo: '../assets/img/bee-icon.png', finishHref: '../Begin-Training.html',
    scenarios: ['Create an In-Home Safety Assessment referral', 'Assessments: check before you add'],
    cover: {
      badge: 'Benefits Hub', title: 'Create a Safety Assessment Referral',
      sub: 'Gold Kidney offers two in-home assessments under one tile. In this module you will create an In-Home Safety Assessment referral, see why you check existing referrals first, and learn how the combined In-Home Safety and General Health Assessment differs.',
      meta: [['~15 minutes', 'self-paced'], ['2 assessments', 'one Assessments tile']],
      au: 'sa_00_cover.mp3',
      say: "Gold Kidney members can receive two kinds of in-home assessments, and both sit under one tile called Assessments. In this module, you'll create an In-Home Safety Assessment referral from start to finish, see why you check a member's existing referrals first, and learn how the In Home Safety and General Health Assessment is different. It's a training member, so nothing here is real."
    },
    steps: [].concat(A.steps, L, B.steps),
    outro: {
      eyebrow: 'All set', title: 'You can create a safety assessment referral.',
      sub: 'You checked existing referrals, created an In-Home Safety Assessment referral, saw why the placeholder allowance does not protect you, and learned how the combined assessment differs.',
      au: 'sa_99_outro.mp3',
      say: "You've created an In-Home Safety Assessment referral, seen why you check the existing referrals yourself, and learned how the combined assessment is different. Next up, personal care."
    }
  };
})();
