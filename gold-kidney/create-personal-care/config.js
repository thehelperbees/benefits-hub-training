/* Personal care. Part 1: Personal Care (IHS_60, TEST-2007). Part 2: ESRD Personal Care (TEST-2002).
   Part 3: Post-Transplant Personal Care (TEST-2003).
   Rules (Dec 16 2026 brief): IHS_60 up to 30 hours per referral and 60 per calendar year, Partner Management approval required, CM creates, THB does not.
   ESRD Personal Care: up to 60 hours/year, $0 copay, no prior auth or pre-existing referral; eligibility determined by Gold Kidney; member self-activate via Consumer Portal, CM request via Case Manager portal, THB may submit on a member's behalf after checking eligibility and existing records.
   Post-Transplant Personal Care: up to 110 hours over max 6 weeks after qualifying transplant surgery, whichever ends first; $0 copay; Care Management enrollment; CM submits; THB does not create. */
(function () {
  var DT = window.GK_DT;
  var G = [];
  var A = GKFlow({
    id: 'pc1', member: 'TEST-2007', program: 'IHS60', label: 'Personal Care', svcName: 'Personal Care', svcKey: 'IHS60',
    qty: 1, kicker: 'Part 1 · Personal Care (In-Home Support)', groups: G, limit: 'same',
    intro: { h: 'Personal Care',
      sub: 'The <b>Personal Care</b> tile is the In-Home Support benefit (IHS_60). It is up to <b>30 hours per referral</b> and <b>60 hours per calendar year</b>. <b>Partner Management approval is required.</b> The Care Manager creates this referral, and <b>THB does not</b>. ' + DT + 'How approval appears in Benefits Hub is still being confirmed.',
      say: "The Personal Care tile is the In-Home Support benefit. It's available for up to thirty hours per referral, and sixty hours per calendar year. Partner Management approval is required for this benefit. The care manager creates this referral, and the Helper Bees do not." },
    authSub: 'Plan Allowance is <b>60</b> hours. <b>30</b> are Used on an earlier completed referral, so <b>30</b> are Remaining. Check the existing referral before you add a new one. Select <b>Add Referral</b>.',
    authSay: "Below the tile is the authorization. The yearly allowance is sixty hours, and thirty were used on an earlier referral, so thirty are remaining. Always check the existing referral before you add a new one. Click Add Referral.",
    orderSub: 'Under <b>Order Details</b>, <b>Quantity</b> starts empty. Select <b>+</b> once to enter <b>1</b>. Each unit is <b>30 points</b>, which is <b>30 hours</b>, so <b>Total Points</b> becomes <b>30</b>. Enter only <b>1</b> for each checkout. If the member qualifies for an additional 30 hours, go back after checkout and create another referral.',
    orderSay: "Look at Order Details. The quantity starts empty. Click the plus once to enter one. Each unit is thirty points, which is thirty hours, so total points becomes thirty. Always enter just one for each checkout. If the member qualifies for an additional thirty hours, go back after checkout and create another referral.",
    afterSub: 'The referral is on the member page with status <b>Approved</b> and no provider yet. <b>Pending</b> shows <b>30.00</b> and <b>Remaining</b> shows <b>0.00</b>. The effective period runs through 12/31/2027.',
    afterSay: "The referral is on the member page with the status Approved and no provider yet. Pending shows thirty, and remaining shows zero. It runs through the end of the plan year. With this referral, the member has no hours remaining for the year.",
    limitH: 'Try a third block of hours', limitAddSub: 'This member has now used or reserved all <b>60</b> hours for the year across two referrals. To see what happens when you try for more, select <b>Add Referral</b> again.',
    limitAddSay: "Now the yearly limit. This member's two referrals add up to the full sixty hours for the year. Click Add Referral again, to see what happens when you try for more.",
    limitCartSub: 'We filled in the questions for you. Select <b>Add to Cart</b>.', limitCartSay: "We've filled in the questions for you. Click Add to Cart.",
    limitReadSub: 'Benefits Hub stops it: <b>Insufficient Points: 0.00 available, 30.00 required</b>. The member has used the full 60 hours for the year. ' + DT + 'Confirm the exact message wording for Gold Kidney.',
    limitReadSay: "There's the message: insufficient points. The member has used all sixty hours for this year, so there's nothing left. Unused hours don't roll over, so a new year starts fresh."
  });
  var E = GKFlow({
    id: 'pc2', member: 'TEST-2002', program: 'ESRDPC', label: 'ESRD Personal Care', svcName: 'Personal Care', svcKey: 'ESRDPC',
    svcSub: 'The service is named <b>Personal Care</b>, the same as on the other tile. The <b>tile</b> you opened decides which benefit you are using.',
    svcSay: "Click Search For Services, and choose Personal Care. The service has the same name as the one on the Personal Care tile. The tile you opened is what decides which benefit you're using.",
    qty: 1, short: true, kicker: 'Part 2 · ESRD Personal Care', groups: G,
    intro: { h: 'ESRD Personal Care',
      sub: '<b>ESRD Personal Care</b> is up to <b>60 hours per year</b> for eligible members, with a <b>$0 copay</b>. There is <b>no prior authorization</b> and <b>no pre-existing referral</b> is required. <b>Gold Kidney determines eligibility.</b> Members can activate it themselves in the Consumer Portal, and Care Managers can request it in the Case Manager portal. THB may also submit on a member\'s behalf after checking eligibility and existing records. The Consumer Portal is for this benefit only.',
      say: "ESRD Personal Care is available for up to sixty hours per year for eligible members, with a zero dollar copay. There's no prior authorization, and no existing referral is required. Gold Kidney decides who is eligible. Members can activate this benefit themselves in the Consumer Portal, and care managers can request it through the Case Manager portal. The Helper Bees may also submit it on a member's behalf, after checking eligibility and the member's existing records. The Consumer Portal is only for E-S-R-D Personal Care, not for any other benefit." },
    authSub: 'Plan Allowance is <b>60</b> hours, none used. <b>Check that the member is eligible and that no referral already exists</b> before you add one. Select <b>Add Referral</b>.',
    authSay: "The yearly allowance is sixty hours, and none are used. Before you add a referral, confirm the member is eligible and check that one doesn't already exist. Click Add Referral.",
    orderSub: 'Select <b>+</b> once. Each unit is <b>60 points</b>, which is <b>60 hours</b>, so <b>Total Points</b> becomes <b>60</b>: the whole year\'s allowance in one referral.',
    orderSay: "Click the plus once. Each unit here is sixty points, which is sixty hours, so total points becomes sixty. That's the member's whole yearly allowance in a single referral.",
    afterSub: 'The referral is on the member page with status <b>Approved</b>. <b>Pending</b> shows <b>60.00</b> and <b>Remaining</b> shows <b>0.00</b>. It runs through 12/31/2027, and unused hours do not roll over.',
    afterSay: "The referral shows up with the status Approved. Pending shows sixty, and remaining shows zero. It runs through the end of the plan year, and unused hours don't roll over."
  });
  var T = GKFlow({
    id: 'pc3', member: 'TEST-2003', program: 'PTPC', label: 'Post-transplant Personal Care', svcName: 'Post-Transplant Personal Care', svcKey: 'PTPC',
    qty: 1, short: true, kicker: 'Part 3 · Post-Transplant Personal Care', groups: G,
    intro: { h: 'Post-Transplant Personal Care',
      sub: '<b>Post-Transplant Personal Care</b> is up to <b>110 hours</b> over a maximum of <b>6 weeks</b> after a qualifying transplant surgery, whichever ends first, with a <b>$0 copay</b>. It is only for members on the eligible <b>Florida and Arizona plans</b> who are enrolled in <b>Care Management</b>. The Care Manager submits the referral in Benefits Hub, and <b>THB does not create it</b>. Confirm the benefit is on the member\'s record.',
      say: "Post-Transplant Personal Care is available for up to one hundred ten hours, over a maximum of six weeks after a qualifying transplant surgery, whichever ends first. The copay is zero dollars. It's only for members on the eligible Florida and Arizona plans who are enrolled in Care Management. The care manager submits this referral in Benefits Hub, and the Helper Bees do not create it. Always confirm the benefit is on the member's record." },
    authSub: 'Plan Allowance is <b>110</b> hours. Confirm the member has the tile, then select <b>Add Referral</b>.',
    authSay: "The allowance is one hundred ten hours. Confirm the member has this tile, then click Add Referral.",
    orderSub: 'Select <b>+</b> once. Each unit is <b>110 points</b>, which is <b>110 hours</b>, so <b>Total Points</b> becomes <b>110</b>. The <b>authorization</b> for this tile expires about <b>6 weeks</b> after it starts.',
    orderSay: "Click the plus once. Each unit is one hundred ten points, which is one hundred ten hours, so total points becomes one hundred ten. Notice the authorization for this tile expires about six weeks after it starts.",
    afterSub: 'The referral is on the member page with status <b>Approved</b>. Its <b>effective period</b> ends on the authorization\'s 6-week end date, not at year-end.',
    afterSay: "The referral shows up with the status Approved. Its effective period ends on the authorization's six week end date, not at the end of the year."
  });
  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html', logo: '../assets/img/bee-icon.png', finishHref: '../Begin-Training.html',
    scenarios: ['Create a Personal Care referral (IHS_60)', 'Create an ESRD Personal Care referral', 'Create a Post-Transplant Personal Care referral'],
    cover: {
      badge: 'Benefits Hub', title: 'Create a Personal Care Referral',
      sub: 'Gold Kidney has three personal care benefits, and each has its own rules. In this module you will create referrals for Personal Care (In-Home Support), ESRD Personal Care and Post-transplant Personal Care.',
      meta: [['~20 minutes', 'self-paced'], ['3 benefits', 'separate rules for each']],
      au: 'pc_00_cover.mp3',
      say: "Gold Kidney offers three personal care benefits, and each one has its own rules, its own limits, and its own way of being referred. In this module, you'll create a referral for each: Personal Care, E-S-R-D Personal Care, and Post-transplant Personal Care. Don't carry the rules from one to the next. All the members here are training members, so nothing is real."
    },
    steps: [].concat(A.steps, E.steps, T.steps),
    outro: {
      eyebrow: 'All set', title: 'You can create a personal care referral.',
      sub: 'You created referrals for three personal care benefits and saw the yearly hours limit in action. Each benefit has its own rules, so check the benefit before you refer.',
      au: 'pc_99_outro.mp3',
      say: "You've created referrals for all three personal care benefits, and seen Benefits Hub stop a referral when the yearly hours are used up. Remember, each benefit has its own rules, so check the benefit before you refer. Next up, Gold Assist."
    }
  };
})();
