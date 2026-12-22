/* The moving bars above the main window, the buttons of the Signal Path and the
   screenshots shown one at a time. Without script the page shows all of it as it is. */
document.addEventListener('DOMContentLoaded', function () {
  var bars = document.getElementById('bars');
  if (bars) {
    for (var i = 0; i < 61; i++) {
      var bar = document.createElement('i');
      bar.style.height = Math.max(14, 86 - i * 0.85 + 9 * Math.sin(i * 0.33) + 6 * Math.sin(i * 0.9)) + '%';
      bar.style.animationDelay = (-i * 0.21) + 's';
      bars.appendChild(bar);
    }
  }

  function press(buttons, chosen) {
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === chosen ? 'true' : 'false'); });
  }

  var path = document.getElementById('path');
  if (path) {
    var modes = path.querySelectorAll('.seg button');
    modes.forEach(function (b) {
      b.addEventListener('click', function () {
        press(modes, b);
        path.classList.toggle('all', b.dataset.mode === 'all');
      });
    });
  }

  var gallery = document.getElementById('gallery');
  if (gallery) {
    var row = document.createElement('div');
    var shots = gallery.querySelectorAll('.shot');
    row.className = 'picks';
    shots.forEach(function (shot) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = shot.dataset.name;
      b.addEventListener('click', function () {
        press(row.querySelectorAll('button'), b);
        shots.forEach(function (s) { s.classList.toggle('now', s === shot); });
      });
      row.appendChild(b);
    });
    gallery.before(row);
    gallery.classList.add('stage');
    row.firstChild.click();
  }
});
