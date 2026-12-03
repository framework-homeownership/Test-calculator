window.addEventListener('affordability-update', function (e) {
  var TAX_RATE = 0.011;   // 1.1%/yr property tax
  var INS_ANN  = 1200;    // $1,200/yr insurance
  var PMI_RATE = 0.005;   // 0.5%/yr of loan if down < 20%

  document.querySelectorAll('[data-listing-price]').forEach(function (card) {
    var price = parseFloat(card.dataset.listingPrice);
    var down  = e.detail.down;
    var loan  = Math.max(0, price - down);
    var r     = e.detail.rate / 100 / 12;
    var n     = e.detail.term * 12;

    var pi  = loan * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    var tax = price * TAX_RATE / 12;
    var ins = INS_ANN / 12;
    var pmi = (down / price < 0.20) ? loan * PMI_RATE / 12 : 0;

    var piti = pi + tax + ins + pmi;
    card.querySelector('.est-monthly').textContent = '$' + Math.round(piti).toLocaleString() + '/mo';
  });
});
