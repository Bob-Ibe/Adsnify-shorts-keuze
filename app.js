(function () {
  var SLEUTEL = 'adsnify-keuze-v1';

  var EL = {
    vraag: 'Vraagkaartje bovenin',
    hook: 'Titel in beeld bij de start',
    sans: 'Strakke ondertitels vooraan',
    pil: 'Sleutelwoord in lime pil',
    serif: 'Ondertitels in schreefletter',
    achter: 'Grote tekst achter de spreker',
    woord: 'Groot woord achter het hoofd',
    duo: 'Totaalshot met beide sprekers',
    zoom: 'Lichte zoom op de spreker',
    naam: 'Naamkaartje',
    muziek: 'Muziek eronder',
    sfx: 'Geluidseffecten',
    slot: 'Slotregel naar de podcast'
  };

  var STIJLEN = [
    { l: 'A', naam: 'Strak vooraan', v: '01', tekst: 'Rustig en helder. De tekst staat voor de spreker.',
      p: ['Close-up van de spreker', 'Strakke witte ondertitels', 'Belangrijk woord in een lime pil', 'Geen muziek in dit voorbeeld'] },
    { l: 'B', naam: 'Groot erachter', v: '02', tekst: 'Meer een poster. De tekst staat groot achter de spreker.',
      p: ['Wijder beeld, spreker kleiner', 'Grote vette tekst achter de spreker', 'Accentwoord in lime schreefletter', 'Met muziek in dit voorbeeld'] },
    { l: 'C', naam: 'Schreef en accent', v: '03', tekst: 'Eleganter. Schreefletter met één groot woord achter het hoofd.',
      p: ['Close-up van de spreker', 'Ondertitels in schreefletter, letter voor letter', 'Groot lime woord achter het hoofd', 'Geen muziek in dit voorbeeld'] },
    { l: 'D', naam: 'Dynamisch', v: '04', tekst: 'Meeste beweging. Wisselt tussen totaalshot en close-up.',
      p: ['Start met beide sprekers en de vraag groot in beeld', 'Daarna close-up met lichte zoom', 'Ondertitels met lime pil', 'Met muziek in dit voorbeeld'] }
  ];

  var VIDEOS = [
    { n: '01', t: 'Waar staat TikTok Shop eind 2027?', s: 'A', m: 0, d: 21, wat: 'Isame stelt de vraag, Floris antwoordt: keer twee.', e: ['vraag', 'sans', 'pil', 'naam', 'sfx', 'slot'] },
    { n: '02', t: 'Waar staat TikTok Shop eind 2027?', s: 'B', m: 1, d: 21, wat: 'Zelfde fragment, nu met de tekst groot achter Floris.', e: ['vraag', 'achter', 'muziek', 'sfx', 'slot'] },
    { n: '03', t: 'Waar staat TikTok Shop eind 2027?', s: 'C', m: 0, d: 21, wat: 'Zelfde fragment, nu in schreefletter met grote cijfers.', e: ['vraag', 'serif', 'woord', 'naam', 'sfx', 'slot'] },
    { n: '04', t: 'Een nadeel van TikTok Shop', s: 'D', m: 1, d: 17, wat: 'Isame vraagt naar één nadeel, Floris geeft eerlijk antwoord.', e: ['vraag', 'duo', 'sans', 'pil', 'zoom', 'naam', 'muziek', 'sfx', 'slot'] },
    { n: '05', t: 'Waar let je op voor je start?', s: 'A', m: 0, d: 26, wat: 'Floris vraagt, Isame legt uit: marge van 80 procent.', e: ['vraag', 'sans', 'pil', 'naam', 'sfx', 'slot'] },
    { n: '06', t: "Hoeveel video's heb je nodig?", s: 'D', m: 1, d: 22, wat: "Vraag, antwoord en een doorvraag: 200 video's.", e: ['vraag', 'duo', 'sans', 'pil', 'woord', 'zoom', 'naam', 'muziek', 'sfx', 'slot'] },
    { n: '07', t: 'In een maand in de top 3 van Nederland', s: 'D', m: 1, d: 26, wat: 'Resultaat en bewijs: het verhaal van Clearsmile.', e: ['vraag', 'duo', 'sans', 'pil', 'zoom', 'naam', 'muziek', 'sfx', 'slot'] },
    { n: '08', t: 'Welke twijfel hebben brands?', s: 'C', m: 1, d: 16, wat: 'Isame vraagt, Floris noemt de grootste twijfel.', e: ['vraag', 'serif', 'woord', 'naam', 'muziek', 'sfx', 'slot'] },
    { n: '09', t: 'Hoe zorg je dat creators de juiste content maken?', s: 'C', m: 0, d: 18, wat: 'Floris vraagt, Isame vertelt over de briefing.', e: ['vraag', 'serif', 'woord', 'naam', 'sfx', 'slot'] },
    { n: '10', t: "Creatorvideo's ook op Meta", s: 'B', m: 1, d: 15, wat: 'Floris over wat organisch werkt ook als advertentie draaien.', e: ['hook', 'achter', 'muziek', 'sfx', 'slot'] },
    { n: '11', t: 'Mensen kopen van mensen', s: 'A', m: 0, d: 15, wat: 'Korte stelling van Floris, zonder vraag vooraf.', e: ['hook', 'sans', 'pil', 'naam', 'sfx', 'slot'] },
    { n: '12', t: 'Wie is Floris?', s: 'C', m: 0, d: 14, wat: 'Introductie: Floris stelt zichzelf voor.', e: ['hook', 'serif', 'woord', 'naam', 'sfx', 'slot'] }
  ];

  var MIX = [
    { k: 'letter', t: 'Letter van de ondertitels', p: 'Strak zoals in A en D, of schreef zoals in C.', o: ['Strak', 'Schreefletter', 'Geen voorkeur'] },
    { k: 'plek', t: 'Plek van de tekst', p: 'Voor de spreker (A, C, D) of groot erachter (B).', o: ['Voor de spreker', 'Achter de spreker', 'Afwisselen'] },
    { k: 'woord', t: 'Groot woord achter het hoofd', p: 'Zoals de cijfers in video 03 en 06.', o: ['Ja', 'Af en toe', 'Nee'] },
    { k: 'duo', t: 'Totaalshot bij de vraag', p: 'Beide sprekers in beeld als de vraag wordt gesteld, zoals in D.', o: ['Ja', 'Alleen bij een wissel', 'Nee'] },
    { k: 'vraag', t: 'Vraagkaartje bovenin', p: 'De vraag blijft zichtbaar tijdens het antwoord.', o: ['Ja, altijd', 'Alleen bij de start', 'Nee'] },
    { k: 'muziek', t: 'Muziek', p: 'Zes video\'s hebben muziek, zes niet.', o: ['Altijd', 'Per video bekijken', 'Nooit'] },
    { k: 'sfx', t: 'Geluidseffecten', p: 'De klap bij een groot woord en de whoosh bij een wissel.', o: ['Zo houden', 'Zachter', 'Weglaten'] },
    { k: 'zoom', t: 'Beweging in beeld', p: 'De lichte zoom op de spreker in stijl D.', o: ['Lichte zoom', 'Helemaal stil'] }
  ];

  var THUMBS = ['Keer twee, foto met lime pil', 'Een nadeel, totaalbeeld met vraag', "Hoeveel video's, lime vlak", 'Top 3, groot cijfer in schreefletter', 'Iets voor jouw merk, boogvorm', 'Mensen kopen van mensen, lime kader'];
  var OORDEEL = ['Zo plaatsen', 'Kleine aanpassing', 'Niet gebruiken'];
  var VINK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var KRUIS = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  var S = { fav: '', v: {}, mix: {}, thumbs: [], thumbtxt: '', naam: '', alg: '' };
  try { var oud = JSON.parse(localStorage.getItem(SLEUTEL)); if (oud) for (var k in oud) S[k] = oud[k]; } catch (e) {}
  function vs(n) { return S.v[n] || (S.v[n] = { el: {}, oordeel: '', stijl: '', goed: '', beter: '' }); }
  function bewaar() { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); } catch (e) {} ververs(); }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function video(n) { return '<div class="frame"><video src="video/' + n + '.mp4" poster="img/p' + n + '.jpg" controls playsinline preload="none"></video></div>'; }

  /* stijlkaarten */
  $('stijlkaarten').innerHTML = STIJLEN.map(function (s) {
    return '<article class="stijl" data-l="' + s.l + '">' + video(s.v) +
      '<div class="stijl-kop"><div class="letter">' + s.l + '</div><h3>' + s.naam + '</h3></div>' +
      '<p>' + s.tekst + '</p><ul>' + s.p.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<button class="knop lijn" type="button" data-fav="' + s.l + '">Kies stijl ' + s.l + '</button></article>';
  }).join('');
  $('favoriet').innerHTML = ['A', 'B', 'C', 'D', 'Een mix'].map(function (l) { return '<button type="button" data-fav="' + l + '">' + l + '</button>'; }).join('');

  /* filter */
  $('filter').innerHTML = ['Alle', 'A', 'B', 'C', 'D'].map(function (l, i) {
    return '<button type="button" data-f="' + l + '"' + (i ? '' : ' class="aan"') + '>' + (i ? 'Stijl ' + l : "Alle video's") + '</button>';
  }).join('');

  /* videokaarten */
  $('videolijst').innerHTML = VIDEOS.map(function (v) {
    var d = vs(v.n);
    return '<article class="vk" data-n="' + v.n + '" data-s="' + v.s + '">' + video(v.n) +
      '<div class="vk-info"><div class="vk-top"><span class="tag">Video ' + v.n + '</span><span class="tag stijltag">Stijl ' + v.s + '</span>' +
      '<span class="tag">' + (v.m ? 'Met muziek' : 'Zonder muziek') + '</span><span class="tag">' + v.d + ' sec</span><span class="tag ok">Beoordeeld</span></div>' +
      '<h3>' + esc(v.t) + '</h3><p class="wat">' + esc(v.wat) + '</p>' +
      '<p class="kopje">Wat zit erin? Vinkje is mooi, kruisje mag weg</p><div class="els">' +
      v.e.map(function (k) {
        return '<div class="el" data-k="' + k + '"><span>' + EL[k] + '</span><div class="jn">' +
          '<button class="j" type="button" aria-label="Mooi: ' + EL[k] + '">' + VINK + '</button>' +
          '<button class="n" type="button" aria-label="Mag weg: ' + EL[k] + '">' + KRUIS + '</button></div></div>';
      }).join('') + '</div>' +
      '<div class="rij"><div><p class="kopje">Oordeel</p><div class="oordeel">' +
      OORDEEL.map(function (o) { return '<button type="button" data-w="' + o + '">' + o + '</button>'; }).join('') + '</div></div>' +
      '<div><p class="kopje">Welke stijl past hier het best?</p><div class="letters">' +
      ['A', 'B', 'C', 'D'].map(function (l) { return '<button type="button" data-st="' + l + '">' + l + '</button>'; }).join('') + '</div></div></div>' +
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
  $('thumblijst').innerHTML = THUMBS.map(function (t, i) {
    return '<button class="thumb" type="button" data-i="' + (i + 1) + '" aria-label="Thumbnail ' + (i + 1) + ': ' + esc(t) + '"><img src="img/t' + (i + 1) + '.jpg" alt="Thumbnail ' + (i + 1) + '" loading="lazy"><span>' + (i + 1) + '</span></button>';
  }).join('');

  $('thumbtxt').value = S.thumbtxt; $('naam').value = S.naam; $('alg').value = S.alg;

  function beoordeeld(n) {
    var d = S.v[n]; if (!d) return false;
    return !!(d.oordeel || d.stijl || d.goed || d.beter || Object.keys(d.el).length);
  }

  function tekst() {
    var r = [];
    r.push('ADSNIFY PODCAST SHORTS: ONZE KEUZES');
    if (S.naam) r.push('Ingevuld door: ' + S.naam);
    r.push('');
    r.push('FAVORIETE STIJL: ' + (S.fav || 'nog niet gekozen'));
    r.push('');
    r.push("PER VIDEO");
    var iets = false;
    VIDEOS.forEach(function (v) {
      if (!beoordeeld(v.n)) return;
      iets = true;
      var d = S.v[v.n], ja = [], nee = [];
      v.e.forEach(function (k) { if (d.el[k] === 1) ja.push(EL[k]); if (d.el[k] === -1) nee.push(EL[k]); });
      r.push(v.n + '. ' + v.t + ' (stijl ' + v.s + ')');
      if (d.oordeel) r.push('   Oordeel: ' + d.oordeel);
      if (d.stijl) r.push('   Past het best in stijl: ' + d.stijl);
      if (ja.length) r.push('   Mooi: ' + ja.join(', '));
      if (nee.length) r.push('   Mag weg: ' + nee.join(', '));
      if (d.goed) r.push('   Nice: ' + d.goed);
      if (d.beter) r.push('   Niet nice: ' + d.beter);
      r.push('');
    });
    if (!iets) { r.push('Nog geen video beoordeeld.'); r.push(''); }
    var mx = MIX.filter(function (m) { return S.mix[m.k]; });
    if (mx.length) { r.push('EIGEN MIX'); mx.forEach(function (m) { r.push('- ' + m.t + ': ' + S.mix[m.k]); }); r.push(''); }
    if (S.thumbs.length || S.thumbtxt) {
      r.push('THUMBNAILS');
      if (S.thumbs.length) r.push('Favoriet: ' + S.thumbs.slice().sort().map(function (i) { return i + ' (' + THUMBS[i - 1] + ')'; }).join('; '));
      if (S.thumbtxt) r.push('Opmerking: ' + S.thumbtxt);
      r.push('');
    }
    if (S.alg) { r.push('ALGEMEEN'); r.push(S.alg); }
    return r.join('\n').trim();
  }

  function ververs() {
    document.querySelectorAll('[data-fav]').forEach(function (b) { b.classList.toggle('aan', b.dataset.fav === S.fav); });
    document.querySelectorAll('.stijl').forEach(function (a) {
      var aan = a.dataset.l === S.fav; a.classList.toggle('gekozen', aan);
      a.querySelector('.knop').textContent = aan ? 'Gekozen: stijl ' + a.dataset.l : 'Kies stijl ' + a.dataset.l;
    });
    var klaar = 0;
    document.querySelectorAll('.vk').forEach(function (a) {
      var n = a.dataset.n, d = vs(n), ok = beoordeeld(n); if (ok) klaar++;
      a.classList.toggle('klaar', ok);
      a.querySelectorAll('.el').forEach(function (e) { var w = d.el[e.dataset.k]; e.classList.toggle('ja', w === 1); e.classList.toggle('nee', w === -1); });
      a.querySelectorAll('[data-w]').forEach(function (b) { b.classList.toggle('aan', b.dataset.w === d.oordeel); });
      a.querySelectorAll('[data-st]').forEach(function (b) { b.classList.toggle('aan', b.dataset.st === d.stijl); });
    });
    document.querySelectorAll('.mixrij').forEach(function (m) {
      m.querySelectorAll('[data-m]').forEach(function (b) { b.classList.toggle('aan', b.dataset.m === S.mix[m.dataset.k]); });
    });
    document.querySelectorAll('.thumb').forEach(function (t) { t.classList.toggle('aan', S.thumbs.indexOf(+t.dataset.i) > -1); });
    $('teller').textContent = klaar + ' van 12 beoordeeld';
    $('balk').style.width = (klaar / 12 * 100) + '%';
    var t = tekst();
    $('overzicht').textContent = t;
    var onderwerp = encodeURIComponent('Adsnify shorts: onze keuzes');
    $('mail').href = 'mailto:?subject=' + onderwerp + '&body=' + encodeURIComponent(t);
    $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(t);
  }

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    var kaart = b.closest('.vk');
    if (b.dataset.fav) { S.fav = S.fav === b.dataset.fav ? '' : b.dataset.fav; return bewaar(); }
    if (b.dataset.f) {
      document.querySelectorAll('[data-f]').forEach(function (x) { x.classList.toggle('aan', x === b); });
      document.querySelectorAll('.vk').forEach(function (a) { a.style.display = (b.dataset.f === 'Alle' || a.dataset.s === b.dataset.f) ? '' : 'none'; });
      return;
    }
    if (kaart) {
      var d = vs(kaart.dataset.n), el = b.closest('.el');
      if (el) { var w = b.classList.contains('j') ? 1 : -1, k = el.dataset.k; if (d.el[k] === w) delete d.el[k]; else d.el[k] = w; }
      else if (b.dataset.w) d.oordeel = d.oordeel === b.dataset.w ? '' : b.dataset.w;
      else if (b.dataset.st) d.stijl = d.stijl === b.dataset.st ? '' : b.dataset.st;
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
    function oudeManier() { var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); klaar(); } catch (e) { meld('Kopiëren lukte niet. Selecteer de tekst rechts met de hand.'); } a.remove(); }
  });
  $('download').addEventListener('click', function () {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([tekst()], { type: 'text/plain;charset=utf-8' }));
    a.download = 'adsnify-shorts-keuzes.txt'; document.body.appendChild(a); a.click(); a.remove();
    meld('Bestand gedownload.');
  });
  $('wis').addEventListener('click', function () {
    if (!confirm('Alles wat is ingevuld wissen?')) return;
    try { localStorage.removeItem(SLEUTEL); } catch (e) {}
    location.reload();
  });

  ververs();
})();
