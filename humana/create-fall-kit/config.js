/* Fall Prevention Kit: create the referral. Member TESTIS444 (Member Test4), allowance 1 kit, one kit per lifetime.
   The service has no service questions in UAT. Screens follow the Humana UAT captures (Dec 2026). */
(function () {
  var K = GuideKit({ member: 'TESTIS444', program: 'FALL_MI', qty: 1, groups: [] });
  var S = K.S, MID = K.MID;

  window.GUIDE_CONFIG = {
    engine: '../engine/bh-mock.html',
    logo: '../assets/img/bee-icon.png',
    finishHref: '../Begin-Training.html',
    scenarios: ['Create a Fall Prevention Kit referral'],

    cover: {
      badge: 'Benefits Hub',
      title: 'Create a Fall Prevention Kit Referral',
      sub: 'A member who is at risk for falls may receive one Fall Prevention Kit per lifetime. In this module you will create the referral for a training member, from the member page to checkout. Searching for a member works the same way as in the Meals module.',
      meta: [['~8 minutes', 'self-paced'], ['One per lifetime', 'per member']],
      au: 'fk_00_cover.mp3',
      say: 'Members who are at risk for falls may receive one Fall Prevention Kit in their lifetime. In this module, you\'ll create the referral for a training member. We\'ll start on the member\'s page, since searching works the same way as in the Meals module.'
    },

    steps: [
      { id: 'tile', au: 'fk_01_tile.mp3',
        h: 'Open the Fall Prevention Kit benefit',
        sub: 'This member\'s page is already open. Select the <b>Fall Prevention Kit</b> tile.',
        say: 'We\'re on the member\'s page. Click the Fall Prevention Kit tile.',
        enter: function (H) { K.ensureMember(H, false); },
        target: '.tile[title="Fall Prevention Kit"]', tag: 'Select this benefit',
        done: function (H) { return S(H).tile[MID] === H.authId(MID, K.PROG); } },

      { id: 'auth', au: 'fk_02_auth.mp3',
        h: 'Check the authorization, then add a referral',
        sub: 'The <b>Plan Allowance</b> is 1 kit, which is the lifetime limit. Nothing is <b>Used</b> or <b>Pending</b>, so 1 is <b>Remaining</b>. Select <b>Add Referral</b>.',
        say: 'The plan allowance is one kit, which is the lifetime limit. Nothing is used or pending, so that kit is still remaining. Click Add Referral.',
        enter: function (H) { K.ensureMember(H, true); },
        target: '[data-add-ref]', tag: 'Select Add Referral',
        done: function (H) { return H.route().name === 'add'; } },

      { id: 'address', au: 'fk_03_address.mp3', info: true,
        h: 'Confirm the service address',
        sub: 'Check the address in <b>Available Services for Member Test4 in 48066</b>. To use a different address, select <b>(change service address)</b>. <b>Once the referral is created, the address can\'t be edited.</b> If it\'s wrong, submit a Case Manager Request Form to close the referral, then submit a new one.',
        say: 'Before you choose the service, confirm where the kit should be sent. The services shown are for the zip code in this heading. If the address is different, click change service address and enter it now. Once the referral is created, the address can\'t be edited. If it\'s wrong, you\'ll submit a Case Manager Request Form to have the referral closed, and then submit a new one.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: '[data-addr]', tag: 'Change service address' },

      { id: 'service', au: 'fk_04_service.mp3',
        h: 'Choose the service',
        sub: 'Select <b>Search For Services</b>, then choose <b>Fall Prevention Kit</b>.',
        say: 'Click Search For Services, and choose Fall Prevention Kit.',
        enter: function (H) { K.ensureAdd(H, false); },
        target: K.svcTarget, tag: K.svcTag('Fall Prevention Kit'),
        done: function (H) { return !!(H.form() && H.form().svc); } },

      { id: 'details', au: 'fk_05_details.mp3', info: true,
        h: 'Review the selected service',
        sub: '<b>Selected Service Details</b> shows the service, the kit quantity (1.00), and a description that lists what\'s in the kit. This service has <b>no service questions</b>, so there is nothing to answer.',
        say: 'Benefits Hub shows the service details: one kit, and a description that lists what\'s in the kit. Unlike Meals, this service has no service questions, so there\'s nothing to answer before ordering.',
        enter: function (H) { K.ensureForm(H, -1); },
        target: '.ssd', tag: 'Service details' },

      { id: 'order', au: 'fk_06_order.mp3', info: true,
        h: 'Check the order details',
        sub: 'Under <b>Order Details</b>, <b>Quantity</b> is <b>1</b> and the total is <b>1 kit</b>. A member gets one kit per lifetime, so keep the quantity at 1.',
        say: 'Look at order details. The quantity is one, and the total is one kit. A member receives one Fall Prevention Kit in their lifetime, so leave the quantity at one.',
        enter: function (H) { K.ensureForm(H, 0); },
        target: function (H, doc) { return doc.querySelector('.order'); }, tag: '1 kit' },

      { id: 'cart', au: 'fk_07_cart.mp3',
        h: 'Add it to the cart',
        sub: 'Select <b>Add to Cart</b>.',
        say: 'Click Add to Cart.',
        enter: function (H) { K.ensureForm(H, 0); },
        target: '#addToCart', tag: 'Select Add to Cart',
        done: function (H) { return H.route().name === 'cart'; } },

      { id: 'review', au: 'fk_08_review.mp3', info: true,
        h: 'Review the Referrals Summary',
        sub: 'Check the item and the <b>Service Address</b>: <b>it can\'t be edited after checkout.</b> If it\'s wrong, remove the item with the trash icon. That returns you to the member\'s home screen, so you\'ll need to start the referral again with the correct address. There\'s no eye icon here because this service has no questions to review.',
        say: 'This is the Referrals Summary. Check the item, and check the service address, because it can\'t be edited after checkout. If it\'s wrong, remove the item with the trash icon. That returns you to the member\'s home screen, so you\'ll need to start the referral again with the correct address. There\'s no eye icon on this item, because there are no service questions to review.',
        enter: function (H) { K.ensureCart(H); },
        target: K.addressCard, tag: 'Verify the address' },

      { id: 'checkout', au: 'fk_09_checkout.mp3',
        h: 'Check out and confirm',
        sub: 'Select <b>Checkout</b>, then <b>Confirm</b>.',
        say: 'Click Checkout, and then Confirm. If your cart has more than one item, they\'re all submitted at the same time.',
        enter: function (H) { H.TM.closeDialog(); K.ensureCart(H); },
        target: K.confirmTarget, tag: K.confirmTag,
        done: K.thanksOpen },

      { id: 'thanks', au: 'fk_10_thanks.mp3',
        h: 'Referral submitted',
        sub: 'Benefits Hub confirms: <b>Thank you. Your referrals have been submitted.</b> Select <b>Continue</b>.',
        say: 'Benefits Hub confirms the referral has been submitted. Click Continue.',
        enter: function (H) { K.toThanks(H); },
        target: '#thanksOk', tag: 'Select Continue',
        done: K.submittedDone },

      { id: 'row', au: 'fk_11_row.mp3', info: true,
        h: 'See the new referral',
        sub: 'The new referral is in the table with the status <b>Approved</b>, with no provider yet. <b>Pending</b> shows 1.00 and <b>Remaining</b> is 0.00. Pending means that kit is being held against the benefit while the referral is in progress. It is not available for other referrals.',
        say: 'The new referral is in the table, with the status Approved and no provider yet. In the authorization above, the one kit is now pending, and remaining is zero. Pending means that kit is being held against the benefit while the referral is in progress, so it can\'t be used for another referral.',
        enter: function (H) { K.showRow(H); },
        target: 'tr[data-expand]', tag: 'Your new referral' }
    ],

    outro: {
      eyebrow: 'All set',
      title: 'You created a Fall Prevention Kit referral.',
      sub: 'You chose the Fall Prevention Kit benefit, confirmed the service address, and checked out. Next, learn how to manage a Medicaid referral.',
      links: [{ href: '../library.html', label: 'Resource library' }],
      au: 'fk_12_outro.mp3',
      say: 'You\'ve created a Fall Prevention Kit referral. The resource library is linked here. Next, managing a Medicaid referral.'
    }
  };
})();
