/* ===== Shared navigation and footer (same on every page) ===== */
var links = [['index.html', 'Home'], ['menu.html', 'Menu'], ['estimator.html', 'Price estimator'], ['occasions.html', 'Occasions'],
             ['care.html', 'Cake care'], ['about.html', 'About'], ['contact.html', 'Contact']];
var here = location.pathname.split('/').pop() || 'index.html';

document.getElementById('nav').innerHTML =
  '<nav class="navbar navbar-expand-lg site-nav sticky-top"><div class="container">' +
  '<a class="navbar-brand" href="index.html">The Cake Station</a>' +
  '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>' +
  '<div class="collapse navbar-collapse" id="navMenu"><ul class="navbar-nav ms-auto">' +
  links.map(function (l) {
    return '<li class="nav-item"><a class="nav-link' + (l[0] === here ? ' active" aria-current="page' : '') + '" href="' + l[0] + '">' + l[1] + '</a></li>';
  }).join('') + '</ul></div></div></nav>';

document.getElementById('foot').innerHTML =
  '<footer><p class="mb-1">© The Cake Station.</p>' +
  '<p class="mb-0"><a href="tel:+639260872675">0926 087 2675</a> · <a href="mailto:cakestation@gmail.com">cakestation@gmail.com</a></p></footer>';

/* ===== Image auto-loader =====
   A placeholder with data-img="name.jpg" looks for images/name.jpg.
   Save your photo in the "images" folder with that name and it replaces the placeholder. */
function loadImages(root) {
  root.querySelectorAll('.ph[data-img]').forEach(function (box) {
    var img = new Image();
    img.alt = '';
    img.onload = function () { box.textContent = ''; box.classList.add('has-img'); box.appendChild(img); };
    img.src = 'images/' + box.dataset.img;
  });
}

function peso(n) { return 'PHP ' + Math.round(n).toLocaleString('en-PH'); }
function $(id) { return document.getElementById(id); }

/* ===== Menu: search, filter and sort (edit the items and prices here) ===== */
if ($('menuGrid')) {
  var items = [
    ['Chocolate ganache cake', 'Cakes', 1200, 'Rich dark chocolate with a glossy ganache.', 'cakes-1.jpg'],
    ['Ube macapuno cake', 'Cakes', 1400, 'Purple yam sponge with sweet coconut strings.', 'cakes-2.jpg'],
    ['Red velvet cake', 'Cakes', 1300, 'Cocoa-tinted sponge with cream cheese frosting.', 'cakes-3.jpg'],
    ['Mango cream cake', 'Cakes', 1500, 'Light sponge layered with fresh mango.', 'cakes-4.jpg'],
    ['Pandesal (dozen)', 'Bread', 90, 'Soft, warm and baked every morning.', 'bread-1.jpg'],
    ['Sourdough loaf', 'Bread', 280, 'Slow-fermented with a crisp crust.', 'bread-2.jpg'],
    ['Ensaymada', 'Bread', 65, 'Buttery brioche topped with sugar and cheese.', 'bread-3.jpg'],
    ['Cheese bread', 'Bread', 55, 'Soft rolls filled with melted cheese.', 'bread-4.jpg'],
    ['Chocolate chip cookies (6)', 'Cookies', 240, 'Crisp edges, chewy centers.', 'cookies-1.jpg'],
    ['Oatmeal raisin cookies (6)', 'Cookies', 220, 'Hearty oats with plump raisins.', 'cookies-2.jpg'],
    ['Butter cookies (12)', 'Cookies', 260, 'Classic, crumbly and gift-ready.', 'cookies-3.jpg'],
    ['Matcha cookies (6)', 'Cookies', 260, 'Green tea with white chocolate.', 'cookies-4.jpg'],
    ['Croissant', 'Pastries', 120, 'Flaky layers of laminated butter dough.', 'pastries-1.jpg'],
    ['Egg tart', 'Pastries', 75, 'Silky custard in a crisp shell.', 'pastries-2.jpg'],
    ['Cinnamon roll', 'Pastries', 110, 'Swirled with cinnamon and glazed.', 'pastries-3.jpg'],
    ['Fruit danish', 'Pastries', 130, 'Seasonal fruit on a custard base.', 'pastries-4.jpg']
  ];

  function renderMenu() {
    var q = $('q').value.trim().toLowerCase(), cat = $('cat').value, sort = $('sort').value.split('-');
    var shown = items.filter(function (it) {
      return (!cat || it[1] === cat) && (it[0] + ' ' + it[3]).toLowerCase().indexOf(q) !== -1;
    }).sort(function (a, b) {
      var r = sort[0] === 'price' ? a[2] - b[2] : a[0].localeCompare(b[0]);
      return sort[1] === 'desc' ? -r : r;
    });
    $('count').textContent = shown.length ? shown.length + ' item' + (shown.length > 1 ? 's' : '') + ' shown' : 'No items match. Try a different search or category.';
    $('menuGrid').innerHTML = shown.map(function (it) {
      return '<div class="col-sm-6 col-lg-3"><div class="card h-100 p-2">' +
        '<div class="ph" data-img="' + it[4] + '">Image here: ' + it[4] + '<br><small>' + it[0] + '</small></div>' +
        '<div class="p-2"><h2 class="h5 mb-1">' + it[0] + '</h2><p class="mb-1 small text-secondary">' + it[1] + '</p>' +
        '<p class="mb-1">' + it[3] + '</p><p class="price mb-0">' + peso(it[2]) + '</p></div></div></div>';
    }).join('');
    loadImages($('menuGrid'));
  }
  ['q', 'cat', 'sort'].forEach(function (id) { $(id).addEventListener('input', renderMenu); });
  renderMenu();
}

