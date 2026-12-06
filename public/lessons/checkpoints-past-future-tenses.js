/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [
        ['habló / fui / tuvo', 'regular preterites take accents; strong/short preterites take zero accents', 'es-ES'],
        ['hizo / dijeron', 'hacer shifts c to z; j-stems drop i in -eron', 'es-ES'],
        ['tendré / haré', 'irregular simple future stems (never regularised teneré or haceré)', 'es-ES'],
        ['No he visto', 'never split haber and past participle with no or pronouns', 'es-ES']
      ],
      qs: [
        { q: 'Why did Acento shout "Accent chaos!" at Leo writing "Ayer hablo, fuí, tuvó éxito"?', o: ['All three need accents', 'None of them are past tense', 'Only fuí needs an accent', 'Regular habló needs an accent, while short fui and strong-stem tuvo take zero accents'], a: 3, e: 'Regular preterite habló stresses the ending (needs accent), whereas fui and strong-stem tuvo never take accents.' },
        { q: 'Which correction fixes "He no visto eso, haceré voluntariado, y después de comiendo"?', o: ['He no visto eso, haré voluntariado, y después de comer', 'No he visto eso, haré voluntariado, y después de comer', 'No he visto eso, haceré voluntariado, y después de comiendo', 'No he visto eso, haré voluntariado, y después de comiendo'], a: 1, e: 'Keep haber + participle glued together (No he visto), use irregular stem haré, and put infinitive comer after después de.' }
      ]
    },
    preterite: {
      title: 'Preterite: accents & strong stems',
      words: [
        ['hablé / habló / comí / comió', 'regular preterite yo and él/ella forms always carry final accents', 'es-ES'],
        ['busqué / llegué / empecé', 'yo-only -car/-gar/-zar spelling protection before -é', 'es-ES'],
        ['leyó / leyeron / oyó', '3rd-person vowel-bridge i to y shift in preterite', 'es-ES'],
        ['pidió / pidieron / durmió', '3rd-person -ir sandal shifts (e to i, o to u only)', 'es-ES'],
        ['tuve / pude / puse / supe', 'strong-stem preterites stress the root and take zero accents', 'es-ES'],
        ['hizo / dijeron / fui / fue', 'c to z in hizo; j-stems drop i; zero accents', 'es-ES']
      ],
      qs: [
        { q: 'Why do "hablé / habló" carry written accents while "tuve / tuvo" and "fui / fue" carry none?', o: ['Regular preterites stress the ending, whereas strong stems stress the root and fui/fue are one syllable', 'Tener and ir are not preterite', 'Accents are optional in Paper 2 Q8', 'Only -ar verbs take accents'], a: 0, e: 'Regular preterites stress the ending (-é/-ó); strong stems stress the root (TU-ve) and fui/fue have one beat, so zero accents.' },
        { q: 'Complete in the preterite: "Ayer yo ___ (llegar) tarde, mi hermano ___ (hacer) la cena y mis padres ___ (pedir) paella."', o: ['llegé … hico … pedieron', 'llegué … hizó … pidieron', 'llegué … hizo … pidieron', 'llegue … hizo … pedieron'], a: 2, e: 'Yo -gar shifts to -gué with accent, hacer shifts c to z with zero accent (hizo), and -ir sandal pedir shifts to pidieron.' }
      ]
    },
    imperfect: {
      title: 'Imperfect vs Preterite: video vs photo',
      words: [
        ['hablábamos / comía', 'regular imperfect accents: nosotros only on -ar; all six on -er/-ir', 'es-ES'],
        ['era / iba / veía', 'SIV: the only three irregular verbs in the imperfect tense', 'es-ES'],
        ['WATERS', 'imperfect uses: Weather, Age, Time, Emotion, Repeated habit, Setting'],
        ['Mientras estudiaba, sonó', 'background imperfect interrupted by a single preterite action', 'es-ES'],
        ['había / hubo', 'there was/were for ongoing background vs sudden plot event', 'es-ES'],
        ['Aunque llovía, salimos', 'pairing imperfect scenery with preterite action in Q7 essays', 'es-ES']
      ],
      qs: [
        { q: 'In Spanish past storytelling, how do "había" and "hubo" differ?', o: ['Había is singular and hubo is plural', 'Hubo is imperfect and había is preterite', 'Había paints ongoing background scenery, while hubo reports a sudden completed event', 'Había is only used for weather'], a: 2, e: 'Use imperfect había for scene-setting (había mucha gente) and preterite hubo for sudden events (hubo una tormenta).' },
        { q: 'Complete: "Cuando nosotros ___ (ir) al cine, ___ (hacer) mucho sol, pero de repente ___ (ver) un accidente."', o: ['íbamos … hacía … vimos', 'fuimos … hizo … veíamos', 'ibamos … hacía … vimos', 'íbamos … hizo … vimos'], a: 0, e: 'Ongoing trip and weather take imperfect (accented íbamos, hacía), while the sudden interruption takes preterite vimos.' }
      ]
    },
    perfect: {
      title: 'Perfect & Pluperfect: haber + participle',
      words: [
        ['he / has / ha / hemos / han', 'present tense of auxiliary haber (never tener or habemos)', 'es-ES'],
        ['había + participio', 'pluperfect ("had done") for the past before another past event', 'es-ES'],
        ['hecho / dicho / visto / escrito', 'key REVV MAC PHDD irregular past participles (always end in -o)', 'es-ES'],
        ['roto / abierto / puesto / vuelto', 'more REVV MAC PHDD irregular participles (never agree after haber)', 'es-ES'],
        ['leído / oído', 'accented -ído participles when an -er/-ir stem ends in a vowel', 'es-ES'],
        ['No lo he visto nunca', 'unbreakable glue: pronouns, no, and ya stay outside haber + participle', 'es-ES']
      ],
      qs: [
        { q: 'In "Mis padres ya habían abierto las ventanas", why does "abierto" NOT change to "abiertas"?', o: ['Ventanas is masculine', 'Past participles paired with auxiliary haber are always invariable and end in -o', 'Ya blocks adjective agreement', 'Abierto has no feminine form'], a: 1, e: 'After auxiliary haber, every past participle stays invariable in -o (agreement happens only as an adjective after estar).' },
        { q: 'Choose the fully accurate sentence using both Present Perfect and Pluperfect.', o: ['He no visto esa peli, y cuando entró el profe, había ya escribido el ensayo.', 'No he visto esa peli, y cuando entró el profe, ya había escribo el ensayo.', 'No tengo visto esa peli, y cuando entró el profe, ya había escrito el ensayo.', 'No he visto esa peli, y cuando entró el profe, ya había escrito el ensayo.'], a: 3, e: 'Keep haber + participle unsplit (No he visto, ya había escrito) and use irregular participle escrito.' }
      ]
    },
    futurecond: {
      title: 'Simple Future & Conditional twin engine',
      words: [
        ['hablaremos / hablaríamos', 'future nosotros has zero accent; all six conditional forms carry -ía-', 'es-ES'],
        ['podr- / sabr- / habr- / querr-', 'drop-e irregular stems shared by both future and conditional', 'es-ES'],
        ['tendr- / pondr- / saldr- / vendr-', 'Ten-Pon-Sal-Ven-Val stems add cushion -d- before -r-', 'es-ES'],
        ['haré / diré', 'short irregular future stems for hacer and decir (never haceré)', 'es-ES'],
        ['querría / quería', 'I would like (conditional, double rr) vs I wanted (imperfect)', 'es-ES'],
        ['dentro de cinco años', 'in five years\' time (use dentro de, not en, for future delay)', 'es-ES']
      ],
      qs: [
        { q: 'Which statement about Simple Future and Conditional accents is completely accurate?', o: ['Simple Future takes accents on every person EXCEPT nosotros; Conditional takes -ía- on all six', 'Both tenses take accents on all six persons', 'Neither tense takes accents on irregular stems', 'Simple Future only takes accents on yo and tú'], a: 0, e: 'Simple Future nosotros has zero accent (tendremos, hablaremos), while all six Conditional endings keep accented -ía-.' },
        { q: 'Put "tenemos tiempo" into Simple Future and Conditional, then add "I will do a course in two years."', o: ['tendrémos; tendríamos; haceré un curso en dos años', 'teneremos; teneríamos; haré un curso dentro de dos años', 'tendremos; tendríamos; haré un curso dentro de dos años', 'tendremos; tendriamos; haré un curso en dos años'], a: 2, e: 'Use shared stem tendr- (unaccented tendremos, accented tendríamos), short stem haré, and dentro de for future delay.' }
      ]
    },
    idioms: {
      title: 'Grade-9 verbal idioms & 3 time frames',
      words: [
        ['acabar de + infinitivo', 'to have just done (imperfect acababa de = had just done)', 'es-ES'],
        ['soler + infinitivo', 'to usually do (suelo) / used to do (solía)', 'es-ES'],
        ['seguir + gerundio', 'to keep on doing (sigo estudiando, never infinitive)', 'es-ES'],
        ['volver a + infinitivo', 'to do something again (better than otra vez)', 'es-ES'],
        ['leyendo / pidiendo / durmiendo', 'irregular gerunds: i to y and -ir e to i / o to u', 'es-ES'],
        ['al / después de + infinitivo', 'upon / after doing (prepositions always take infinitive, never gerund)', 'es-ES']
      ],
      qs: [
        { q: 'Which Spanish idiom means "to do something again" and which means "to have just done something"?', o: ['seguir + gerund; soler + infinitive', 'llevar + gerund; acabar de + infinitive', 'acabar de + infinitive; volver a + infinitive', 'volver a + infinitive; acabar de + infinitive'], a: 3, e: 'Volver a + infinitive means "to do again" (volveré a visitar), and acabar de + infinitive means "to have just done".' },
        { q: 'Complete: "Mi perro lleva tres horas ___ (dormir), y después de ___ (comer), sigo ___ (estudiar)."', o: ['dormiendo … comiendo … estudiar', 'durmiendo … comer … estudiando', 'durmiendo … comiendo … estudiando', 'dormiendo … comer … estudiando'], a: 1, e: 'Dormir shifts o to u in the gerund (durmiendo), después de takes infinitive (comer), and seguir takes gerund (estudiando).' }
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
