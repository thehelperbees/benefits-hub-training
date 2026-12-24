/* Create a Bill Pay Referral: member Test999 (Member Test9), C3A allowance 500 points. Screens follow the Humana UAT captures (Dec 2026).
   `say` = narration script, `sub` = on-screen caption. Audio files are recorded separately (see narration script). */
(function () {
  var K = GuideKit({ member: 'Test999', program: 'C3A500', qty: 1, svc: 'BILLPAY', cat: 'Financial Assistance', groups: [["bpDx", "bpInvoice", "bpPayeeCost", "bpExpedite"], ["bpAmount", "bpVendor"], ["bpPayee", "bpPayeeAddr", "bpPayeePhone", "bpAcct"], ["bpMemberPhone", "bpAttest", "bpLandlord", "bpInfo", "bpDates"]] });
  var S = K.S, MID = K.MID;
  var SEARCH = { first: 'Member', last: 'Test9', dob: '1960-01-09' };
  function home(H, adv) { var s = S(H); if (s.route.name !== 'home') { H.TM.reset(); } s = S(H); s.adv = !!adv; s.advErr = ''; if (adv) s.advForm = { first: '', last: '', dob: '' }; H.TM.go({ name: 'home' }); }
  function filled(H) { var s = S(H); s.adv = true; s.advForm = { first: SEARCH.first, last: SEARCH.last, dob: SEARCH.dob }; s.advErr = ''; H.TM.go({ name: 'home' }); }

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html',
    logo: '../assets/img/bee-icon.png',
    finishHref: '../Begin-Training.html',
    scenarios: ['Create a Bill Pay Referral'],

    cover: {
      badge: 'Benefits Hub',
      title: 'Create a Bill Pay Referral',
      sub: 'C3A may be able to assist with certain approved expenses for a member. In this module you will create a General Supports for Living-Bill Pay referral for a training member, from searching for the member to checkout, on the real Benefits Hub screens.',
      meta: [["~14 minutes", "self-paced"], ["Points = amount", "Bill Pay"]],
      au: 'cb_00_cover.mp3',
      say: 'C3A may be able to assist with certain approved expenses for a member. In this module, you\'ll create a bill pay referral for a training member, from finding the member to checkout, on the real Benefits Hub screens.'
    },

    steps: [
      { id: 'options', au: 'cb_01_options.mp3', info: true,
        h: 'Two ways to find a member',
        sub: 'Search with the member\'s <b>H number</b> (the member number, which starts with H) in the search box. It is the best way to protect the member\'s personal information. Only if you don\'t have it, select <b>Advanced Search</b> and enter the member\'s <b>First Name</b>, <b>Last Name</b> and <b>Date of Birth</b>. <b>All three are required.</b>',
        say: 'There are two ways to find a member. Always use the H number when you have it. Type it into the search box. It\'s the best way to protect the member\'s personal information. Only if you don\'t have the H number, open Advanced Search instead. There, you enter the first name, last name, and date of birth. All three are required, so have them ready.',
        enter: function (H) { filled(H); },
        target: '.advlink', tag: 'Search without a member number' },

      { id: 'id', au: 'cb_02_id.mp3',
        h: 'Search by member number',
        sub: 'Type the member number <b>Test999</b> in the search box and press <b>Enter</b>.',
        say: 'We have the member number, so type it into the search box and press Enter.',
        enter: function (H) { home(H, false); },
        target: '#memberSearch', tag: 'Type the member number',
        done: function (H) { var r = H.route(); return r.name === 'member' && r.id === MID; } },

      { id: 'overview', au: 'cb_03_overview.mp3', info: true,
        h: 'Check the member overview',
        sub: 'The <b>Overview</b> shows the member\'s name, date of birth, address, phone, email and preferred language. Below it are the member\'s benefits, one tile for each. This member has one: <b>C3A</b>.',
        say: 'The overview confirms who you have: name, date of birth, address, phone, and preferred language. Below it are the member\'s benefits, one tile for each. This member has one: C3A.',
        enter: function (H) { K.ensureMember(H, false); },
        target: '.ov', tag: 'Confirm the member' },

      { id: 'tile', au: 'cb_04_tile.mp3',
        h: 'Open the C3A benefit',
        sub: 'Select the <b>C3A</b> tile.',
        say: 'Click the C3A tile, since that\'s the benefit we\'re using.',
        enter: function (H) { K.ensureMember(H, false); },
        target: '.tile[title="C3A"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, K.PROG); } },

      { id: 'auth', au: 'cb_05_auth.mp3',
        h: 'Check the authorization, then add a referral',
        sub: 'The <b>Plan Allowance</b> is 500.00 points. <b>Used</b> is what has already been spent, <b>Pending</b> is what is held for referrals in progress, and <b>Remaining</b> is what is left. Select <b>Add Referral</b>.',
        say: 'Below the tile is the authorization. The plan allowance is five hundred points. Used is what has already been spent. Pending is what\'s being held for referrals in progress. And remaining is what\'s left to use. Click Add Referral.',
        enter: function (H) { K.ensureMember(H, true); },
        target: '[data-add-ref]', tag: 'Select Add Referral',
        done: function (H) { return H.route().name === 'add'; } },

      { id: 'address', au: 'cb_06_address.mp3', info: true,
        h: 'Confirm the service address',
        sub: 'Check the address in <b>Available Services for Member Test9 in 33157</b>. <b>For bill pay, the service address is the member\'s residential address on file with Humana. It is not where the payment is sent; the payee\'s address is entered later.</b> If it doesn\'t, the member needs to contact Humana to update it; the change reaches Benefits Hub through the daily eligibility file, so allow about a day. <b>Once the referral is created, the address can\'t be edited.</b> If it\'s wrong, submit a Case Manager Request Form to close the referral, then submit a new one.',
        say: 'Before you choose the service, confirm the service address. For bill pay, the service address is the member\'s residential address on file with Humana. It is not the payee\'s address or where the payment is going. You\'ll enter that later. If it doesn\'t match, the member needs to contact Humana to update their address. The change reaches Benefits Hub through the daily eligibility file, so allow about a day. This matters, because once the referral is created, the address can\'t be edited. If it\'s wrong, you\'ll submit a Case Manager Request Form to have the referral closed, and then submit a new one.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: '.svc-title', tag: 'Match the address on file' },

      { id: 'category', au: 'cb_07_category.mp3',
        h: 'Pick the service category',
        sub: 'Select the <b>Service Category</b> list and choose <b>Financial Assistance</b>.',
        say: 'Start with the service category. Open the list, and choose financial assistance.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: '#catSel', tag: 'Select the category',
        done: function (H) { return !!H.form() && H.form().cat === 'Financial Assistance'; } },

      { id: 'service', au: 'cb_08_service.mp3',
        h: 'Choose the service',
        sub: 'Select <b>General Supports for Living-Bill Pay</b>.',
        say: 'Now click General Supports for Living, Bill Pay.',
        enter: function (H) { K.setCat(H, 'Financial Assistance'); },
        target: K.pickTarget('BILLPAY'), tag: 'K.svcTag(\'General Supports for Living-Bill Pay\')',
        done: function (H) { return !!(H.form() && H.form().svc); } },

      { id: 'details', au: 'cb_09_details.mp3', info: true,
        h: 'Review the selected service',
        sub: '<b>Selected Service Details</b> shows the <b>Service ID</b>, <b>Service Name</b>, <b>Points</b>, and the <b>Status</b>. The points show <b>0.00</b> because Bill Pay is priced by the amount you enter in the questions. Hover over the <b>Description</b> to read all of it.',
        say: 'Once you choose the service, Benefits Hub shows its details. The points show zero for now. That\'s because bill pay is priced by the amount you enter in the questions below. Hover over the description to read all of it.',
        enter: function (H) { K.ensureForm(H, -1); },
        target: '.ssd', tag: 'Service details' },

      { id: 'bill', au: 'cb_10_bill.mp3',
        h: 'Diagnosis, invoice total and expedited shipping',
        sub: 'Choose a <b>Diagnosis</b> and enter the <b>Invoice/Statement Total</b>. <b>Payee transaction Costs</b> is optional. For <b>Expedited Shipping for check payments</b>, choose Yes or No: a Yes means an additional $20.00 fee is deducted from the allowance balance. <b>Expedited shipping isn\'t available when the payee address is a PO Box.</b>',
        say: 'Choose a diagnosis, and enter the invoice or statement total. Payee transaction costs is optional. Then, expedited shipping for check payments. Choose yes or no. If you choose yes, an additional twenty dollars is deducted from the allowance balance to cover shipping. Keep in mind that expedited shipping isn\'t available when the payee address is a PO Box.',
        enter: function (H) { K.ensureForm(H, 0); K.clear(H, ["bpDx", "bpInvoice", "bpPayeeCost", "bpExpedite"]); },
        target: function (H) { return K.missing(H, ["bpDx", "bpInvoice", "bpExpedite"]) || H.q('#q-bpDx'); }, tag: 'Answer each question',
        done: function (H) { return K.answered(H, ["bpDx", "bpInvoice", "bpExpedite"]); } },

      { id: 'amount', au: 'cb_11_amount.mp3',
        h: 'Total Expected Transaction Amount',
        sub: 'Enter the <b>Total Expected Transaction Amount</b>. <b>This amount sets the points for the referral.</b> Then choose the <b>Provider / Vendor Type</b>.',
        say: 'Enter the total expected transaction amount. This is the important one, because this amount sets the points for the referral. Then choose the provider or vendor type from the list.',
        enter: function (H) { K.ensureForm(H, 1); K.clear(H, ["bpAmount", "bpVendor"]); },
        target: function (H) { return K.missing(H, ["bpAmount", "bpVendor"]) || H.q('#q-bpAmount'); }, tag: 'Enter the amount',
        done: function (H) { return K.answered(H, ["bpAmount", "bpVendor"]); } },

      { id: 'payee', au: 'cb_12_payee.mp3',
        h: 'Who is being paid',
        sub: 'Enter the <b>Payee Name</b>, the <b>Payee Payment Address</b> (it must be different from the member\'s address), the <b>Payee Telephone Number</b>, and the <b>Account Number</b>. THB is not responsible for payments misrouted because of incorrect or incomplete information.',
        say: 'Now, who is being paid. Enter the payee name, the payee payment address, which must be different from the member\'s address, the payee\'s phone number, and the account number. Double check these. THB isn\'t responsible for a payment that\'s misrouted because the information was incorrect or incomplete.',
        enter: function (H) { K.ensureForm(H, 2); K.clear(H, ["bpPayee", "bpPayeeAddr", "bpPayeePhone", "bpAcct"]); },
        target: function (H) { return K.missing(H, ["bpPayee", "bpPayeeAddr", "bpPayeePhone", "bpAcct"]) || H.q('#q-bpPayee'); }, tag: 'Answer each question',
        done: function (H) { return K.answered(H, ["bpPayee", "bpPayeeAddr", "bpPayeePhone", "bpAcct"]); } },

      { id: 'attest', au: 'cb_13_attest.mp3',
        h: 'Member phone, attestation and dates',
        sub: 'Enter the <b>member\'s telephone number</b> for the account, choose <b>Yes</b> to attest that you\'ve helped the member with community resources, and enter the <b>Date(s) of service</b>. The landlord\'s email, for rent payments, and <b>additional information</b> are optional. Never include passwords, user names, or any part of the member\'s SSN.',
        say: 'Last, enter the member\'s phone number for this account. Then attest that you\'ve helped the member look for community resources, and that the member doesn\'t have a similar benefit. Enter the dates of service. The landlord\'s email, which is for rent payments, and the additional information are optional. Never put passwords, user names, or any part of the member\'s social security number in this field.',
        enter: function (H) { K.ensureForm(H, 3); K.clear(H, ["bpMemberPhone", "bpAttest", "bpLandlord", "bpInfo", "bpDates"]); },
        target: function (H) { return K.missing(H, ["bpMemberPhone", "bpAttest", "bpDates"]) || H.q('#q-bpMemberPhone'); }, tag: 'Answer each question',
        done: function (H) { return K.answered(H, ["bpMemberPhone", "bpAttest", "bpDates"]); } },

      { id: 'order', au: 'cb_14_order.mp3', info: true,
        h: 'Check the order details',
        sub: 'Once the required questions are answered, <b>Order Details</b> shows <b>Quantity</b> <b>1</b>, which is the most a bill pay referral can have, and <b>Total Points</b> equals the amount you entered. With $150.00, it shows <b>150</b> points.',
        say: 'Look at order details. It fills in once the required questions are answered. The quantity is one, and for bill pay it can never be more than one. Total points equals the amount you entered. In this example, that\'s one hundred fifty points.',
        enter: function (H) { K.ensureForm(H, 4); },
        target: function (H, doc) { return doc.querySelector('.order'); }, tag: 'Points = amount' },

      { id: 'cart', au: 'cb_15_cart.mp3',
        h: 'Add it to the cart',
        sub: 'When the required questions are answered, <b>Add to Cart</b> turns on. Select it.',
        say: 'The required questions are answered, so Add to Cart is active. Click it.',
        enter: function (H) { K.ensureForm(H, K.GROUPS.length); },
        target: '#addToCart', tag: 'Select Add to Cart',
        done: function (H) { return H.route().name === 'cart'; } },

      { id: 'review', au: 'cb_16_review.mp3', info: true,
        h: 'Review the Referrals Summary',
        sub: 'The summary lists the service with its quantity and points. Check the <b>Service Address</b>: <b>it can\'t be edited after checkout.</b> If it\'s wrong, remove the item with the trash icon. That returns you to the member\'s home screen, so you\'ll need to start the referral again with the correct address. The eye icon lets you review your answers.',
        say: 'This is the Referrals Summary. It lists the service with its quantity and points. Check the service address now, because this is where the service will go, and it can\'t be edited after checkout. If it\'s wrong, remove the item with the trash icon. That takes you back to the member\'s home screen, and you\'ll need to start the referral over with the correct address. The eye icon lets you review your answers.',
        enter: function (H) { K.ensureCart(H); },
        target: K.addressCard, tag: 'Verify the address' },

      { id: 'checkout', au: 'cb_17_checkout.mp3',
        h: 'Check out and confirm',
        sub: 'Select <b>Checkout</b>. Benefits Hub asks you to confirm. Select <b>Confirm</b>.',
        say: 'Click Checkout, and then Confirm. If your cart has more than one item, they\'re all submitted at the same time.',
        enter: function (H) { H.TM.closeDialog(); K.ensureCart(H); },
        target: K.confirmTarget, tag: 'K.confirmTag',
        done: K.thanksOpen },

      { id: 'thanks', au: 'cb_18_thanks.mp3',
        h: 'Referral submitted',
        sub: 'Benefits Hub confirms: <b>Thank you. Your referrals have been submitted.</b> The cart is now empty. Select <b>Continue</b>.',
        say: 'Benefits Hub confirms that the referral has been submitted, and the cart is empty. Click Continue.',
        enter: function (H) { K.toThanks(H); },
        target: '#thanksOk', tag: 'Select Continue',
        done: K.submittedDone },

      { id: 'row', au: 'cb_19_row.mp3', info: true,
        h: 'See the new referral',
        sub: 'The new referral is in the table with the status <b>Approved</b>. There\'s no provider yet, and no notes, encounters, or points used. Approved means the system recognizes the referral but it hasn\'t been assigned to a local provider yet.',
        say: 'The new referral is in the table, with the status Approved. Approved means the system recognizes the referral, but it hasn\'t been assigned to a local provider yet. So there\'s no provider listed, and no notes, encounters, or points used.',
        enter: function (H) { K.showRow(H); },
        target: 'tr[data-expand]', tag: 'Your new referral' },

      { id: 'balance', au: 'cb_20_balance.mp3', info: true,
        h: 'See how the points changed',
        sub: '<b>Pending</b> now shows 150.00, and <b>Remaining</b> went down by the same amount. Pending means the points are being held against the benefit while the referral is in progress. They are not available for other referrals.',
        say: 'Now look at the authorization again. The points from the bill have moved to pending, and remaining went down by the same amount. Pending means those points are being held against the benefit while the referral is in progress, so they can\'t be used for other referrals.',
        enter: function (H) { K.showRow(H); },
        target: '.authrow', tag: 'Points moved to Pending' }
    ],

    outro: {
      eyebrow: 'All set',
      title: 'You created a Bill Pay referral.',
      sub: 'You searched for the member, chose Financial Assistance and Bill Pay, answered the service questions, checked the service address, and checked out.',
      links: [{ href: '../library.html', label: 'Resource library' }],
      au: 'cb_21_outro.mp3',
      say: 'You\'ve created a bill pay referral: you searched for the member, chose financial assistance and bill pay, answered the service questions, checked the service address, and checked out. The resource library is linked here. Next, manage the referral you created.'
    }
  };
})();
