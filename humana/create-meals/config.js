/* Medicaid Meals: create the referral. Member TESTIS444 (Member Test4), Medicaid Meals allowance 252 meals, nothing used yet.
   Screens follow the Humana UAT captures (Dec 2026). `say` = narration script, `sub` = on-screen caption.
   Narration is explanatory, not a read-out of the screen. Audio files are recorded separately (see narration script). */
(function () {
  var K = GuideKit({ member: 'TESTIS444', program: 'MEALS_MI', qty: 252, groups: [['mealDietary', 'mealAllergens']] });
  var S = K.S, MID = K.MID;
  var SEARCH = { first: 'Member', last: 'Test4', dob: '1961-01-04' };
  function home(H, adv) { var s = S(H); if (s.route.name !== 'home') { H.TM.reset(); } s = S(H); s.adv = !!adv; s.advErr = ''; if (adv) s.advForm = { first: '', last: '', dob: '' }; H.TM.go({ name: 'home' }); }
  function filled(H) { var s = S(H); s.adv = true; s.advForm = { first: SEARCH.first, last: SEARCH.last, dob: SEARCH.dob }; s.advErr = ''; H.TM.go({ name: 'home' }); }

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html',
    logo: '../assets/img/bee-icon.png',
    finishHref: '../Begin-Training.html',
    scenarios: ['Create a Medicaid Meals referral'],

    cover: {
      badge: 'Benefits Hub',
      title: 'Create a Medicaid Meals Referral',
      sub: 'Medicaid Meals gives a member a weekly menu of 21 meals for 12 weeks. In this module you will create a Meals referral for a training member, from searching for the member to checkout, on the real Benefits Hub screens.',
      meta: [['~12 minutes', 'self-paced'], ['252 meals', '3 meals a day for 12 weeks']],
      au: 'ml_00_cover.mp3',
      say: 'Medicaid Meals gives a member a weekly menu of twenty-one meals, for twelve weeks. In this module, you\'ll create a Meals referral for a training member, from finding the member to checkout, on the real Benefits Hub screens.'
    },

    steps: [
      { id: 'options', au: 'ml_01_options.mp3', info: true,
        h: 'Two ways to find a member',
        sub: 'Search with the member\'s <b>H number</b> (the member number, which starts with H) in the search box. It is the best way to protect the member\'s personal information. Only if you don\'t have it, select <b>Advanced Search</b> and enter the member\'s <b>First Name</b>, <b>Last Name</b> and <b>Date of Birth</b>. <b>All three are required.</b>',
        say: 'There are two ways to find a member. Always use the H number when you have it. Type it into the search box. It\'s the best way to protect the member\'s personal information. Only if you don\'t have the H number, open Advanced Search instead. There, you enter the first name, last name, and date of birth. All three are required, so have them ready.',
        enter: function (H) { filled(H); },
        target: '.advlink', tag: 'Search without a member number' },

      { id: 'id', au: 'ml_02_id.mp3',
        h: 'Search by member number',
        sub: 'Type the member number <b>TESTIS444</b> in the search box and press <b>Enter</b>.',
        say: 'We have the member number, so type it into the search box and press Enter.',
        enter: function (H) { home(H, false); },
        target: '#memberSearch', tag: 'Type the member number',
        done: function (H) { var r = H.route(); return r.name === 'member' && r.id === MID; } },

      { id: 'overview', au: 'ml_03_overview.mp3', info: true,
        h: 'Check the member overview',
        sub: 'The <b>Overview</b> shows the member\'s name, date of birth, address and phone. Below it are the member\'s benefits, one tile for each: Fall Prevention Kit, Medicaid Housing Assistance, Medicaid Meals and Medicaid PERS.',
        say: 'The overview confirms who you have: name, date of birth, address, and phone. Below it are the member\'s benefits, one tile for each. This member has four: Fall Prevention Kit, Medicaid Housing Assistance, Medicaid Meals, and Medicaid PERS. In this module, we\'ll create a Meals referral.',
        enter: function (H) { K.ensureMember(H, false); },
        target: '.ov', tag: 'Confirm the member' },

      { id: 'tile', au: 'ml_04_tile.mp3',
        h: 'Open the Medicaid Meals benefit',
        sub: 'Select the <b>Medicaid Meals</b> tile.',
        say: 'Click the Medicaid Meals tile, since that\'s the benefit we\'re setting up.',
        enter: function (H) { K.ensureMember(H, false); },
        target: '.tile[title="Medicaid Meals"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, K.PROG); } },

      { id: 'auth', au: 'ml_05_auth.mp3',
        h: 'Check the authorization, then add a referral',
        sub: 'The <b>Plan Allowance</b> is 252 meals: 3 meals a day, 21 meals a week, for 12 weeks. The 252 is the total number of meals available over the 12-week benefit period. Nothing is <b>Used</b> or <b>Pending</b>, so all 252 are <b>Remaining</b>. Select <b>Add Referral</b>.',
        say: 'Below the tile is the authorization. The plan allowance is two hundred fifty-two meals. That\'s three meals a day, twenty-one meals a week, for twelve weeks, so the two fifty-two is the total number of meals available over those twelve weeks. Nothing is used or pending yet, so the full amount is remaining. Click Add Referral.',
        enter: function (H) { K.ensureMember(H, true); },
        target: '[data-add-ref]', tag: 'Select Add Referral',
        done: function (H) { return H.route().name === 'add'; } },

      { id: 'address', au: 'ml_06_address.mp3', info: true,
        h: 'Confirm the service address',
        sub: 'Check the address in <b>Available Services for Member Test4 in 48066</b>. To use a different address, select <b>(change service address)</b>. <b>Once the referral is created, the address can\'t be edited.</b> If it\'s wrong, submit a Case Manager Request Form to close the referral, then submit a new one.',
        say: 'Before you choose the service, confirm where the meals will be delivered. The services shown are for the zip code in this heading. If the delivery address is different, click change service address and enter it now. This matters, because once the referral is created, the address can\'t be edited. If it\'s wrong, you\'ll submit a Case Manager Request Form to have the referral closed, and then submit a new one.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: '[data-addr]', tag: 'Change service address' },

      { id: 'service', au: 'ml_07_service.mp3',
        h: 'Choose the service',
        sub: 'Select <b>Search For Services</b>, then choose <b>Hive to Table 21 Meals per Week</b>.',
        say: 'Click Search For Services, and choose Hive to Table, twenty-one meals per week.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: K.svcTarget, tag: K.svcTag('Hive to Table 21 Meals per Week'),
        done: function (H) { return !!(H.form() && H.form().svc); } },

      { id: 'details', au: 'ml_08_details.mp3', info: true,
        h: 'Review the selected service',
        sub: '<b>Selected Service Details</b> shows the service and the total number of meals (252.00, the full allowance). Select <b>Service Questions</b> next.',
        say: 'Once you choose the service, Benefits Hub shows its details, including the total number of meals, which is the full two hundred fifty-two. Below that are the service questions.',
        enter: function (H) { K.ensureForm(H, -1); },
        target: '.ssd', tag: 'Service details' },

      { id: 'diet', au: 'ml_09_diet.mp3',
        h: 'Choose the dietary meal type',
        sub: '<b>Dietary Meal Type</b> is required. Choose <b>Heart-Friendly</b> or <b>Diabetes-Friendly</b>.',
        say: 'First, the dietary meal type. It\'s required, and there are two choices: heart-friendly or diabetes-friendly. Pick the one that fits the member.',
        enter: function (H) { K.ensureForm(H, -1); K.clear(H, ['mealDietary', 'mealAllergens']); },
        target: '#q-mealDietary', tag: 'Choose a meal type',
        done: function (H) { return K.answered(H, ['mealDietary']); } },

      { id: 'allergens', au: 'ml_10_allergens.mp3',
        h: 'Choose the allergens',
        sub: '<b>Allergens</b> is required, and you can select more than one. If an allergen is anywhere in a meal kit, that meal is not available to the member. Select <b>None</b> if there are no allergens.',
        say: 'Next, allergens. This one is required, and you can choose more than one. Pay attention to the note: if an allergen is contained anywhere in a meal kit, that meal won\'t be available to the member. If the member has no allergens, choose None.',
        enter: function (H) { K.ensureForm(H, -1); var a = S(H).form.answers; if (!a.mealDietary) a.mealDietary = 'Heart-Friendly'; K.clear(H, ['mealAllergens']); },
        target: '#q-mealAllergens', tag: 'Choose the allergens',
        done: function (H) { return K.answered(H, ['mealAllergens']); } },

      { id: 'special', au: 'ml_11_special.mp3', info: true,
        h: 'Add special instructions (optional)',
        sub: '<b>Special Delivery Instructions/Allergens/Food Preferences</b> is optional. Use it for anything the provider should know that the questions above don\'t cover.',
        say: 'The last question is optional. Use it for delivery instructions, allergens, or food preferences that the questions above don\'t cover. You can leave it blank.',
        enter: function (H) { K.ensureForm(H, 0); },
        target: '#q-mealSpecial', tag: 'Optional' },

      { id: 'order', au: 'ml_12_order.mp3', info: true,
        h: 'Check the order details',
        sub: 'Under <b>Order Details</b>, <b>Quantity</b> is <b>1</b> and the total is <b>252 meals</b>. One referral uses the member\'s full Meals allowance, so there is nothing to change.',
        say: 'Look at order details. The quantity is one, and the total is two hundred fifty-two meals. One Meals referral covers the member\'s full allowance, so there\'s nothing for you to change here.',
        enter: function (H) { K.ensureForm(H, 0); },
        target: function (H, doc) { return doc.querySelector('.order'); }, tag: '1 referral, 252 meals' },

      { id: 'cart', au: 'ml_13_cart.mp3',
        h: 'Add it to the cart',
        sub: 'When the required questions are answered, <b>Add to Cart</b> turns on. Select it.',
        say: 'The required questions are answered, so Add to Cart is active. Click it.',
        enter: function (H) { K.ensureForm(H, K.GROUPS.length); },
        target: '#addToCart', tag: 'Select Add to Cart',
        done: function (H) { return H.route().name === 'cart'; } },

      { id: 'review', au: 'ml_14_review.mp3', info: true,
        h: 'Review the Referrals Summary',
        sub: 'The summary lists each item with its quantity, and <b>Available</b> shows what the benefit has left. Check the <b>Service Address</b>: <b>it can\'t be edited after checkout.</b> If it\'s wrong, remove the item with the trash icon. That returns you to the member\'s home screen, so you\'ll need to start the referral again with the correct address. The eye icon lets you review your answers.',
        say: 'This is the Referrals Summary. Each item shows its quantity, and available shows what the benefit has left. Check the service address now, because this is where the meals will go, and it can\'t be edited after checkout. If it\'s wrong, remove the item with the trash icon. That takes you back to the member\'s home screen, and you\'ll need to start the referral over with the correct address. The eye icon lets you review your answers.',
        enter: function (H) { K.ensureCart(H); },
        target: K.addressCard, tag: 'Verify the address' },

      { id: 'checkout', au: 'ml_15_checkout.mp3',
        h: 'Check out and confirm',
        sub: 'Select <b>Checkout</b>. Benefits Hub asks you to confirm. Select <b>Confirm</b>.',
        say: 'Click Checkout, and then Confirm. If your cart has more than one item, they\'re all submitted at the same time.',
        enter: function (H) { H.TM.closeDialog(); K.ensureCart(H); },
        target: K.confirmTarget, tag: K.confirmTag,
        done: K.thanksOpen },

      { id: 'thanks', au: 'ml_16_thanks.mp3',
        h: 'Referral submitted',
        sub: 'Benefits Hub confirms: <b>Thank you. Your referrals have been submitted.</b> The cart is now empty. Select <b>Continue</b>.',
        say: 'Benefits Hub confirms that the referral has been submitted, and the cart is empty. Click Continue.',
        enter: function (H) { K.toThanks(H); },
        target: '#thanksOk', tag: 'Select Continue',
        done: K.submittedDone },

      { id: 'row', au: 'ml_17_row.mp3', info: true,
        h: 'See the new referral',
        sub: 'The new referral is in the table with the status <b>Approved</b>. There\'s no provider yet, and no notes, encounters, or meals used. Approved means the system recognizes the referral but it hasn\'t been assigned to a local provider yet.',
        say: 'The new referral is in the table, with the status Approved. Approved means the system recognizes the referral, but it hasn\'t been assigned to a local provider yet. So there\'s no provider listed, and no notes, encounters, or meals used.',
        enter: function (H) { K.showRow(H); },
        target: 'tr[data-expand]', tag: 'Your new referral' },

      { id: 'balance', au: 'ml_18_balance.mp3', info: true,
        h: 'See how the meals changed',
        sub: '<b>Pending</b> now shows 252.00, and <b>Remaining</b> is 0.00. Pending means the meals are being held against the benefit while the referral is in progress. They are not available for other referrals.',
        say: 'Now look at the authorization again. The two hundred fifty-two meals have moved to pending, and remaining is zero. Pending means those meals are being held against the benefit while the referral is in progress, so they can\'t be used for other referrals.',
        enter: function (H) { K.showRow(H); },
        target: '.authrow', tag: '252 Pending' }
    ],

    outro: {
      eyebrow: 'All set',
      title: 'You created a Medicaid Meals referral.',
      sub: 'You searched for the member by name and date of birth, chose the Medicaid Meals benefit, answered the dietary and allergen questions, checked the service address, and checked out.',
      links: [{ href: '../library.html', label: 'Resource library' }],
      au: 'ml_19_outro.mp3',
      say: 'You\'ve created a Medicaid Meals referral: you searched for the member, answered the dietary and allergen questions, checked the service address, and checked out. The resource library is linked here. Next, the Fall Prevention Kit.'
    }
  };
})();
