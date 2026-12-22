/* Health Education, member TEST-2005.
   Rules (Dec 2026): live interactive sessions; no separate enrollment or prior authorization as a benefit-design prerequisite.
   For launch Care Managers submit referrals through Benefits Hub; THB does not create them. Internal fulfillment assignment is unresolved and is NOT a partner CM training step. */
(function () {
  var DT = window.GK_DT;
  var F = GKFlow({
    id: 'he', member: 'TEST-2005', program: 'HE', label: 'Health Education', svcName: 'Health Education - Group class (up to 8 participants)', svcKey: 'HEG', qty: 1, short: true,
    groups: [],
    svcSub: 'There are <b>three</b> session types: <b>Group class</b> (up to 8 participants), <b>Individual follow-up session</b>, and <b>Initial individual session</b>. Pick the one that fits the member\'s need. This practice uses the group class.',
    svcSay: "Click Search For Services. There are three session types: a group class for up to eight participants, an individual follow-up session, and an initial individual session. Pick the one that fits the member's need. For this practice, choose the group class.",
    intro: { h: 'Health Education',
      sub: '<b>Health Education</b> is made up of <b>live, interactive sessions</b>. The benefit does not need a separate enrollment or a prior authorization. For launch, <b>Care Managers submit the referral through Benefits Hub</b>, and <b>THB does not create it</b>.',
      say: "Health Education is made up of live, interactive sessions. The benefit doesn't require a separate enrollment, or a prior authorization. For launch, care managers submit the referral through Benefits Hub, and the Helper Bees do not create it." },
    authH: 'Open the tile and add a referral',
    authSub: 'The Plan Allowance shows <b>9999</b>, a <b>system placeholder</b> and not a benefit limit. Submit the sessions the member\'s plan and need call for. Select <b>Add Referral</b>.',
    authSay: "The plan allowance shows nine thousand nine hundred ninety-nine. That's a placeholder in the system, not a limit on sessions. Click Add Referral.",
    orderSub: 'Select <b>+</b> once to enter <b>1</b>. Each session is <b>1 point</b>, and there are <b>no service questions</b>.',
    orderSay: "Click the plus once to enter a quantity of one. Each session is one point, and there are no service questions to answer.",
    afterSub: 'The referral is on the member page with status <b>Approved</b>. After you submit, the session is arranged for the member. You do not need to assign it.',
    afterSay: "The referral shows up with the status Approved. After you submit, the session is arranged for the member, and you don't need to assign it yourself."
  });
  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html', logo: '../assets/img/bee-icon.png', finishHref: '../Begin-Training.html',
    scenarios: ['Create a Health Education referral'],
    cover: {
      badge: 'Benefits Hub', title: 'Create a Health Education Referral',
      sub: 'Health Education gives members live, interactive sessions. In this module you will create a Health Education referral for a training member.',
      meta: [['~8 minutes', 'self-paced'], ['Live sessions', 'no separate enrollment']],
      au: 'he_00_cover.mp3',
      say: "Health Education gives members live, interactive sessions. In this module, you'll create a Health Education referral for a training member. It's a training member, so nothing here is real."
    },
    steps: F.steps,
    outro: {
      eyebrow: 'All set', title: 'You can create a Health Education referral.',
      sub: 'You created a Health Education referral for a training member. Next you will manage referrals once they exist.',
      au: 'he_99_outro.mp3',
      say: "You've created a Health Education referral. Next, managing a referral once it exists."
    }
  };
})();
