/* Curana helpers on top of GuideKit (engine/steps.js). One kit per training member + benefit. */
window.CurKit = function (o) {
  var K = GuideKit(o), S = K.S, MID = K.MID, QTYN = o.qtyN || 0;
  var SAMPLE = {
    ridePickup: '101 Helpful Way', rideDesig: 'Apartment 4, Building B', rideDest: 'Sample Medical Clinic, 200 Clinic Road',
    rideTime: '10:00', rideMobile: '5555550123', rideCompanion: 'None', rideHW: '5 ft 6 in, 150 lbs',
    rideDevice: 'Rollator', rideTransfer: 'No', rentMonth: 'January'
  };
  K.sample = function (H, key) {
    if (key === 'rideDate') { var d = new Date(H.TM.CONFIG.today + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + 3); return d.toISOString().slice(0, 10); }
    return SAMPLE[key];
  };
  /* required questions for a service, so a step can fill or check them */
  K.keys = o.keys || [];
  K.fillKeys = function (H, keys) { var a = S(H).form.answers; (keys || K.keys).forEach(function (k) { if (!a[k]) { var v = K.sample(H, k); if (v !== undefined) a[k] = v; } }); S(H).form.error = ''; H.TM.refreshValidity(); H.TM.render(); };
  K.goHome = function (H, adv) { H.TM.closeDialog(); var s = S(H); if (s.route.name !== 'home') { H.TM.reset(); } s = S(H); s.adv = !!adv; s.advErr = ''; s.search = ''; s.advForm = { first: '', last: '', dob: '' }; H.TM.go({ name: 'home' }); };
  K.advResults = function (H) { var s = S(H); if (s.route.name === 'results') return; H.TM.closeDialog(); if (s.route.name !== 'home') { H.TM.reset(); s = S(H); } var m = H.TM.member(MID); s.advForm = { first: m.first, last: m.last, dob: m.dob }; s.results = s.members.filter(function (x) { return x.first === m.first && x.last === m.last && x.dob === m.dob; }); H.TM.go({ name: 'results' }); };
  K.fresh = function (H) { H.TM.closeDialog(); if (K.newRef(H)) H.TM.reset(); };
  /* quantity helpers */
  K.setN = function (H, n) { var f = S(H).form; f.n = n; H.TM.refreshValidity(); H.TM.render(); };
  var baseFill = K.fill;
  K.fill = function (H, upTo) { baseFill(H, upTo); if (K.keys.length) K.fillKeys(H); if (QTYN) K.setN(H, QTYN); };
  /* straight to the Add Referral page with the service picked and its details filled */
  K.ensureQty = function (H) { K.ensureAdd(H, true); if (K.keys.length) K.fillKeys(H); };
  K.nIs = function (n) { return function (H) { var f = H.form(); return !!f && f.n === n; }; };
  K.cartOver = function (H) { var n = H.q('.cart-foot'); return !!(n && /Over Balance By/.test(n.textContent)); };
  /* a cart that fits inside the balance, for the dollar OTC modules */
  K.buildFitCart = function (H, svcKey) {
    H.TM.reset(); H.openMember(MID); H.selectTile(MID, K.PROG); K.begin(H);
    var f = S(H).form; f.svc = svcKey; f.cat = 'OTC Items'; H.TM.render(); H.TM.addToCart();
  };
  K.ensureFitCart = function (H, svcKey) { if (!(K.cartHas(H) && !K.cartOver(H))) K.buildFitCart(H, svcKey); };
  K.ensureAddWith = function (H, key, catName) { K.ensureAdd(H, false); var f = S(H).form; f.svc = key; f.cat = catName; f.svcOpen = false; H.TM.render(); };
  K.ensureNote = function (H) { H.TM.closeDialog(); K.showRow(H); var r = K.newRef(H); if (r && !r.notes.length) r.notes.push({ t: 'Called the member to confirm the details.', ty: 'General', d: H.TM.CONFIG.today, by: 'Casey T' }); H.TM.render(); };
  K.dlgHas = function (H, re) { var l = H.q('#layer'); return !!l && re.test(l.textContent || ''); };
  K.cartEmpty = function (H) { return H.route().name === 'cart' && !S(H).cart.length; };
  K.dialogOpen = function (H) { return !!H.q('#confirmCo'); };
  K.expandedNew = function (H) { var r = K.newRef(H); return !!r && S(H).expanded === r.id; };
  K.pendingTarget = function (H, doc) { return doc.querySelector('.authrow'); };
  return K;
};
