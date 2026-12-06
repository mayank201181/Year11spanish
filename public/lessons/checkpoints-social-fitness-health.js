/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [
        ['para + infinitivo', 'in order to + base verb (never a -ndo gerund)', 'es-ES'],
        ['me duelen las piernas', 'my legs hurt (definite article + plural duelen)', 'es-ES'],
        ['toco la guitarra', 'I play the guitar (instruments use tocar, not jugar)', 'es-ES'],
        ['pedí la cuenta', 'I asked for the bill (order items with pedir, no por)', 'es-ES']
      ],
      qs: [
        { q: 'Why did Idiom reject "juego la guitarra" and "pregunté por la cuenta" in Leo\'s draft?', o: ['Guitarra is masculine and cuenta is plural', 'Instruments take tocar (not jugar), and ordering the bill takes pedir (not preguntar por)', 'Both require the subjunctive mood', 'Both must be in the imperfect tense'], a: 1, e: 'Musical instruments use tocar (toco la guitarra), and requesting an item or the bill uses pedir with no por (pedí la cuenta).' },
        { q: 'Which correction fixes "Me duele mi cabeza y me duele mis piernas"?', o: ['Me duele la cabeza y me duelen las piernas', 'Me duele la cabeza y me duele las piernas', 'Me duelen la cabeza y me duelen las piernas', 'Me duele mi cabeza y me duelen mis piernas'], a: 0, e: 'Doler takes definite articles (la, las) instead of mi/mis and agrees rightwards with plural las piernas (duelen).' }
      ]
    },
    diet: {
      title: 'Healthy living, diet & infinitives',
      words: [
        ['llevar una vida sana', 'to lead a healthy life (pair with seguir una dieta equilibrada)', 'es-ES'],
        ['comida basura / sedentario', 'junk food / sedentary (key unhealthy-lifestyle vocabulary)', 'es-ES'],
        ['para mantenerme en forma', 'to keep fit (preposition + infinitive + attached reflexive pronoun)', 'es-ES'],
        ['en vez de comer', 'instead of eating (always infinitive after prepositions, never -ndo)', 'es-ES'],
        ['saltarse el desayuno', 'to skip breakfast', 'es-ES'],
        ['el azúcar / las grasas', 'masculine sugar vs feminine fats (la sal, la fibra, las proteínas)', 'es-ES']
      ],
      qs: [
        { q: 'When is a Spanish gerund (-ando / -iendo) actually allowed in Area E sentences?', o: ['After para, sin, and en vez de', 'Whenever English uses an -ing word', 'After evitar and me gusta', 'Only after progressive/duration verbs like estar, llevar, or seguir'], a: 3, e: 'Spanish uses the infinitive after prepositions and verbs like evitar or gustar; gerunds only follow estar, llevar, or seguir.' },
        { q: 'Fix: "Para manteniendo en forma, evito comiendo comida basura y me gusta corriendo."', o: ['Para mantener en forma, evito comer comida basura y me gusta correr.', 'Por mantenerme en forma, evito comer comida basura y me gusta correr.', 'Para mantenerme en forma, evito comer comida basura y me gusta correr.', 'Para mantenerme en forma, evito comiendo comida basura y me gusta correr.'], a: 2, e: 'Use para (not por) + reflexive infinitive mantenerme, and bare infinitives comer and correr after evitar and me gusta.' }
      ]
    },
    health: {
      title: 'Health, addictions & doler',
      words: [
        ['me duele / me duelen', 'reverse verb (o to ue): agrees with singular vs plural body part', 'es-ES'],
        ['estar resfriado / mareado', 'to have a cold / to feel dizzy (pair with tener fiebre)', 'es-ES'],
        ['dejar de + infinitivo', 'to quit or stop doing (never gerund: dejó de fumar)', 'es-ES'],
        ['perjudicial para la salud', 'harmful to health (daña los pulmones, crea adicción)', 'es-ES'],
        ['aliviar el estrés', 'to relieve stress', 'es-ES'],
        ['Aconsejo que duermas', 'I advise that you sleep (WEIRDO subjunctive health advice)', 'es-ES']
      ],
      qs: [
        { q: 'Why does "Me duele la garganta" change to "Me duelen los pulmones" when talking about lungs?', o: ['Pulmones is masculine', 'Me changes to plural', 'Doler agrees with the body part causing pain, so plural lungs require duelen', 'Duelen is in the subjunctive mood'], a: 2, e: 'Doler works backwards like gustar: singular body part takes duele, plural body part takes duelen.' },
        { q: 'Complete: "A mi abuelo le ___ (doler) las rodillas, y el médico recomienda dejar de ___ (fumar)."', o: ['duele … fumando', 'duelen … fumando', 'duele … fumar', 'duelen … fumar'], a: 3, e: 'Plural las rodillas takes duelen, and preposition de in dejar de requires the infinitive fumar.' }
      ]
    },
    sports: {
      title: 'Sports, duration & major events',
      words: [
        ['jugar al / hacer / tocar', 'B-A-M: ball games (jugar a), solo sports (hacer), instruments (tocar)', 'es-ES'],
        ['llevar + tiempo + gerundio', 'to have been doing for [time] (never he estado … por)', 'es-ES'],
        ['desde hace + tiempo', 'present tense + for [time] (still true now)', 'es-ES'],
        ['llevar + tiempo + sin + infinitivo', 'haven\'t done something for [time] (negated duration idiom)', 'es-ES'],
        ['jugué / toqué / practiqué', 'yo preterite spelling shifts for sports and music verbs', 'es-ES'],
        ['los Juegos Olímpicos / el Mundial', 'the Olympic Games / the World Cup (pros vs cons)', 'es-ES']
      ],
      qs: [
        { q: 'In Paper 1 Listening, what does "Llevo tres meses sin comer carne" mean?', o: ['I have not eaten meat for three months', 'I ate meat three months ago for the first time', 'I have been eating meat for three months', 'I will stop eating meat in three months'], a: 0, e: 'Llevar + time + sin + infinitive means "haven\'t done X for Y time" — a classic Paper 1 negation trap.' },
        { q: 'Rewrite "Practicamos atletismo desde hace tres años" using llevar, and add "I play the guitar."', o: ['Llevamos por tres años practicando atletismo y juego la guitarra.', 'Llevamos tres años practicando atletismo y toco la guitarra.', 'Llevamos tres años practicar atletismo y toco la guitarra.', 'Hemos llevado tres años practicando atletismo y toco la guitarra.'], a: 1, e: 'Use nosotros llevamos + duration (no por!) + gerund practicando, and B-A-M tocar for musical instruments.' }
      ]
    },
    culture: {
      title: 'Cinema, music & reading reviews',
      words: [
        ['trata de', 'is about (present tense for film or book plot summaries)', 'es-ES'],
        ['vi / vio', 'I saw / he or she saw (monosyllabic: zero accents!)', 'es-ES'],
        ['la trama / la banda sonora', 'the plot (apasionante, predecible) / the soundtrack (pegadiza, inolvidable)', 'es-ES'],
        ['el / la protagonista', 'lead character (ends in -a for both masculine and feminine)', 'es-ES'],
        ['decepcionante', 'disappointing (false friend: does not mean deceptive)', 'es-ES'],
        ['la lectura', 'reading (false friend: does not mean university lecture)', 'es-ES']
      ],
      qs: [
        { q: 'Which two statements about Spanish film and reading vocabulary are true?', o: ['vi and vio take accents; decepcionante means deceptive', 'tratar de + noun means to try to', 'el protagonisto is masculine; la lectura means lecture', 'vi and vio take zero accents; decepcionante means disappointing and la lectura means reading'], a: 3, e: 'Monosyllabic vi and vio never carry accents; decepcionante = disappointing, la lectura = reading, and protagonista never ends in -o.' },
        { q: 'Choose the accurate Grade-9 horror film review line.', o: ['Anoche ví una película que es sobre una casa; el final fue predecible.', 'Anoche vi una película que trata de una casa; el película fue muy bueno.', 'Anoche vi una película que trata de una casa; aunque la banda sonora era apasionante, el final fue predecible.', 'Anoche vió una película que trata de una casa; el final era predecible.'], a: 2, e: 'Use unaccented preterite vi, present trata de for plot, imperfect atmosphere (era apasionante), and preterite verdict (fue predecible).' }
      ]
    },
    eating: {
      title: 'Eating out, ordering & complaints',
      words: [
        ['pedir / preguntar', 'order or ask for an item (no por) vs ask information', 'es-ES'],
        ['pidió / pidieron', '3rd-person -ir sandal preterite of pedir (e shifts to i)', 'es-ES'],
        ['la sopa está fría', 'the soup is cold right now (estar for temporary plate state)', 'es-ES'],
        ['es rico / está rico', 'is wealthy (ser) vs tastes delicious (estar)', 'es-ES'],
        ['de primer plato / de postre', 'for starter / for dessert (courses always take de)', 'es-ES'],
        ['Perdone, ¿me puede traer…?', 'Excuse me, can you bring me…? (polite usted restaurant register)', 'es-ES']
      ],
      qs: [
        { q: 'How does switching from "ser" to "estar" change the meaning of "rico"?', o: ['es rico = delicious; está rico = wealthy', 'es rico = wealthy; está rico = delicious', 'es rico = spicy; está rico = cold', 'Both mean exactly the same thing'], a: 1, e: 'SER gives inherent character (es rico = wealthy), while ESTAR describes how a dish tastes right now (está rico = delicious).' },
        { q: 'Fix: "Mi hermano preguntó por pollo asado, pero la carne era fría y el tenedor era sucio."', o: ['Mi hermano pidió pollo asado, pero la carne estaba fría y el tenedor estaba sucio.', 'Mi hermano pidió por pollo asado, pero la carne estaba fría y el tenedor estaba sucio.', 'Mi hermano pedió pollo asado, pero la carne estaba fría y el tenedor estaba sucio.', 'Mi hermano pidió pollo asado, pero la carne era fría y el tenedor era sucio.'], a: 0, e: 'Use sandal preterite pidió (zero por!) to order food, and imperfect estaba for temporary cold/dirty restaurant states.' }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
