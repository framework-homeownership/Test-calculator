window.addEventListener('affordability-update', function (e) {
  document.querySelectorAll('[data-listing-price]').forEach(function (card) {
    var price = parseFloat(card.dataset.listingPrice);
    var loan  = Math.max(0, price - e.detail.down);
    var r     = e.detail.rate / 100 / 12;
    var n     = e.detail.term * 12;
    var pi    = loan * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    card.querySelector('.est-monthly').textContent = '$' + Math.round(pi).toLocaleString() + '/mo';
  });
});