(function () {
  var SLEUTEL = 'adsnify-keuze-v3';

  var EL = {
    vraag: 'Vraag in beeld bij de start',
    hook: 'Titel in beeld bij de start',
    kop: 'Grote kop boven de spreker',
    duo: 'Start met beiden in beeld',
    cap: 'Ondertitels woord voor woord',
    accent: 'Lime accentregel in schreefletter',
    zoom: 'Zoom in en uit',
    cut: 'Tussenshot van wie luistert',
    naam: 'Naamkaartje',
    muziek: 'Muziek eronder',
    whoosh: 'Geluidje bij wissel van shot',
    slot: 'Slotregel naar de podcast',
    einde: 'Lengte en afronding'
  };

  var MUZ = { j: 'Jazz', p: 'Piano en cello', s: 'Dark synth' };

  var VIDEOS = [
    { n: '01', t: 'Waar staat TikTok Shop eind 2027?', g: 'j', mz: 'Jazz 1', d: 33, wat: 'Isame stelt de vraag, Floris antwoordt.', e: ['vraag', 'duo', 'cut', 'whoosh'] },
    { n: '02', t: 'Wat is één nadeel van TikTok Shop?', g: 'j', mz: 'Jazz 2', d: 37, wat: 'Isame vraagt naar één nadeel, Floris geeft eerlijk antwoord.', e: ['vraag', 'duo', 'cut', 'whoosh'] },
    { n: '03', t: 'Waar let je op voordat je start?', g: 'p', mz: 'Piano en cello 1', d: 36, wat: 'Floris vraagt, Isame legt uit waar je op let.', e: ['vraag', 'cut'] },
    { n: '04', t: "Hoeveel video's heb je nodig?", g: 'j', mz: 'Jazz 2', d: 39, wat: "Vraag, antwoord en een doorvraag over 200 video's.", e: ['vraag', 'cut'] },
    { n: '05', t: 'Case Clearsmile: top 3 in één maand', g: 'j', mz: 'Jazz 1', d: 34, wat: 'Resultaat en bewijs, met de case groot in beeld.', e: ['kop', 'duo', 'cut', 'whoosh'] },
    { n: '06', t: 'Case Novalora: top 10 in twee maanden', g: 'j', mz: 'Jazz 1', d: 36, nieuw: 1, wat: 'Nieuw fragment. Floris vraagt, Isame vertelt over de case.', e: ['kop', 'cut'] },
    { n: '07', t: 'Welke twijfel hebben brands?', g: 'p', mz: 'Piano en cello 2', d: 30, wat: 'Isame vraagt, Floris noemt de grootste twijfel.', e: ['vraag', 'duo', 'cut', 'whoosh'] },
    { n: '08', t: 'Hoe zorg je dat creators de juiste content maken?', g: 's', mz: 'Dark synth', d: 33, wat: 'Floris vraagt, Isame vertelt over de briefing.', e: ['vraag'] },
    { n: '09', t: "Creatorvideo's ook op Meta", g: 'p', mz: 'Piano en cello 1', d: 32, wat: 'Floris over wat organisch werkt ook als advertentie draaien.', e: ['hook'] },
    { n: '10', t: 'Mensen kopen van mensen', g: 's', mz: 'Dark synth', d: 29, wat: 'Stelling van Floris, zonder vraag vooraf.', e: ['hook', 'cut'] },
    { n: '11', t: 'Welke switch zie je in koopgedrag?', g: 'p', mz: 'Piano en cello 2', d: 37, nieuw: 1, wat: 'Nieuw fragment over social commerce. Isame vraagt, Floris antwoordt.', e: ['vraag', 'duo', 'cut', 'whoosh'] },
    { n: '12', t: 'Wie is Floris?', g: 'j', mz: 'Jazz 2', d: 41, wat: 'Introductie: Floris stelt zichzelf voor.', e: ['hook', 'cut'] }
  ];
  var VOLG = ['vraag', 'hook', 'kop', 'duo', 'cap', 'accent', 'zoom', 'cut', 'naam', 'muziek', 'whoosh', 'slot', 'einde'];
  var ALTIJD = ['cap', 'accent', 'zoom', 'naam', 'muziek', 'slot', 'einde'];
  VIDEOS.forEach(function (v) { var set = v.e.concat(ALTIJD); v.e = VOLG.filter(function (k) { return set.indexOf(k) > -1; }); });

  var MIX = [
    { k: 'muziek', t: 'Welke muziek past het best?', p: 'Jazz zit in 01, 02, 04, 05, 06 en 12. Piano en cello in 03, 07, 09 en 11. Dark synth in 08 en 10.', o: ['Jazz', 'Piano en cello', 'Dark synth', 'Afwisselen'] },
    { k: 'volume', t: 'Volume van de muziek', p: 'De stem staat voorop, de muziek zit eronder.', o: ['Goed zo', 'Zachter', 'Harder'] },
    { k: 'cap', t: 'Ondertitels', p: 'Klein, wit, woord voor woord van onder naar boven.', o: ['Goed zo', 'Groter', 'Kleiner'] },
    { k: 'accent', t: 'Lime accentregel', p: 'De gloeiende regel in schreefletter bij een belangrijke zin.', o: ['Goed zo', 'Vaker', 'Minder vaak', 'Weglaten'] },
    { k: 'zoom', t: 'Zoom in en uit', p: 'Het beeld wisselt tussen iets dichterbij en iets verder weg.', o: ['Goed zo', 'Meer', 'Minder'] },
    { k: 'cut', t: 'Tussenshots van wie luistert', p: 'Nu ongeveer anderhalve seconde per keer.', o: ['Goed zo', 'Korter', 'Langer', 'Weglaten'] },
    { k: 'duo', t: 'Start met beiden in beeld', p: 'Zoals in 01, 02, 05, 07 en 11.', o: ['Goed zo', 'Vaker', 'Minder vaak'] },
    { k: 'kop', t: 'Grote kop bij cases', p: 'Zoals bij Clearsmile (05) en Novalora (06).', o: ['Goed zo', 'Groter', 'Kleiner'] },
    { k: 'whoosh', t: 'Geluidje bij wissel van shot', p: 'De zachte whoosh van samen in beeld naar de spreker.', o: ['Zo houden', 'Zachter', 'Weglaten'] },
    { k: 'lengte', t: 'Lengte van de shorts', p: 'Nu tussen 29 en 41 seconden.', o: ['Goed zo', 'Korter', 'Langer mag'] }
  ];

  var THUMBS = ['Keer twee, foto met lime pil', 'Een nadeel, totaalbeeld met vraag', "Hoeveel video's, lime vlak", 'Top 3, groot cijfer in schreefletter', 'Iets voor jouw merk, boogvorm', 'Mensen kopen van mensen, lime kader',
    'Keer twee, tekst onder', "200 video's, tekst boven", 'Nadeel, tekst boven', 'Top 3, samen in beeld', 'Mensen kopen van mensen, captionstijl', 'Jouw merk, captionstijl boven', "200 video's, captionstijl", 'Clearsmile top 3, captionstijl'];
  var TVOLG = [7, 8, 9, 10, 11, 12, 13, 14, 1, 2, 3, 4, 5, 6];
  var MOORDEEL = ['Past goed', 'Te hard', 'Te zacht', 'Andere muziek'];
  var OORDEEL = ['Zo plaatsen', 'Kleine aanpassing', 'Niet gebruiken'];
  var VINK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var KRUIS = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  var S = { v: {}, mix: {}, thumbs: [], thumbtxt: '', naam: '', alg: '' };
  try { var oud = JSON.parse(localStorage.getItem(SLEUTEL)); if (oud) for (var k in oud) S[k] = oud[k]; } catch (e) {}
  function vs(n) { return S.v[n] || (S.v[n] = { el: {}, oordeel: '', muz: '', goed: '', beter: '' }); }
  function bewaar() { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); } catch (e) {} ververs(); }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function video(n) { return '<div class="frame"><video src="video/' + n + '.mp4" poster="img/p' + n + '.jpg" controls playsinline preload="none"></video></div>'; }

  /* filter */
  $('filter').innerHTML = [['Alle', "Alle video's"], ['j', 'Jazz'], ['p', 'Piano en cello'], ['s', 'Dark synth']].map(function (f, i) {
    return '<button type="button" data-f="' + f[0] + '"' + (i ? '' : ' class="aan"') + '>' + f[1] + '</button>';
  }).join('');

  /* videokaarten */
  $('videolijst').innerHTML = VIDEOS.map(function (v) {
    var d = vs(v.n);
    return '<article class="vk" data-n="' + v.n + '" data-s="' + v.g + '">' + video(v.n) +
      '<div class="vk-info"><div class="vk-top"><span class="tag">Video ' + v.n + '</span><span class="tag stijltag">' + v.mz + '</span>' +
      '<span class="tag">' + v.d + ' sec</span>' + (v.nieuw ? '<span class="tag nw">Nieuw</span>' : '') + '<span class="tag ok">Beoordeeld</span></div>' +
      '<h3>' + esc(v.t) + '</h3><p class="wat">' + esc(v.wat) + '</p>' +
      '<p class="kopje">Wat zit erin? Vinkje is mooi, kruisje mag weg</p><div class="els">' +
      v.e.map(function (k) {
        return '<div class="el" data-k="' + k + '"><span>' + EL[k] + '</span><div class="jn">' +
          '<button class="j" type="button" aria-label="Mooi: ' + EL[k] + '">' + VINK + '</button>' +
          '<button class="n" type="button" aria-label="Mag weg: ' + EL[k] + '">' + KRUIS + '</button></div></div>';
      }).join('') + '</div>' +
      '<div class="rij"><div><p class="kopje">Oordeel</p><div class="oordeel">' +
      OORDEEL.map(function (o) { return '<button type="button" data-w="' + o + '">' + o + '</button>'; }).join('') + '</div></div>' +
      '<div><p class="kopje">Muziek in deze video</p><div class="oordeel">' +
      MOORDEEL.map(function (o) { return '<button type="button" data-mz="' + o + '">' + o + '</button>'; }).join('') + '</div></div></div>' +
      '<div class="tekst2"><label class="veld"><span>Dit vinden we nice</span><textarea rows="2" data-t="goed" placeholder="Wat werkt goed in deze video?">' + esc(d.goed) + '</textarea></label>' +
      '<label class="veld"><span>Dit vinden we niet nice</span><textarea rows="2" data-t="beter" placeholder="Wat moet anders of mag weg?">' + esc(d.beter) + '</textarea></label></div>' +
      '</div></article>';
  }).join('');

  /* mix */
  $('mixlijst').innerHTML = MIX.map(function (m) {
    return '<div class="mixrij" data-k="' + m.k + '"><h3>' + m.t + '</h3><p>' + m.p + '</p><div class="oordeel">' +
      m.o.map(function (o) { return '<button type="button" data-m="' + o + '">' + o + '</button>'; }).join('') + '</div></div>';
  }).join('');

  /* thumbs */
  $('thumblijst').innerHTML = TVOLG.map(function (i) {
    return '<button class="thumb" type="button" data-i="' + i + '" aria-label="Thumbnail ' + i + ': ' + esc(THUMBS[i - 1]) + '"><img src="img/t' + i + '.jpg" alt="Thumbnail ' + i + '" loading="lazy"><span>' + i + '</span>' + (i > 6 ? '<i>Nieuw</i>' : '') + '</button>';
  }).join('');

  $('thumbtxt').value = S.thumbtxt; $('naam').value = S.naam; $('alg').value = S.alg;

  function beoordeeld(n) {
    var d = S.v[n]; if (!d) return false;
    return !!(d.oordeel || d.muz || d.goed || d.beter || Object.keys(d.el).length);
  }

  function tekst() {
    var r = [];
    r.push('ADSNIFY PODCAST SHORTS: FEEDBACK RONDE 3');
    if (S.naam) r.push('Ingevuld door: ' + S.naam);
    r.push('');
    r.push("PER VIDEO");
    var iets = false;
    VIDEOS.forEach(function (v) {
      if (!beoordeeld(v.n)) return;
      iets = true;
      var d = S.v[v.n], ja = [], nee = [];
      v.e.forEach(function (k) { if (d.el[k] === 1) ja.push(EL[k]); if (d.el[k] === -1) nee.push(EL[k]); });
      r.push(v.n + '. ' + v.t + ' (' + v.mz + ')');
      if (d.oordeel) r.push('   Oordeel: ' + d.oordeel);
      if (d.muz) r.push('   Muziek: ' + d.muz);
      if (ja.length) r.push('   Mooi: ' + ja.join(', '));
      if (nee.length) r.push('   Mag weg: ' + nee.join(', '));
      if (d.goed) r.push('   Nice: ' + d.goed);
      if (d.beter) r.push('   Niet nice: ' + d.beter);
      r.push('');
    });
    if (!iets) { r.push('Nog geen video beoordeeld.'); r.push(''); }
    var mx = MIX.filter(function (m) { return S.mix[m.k]; });
    if (mx.length) { r.push('MUZIEK EN ONDERDELEN'); mx.forEach(function (m) { r.push('- ' + m.t + ': ' + S.mix[m.k]); }); r.push(''); }
    if (S.thumbs.length || S.thumbtxt) {
      r.push('THUMBNAILS');
      if (S.thumbs.length) r.push('Favoriet: ' + S.thumbs.slice().sort(function (a, b) { return a - b; }).map(function (i) { return i + ' (' + THUMBS[i - 1] + ')'; }).join('; '));
      if (S.thumbtxt) r.push('Opmerking: ' + S.thumbtxt);
      r.push('');
    }
    if (S.alg) { r.push('ALGEMEEN'); r.push(S.alg); }
    return r.join('\n').trim();
  }

  function ververs() {
    var klaar = 0;
    document.querySelectorAll('.vk').forEach(function (a) {
      var n = a.dataset.n, d = vs(n), ok = beoordeeld(n); if (ok) klaar++;
      a.classList.toggle('klaar', ok);
      a.querySelectorAll('.el').forEach(function (e) { var w = d.el[e.dataset.k]; e.classList.toggle('ja', w === 1); e.classList.toggle('nee', w === -1); });
      a.querySelectorAll('[data-w]').forEach(function (b) { b.classList.toggle('aan', b.dataset.w === d.oordeel); });
      a.querySelectorAll('[data-mz]').forEach(function (b) { b.classList.toggle('aan', b.dataset.mz === d.muz); });
    });
    document.querySelectorAll('.mixrij').forEach(function (m) {
      m.querySelectorAll('[data-m]').forEach(function (b) { b.classList.toggle('aan', b.dataset.m === S.mix[m.dataset.k]); });
    });
    document.querySelectorAll('.thumb').forEach(function (t) { t.classList.toggle('aan', S.thumbs.indexOf(+t.dataset.i) > -1); });
    $('teller').textContent = klaar + ' van 12 beoordeeld';
    $('tellerkort').textContent = klaar + '/12';
    $('balk').style.width = (klaar / 12 * 100) + '%';
    var t = tekst();
    $('overzicht').textContent = t;
    var onderwerp = encodeURIComponent('Adsnify shorts: feedback ronde 3');
    $('mail').href = 'mailto:?subject=' + onderwerp + '&body=' + encodeURIComponent(t);
    $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(t);
  }

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    var kaart = b.closest('.vk');
    if (b.dataset.f) {
      document.querySelectorAll('[data-f]').forEach(function (x) { x.classList.toggle('aan', x === b); });
      document.querySelectorAll('.vk').forEach(function (a) { a.style.display = (b.dataset.f === 'Alle' || a.dataset.s === b.dataset.f) ? '' : 'none'; });
      return;
    }
    if (kaart) {
      var d = vs(kaart.dataset.n), el = b.closest('.el');
      if (el) { var w = b.classList.contains('j') ? 1 : -1, k = el.dataset.k; if (d.el[k] === w) delete d.el[k]; else d.el[k] = w; }
      else if (b.dataset.w) d.oordeel = d.oordeel === b.dataset.w ? '' : b.dataset.w;
      else if (b.dataset.mz) d.muz = d.muz === b.dataset.mz ? '' : b.dataset.mz;
      return bewaar();
    }
    if (b.dataset.m) { var mk = b.closest('.mixrij').dataset.k; S.mix[mk] = S.mix[mk] === b.dataset.m ? '' : b.dataset.m; return bewaar(); }
    if (b.classList.contains('thumb')) { var i = +b.dataset.i, p = S.thumbs.indexOf(i); if (p > -1) S.thumbs.splice(p, 1); else S.thumbs.push(i); return bewaar(); }
  });

  document.addEventListener('input', function (ev) {
    var t = ev.target, kaart = t.closest('.vk');
    if (kaart && t.dataset.t) vs(kaart.dataset.n)[t.dataset.t] = t.value.trim();
    else if (t.id === 'thumbtxt') S.thumbtxt = t.value.trim();
    else if (t.id === 'naam') S.naam = t.value.trim();
    else if (t.id === 'alg') S.alg = t.value.trim();
    else return;
    bewaar();
  });

  /* maar één video tegelijk */
  document.addEventListener('play', function (ev) {
    document.querySelectorAll('video').forEach(function (v) { if (v !== ev.target) v.pause(); });
  }, true);

  function meld(s) { $('melding').textContent = s; }
  $('kopieer').addEventListener('click', function () {
    var t = tekst();
    function klaar() { meld('Gekopieerd. Plak het in een mail of appje.'); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(klaar, oudeManier); else oudeManier();
    function oudeManier() { var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); klaar(); } catch (e) { meld('Kopiëren lukte niet. Selecteer de tekst van het overzicht met de hand.'); } a.remove(); }
  });
  if (navigator.share) {
    $('deel').hidden = false; $('kopieer').classList.add('lijn');
    $('deel').addEventListener('click', function () {
      navigator.share({ title: 'Adsnify shorts: feedback ronde 3', text: tekst() }).then(function () { meld('Gedeeld.'); }, function () {});
    });
  }
  $('download').addEventListener('click', function () {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([tekst()], { type: 'text/plain;charset=utf-8' }));
    a.download = 'adsnify-shorts-feedback-ronde-3.txt'; document.body.appendChild(a); a.click(); a.remove();
    meld('Bestand gedownload.');
  });
  $('wis').addEventListener('click', function () {
    if (!confirm('Alles wat is ingevuld wissen?')) return;
    try { localStorage.removeItem(SLEUTEL); } catch (e) {}
    location.reload();
  });

  ververs();
})();