/* ===== Cake price estimator (edit the prices here) ===== */
if ($('est')) {
  var options = {
    size:   [['6 inch (serves 8)', 900, 120], ['8 inch (serves 12)', 1400, 160], ['10 inch (serves 20)', 2000, 200], ['12 inch (serves 30)', 2800, 240]],
    layers: [['1 layer', 1], ['2 layers', 1.8], ['3 layers', 2.6]],
    flavor: [['Vanilla', 0, '#FFF3C4'], ['Chocolate', 0, '#8A5A44'], ['Red velvet', 200, '#C2455E'], ['Ube', 250, '#B79AE0'], ['Mocha', 200, '#B08968']],
    design: [['Simple frosting', 0], ['Piped flowers', 500], ['Fondant decor', 1200], ['Custom topper', 800]]
  };
  Object.keys(options).forEach(function (k) {
    $(k).innerHTML = options[k].map(function (o, i) { return '<option value="' + i + '">' + o[0] + '</option>'; }).join('');
  });

  function estimate() {
    var v = function (id) { return options[id][$(id).value]; };
    var size = v('size'), layers = v('layers'), flavor = v('flavor'), design = v('design');
    var base = size[1] * layers[1], total = base + flavor[1] + design[1];
    $('total').textContent = peso(total);
    $('breakdown').innerHTML =
      '<li><span>' + size[0].split(' (')[0] + ', ' + layers[0] + '</span><span>' + peso(base) + '</span></li>' +
      '<li><span>' + flavor[0] + ' flavor</span><span>' + peso(flavor[1]) + '</span></li>' +
      '<li><span>' + design[0] + '</span><span>' + peso(design[1]) + '</span></li>';
    var html = '';
    for (var i = 0; i < Math.ceil(layers[1]); i++) {
      html += '<div class="tier" style="width:' + (size[2] - i * 18) + 'px;background:' + flavor[2] + '"></div>';
    }
    $('cake').innerHTML = html;
    // saved so the contact page can pre-fill the message
    try {
      sessionStorage.setItem('estimate', 'Hi! I would like a ' + size[0] + ' cake, ' + layers[0] + ', ' + flavor[0] +
        ' flavor, ' + design[0] + '. Estimated total: ' + peso(total) + '. Date needed: ');
    } catch (e) {}
  }
  $('est').addEventListener('change', estimate);
  estimate();
}

/* ===== Contact form: validates, then opens the visitor's email app ===== */
if ($('msg')) {
  try { $('cMsg').value = sessionStorage.getItem('estimate') || ''; } catch (e) {}
  $('msg').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!this.checkValidity()) { this.classList.add('was-validated'); return; }
    var body = 'From: ' + $('cName').value + '\n\n' + $('cMsg').value;
    location.href = 'mailto:hello@yourbakery.com?subject=' + encodeURIComponent('Bakery inquiry') + '&body=' + encodeURIComponent(body);
  });
}

loadImages(document);
