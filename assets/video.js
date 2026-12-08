// The trailer loads from YouTube only when someone asks for it: until then the page makes no request
// to any other site. The button becomes a privacy-enhanced embed (youtube-nocookie.com).
document.querySelectorAll('.video button[data-video]').forEach(function (b) {
  b.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.video + '?autoplay=1&rel=0';
    f.title = b.dataset.title || 'Tinkerhold';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    b.replaceWith(f);
    f.focus();
  });
});
