/* Gold Assist (Dialysis Assist), member TEST-2004.
   Rules (Dec 15-16 2026): home dialysis support, $0 copay, Care Manager referral required, no prior authorization, referral renews monthly.
   NO fixed 51-hour / 17-treatment limit: the allotment follows individual dialysis orders. Never present a system quantity as a benefit maximum.
   Service questions and quantity behavior captured from the UAT Benefits Hub on Dec 21 2026 (3 required questions; quantity = hours, 1 point each). */
(function () {
  var DT = window.GK_DT;
  var F = GKFlow({
    id: 'ga', member: 'TEST-2004', program: 'GA', label: 'Gold Assist', svcName: 'Dialysis Assist', svcKey: 'GA', eye: true,
    qty: 12, groups: [['gaFacility', 'gaSchedule', 'gaConfirm']],
    intro: { h: 'Gold Assist (Dialysis Assist)',
      sub: '<b>Gold Assist</b> is home dialysis support with a <b>$0 copay</b>. A <b>Care Manager referral is required</b>, and <b>no prior authorization</b> is needed. The referral <b>renews monthly</b>. There is <b>no fixed hour or treatment limit</b>: the hours follow the member\'s <b>individual dialysis orders</b>, and <b>you</b> enter them. The service is called <b>Dialysis Assist</b>.',
      say: "Gold Assist is home dialysis support, with a zero dollar copay. A care manager referral is required, and no prior authorization is needed. The referral renews every month. Here's the part that's different from the other benefits: there's no fixed limit on hours or treatments. The hours follow each member's own dialysis orders, and you enter them. In the system, the service is called Dialysis Assist." },
    authSub: 'The Plan Allowance shows <b>9999</b>. That is a <b>system placeholder, not a benefit maximum</b>. The hours come from the member\'s <b>dialysis orders</b>. Select <b>Add Referral</b>.',
    authSay: "Notice the plan allowance shows nine thousand nine hundred ninety-nine. That's a placeholder in the system, not a benefit maximum. The hours come from the member's dialysis orders. Click Add Referral.",
    svcSub: 'Each unit is <b>1 point</b>, which is <b>1 hour</b>.',
    qs: { h: 'Answer the service questions', keys: ['gaFacility', 'gaSchedule', 'gaConfirm'],
      sub: 'Dialysis Assist has <b>three required questions</b>: the <b>dialysis facility</b> and training contact, the <b>current ordered home-dialysis schedule</b>, and a <b>confirmation</b> that you updated the cart to the hours allotted. Answer all three. For the confirmation, choose <b>Yes</b>. You set the hours right after, so make sure the cart matches the member\'s orders.',
      say: "Dialysis Assist has three required questions. First, which dialysis facility will support the member's home dialysis, with the training contact's details. Second, the current ordered home dialysis schedule: treatment days, hours per treatment, and the order's effective dates. Third, you confirm that you updated the cart to reflect the hours allotted for this referral. Answer all three. Choose Yes on the confirmation. You'll set the hours right after, so make sure the cart matches the member's orders." },
    orderH: 'Enter the hours',
    orderSub: 'Quantity is the number of <b>hours</b>, because each unit is <b>1 point</b>. Enter the hours from the member\'s dialysis orders. Select <b>+</b> to enter the hours. For this practice, one hour is enough. <b>Never present this number as a benefit maximum.</b>',
    orderSay: "Quantity here is the number of hours, because each unit is one point. Enter the hours from the member's dialysis orders. Click the plus to enter the hours. For this practice, one hour is enough. Remember, this number comes from the dialysis orders. It is never a benefit maximum.",
    afterSub: 'The referral is on the member page with status <b>Approved</b> and no provider yet. <b>Pending</b> shows the hours you entered. Gold Assist renews monthly. <b>View</b> &gt; <b>View SDQ</b> shows the three answers.',
    afterSay: "The referral is on the member page with the status Approved and no provider yet. Pending shows the hours you entered. Gold Assist renews monthly. You can see your three answers any time under View, then View S-D-Q."
  });
  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html', logo: '../assets/img/bee-icon.png', finishHref: '../Begin-Training.html',
    scenarios: ['Create a Gold Assist referral'],
    cover: {
      badge: 'Benefits Hub', title: 'Create a Gold Assist Referral',
      sub: 'Gold Assist supports members who dialyze at home. In this module you will create a Gold Assist referral for a training member and answer its three service questions.',
      meta: [['~10 minutes', 'self-paced'], ['Renews monthly', 'follows dialysis orders']],
      au: 'ga_00_cover.mp3',
      say: "Gold Assist supports members who dialyze at home. In this module, you'll create a Gold Assist referral for a training member, and learn why it doesn't have a fixed hour limit like the other benefits. It's a training member, so nothing here is real."
    },
    steps: F.steps,
    outro: {
      eyebrow: 'All set', title: 'You can create a Gold Assist referral.',
      sub: 'You created a Gold Assist referral and saw that its allotment follows the member\'s dialysis orders, not a fixed limit.',
      au: 'ga_99_outro.mp3',
      say: "You've created a Gold Assist referral, and you know the allotment follows the member's dialysis orders, not a fixed limit. Next up, Health Education."
    }
  };
})();
