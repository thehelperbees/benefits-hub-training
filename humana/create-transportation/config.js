/* Create a Transportation Referral: member Test999 (Member Test9), C3A allowance 500 points. Screens follow the Humana UAT captures (Dec 2026).
   `say` = narration script, `sub` = on-screen caption. Audio files are recorded separately (see narration script). */
(function () {
  var K = GuideKit({ member: 'Test999', program: 'C3A500', qty: 1, svc: 'RIDE', cat: 'Transportation', groups: [["rideCmg", "rideGoal", "rideDx"], ["rideHow", "rideConfirm", "rideResources"], ["ridePickup", "rideDrop"], ["rideDate", "rideTime", "rideTz"], ["rideMobile", "rideSpecial"]] });
  var S = K.S, MID = K.MID;
  var SEARCH = { first: 'Member', last: 'Test9', dob: '1960-01-09' };
  function home(H, adv) { var s = S(H); if (s.route.name !== 'home') { H.TM.reset(); } s = S(H); s.adv = !!adv; s.advErr = ''; if (adv) s.advForm = { first: '', last: '', dob: '' }; H.TM.go({ name: 'home' }); }
  function filled(H) { var s = S(H); s.adv = true; s.advForm = { first: SEARCH.first, last: SEARCH.last, dob: SEARCH.dob }; s.advErr = ''; H.TM.go({ name: 'home' }); }

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html',
    logo: '../assets/img/bee-icon.png',
    finishHref: '../Begin-Training.html',
    scenarios: ['Create a Transportation Referral'],

    cover: {
      badge: 'Benefits Hub',
      title: 'Create a Transportation Referral',
      sub: 'C3A can arrange a one-way ride for a member. In this module you will create a One-Way Rideshare referral for a training member, from searching for the member to checkout, on the real Benefits Hub screens.',
      meta: [["~14 minutes", "self-paced"], ["60 points", "One-Way Rideshare"]],
      au: 'ct_00_cover.mp3',
      say: 'C3A can arrange a one-way ride for a member. In this module, you\'ll create a one-way rideshare referral for a training member, from finding the member to checkout, on the real Benefits Hub screens.'
    },

    steps: [
      { id: 'options', au: 'ct_01_options.mp3', info: true,
        h: 'Two ways to find a member',
        sub: 'Most of the time you search with the <b>member number</b> in the search box. If you don\'t have it, select <b>Advanced Search</b> and enter the member\'s <b>First Name</b>, <b>Last Name</b> and <b>Date of Birth</b>. <b>All three are required.</b>',
        say: 'There are two ways to find a member. Most of the time, you\'ll type the member number into the search box. If you don\'t have the member number, open Advanced Search instead. There, you enter the first name, last name, and date of birth. All three are required, so have them ready.',
        enter: function (H) { filled(H); },
        target: '.advlink', tag: 'Search without a member number' },

      { id: 'id', au: 'ct_02_id.mp3',
        h: 'Search by member number',
        sub: 'Type the member number <b>Test999</b> in the search box and press <b>Enter</b>.',
        say: 'We have the member number, so type it into the search box and press Enter.',
        enter: function (H) { home(H, false); },
        target: '#memberSearch', tag: 'Type the member number',
        done: function (H) { var r = H.route(); return r.name === 'member' && r.id === MID; } },

      { id: 'overview', au: 'ct_03_overview.mp3', info: true,
        h: 'Check the member overview',
        sub: 'The <b>Overview</b> shows the member\'s name, date of birth, address, phone, email and preferred language. Below it are the member\'s benefits, one tile for each. This member has one: <b>C3A</b>.',
        say: 'The overview confirms who you have: name, date of birth, address, phone, and preferred language. Below it are the member\'s benefits, one tile for each. This member has one: C3A.',
        enter: function (H) { K.ensureMember(H, false); },
        target: '.ov', tag: 'Confirm the member' },

      { id: 'tile', au: 'ct_04_tile.mp3',
        h: 'Open the C3A benefit',
        sub: 'Select the <b>C3A</b> tile.',
        say: 'Click the C3A tile, since that\'s the benefit we\'re using.',
        enter: function (H) { K.ensureMember(H, false); },
        target: '.tile[title="C3A"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, K.PROG); } },

      { id: 'auth', au: 'ct_05_auth.mp3',
        h: 'Check the authorization, then add a referral',
        sub: 'The <b>Plan Allowance</b> is 500.00 points. <b>Used</b> and <b>Pending</b> show what has already been spent or is on its way, and <b>Remaining</b> is what is left. Select <b>Add Referral</b>.',
        say: 'Below the tile is the authorization. The plan allowance is five hundred points. Used and pending show what has already been spent or is on its way, and remaining is what\'s left to use. Click Add Referral.',
        enter: function (H) { K.ensureMember(H, true); },
        target: '[data-add-ref]', tag: 'Select Add Referral',
        done: function (H) { return H.route().name === 'add'; } },

      { id: 'address', au: 'ct_06_address.mp3', info: true,
        h: 'Confirm the service address',
        sub: 'Check the address in <b>Available Services for Member Test9 in 33157</b>. To use a different address, select <b>(change service address)</b>. <b>Once the referral is created, the address can\'t be edited.</b> If it\'s wrong, submit a Zendesk ticket to close the referral, then submit a new one.',
        say: 'Before you choose the service, confirm where the service will go. The services shown are for the zip code in this heading. If the service address is different, click change service address and enter it now. This matters, because once the referral is created, the address can\'t be edited. If it\'s wrong, you\'ll submit a Zendesk ticket to have the referral closed, and then submit a new one.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: '[data-addr]', tag: 'Change service address' },

      { id: 'category', au: 'ct_07_category.mp3',
        h: 'Pick the service category',
        sub: 'Select the <b>Service Category</b> list and choose <b>Transportation</b>.',
        say: 'Start with the service category. Open the list, and choose transportation.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: '#catSel', tag: 'Select the category',
        done: function (H) { return !!H.form() && H.form().cat === 'Transportation'; } },

      { id: 'service', au: 'ct_08_service.mp3',
        h: 'Choose the service',
        sub: 'Select <b>One-Way Rideshare</b>.',
        say: 'Now click One-Way Rideshare.',
        enter: function (H) { K.setCat(H, 'Transportation'); },
        target: K.pickTarget('RIDE'), tag: 'K.svcTag(\'One-Way Rideshare\')',
        done: function (H) { return !!(H.form() && H.form().svc); } },

      { id: 'details', au: 'ct_09_details.mp3', info: true,
        h: 'Review the selected service',
        sub: '<b>Selected Service Details</b> shows the <b>Service ID</b>, <b>Service Name</b>, <b>Points</b>: 60.00, and the <b>Status</b>. Hover over the <b>Description</b> to read all of it, including how the ride is scheduled. The service questions are below.',
        say: 'Once you choose the service, Benefits Hub shows its details, including the points. A one-way ride is sixty points. Hover over the description to read all of it, including how the ride gets scheduled. The service questions are below.',
        enter: function (H) { K.ensureForm(H, -1); },
        target: '.ssd', tag: 'Service details' },

      { id: 'who', au: 'ct_10_who.mp3',
        h: 'Care management group, goal and diagnosis',
        sub: 'Every question here is required. Choose your <b>Care Management Group</b>, enter the member\'s <b>Healthcare goal</b>, and choose a <b>Diagnosis</b> from the list.',
        say: 'Every question on this service is required. Start with your care management group, which you choose from the list. Then enter the member\'s healthcare goal, and choose a diagnosis from the list.',
        enter: function (H) { K.ensureForm(H, 0); K.clear(H, ["rideCmg", "rideGoal", "rideDx"]); },
        target: function (H) { return K.missing(H, ["rideCmg", "rideGoal", "rideDx"]) || H.q('#q-rideCmg'); }, tag: 'Answer each question',
        done: function (H) { return K.answered(H, ["rideCmg", "rideGoal", "rideDx"]); } },

      { id: 'why', au: 'ct_11_why.mp3',
        h: 'How the ride helps, and the community resources',
        sub: 'Explain <b>how this will help the member\'s health and wellbeing</b>. Then choose what you confirm about the member\'s benefits, and enter the <b>community resources</b> you helped the member try.',
        say: 'Next, explain how this ride will help the member\'s health and wellbeing. Then choose the statement that applies to the member\'s benefits. Finally, enter the community resources you\'ve already helped the member try.',
        enter: function (H) { K.ensureForm(H, 1); K.clear(H, ["rideHow", "rideConfirm", "rideResources"]); },
        target: function (H) { return K.missing(H, ["rideHow", "rideConfirm", "rideResources"]) || H.q('#q-rideHow'); }, tag: 'Answer each question',
        done: function (H) { return K.answered(H, ["rideHow", "rideConfirm", "rideResources"]); } },

      { id: 'addr', au: 'ct_12_addr.mp3',
        h: 'Pick up and drop off addresses',
        sub: 'Enter the <b>Ride pick up address</b> and the <b>Ride drop off address</b>.',
        say: 'Now the ride itself. Enter the pick up address and the drop off address.',
        enter: function (H) { K.ensureForm(H, 2); K.clear(H, ["ridePickup", "rideDrop"]); },
        target: function (H) { return K.missing(H, ["ridePickup", "rideDrop"]) || H.q('#q-ridePickup'); }, tag: 'Enter the addresses',
        done: function (H) { return K.answered(H, ["ridePickup", "rideDrop"]); } },

      { id: 'when', au: 'ct_13_when.mp3',
        h: 'Ride date, time and time zone',
        sub: 'Choose the <b>Ride date</b>. <b>Please allow one business day for booking.</b> Then enter the <b>Ride pick up time</b> and choose the <b>Time Zone</b>.',
        say: 'Choose the ride date. Please allow one business day for booking, so don\'t pick tomorrow if it\'s not a business day. Then enter the pick up time and choose the time zone.',
        enter: function (H) { K.ensureForm(H, 3); K.clear(H, ["rideDate", "rideTime", "rideTz"]); },
        target: function (H) { return K.missing(H, ["rideDate", "rideTime", "rideTz"]) || H.q('#q-rideDate'); }, tag: 'Enter the date and time',
        done: function (H) { return K.answered(H, ["rideDate", "rideTime", "rideTz"]); } },

      { id: 'contact', au: 'ct_14_contact.mp3',
        h: 'Mobile number and special instructions',
        sub: 'Enter the <b>mobile number for ride updates</b>, digits only with no special characters. Then enter any <b>special ride instructions</b>, or <b>N/A</b>. The question explains what to do if the request is emergent.',
        say: 'Last, enter the mobile number for ride updates, using only the digits. Then enter any special ride instructions, or N/A. The question also explains what to do if the request is emergent.',
        enter: function (H) { K.ensureForm(H, 4); K.clear(H, ["rideMobile", "rideSpecial"]); },
        target: function (H) { return K.missing(H, ["rideMobile", "rideSpecial"]) || H.q('#q-rideMobile'); }, tag: 'Answer each question',
        done: function (H) { return K.answered(H, ["rideMobile", "rideSpecial"]); } },

      { id: 'order', au: 'ct_15_order.mp3', info: true,
        h: 'Check the order details',
        sub: 'Once the required questions are answered, <b>Order Details</b> shows <b>Quantity</b> <b>1</b> and <b>Total Points</b> <b>60</b>. One ride uses 60 points.',
        say: 'Look at order details. It fills in once the required questions are answered. The quantity is one, and total points is sixty, which is what one ride costs.',
        enter: function (H) { K.ensureForm(H, 5); },
        target: function (H, doc) { return doc.querySelector('.order'); }, tag: '1 ride, 60 points' },

      { id: 'cart', au: 'ct_16_cart.mp3',
        h: 'Add it to the cart',
        sub: 'When the required questions are answered, <b>Add to Cart</b> turns on. Select it.',
        say: 'The required questions are answered, so Add to Cart is active. Click it.',
        enter: function (H) { K.ensureForm(H, K.GROUPS.length); },
        target: '#addToCart', tag: 'Select Add to Cart',
        done: function (H) { return H.route().name === 'cart'; } },

      { id: 'review', au: 'ct_17_review.mp3', info: true,
        h: 'Review the Referrals Summary',
        sub: 'The summary lists the service with its quantity and points. Check the <b>Service Address</b>: <b>it can\'t be edited after checkout.</b> If it\'s wrong, remove the item with the trash icon, go back, and change the address first. The eye icon lets you review your answers.',
        say: 'This is the Referrals Summary. It lists the service with its quantity and points. Check the service address now, because this is where the service will go, and it can\'t be edited after checkout. If it\'s wrong, remove the item with the trash icon, go back, and change it before you check out. The eye icon lets you review your answers.',
        enter: function (H) { K.ensureCart(H); },
        target: K.addressCard, tag: 'Verify the address' },

      { id: 'checkout', au: 'ct_18_checkout.mp3',
        h: 'Check out and confirm',
        sub: 'Select <b>Checkout</b>. Benefits Hub asks you to confirm. Select <b>Confirm</b>.',
        say: 'Click Checkout, and then Confirm. If your cart has more than one item, they\'re all submitted at the same time.',
        enter: function (H) { H.TM.closeDialog(); K.ensureCart(H); },
        target: K.confirmTarget, tag: 'K.confirmTag',
        done: K.thanksOpen },

      { id: 'thanks', au: 'ct_19_thanks.mp3',
        h: 'Referral submitted',
        sub: 'Benefits Hub confirms: <b>Thank you. Your referrals have been submitted.</b> The cart is now empty. Select <b>Continue</b>.',
        say: 'Benefits Hub confirms that the referral has been submitted, and the cart is empty. Click Continue.',
        enter: function (H) { K.toThanks(H); },
        target: '#thanksOk', tag: 'Select Continue',
        done: K.submittedDone },

      { id: 'row', au: 'ct_20_row.mp3', info: true,
        h: 'See the new referral',
        sub: 'The new referral is in the table with the status <b>Approved</b>. There\'s no provider yet, and no notes, encounters, or points used. Approved means the system recognizes the referral but it hasn\'t been assigned to a local provider yet.',
        say: 'The new referral is in the table, with the status Approved. Approved means the system recognizes the referral, but it hasn\'t been assigned to a local provider yet. So there\'s no provider listed, and no notes, encounters, or points used.',
        enter: function (H) { K.showRow(H); },
        target: 'tr[data-expand]', tag: 'Your new referral' },

      { id: 'balance', au: 'ct_21_balance.mp3', info: true,
        h: 'See how the points changed',
        sub: '<b>Pending</b> now shows 60.00, and <b>Remaining</b> went down by the same amount. Pending means the points are ready for use after the referral entry.',
        say: 'Now look at the authorization again. The sixty points have moved to pending, and remaining went down by sixty. Pending means those points are ready for use now that the referral has been entered.',
        enter: function (H) { K.showRow(H); },
        target: '.authrow', tag: '60 Pending' }
    ],

    outro: {
      eyebrow: 'All set',
      title: 'You created a Transportation referral.',
      sub: 'You searched for the member, chose the Transportation category and One-Way Rideshare, answered the service questions, checked the service address, and checked out.',
      links: [{ href: '../library.html', label: 'Resource library' }],
      au: 'ct_22_outro.mp3',
      say: 'You\'ve created a transportation referral: you searched for the member, chose one-way rideshare, answered the service questions, checked the service address, and checked out. The resource library is linked here. Next, create a bill pay referral.'
    }
  };
})();
