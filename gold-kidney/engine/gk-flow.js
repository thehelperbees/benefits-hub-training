/* Gold Kidney guided flows. GKFlow(opts) returns the steps for one benefit's "create a referral" walkthrough.
   Built on GuideKit (steps.js). `say` = narration script, `sub` = on-screen caption.
   DRAFT: anything wrapped with DT is not yet demonstrated in the configured Gold Kidney environment (see the validation list). */
(function () {
  var DT = '<span class="draft-tag">Draft · pending validation</span> ';
  window.GK_DT = DT;

  window.GKFlow = function (o) {
    var K = GuideKit({ member: o.member, program: o.program, qty: o.qty || 0, groups: o.groups });
    var S = K.S, MID = K.MID, P = o.id + '_', tileSel = '.tile[title="' + o.label + '"]';
    function blocked(H) { var f = S(H).form; return !!(f && /Insufficient Points/i.test(f.error || '')); }
    function errBox(H, doc) { return Array.prototype.slice.call(doc.querySelectorAll('.alert.warn')).filter(function (e) { return /Insufficient Points/i.test(e.textContent); })[0] || doc.querySelector('#addToCart'); }
    function startSecond(H) {
      if (!K.newRef(H)) K.submit(H);
      S(H).cart = []; if (S(H).route.name !== 'member') H.openMember(MID); H.selectTile(MID, o.program);
      K.begin(H); S(H).form.svc = K.SVC; K.fill(H, K.GROUPS.length); H.TM.render();
    }
    var steps = [];
    function add(x) { var base = x.id; x.au = x.au || (P + base + '.mp3'); x.id = P + base; if (o.kicker) x.kicker = o.kicker; steps.push(x); }

    if (o.intro) add({ id: 'rules', info: true, h: o.intro.h, sub: o.intro.sub, say: o.intro.say,
      enter: function (H) { K.ensureMember(H, false); }, target: function (H, doc) { var t = doc.querySelector('.tile'); return t ? t.parentElement : null; }, tag: o.intro.tag || 'Benefit tiles' });

    if (!o.short) add({ id: 'search', h: 'Find the member',
      sub: 'Type the training member\'s Member ID, <b>' + MID + '</b>, in the search box and press Enter.',
      say: "We have the member number, so type it into the search box and press Enter.",
      enter: function (H) { H.TM.reset(); H.TM.go({ name: 'home' }); },
      target: '#memberSearch', tag: 'Type ' + MID, done: function (H) { var r = H.route(); return r.name === 'member' && r.id === MID; } });

    add({ id: 'tile', h: 'Open the ' + o.label + ' benefit',
      sub: 'Select the <b>' + o.label + '</b> tile. Each benefit has its own authorization and its own referrals.',
      say: 'Select the ' + o.label + ' tile. Every benefit has its own authorization and its own referrals, so you always work from the tile for the benefit you want.',
      enter: function (H) { K.ensureMember(H, false); },
      target: tileSel, tag: 'Select this benefit', done: function (H) { return S(H).tile[MID] === H.authId(MID, o.program); } });

    add({ id: 'auth', h: o.authH || 'Check the authorization and existing referrals, then add a referral',
      sub: o.authSub, say: o.authSay,
      enter: function (H) { K.ensureMember(H, true); },
      target: '[data-add-ref]', tag: 'Select Add Referral', done: function (H) { return H.route().name === 'add'; } });

    if (!o.short) add({ id: 'address', info: true, h: 'Where will care take place?',
      sub: 'Before you choose the service, check <b>where care will take place</b>. The member\'s address on file is on the member page, and the <b>ZIP code</b> appears next to <b>Available Services</b>. If care will happen somewhere else, select <b>(change service address)</b> and enter that address. <b>Once the referral is created, the address cannot be edited.</b> If it is wrong, you will submit a support form to have the referral closed, and then create a new one.',
      say:  "Before you choose the service, check where care will take place. The member's address on file is on the member page, and the zip code shows next to Available Services. If it's the address on file, you're set. If it's somewhere else, click change service address and enter it now. The services available depend on that location. This matters, because once the referral is created, the address can't be edited. If it's wrong, you'll submit a support form to have the referral closed, and then create a new one.",
      enter: function (H) { K.ensureAdd(H, false); }, target: '[data-addr]', tag: 'Change service address' });

    add({ id: 'service', h: 'Choose the service',
      sub: 'Select the <b>Search For Services</b> field, then choose <b>' + o.svcName + '</b>.' + (o.svcSub ? '<br>' + o.svcSub : ''),
      say: o.svcSay || ('Click Search For Services, and choose ' + o.svcName + '.'),
      enter: function (H) { K.ensureAdd(H, false); },
      target: K.svcTarget, tag: K.svcTag(o.svcName), done: function (H) { return !!(H.form() && H.form().svc); } });

    if (o.qs) add({ id: 'questions', h: o.qs.h, sub: o.qs.sub, say: o.qs.say,
      enter: function (H) { K.ensureForm(H, -1); },
      target: function (H) { return K.missing(H, o.qs.keys); }, tag: 'Answer this question',
      done: function (H) { return K.answered(H, o.qs.keys); } });

    (o.extras || []).forEach(function (x, n) {
      add({ id: x.id, info: !!x.info, h: x.h, sub: x.sub, say: x.say,
        enter: function (H) { K.ensureForm(H, 0); },
        target: x.target || function (H, doc) { return doc.querySelector('.ssd') || doc.querySelector('.q'); }, tag: x.tag || 'Draft question' });
    });

    add({ id: 'order', h: o.orderH || 'Enter the quantity', sub: o.orderSub, say: o.orderSay,
      enter: function (H) { K.ensureForm(H, K.GROUPS.length - 1); S(H).form.n = 0; S(H).form.added = false; S(H).cart.length = 0; H.TM.render(); },
      target: '[data-qty="1"]', tag: 'Select + to set the quantity', done: function (H) { return !!(H.form() && H.form().n >= 1); } });

    (o.preCart || []).forEach(function (x) { add({ id: x.id, info: true, h: x.h, sub: x.sub, say: x.say, enter: function (H) { K.ensureForm(H, K.GROUPS.length); }, target: x.target || '.ssd', tag: x.tag || 'Draft' }); });

    add({ id: 'cart', h: 'Add it to the cart', sub: 'Once a quantity is entered' + (o.qs ? ' and every required question is answered' : '') + ', <b>Add to Cart</b> turns on. Select it.',
      say: 'Every required question is answered, so Add to Cart is active. Click it.',
      enter: function (H) { K.ensureForm(H, K.GROUPS.length); S(H).form.added = false; S(H).cart.length = 0; H.TM.render(); }, target: '#addToCart', tag: 'Select Add to Cart', done: function (H) { return H.route().name === 'cart' || S(H).cart.length > 0; } });

    add({ id: 'opencart', h: 'Open the cart', sub: 'A message confirms the service was added to your cart. Select the <b>cart icon</b> at the top right to open your cart.',
      say: 'A message confirms the service was added to your cart. Click the cart icon at the top right to open it.',
      enter: function (H) { if (H.route().name !== 'cart' && !S(H).cart.length) { K.ensureForm(H, K.GROUPS.length); H.TM.addToCart({ stay: true }); } }, target: '#cartBtn', tag: 'Select the cart', done: function (H) { return H.route().name === 'cart'; } });

    if (!o.short) add({ id: 'review', info: true, h: 'Review the Referrals Summary',
      sub: 'Check the quantity and the <b>Service Address</b>. This is where the referral will route. <b>You can\'t edit the address here.</b> If it is wrong, remove the item with the trash icon, go back, and change the address on the Add Referral screen before you check out.',
      say:  o.eye ? "This is the Referrals Summary. It lists the service with its quantity and points. Check the service address now, because this is where the service will go, and it can't be edited after checkout. If it's wrong, remove the item with the trash icon, go back, and change it before you check out. The eye icon lets you review your answers." : "This is the Referrals Summary. Check the quantity, and then the service address, because that's where the referral will route. You can't edit the address on this screen. If it's wrong, remove the item with the trash icon, go back, and change it on the Add Referral screen before you check out. After checkout, it can't be edited, and a wrong address means closing the referral and creating a new one.",
      enter: function (H) { K.ensureCart(H); }, target: K.addressCard, tag: 'Verify the address' });

    add({ id: 'checkout', h: 'Check out and confirm',
      sub: 'Select <b>Checkout</b>. Benefits Hub asks <b>Confirm referrals?</b> Select <b>Confirm</b>. A message says your referrals have been submitted. Select <b>Continue</b>. THB will contact the member or their main contact to confirm interest before any provider outreach.',
      say: "Click Checkout, and then Confirm. If your cart has more than one item, they're all submitted at the same time. Benefits Hub confirms that the referral has been submitted, and the cart is empty. Click Continue.",
      enter: function (H) { K.ensureCart(H); }, target: K.confirmTarget, tag: K.confirmTag, done: K.submittedDone });

    add({ id: 'after', info: true, h: 'See the new referral', sub: o.afterSub, say: o.afterSay,
      enter: function (H) { K.expandNew(H); }, target: K.newRefTarget, tag: 'Your new referral' });

    if (o.limit === 'same') {
      add({ id: 'second_add', h: o.limitH || 'Try a second referral', sub: o.limitAddSub, say: o.limitAddSay,
        enter: function (H) { if (!K.newRef(H)) K.submit(H); if (S(H).route.name !== 'member') H.openMember(MID); H.selectTile(MID, o.program); S(H).expanded = null; H.TM.render(); },
        target: '[data-add-ref]', tag: 'Select Add Referral', done: function (H) { return H.route().name === 'add'; } });
      add({ id: 'second_cart', h: 'Try to add it to the cart', sub: o.limitCartSub, say: o.limitCartSay,
        enter: function (H) { if (H.route().name === 'add' && S(H).form) K.ensureForm(H, K.GROUPS.length); else startSecond(H); },
        target: '#addToCart', tag: 'Select Add to Cart', done: blocked });
      add({ id: 'second_read', info: true, h: 'Read the message', sub: o.limitReadSub, say: o.limitReadSay,
        enter: function (H) { if (!blocked(H)) { startSecond(H); H.TM.addToCart(); } }, target: errBox, tag: 'Insufficient points' });
    }
    return { K: K, steps: steps };
  };

})();
