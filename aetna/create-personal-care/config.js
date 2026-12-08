/* Personal Care: create the referral. Member TEST-1002 (IHSPC80, no Personal Care referral yet).
   Questions follow the final SME mock: best number, main/second/third contact, support needs (primary need + at least one different secondary need, per UAT Nov 2026),
   care interest, narrative. `say` = narration script, `sub` = on-screen caption. */
(function () {
  var K = GuideKit({
    member: 'TEST-1002', program: 'IHSPC80', qty: 80,
    groups: [['bestNumber', 'pp1_name', 'pp1_rel', 'pp1_phi'], ['primaryNeed', 'secondaryNeeds']]
  });
  var S = K.S, MID = K.MID;
  /* a second referral in the same year: the first one used the whole 80-point allotment, so Add to Cart is refused */
  function blocked(H) { var f = S(H).form; return !!(f && /Insufficient Points/i.test(f.error || '')); }
  function startSecond(H) {
    if (!K.newRef(H)) K.submit(H);
    S(H).cart = []; if (S(H).route.name !== 'member') H.openMember(MID); H.selectTile(MID, 'IHSPC80');
    K.begin(H); S(H).form.svc = true; K.fill(H, K.GROUPS.length); H.TM.render();
  }
  function errBox(H, doc) { return Array.prototype.slice.call(doc.querySelectorAll('.alert.warn')).filter(function (e) { return /Insufficient Points/i.test(e.textContent); })[0] || doc.querySelector('#addToCart'); }

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html',
    logo: '../assets/img/bee-icon.png',
    finishHref: '../Begin-Training.html',
    scenarios: ['Create an In-Home Support Personal Care Services referral'],

    cover: {
      badge: 'Benefits Hub',
      title: 'Create an In-Home Support Personal Care Services Referral',
      sub: 'In-Home Support Personal Care Services gives a member help with activities of daily living at home, with a yearly allotment of hours. In this module you will create one for a training member, from search to checkout, on the real Benefits Hub screens.',
      meta: [['~12 minutes', 'self-paced'], ['One per year', 'per member, per plan']],
      au: 'pc_00_cover.mp3',
      say: 'In-Home Support Personal Care Services provides help with everyday activities at home through a yearly allotment of hours. Unlike the Recovery at Home Program and In-Home Support Post-Discharge, it is not tied to a hospital stay, which makes it simpler. The member needs help with at least two activities of daily living to qualify. In this module, you will create a referral and review one important rule: a member receives one In-Home Support Personal Care Services referral per year, per plan. All examples use a training member, so nothing here is real.'
    },

    steps: [
      { id: 'search', au: 'pc_01_search.mp3',
        h: 'Find the member',
        sub: 'Type the training member\'s Aetna Member ID, <b>TEST-1002</b>, in the search box and press Enter.',
        say: 'Search for the member by their Aetna Member ID: test dash one zero zero two. Type it in, and press Enter.',
        enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
        target: '#memberSearch', tag: 'Type TEST-1002',
        done: function (H) { var r = H.route(); return r.name === 'member' && r.id === MID; } },

      { id: 'tile', au: 'pc_02_tile.mp3',
        h: 'Open the In-Home Support Personal Care Services benefit',
        sub: 'This member has two benefits: In-Home Support Personal Care Services and In-Home Support Post-Discharge. Select the <b>In-Home Support Personal Care Services</b> tile.',
        say: 'This member has In-Home Support Personal Care Services and In-Home Support Post-Discharge. Click the In-Home Support Personal Care Services tile, since that\'s the benefit we\'re setting up.',
        enter: function (H) { K.ensureMember(H, false); },
        target: '.tile[title="In-Home Support Personal Care Services"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, K.PROG); } },

      { id: 'auth', au: 'pc_03_auth.mp3',
        h: 'Check the authorization, then add a referral',
        sub: 'On this plan the <b>Plan Allowance</b> is 80 hours. Nothing is <b>Used</b> or <b>Pending</b>, so all 80 are <b>Remaining</b>. In-Home Support Personal Care Services allows one referral per member per year, per plan, and this member has none yet. Select <b>Add Referral</b>.',
        say: 'Below the tile is the authorization. On this plan, the allowance is eighty hours, and none are used or pending, so all eighty are available. This member doesn\'t have an In-Home Support Personal Care Services referral yet, and that matters, because this benefit allows only one referral per member, per year, per plan. So you want to get this one right. Click Add Referral.',
        enter: function (H) { K.ensureMember(H, true); },
        target: '[data-add-ref]', tag: 'Select Add Referral',
        done: function (H) { return H.route().name === 'add'; } },

      { id: 'address', au: 'pc_03b_address.mp3', info: true,
        h: 'Where will care take place?',
        sub: 'Before you choose the service, check <b>where care will take place</b>. The member\'s address on file is shown in the <b>Overview</b> at the top of the screen. If it is somewhere other than the address on file, select <b>(change service address)</b> and enter that address. Services refresh for the new location. <b>After checkout the address cannot be edited.</b>',
        say: 'Before you choose the service, think about where care will take place. The member\'s address on file is shown in the Overview at the top of the screen. If it\'s the member\'s home, you\'re set. If it\'s somewhere else, click change service address and enter it now. The services available depend on that location, and once you check out, the address can\'t be edited.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: '[data-addr]', tag: 'Change service address' },

      { id: 'service', au: 'pc_04_service.mp3',
        h: 'Choose the service',
        sub: 'Select the <b>Search For Services</b> field, then choose the <b>Personal Care</b> service. That is the service name Benefits Hub lists for this benefit.',
        say: 'Click Search For Services, and choose the service called Personal Care. That\'s the name Benefits Hub uses for this benefit\'s service.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: K.svcTarget, tag: K.svcTag('Personal Care'),
        done: function (H) { return !!(H.form() && H.form().svc); } },

      { id: 'contact', au: 'pc_05_contact.mp3',
        h: 'Who should THB work with?',
        sub: 'Under <b>Service Questions</b>, enter the <b>best number to reach the member</b> and <b>main contact</b>: name, relationship to the member, and whether PHI can be shared with them. Optional fields can be left blank, and you can add a second and third contact if the member has them.',
        say: 'These questions tell the Helper Bees who to work with. Enter the best number to reach the member, and a mobile is best, since the phone on file comes from Aetna\'s eligibility file. Then complete the main contact: name, relationship, and whether health information can be shared with them. Email, best time to reach, and mobile are optional, and you can add more contacts if the member has them.',
        enter: function (H) { K.ensureForm(H, -1); },
        target: function (H) { return K.missing(H, ['bestNumber', 'pp1_name', 'pp1_rel', 'pp1_phi']); }, tag: 'Answer this question',
        done: function (H) { return K.answered(H, ['bestNumber', 'pp1_name', 'pp1_rel', 'pp1_phi']); } },

      { id: 'adl', au: 'pc_06_adl.mp3',
        h: 'Support needs: the primary ADL',
        sub: 'Under <b>Please choose the primary support need</b>, choose the activity of daily living (ADL) the member needs the most help with. The choices are the six ADLs. <b>The member must need help with at least two ADLs</b>, so you will choose a second one next.',
        say: 'Now the support needs, which is where this benefit has a rule of its own. The member must need help with at least two activities of daily living, or ADLs. First, choose the primary one, the ADL the member needs the most help with. The six choices are bathing and personal hygiene, dressing and grooming, toileting and continence, transfer assistance, ambulation and mobility, and feeding assistance. This one is required.',
        enter: function (H) { K.ensureForm(H, 0); K.clear(H, ['primaryNeed', 'secondaryNeeds']); },
        target: '#q-primaryNeed', tag: 'Choose the primary ADL',
        done: function (H) { return !!S(H).form.answers.primaryNeed; } },

      { id: 'iadl', au: 'pc_07_iadl.mp3',
        h: 'Support needs: at least one more ADL',
        sub: 'Then open <b>Please choose at least 1 secondary support need</b> and select one or more ADLs. A secondary need <b>must be different from the primary one</b>, so every referral records at least two ADLs. <b>Care interest confirmed with member?</b> and <b>Notes for the THB coordinator</b> are optional.',
        say: 'Next, choose at least one secondary support need from the same list of ADLs. It has to be different from the primary one you just picked. That\'s how the two-ADL rule works: one primary, and one or more secondary, so every referral records at least two ADLs. Benefits Hub won\'t let you add the referral to the cart without both. The last two questions are optional: whether care interest is confirmed, and notes for the Helper Bees coordinator, like language needs or the best way to reach the member.',
        enter: function (H) { K.ensureForm(H, 0); var a = S(H).form.answers; if (!a.primaryNeed) a.primaryNeed = H.TM.CONFIG.lists.pcNeeds[0][0]; K.clear(H, ['secondaryNeeds']); },
        target: '#q-secondaryNeeds',
        tag: function (H) { var a = S(H).form.answers, s = a.secondaryNeeds; return s && s.length && !s.some(function (x) { return x !== a.primaryNeed; }) ? 'Choose a different need' : 'Open and choose'; },
        done: function (H) { var a = S(H).form.answers, s = a.secondaryNeeds; return !!(s && s.some(function (x) { return x !== a.primaryNeed; })); } },

      { id: 'narrative', au: 'pc_08_narrative.mp3', info: true,
        h: 'Add a referral narrative (optional)',
        sub: 'You can write a <b>referral narrative</b> of up to 180 characters. Because In-Home Support Personal Care Services has service questions, Benefits Hub adds a first line above yours telling providers to review them. You can edit the narrative after the referral is created.',
        say: 'The referral narrative is optional, up to one hundred eighty characters. It\'s the place to explain anything the questions don\'t capture, for providers to read. Benefits Hub adds a first line asking providers to review the service questions, and your own text goes below it. You can edit it anytime after the referral is created.',
        enter: function (H) { K.ensureForm(H, 1); },
        target: '#narrAdd', tag: 'Optional' },

      { id: 'hours', au: 'pc_09_hours.mp3', info: true,
        h: 'Check the order details',
        sub: 'Under <b>Order Details</b>, <b>Quantity</b> is <b>1</b> and <b>Total Points</b> is <b>80</b>. Every Aetna referral is one item that costs the full allotment, so this one referral covers the member\'s 80 hours for the year. There is nothing to type. Read the note below: the referral expires at the end of the plan year, and hours don\'t roll over.',
        say: 'Look at Order Details. The quantity is one, and total points is eighty. Every Aetna referral works like a gift card: the member has eighty hours to spend this year, and this one referral uses all eighty. So there\'s nothing for you to type, and this is the member\'s one In-Home Support Personal Care Services referral for the year. Read the note under the order details too: it expires at the end of the plan year, December thirty-first, and unused hours don\'t roll over.',
        enter: function (H) { K.ensureForm(H, 1); },
        target: function (H, doc) { return doc.querySelector('.order'); }, tag: '1 item, 80 points' },

      { id: 'cart', au: 'pc_10_cart.mp3',
        h: 'Add it to the cart',
        sub: 'When every required question is answered, <b>Add to Cart</b> turns on. Select it.',
        say: 'The required questions are answered, so Add to Cart is active. Click it.',
        enter: function (H) { K.ensureForm(H, K.GROUPS.length); },
        target: '#addToCart', tag: 'Select Add to Cart',
        done: function (H) { return H.route().name === 'cart'; } },

      { id: 'review', au: 'pc_11_review.mp3', info: true,
        h: 'Review the Referrals Summary',
        sub: 'Check the quantity and the <b>Service Address</b>. This is where the referral will route. <b>You can\'t edit the address here.</b> If it is wrong, remove the item with the trash icon, go back, and change the address on the Add Referral screen before you check out. After checkout it cannot be edited. The eye icon lets you review the question answers.',
        say: 'This is the Referrals Summary. Check the quantity, and then check the service address, because that\'s where the referral will route. You can\'t edit the address here. If it\'s wrong, remove the item with the trash icon, go back, and change it on the Add Referral screen before you check out. After checkout, it can\'t be edited. The eye icon lets you review your answers.',
        enter: function (H) { K.ensureCart(H); },
        target: K.addressCard, tag: 'Verify the address' },

      { id: 'checkout', au: 'pc_12_checkout.mp3',
        h: 'Check out and confirm',
        sub: 'Select <b>Checkout</b>. Benefits Hub asks you to confirm. THB will contact the member or their main contact to confirm interest before any provider outreach. Select <b>Confirm</b>.',
        say: 'Click Checkout, then Confirm. After you confirm, the Helper Bees contact the member or their main contact to confirm interest before reaching out to any provider.',
        enter: function (H) { K.ensureCart(H); },
        target: K.confirmTarget, tag: K.confirmTag,
        done: K.submittedDone },

      { id: 'after', au: 'pc_13_after.mp3', info: true,
        h: 'See the new referral',
        sub: 'The referral is on the member page with status <b>New</b> and no provider yet. <b>Expires</b> shows 12/31/2027, the end of the plan year. In-Home Support Personal Care Services has no discharge date.',
        say: 'The referral is on the member page with the status New and no provider yet. The expiration is December thirty-first, the end of the plan year. And because this benefit isn\'t tied to a hospital stay, there\'s no discharge date, so there\'s nothing else to enter.',
        enter: function (H) { K.expandNew(H); },
        target: K.newRefTarget, tag: 'Your new referral' },

      { id: 'second-add', au: 'pc_14_second_add.mp3',
        h: 'Try a second referral this year',
        sub: 'In-Home Support Personal Care Services allows one referral per member per year, per plan. To see what happens when you try for a second one, select <b>Add Referral</b> again.',
        say: 'Now let\'s test the rule we mentioned. In-Home Support Personal Care Services allows one referral per member, per year, per plan. Click Add Referral again, and see what happens when you try for a second.',
        enter: function (H) { if (!K.newRef(H)) K.submit(H); if (S(H).route.name !== 'member') H.openMember(MID); H.selectTile(MID, 'IHSPC80'); S(H).expanded = null; H.TM.render(); },
        target: '[data-add-ref]', tag: 'Select Add Referral',
        done: function (H) { return H.route().name === 'add'; } },

      { id: 'second-cart', au: 'pc_15_second_cart.mp3',
        h: 'Try to add it to the cart',
        sub: 'We filled in the questions for you. Notice <b>Total Points</b> is 80 again. Select <b>Add to Cart</b>.',
        say: 'This time we\'ve filled in the questions for you. Notice the total points: eighty again. Click Add to Cart.',
        enter: function (H) { if (H.route().name === 'add' && S(H).form) K.ensureForm(H, K.GROUPS.length); else startSecond(H); },
        target: '#addToCart', tag: 'Select Add to Cart',
        done: blocked },

      { id: 'second-read', au: 'pc_17_second_read.mp3', info: true,
        h: 'Read the message',
        sub: 'Benefits Hub stops it: <b>Insufficient Points: 0.00 available, 80.00 required</b>. The first referral already used the member\'s full 80 points for the year. That is the one-referral-per-year rule in action.',
        say: 'There\'s the message: insufficient points. The first referral already used the member\'s full eighty points for the year, so there\'s nothing left for a second one. That\'s the one referral per year rule in action. If you ever see this on an In-Home Support Personal Care Services referral, look at the existing referral first.',
        enter: function (H) { if (!blocked(H)) { startSecond(H); H.TM.addToCart(); } },
        target: errBox, tag: 'Insufficient points' }
    ],

    outro: {
      eyebrow: 'All set',
      title: 'You created an In-Home Support Personal Care Services referral.',
      sub: 'You searched for the member, chose the benefit, answered the questions including a primary and a different secondary ADL, added the referral for the full allotment, and checked out. You also saw Benefits Hub stop a second In-Home Support Personal Care Services referral in the same year.',
      au: 'pc_18_outro.mp3',
      say: 'You\'ve created an In-Home Support Personal Care Services referral, with at least two different ADLs, and you\'ve seen Benefits Hub block a second one in the same year. Next, Companion Care.'
    }
  };
})();
