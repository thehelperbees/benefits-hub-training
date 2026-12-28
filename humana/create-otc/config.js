/* Create an Items Referral (Incontinence underwear): member Test999 (Member Test9), C3A allowance 500 points. Screens follow the Humana UAT captures (Dec 2026).
   `say` = narration script, `sub` = on-screen caption. Audio files are recorded separately (see narration script). */
(function () {
  var K = GuideKit({ member: 'Test999', program: 'C3A500', qty: 1, svc: 'UWM', cat: 'OTC Items', groups: [] });
  var S = K.S, MID = K.MID;
  var SEARCH = { first: 'Member', last: 'Test9', dob: '1960-01-09' };
  function home(H, adv) { var s = S(H); if (s.route.name !== 'home') { H.TM.reset(); } s = S(H); s.adv = !!adv; s.advErr = ''; if (adv) s.advForm = { first: '', last: '', dob: '' }; H.TM.go({ name: 'home' }); }
  function filled(H) { var s = S(H); s.adv = true; s.advForm = { first: SEARCH.first, last: SEARCH.last, dob: SEARCH.dob }; s.advErr = ''; H.TM.go({ name: 'home' }); }

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html',
    logo: '../assets/img/bee-icon.png',
    finishHref: '../Begin-Training.html',
    scenarios: ['Create an Items Referral'],

    cover: {
      badge: 'Benefits Hub',
      title: 'Create an Items Referral',
      sub: 'C3A can send items to a member\'s home. In this module you will create an Items referral for a training member, using an incontinence underwear item, from searching for the member to checkout, on the real Benefits Hub screens.',
      meta: [["~10 minutes", "self-paced"], ["24 points", "Incontinence brief"]],
      au: 'co_00_cover.mp3',
      say: 'C3A can send over-the-counter items to a member\'s home. In this module, you\'ll create an items referral for a training member, using an incontinence underwear item, from finding the member to checkout, on the real Benefits Hub screens.'
    },

    steps: [
      { id: 'options', au: 'co_01_options.mp3', info: true,
        h: 'Two ways to find a member',
        sub: 'Search with the member\'s <b>H number</b> (the member number, which starts with H) in the search box. It is the best way to protect the member\'s personal information. Only if you don\'t have it, select <b>Advanced Search</b> and enter the member\'s <b>First Name</b>, <b>Last Name</b> and <b>Date of Birth</b>. <b>All three are required.</b>',
        say: 'There are two ways to find a member. Always use the H number when you have it. Type it into the search box. It\'s the best way to protect the member\'s personal information. Only if you don\'t have the H number, open Advanced Search instead. There, you enter the first name, last name, and date of birth. All three are required, so have them ready.',
        enter: function (H) { filled(H); },
        target: '.advlink', tag: 'Search without a member number' },

      { id: 'id', au: 'co_02_id.mp3',
        h: 'Search by member number',
        sub: 'Type the member number <b>Test999</b> in the search box and press <b>Enter</b>.',
        say: 'We have the member number, so type it into the search box and press Enter.',
        enter: function (H) { home(H, false); },
        target: '#memberSearch', tag: 'Type the member number',
        done: function (H) { var r = H.route(); return r.name === 'member' && r.id === MID; } },

      { id: 'overview', au: 'co_03_overview.mp3', info: true,
        h: 'Check the member overview',
        sub: 'The <b>Overview</b> shows the member\'s name, date of birth, address, phone, email and preferred language. Below it are the member\'s benefits, one tile for each. This member has one: <b>C3A</b>.',
        say: 'The overview confirms who you have: name, date of birth, address, phone, and preferred language. Below it are the member\'s benefits, one tile for each. This member has one: C3A.',
        enter: function (H) { K.ensureMember(H, false); },
        target: '.ov', tag: 'Confirm the member' },

      { id: 'tile', au: 'co_04_tile.mp3',
        h: 'Open the C3A benefit',
        sub: 'Select the <b>C3A</b> tile.',
        say: 'Click the C3A tile, since that\'s the benefit we\'re using.',
        enter: function (H) { K.ensureMember(H, false); },
        target: '.tile[title="C3A"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, K.PROG); } },

      { id: 'auth', au: 'co_05_auth.mp3',
        h: 'Check the authorization, then add a referral',
        sub: 'The <b>Plan Allowance</b> is 500.00 points. <b>Used</b> is what has already been spent, <b>Pending</b> is what is held for referrals in progress, and <b>Remaining</b> is what is left. Select <b>Add Referral</b>.',
        say: 'Below the tile is the authorization. The plan allowance is five hundred points. Used is what has already been spent. Pending is what\'s being held for referrals in progress. And remaining is what\'s left to use. Click Add Referral.',
        enter: function (H) { K.ensureMember(H, true); },
        target: '[data-add-ref]', tag: 'Select Add Referral',
        done: function (H) { return H.route().name === 'add'; } },

      { id: 'address', au: 'co_06_address.mp3', info: true,
        h: 'Confirm the service address',
        sub: 'Check the address in <b>Available Services for Member Test9 in 33157</b>. To use a different address, select <b>(change service address)</b>. <b>Once the referral is created, the address can\'t be edited.</b> If it\'s wrong, submit a Case Manager Request Form to close the referral, then submit a new one.',
        say: 'Before you choose the service, confirm where the service will go. The services shown are for the zip code in this heading. If the service address is different, click change service address and enter it now. This matters, because once the referral is created, the address can\'t be edited. If it\'s wrong, you\'ll submit a Case Manager Request Form to have the referral closed, and then submit a new one.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: '[data-addr]', tag: 'Change service address' },

      { id: 'category', au: 'co_07_category.mp3',
        h: 'Pick the service category',
        sub: 'The <b>Service Category</b> list groups the C3A services. Items such as incontinence underwear are in <b>OTC Items</b>. Select the <b>Service Category</b> list and choose <b>OTC Items</b>.',
        say: 'C3A has a lot of services, so start with the service category. It narrows the list below it. Incontinence underwear is in O-T-C items. Open the service category list, and choose O-T-C items.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: '#catSel', tag: 'Select the category',
        done: function (H) { return !!H.form() && H.form().cat === 'OTC Items'; } },

      { id: 'service', au: 'co_08_service.mp3',
        h: 'Choose the service',
        sub: 'The list now shows only that category. Select <b>Pull on Disposable Incontinence Brief for Men - Heavy Absorbency - Lg/XL 40"-56"</b>.',
        say: 'Now the services list only shows O-T-C items. Click the pull-on disposable incontinence brief for men, heavy absorbency, large and extra large.',
        enter: function (H) { K.setCat(H, 'OTC Items'); },
        target: K.pickTarget('UWM'), tag: 'Choose the item',
        done: function (H) { return !!(H.form() && H.form().svc); } },

      { id: 'details', au: 'co_09_details.mp3', info: true,
        h: 'Review the selected service',
        sub: '<b>Selected Service Details</b> shows the <b>Service ID</b>, <b>Service Name</b>, <b>Points</b>: 24.00, the <b>Status</b>, and a <b>Description</b>. Read the description so you know what the member will receive. This service has no service questions, so you can go straight to the order.',
        say: 'Once you choose the service, Benefits Hub shows its details, including the points and a description. Read the description, so you know what the member will receive. This item is twenty-four points. It has no service questions, so you can go straight to the order details.',
        enter: function (H) { K.ensureForm(H, -1); },
        target: '.ssd', tag: 'Service details' },

      { id: 'order', au: 'co_10_order.mp3', info: true,
        h: 'Check the order details',
        sub: 'Under <b>Order Details</b>, <b>Quantity</b> is <b>1</b> and <b>Total Points</b> is <b>24</b>. One item uses 24 of the member\'s points.',
        say: 'Look at order details. The quantity is one, and total points is twenty-four, which is what one item costs.',
        enter: function (H) { K.ensureForm(H, 0); },
        target: function (H, doc) { return doc.querySelector('.order'); }, tag: '1 item, 24 points' },

      { id: 'cart', au: 'co_11_cart.mp3',
        h: 'Add it to the cart',
        sub: 'Select <b>Add to Cart</b>.',
        say: 'Everything needed is in place, so Add to Cart is active. Click it.',
        enter: function (H) { K.ensureForm(H, K.GROUPS.length); },
        target: '#addToCart', tag: 'Select Add to Cart',
        done: function (H) { return H.route().name === 'cart'; } },

      { id: 'review', au: 'co_12_review.mp3', info: true,
        h: 'Review the Referrals Summary',
        sub: 'The summary lists the service with its quantity and points. Check the <b>Service Address</b>: <b>it can\'t be edited after checkout.</b> If it\'s wrong, remove the item with the trash icon. That returns you to the member\'s home screen, so you\'ll need to start the referral again with the correct address. The eye icon lets you review your answers.',
        say: 'This is the Referrals Summary. It lists the service with its quantity and points. Check the service address now, because this is where the service will go, and it can\'t be edited after checkout. If it\'s wrong, remove the item with the trash icon. That takes you back to the member\'s home screen, and you\'ll need to start the referral over with the correct address. The eye icon lets you review your answers.',
        enter: function (H) { K.ensureCart(H); },
        target: K.addressCard, tag: 'Verify the address' },

      { id: 'checkout', au: 'co_13_checkout.mp3',
        h: 'Check out and confirm',
        sub: 'Select <b>Checkout</b>. Benefits Hub asks you to confirm. Select <b>Confirm</b>.',
        say: 'Click Checkout, and then Confirm. If your cart has more than one item, they\'re all submitted at the same time.',
        enter: function (H) { H.TM.closeDialog(); K.ensureCart(H); },
        target: K.confirmTarget, tag: 'K.confirmTag',
        done: K.thanksOpen },

      { id: 'thanks', au: 'co_14_thanks.mp3',
        h: 'Referral submitted',
        sub: 'Benefits Hub confirms: <b>Thank you. Your referrals have been submitted.</b> The cart is now empty. Select <b>Continue</b>.',
        say: 'Benefits Hub confirms that the referral has been submitted, and the cart is empty. Click Continue.',
        enter: function (H) { K.toThanks(H); },
        target: '#thanksOk', tag: 'Select Continue',
        done: K.submittedDone },

      { id: 'row', au: 'co_15_row.mp3', info: true,
        h: 'See the new referral',
        sub: 'The new referral is in the table with the status <b>Approved</b>. There\'s no provider yet, and no notes, encounters, or points used. Approved means the system recognizes the referral but it hasn\'t been assigned to a local provider yet.',
        say: 'The new referral is in the table, with the status Approved. Approved means the system recognizes the referral, but it hasn\'t been assigned to a local provider yet. So there\'s no provider listed, and no notes, encounters, or points used.',
        enter: function (H) { K.showRow(H); },
        target: 'tr[data-expand]', tag: 'Your new referral' },

      { id: 'balance', au: 'co_16_balance.mp3', info: true,
        h: 'See how the points changed',
        sub: '<b>Pending</b> now shows 24.00, and <b>Remaining</b> went down by the same amount. Pending means the points are being held against the benefit while the referral is in progress. They are not available for other referrals.',
        say: 'Now look at the authorization again. The twenty-four points have moved to pending, and remaining went down by twenty-four. Pending means those points are being held against the benefit while the referral is in progress, so they can\'t be used for other referrals.',
        enter: function (H) { K.showRow(H); },
        target: '.authrow', tag: '24 Pending' }
    ],

    outro: {
      eyebrow: 'All set',
      title: 'You created an Items referral.',
      sub: 'You searched for the member, chose the OTC Items category and the incontinence underwear item, checked the service address, and checked out.',
      links: [{ href: '../library.html', label: 'Resource library' }],
      au: 'co_17_outro.mp3',
      say: 'You\'ve created an items referral: you searched for the member, chose the category and the item, checked the service address, and checked out. The resource library is linked here. Next, create a transportation referral.'
    }
  };
})();
