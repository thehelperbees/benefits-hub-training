/* Post Discharge: create the referral. Member Test1515 (Member Test15), Post Discharge allowance 44, nothing used yet.
   Screens follow the Humana UAT captures (Dec 2026). `say` = narration script, `sub` = on-screen caption.
   Narration is explanatory, not a read-out of the screen. Audio files are recorded separately (see narration script).
   Lines identical to the PHCS create module reuse its clips (pd_01, pd_02, pd_06, pd_09, pd_13 to pd_17). */
(function () {
  var K = GuideKit({ member: 'Test1515', program: 'PD44', qty: 44, groups: [['pdNarr', 'pdDischarge'], ['pdBathing', 'pdDressing', 'pdToileting', 'pdTransferring', 'pdMobility']] });
  var S = K.S, MID = K.MID;
  var SEARCH = { first: 'Member', last: 'Test15', dob: '1960-01-15' };
  var ADL = ['pdBathing', 'pdDressing', 'pdToileting', 'pdTransferring', 'pdMobility'];
  function home(H, adv) { var s = S(H); if (s.route.name !== 'home') { H.TM.reset(); } s = S(H); s.adv = !!adv; s.advErr = ''; if (adv) s.advForm = { first: '', last: '', dob: '' }; H.TM.go({ name: 'home' }); }
  function filled(H) { var s = S(H); s.adv = true; s.advForm = { first: SEARCH.first, last: SEARCH.last, dob: SEARCH.dob }; s.advErr = ''; H.TM.go({ name: 'home' }); }

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html',
    logo: '../assets/img/bee-icon.png',
    finishHref: '../Begin-Training.html',
    scenarios: ['Create a Post Discharge referral'],

    cover: {
      badge: 'Benefits Hub',
      title: 'Create a Post Discharge Referral',
      sub: 'Post Discharge gives a member in-home support hours after a discharge, and the number of hours varies by plan. In this module you will create a Post Discharge referral for a training member, from searching for the member to checkout, on the real Benefits Hub screens.',
      meta: [['~12 minutes', 'self-paced'], ['44 hours', 'Post Discharge']],
      au: 'pd_00_cover.mp3',
      say: 'Post Discharge gives a member in-home support hours after a discharge, and the number of hours varies by plan. In this module, you\'ll create a Post Discharge referral for a training member, from finding the member to checkout, on the real Benefits Hub screens.'
    },

    steps: [
      { id: 'options', au: 'pd_01_options.mp3', info: true,
        h: 'Two ways to find a member',
        sub: 'Search with the member\'s <b>H number</b> (the member number, which starts with H) in the search box. It is the best way to protect the member\'s personal information. Only if you don\'t have it, select <b>Advanced Search</b> and enter the member\'s <b>First Name</b>, <b>Last Name</b> and <b>Date of Birth</b>. <b>All three are required.</b>',
        say: 'There are two ways to find a member. Always use the H number when you have it. Type it into the search box. It\'s the best way to protect the member\'s personal information. Only if you don\'t have the H number, open Advanced Search instead. There, you enter the first name, last name, and date of birth. All three are required, so have them ready.',
        enter: function (H) { filled(H); },
        target: '.advlink', tag: 'Search without a member number' },

      { id: 'id', au: 'pd_02_id.mp3',
        h: 'Search by member number',
        sub: 'Type the member number <b>Test1515</b> in the search box and press <b>Enter</b>.',
        say: 'We have the member number, so type it into the search box and press Enter.',
        enter: function (H) { home(H, false); },
        target: '#memberSearch', tag: 'Type the member number',
        done: function (H) { var r = H.route(); return r.name === 'member' && r.id === MID; } },

      { id: 'overview', au: 'pd_03_overview.mp3', info: true,
        h: 'Check the member overview',
        sub: 'The <b>Overview</b> shows the member\'s name, date of birth, address, phone, email and preferred language. Below it are the member\'s benefits, one tile for each. This member has one: <b>Post Discharge</b>.',
        say: 'The overview confirms who you have: name, date of birth, address, phone, and preferred language. Below it are the member\'s benefits, one tile for each. This member has one: Post Discharge.',
        enter: function (H) { K.ensureMember(H, false); },
        target: '.ov', tag: 'Confirm the member' },

      { id: 'tile', au: 'pd_04_tile.mp3',
        h: 'Open the Post Discharge benefit',
        sub: 'Select the <b>Post Discharge</b> tile.',
        say: 'Click the Post Discharge tile, since that\'s the benefit we\'re setting up.',
        enter: function (H) { K.ensureMember(H, false); },
        target: '.tile[title="Post Discharge"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, K.PROG); } },

      { id: 'auth', au: 'pd_05_auth.mp3',
        h: 'Check the authorization, then add a referral',
        sub: 'Available hours vary by the member\'s plan. This training member\'s plan has a <b>Plan Allowance</b> of 44 hours. Nothing is <b>Used</b> or <b>Pending</b>, so all 44 are <b>Remaining</b>. Select <b>Add Referral</b>.',
        say: 'Below the tile is the authorization. Available hours vary by the member\'s plan. This training member\'s plan allows forty-four hours. Nothing is used or pending yet, so the full amount is remaining. Click Add Referral.',
        enter: function (H) { K.ensureMember(H, true); },
        target: '[data-add-ref]', tag: 'Select Add Referral',
        done: function (H) { return H.route().name === 'add'; } },

      { id: 'address', au: 'pd_06_address.mp3', info: true,
        h: 'Confirm the service address',
        sub: 'Check the address in <b>Available Services for Member Test15 in 33101</b>. To use a different address, select <b>(change service address)</b>. <b>Once the referral is created, the address can\'t be edited.</b> If it\'s wrong, submit a Case Manager Request Form to close the referral, then submit a new one.',
        say: 'Before you choose the service, confirm where the care will take place. The services shown are for the zip code in this heading. If the service address is different, click change service address and enter it now. This matters, because once the referral is created, the address can\'t be edited. If it\'s wrong, you\'ll submit a Case Manager Request Form to have the referral closed, and then submit a new one.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: '[data-addr]', tag: 'Change service address' },

      { id: 'service', au: 'pd_07_service.mp3',
        h: 'Choose the service',
        sub: 'The <b>Service Category</b> list has <b>All Categories</b> and <b>In Home Support</b>. Select <b>Search For Services</b>, then choose <b>Post Discharge</b>.',
        say: 'You can leave the service category on all categories. Click Search For Services, and choose Post Discharge.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: K.svcTarget, tag: K.svcTag('Post Discharge'),
        done: function (H) { return !!(H.form() && H.form().svc); } },

      { id: 'details', au: 'pd_08_details.mp3', info: true,
        h: 'Review the selected service',
    sub: '<b>Selected Service Details</b> shows the <b>Service ID</b>, <b>Service Name</b>, the hours (44.00 on this plan, the full allowance), and the <b>Status</b>. Hover over the <b>Description</b> to read all of it.',
        say: 'Once you choose the service, Benefits Hub shows its details, including the hours, which on this plan is the full forty-four. Hover over the description to read all of it. The service questions are below.',
        enter: function (H) { K.ensureForm(H, -1); },
        target: '.ssd', tag: 'Service details' },

      { id: 'narr', au: 'pd_09_narr.mp3', info: true,
        h: 'Referral Narrative (optional)',
        sub: '<b>Referral Narrative</b> is the first question and it isn\'t required, but it helps the provider. Include things like the member\'s best contact number or primary point of contact, preferred language or communication needs, pets in the home, and anything else the provider should know. If you have nothing to add, enter <b>N/A</b>.',
        say: 'The first question is the referral narrative, and it isn\'t required, but it helps the provider. Include anything useful for coordinating care, such as the member\'s best contact number or primary point of contact, their preferred language or communication needs, whether there are pets in the home, and anything else the provider should know. If you have nothing to add, put N/A. Your answer is saved with the rest of the service questions.',
        enter: function (H) { K.ensureForm(H, -1); K.clear(H, ['pdNarr']); },
        target: '#q-pdNarr', tag: 'Optional' },

      { id: 'discharge', au: 'pd_10_discharge.mp3',
        h: 'Enter the discharge date',
        sub: '<b>What is the patient\'s discharge date?</b> is required. The member must have been discharged, or be getting discharged, from a facility within the last 30 days. Select the calendar icon to pick the date, or type it in. A Post Discharge referral expires 60 days after it is received, but never later than the end of the plan year.',
        say: 'Next, the patient\'s discharge date. It\'s required, and the member must have been discharged, or be getting discharged, from a facility within the last 30 days. Click the calendar to pick the date, or type it in. A Post Discharge referral expires 60 days after it is received, but never later than the end of the plan year.',
        enter: function (H) { K.ensureForm(H, -1); K.clear(H, ['pdDischarge']); },
        target: '#q-pdDischarge', tag: 'Enter the discharge date',
        done: function (H) { return K.answered(H, ['pdDischarge']); } },

      { id: 'adl', au: 'pd_11_adl.mp3',
        h: 'Answer the five help questions',
        sub: 'Each question is required: <b>Bathing</b>, <b>Dressing</b>, <b>Toileting</b>, <b>Transferring</b>, and <b>Walking and or Mobility</b>. Each asks whether the member needs help with those tasks. Type <b>Yes</b> or <b>No</b> in each field. Answer each question based on the member\'s actual needs and circumstances. Ask each one as written, and never suggest or lead the answers.',
        say: 'Now the five required questions: bathing, dressing, toileting, transferring, and walking or mobility. Each one asks whether the member needs help with those tasks. Type yes or no in each field. Answer each one based on the member\'s actual needs and circumstances. Ask each question as written, and never suggest or lead their answers. Answer all five.',
        enter: function (H) { K.ensureForm(H, 0); K.clear(H, ADL); },
        target: function (H) { return K.missing(H, ADL) || H.q('#q-pdBathing'); }, tag: 'Answer each question',
        done: function (H) { return K.answered(H, ADL); } },

      { id: 'order', au: 'pd_12_order.mp3', info: true,
        h: 'Check the order details',
        sub: 'Under <b>Order Details</b>, <b>Quantity</b> is <b>1</b> and the total is <b>44 hours</b>. One referral uses the member\'s full Post Discharge allowance, so there is nothing to change.',
        say: 'Look at order details. The quantity is one, and the total is forty-four hours, this plan\'s full allowance. One Post Discharge referral covers the member\'s full allowance, so there\'s nothing for you to change here.',
        enter: function (H) { K.ensureForm(H, 1); },
        target: function (H, doc) { return doc.querySelector('.order'); }, tag: '1 referral, 44 hours' },

      { id: 'cart', au: 'pd_13_cart.mp3',
        h: 'Add it to the cart',
        sub: 'When the required questions are answered, <b>Add to Cart</b> turns on. Select it.',
        say: 'The required questions are answered, so Add to Cart is active. Click it.',
        enter: function (H) { K.ensureForm(H, K.GROUPS.length); },
        target: '#addToCart', tag: 'Select Add to Cart',
        done: function (H) { return H.route().name === 'cart'; } },

      { id: 'review', au: 'pd_14_review.mp3', info: true,
        h: 'Review the Referrals Summary',
        sub: 'The summary lists the service with its quantity. Check the <b>Service Address</b>: <b>it can\'t be edited after checkout.</b> If it\'s wrong, remove the item with the trash icon. That returns you to the member\'s home screen, so you\'ll need to start the referral again with the correct address. The eye icon lets you review your answers.',
        say: 'This is the Referrals Summary. It lists the service with its quantity. Check the service address now, because this is where the care will take place, and it can\'t be edited after checkout. If it\'s wrong, remove the item with the trash icon. That takes you back to the member\'s home screen, and you\'ll need to start the referral over with the correct address. The eye icon lets you review your answers.',
        enter: function (H) { K.ensureCart(H); },
        target: K.addressCard, tag: 'Verify the address' },

      { id: 'checkout', au: 'pd_15_checkout.mp3',
        h: 'Check out and confirm',
        sub: 'Select <b>Checkout</b>. Benefits Hub asks you to confirm. Select <b>Confirm</b>.',
        say: 'Click Checkout, and then Confirm. If your cart has more than one item, they\'re all submitted at the same time.',
        enter: function (H) { H.TM.closeDialog(); K.ensureCart(H); },
        target: K.confirmTarget, tag: K.confirmTag,
        done: K.thanksOpen },

      { id: 'thanks', au: 'pd_16_thanks.mp3',
        h: 'Referral submitted',
        sub: 'Benefits Hub confirms: <b>Thank you. Your referrals have been submitted.</b> The cart is now empty. Select <b>Continue</b>.',
        say: 'Benefits Hub confirms that the referral has been submitted, and the cart is empty. Click Continue.',
        enter: function (H) { K.toThanks(H); },
        target: '#thanksOk', tag: 'Select Continue',
        done: K.submittedDone },

      { id: 'row', au: 'pd_17_row.mp3', info: true,
        h: 'See the new referral',
        sub: 'The new referral is in the table with the status <b>Approved</b>. There\'s no provider yet, and no notes, encounters, or hours used. Approved means the system recognizes the referral but it hasn\'t been assigned to a local provider yet.',
        say: 'The new referral is in the table, with the status Approved. Approved means the system recognizes the referral, but it hasn\'t been assigned to a local provider yet. So there\'s no provider listed, and no notes, encounters, or hours used.',
        enter: function (H) { K.showRow(H); },
        target: 'tr[data-expand]', tag: 'Your new referral' },

      { id: 'balance', au: 'pd_18_balance.mp3', info: true,
        h: 'See how the hours changed',
        sub: '<b>Pending</b> now shows 44.00, and <b>Remaining</b> is 0.00. Pending means the hours are being held against the benefit while the referral is in progress. They are not available for other referrals.',
        say: 'Now look at the authorization again. The forty-four hours have moved to pending, and remaining is zero. Pending means those hours are being held against the benefit while the referral is in progress, so they can\'t be used for other referrals.',
        enter: function (H) { K.showRow(H); },
        target: '.authrow', tag: '44 Pending' }
    ],

    outro: {
      eyebrow: 'All set',
      title: 'You created a Post Discharge referral.',
      sub: 'You searched for the member, chose the Post Discharge benefit, entered the discharge date and answered the help questions, checked the service address, and checked out.',
      links: [{ href: '../library.html', label: 'Resource library' }],
      au: 'pd_19_outro.mp3',
      say: 'You\'ve created a Post Discharge referral: you searched for the member, entered the discharge date, answered the help questions, checked the service address, and checked out. The resource library is linked here. Next, manage the referral you just created.'
    }
  };
})();
