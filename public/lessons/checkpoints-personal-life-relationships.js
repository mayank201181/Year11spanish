/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [
        ['tener … años', 'to be … years old (never use ser for age)', 'es-ES'],
        ['mi familia es', 'my family is (singular feminine collective noun, never son)', 'es-ES'],
        ['sensible', 'sensitive (false friend: does not mean sensible)', 'es-ES'],
        ['egoísta', 'selfish (-ista adjectives never change to -isto)', 'es-ES']
      ],
      qs: [
        { q: 'Why did Idiom laugh at Leo writing "quiero casar a mi pareja"?', o: ['Casar a means officiating someone\'s wedding like a priest', 'Pareja is masculine', 'Quiero must be followed by subjunctive', 'It needs personal a removed'], a: 0, e: 'Without reflexive -se and con, casar a means officiating someone else\'s wedding rather than marrying them.' },
        { q: 'Which correction fixes Leo\'s opening "Soy dieciséis años; mi familia son comprensivos"?', o: ['Soy dieciséis años; mi familia es comprensiva.', 'Tengo dieciséis años; mi familia son comprensivos.', 'Tengo dieciséis años; mi familia es comprensiva.', 'Tengo dieciséis años; mi familia es comprensivo.'], a: 2, e: 'Use tener for age (Tengo dieciséis años) and singular feminine agreement for la familia (es comprensiva).' }
      ]
    },
    family: {
      title: 'Family, character & reciprocal verbs',
      words: [
        ['llevarse bien con', 'to get on well with (conmigo / contigo for with me / you)', 'es-ES'],
        ['parecerse a', 'to look like / take after (yo: me parezco)', 'es-ES'],
        ['confiar en', 'to trust in (never confiar a; yo: confío)', 'es-ES'],
        ['sensato / sensible', 'sensible and level-headed vs emotionally sensitive', 'es-ES'],
        ['los parientes / los padres', 'relatives vs parents (classic Area C false friend)', 'es-ES'],
        ['Reciprocal verbs', 'plural nos, os, se expressing "each other" (nos apoyamos)']
      ],
      qs: [
        { q: 'Which Spanish adjective means "sensible / level-headed", and which noun means "relatives"?', o: ['sensible; los padres', 'sensato; los padres', 'sensible; los parientes', 'sensato; los parientes'], a: 3, e: 'Sensato = sensible (T for Thoughtful), while sensible = sensitive; los parientes = relatives (los padres = parents).' },
        { q: 'Complete: "Yo ___ (parecerse) a mi abuelo, y mi hermano y yo ___ (llevarse) genial."', o: ['parezco … llevamos', 'me parezco … nos llevamos', 'me pareco … nos llevamos', 'me parezco … se llevamos'], a: 1, e: 'Vowel + -cer inserts -zc- in yo (me parezco), and nosotros reciprocal llevarse is nos llevamos.' }
      ]
    },
    marriage: {
      title: 'Marriage & modern family structures',
      words: [
        ['casarse con', 'to marry someone (reflexive; casar a means officiating a wedding)', 'es-ES'],
        ['el matrimonio / la boda', 'marriage as a partnership vs the wedding ceremony', 'es-ES'],
        ['convivir', 'to cohabit / live together as a couple', 'es-ES'],
        ['estar casado / soltero', 'marital status takes estar (ser only with a noun)', 'es-ES'],
        ['antes de casarme', 'before getting married (preposition + infinitive + attached pronoun)', 'es-ES'],
        ['me casaré / se casaron', 'I will marry (future) / they got married (preterite)', 'es-ES']
      ],
      qs: [
        { q: 'Why does "antes de casarme" use the infinitive instead of a gerund?', o: ['Casarse has no gerund form', 'Spanish prepositions like antes de always take the infinitive, never -ando/-iendo', 'It is a plural reflexive verb', 'It is in the simple future tense'], a: 1, e: 'After prepositions (antes de, después de, sin), always use the infinitive and attach the matching reflexive pronoun.' },
        { q: 'Complete: "Algún día yo ___ (casarse, future) con mi pareja; mis tíos ___ (casarse, preterite) en Sevilla."', o: ['casaré … casaron', 'me casare … se casaron', 'casarme … se casaron', 'me casaré … se casaron'], a: 3, e: 'Place the reflexive pronoun before conjugated verbs and keep the future accent: me casaré and se casaron.' }
      ]
    },
    friends: {
      title: 'Friendship, loyalty & peer pressure',
      words: [
        ['Busco un amigo que apoye', 'hypothetical ideal friend triggers the present subjunctive', 'es-ES'],
        ['la presión del grupo', 'peer pressure', 'es-ES'],
        ['influir en', 'to influence (present: influye / influyen en)', 'es-ES'],
        ['burlarse de', 'to make fun of someone', 'es-ES'],
        ['buenos consejos', 'good advice (plural in Spanish for general advice)', 'es-ES'],
        ['aconsejar que + subjuntivo', 'to advise that (WEIRDO trigger with a subject change)', 'es-ES']
      ],
      qs: [
        { q: 'Why does "Tengo un amigo que me apoya" use indicative apoya, while "Busco un amigo que me apoye" uses subjunctive apoye?', o: ['Apoyar is an irregular verb', 'Busco is in the past tense', 'A known, real friend takes indicative; a hypothetical, sought friend triggers subjunctive', 'Only negative sentences use indicative'], a: 2, e: 'Indicative describes a real, known person; a desired, hypothetical, or non-existent friend triggers the present subjunctive.' },
        { q: 'Complete: "Es esencial un amigo que ___ (saber) escuchar, y mi hermana me aconseja que no me ___ (preocuparse)."', o: ['sepa … preocupe', 'sabe … preocupo', 'sepa … preocupo', 'sabe … preocupe'], a: 0, e: 'An ideal friend triggers DISHES subjunctive sepa, and WEIRDO aconsejar que triggers subjunctive preocupe.' }
      ]
    },
    childhood: {
      title: 'Childhood memories & generation gap',
      words: [
        ['Imperfect vs preterite', 'ongoing childhood habits (jugaba) vs single completed events (nos mudamos)'],
        ['éramos / íbamos / veíamos', 'the only 3 irregular imperfect verbs (ser, ir, ver; all accented)', 'es-ES'],
        ['solía + infinitivo', 'used to do (imperfect habit; never pair with ayer)', 'es-ES'],
        ['la brecha generacional', 'the generation gap', 'es-ES'],
        ['mientras que / hoy en día', 'whereas / nowadays (contrasts past childhood with modern life)', 'es-ES']
      ],
      qs: [
        { q: 'Which three Spanish verbs are the ONLY irregulars in the imperfect tense?', o: ['ser, estar, tener', 'ser, ir, dar', 'ir, hacer, ver', 'ser, ir, ver'], a: 3, e: 'Use the S-I-V sieve: ser (era), ir (iba), and ver (veía) are the only three imperfect irregulars.' },
        { q: 'Complete: "Cuando nosotros ___ (ser) pequeños, ___ (ir) al pueblo y ___ (ver) las estrellas."', o: ['eramos … ibamos … víamos', 'éramos … íbamos … veíamos', 'fuimos … fuimos … vimos', 'éramos … ibamos … veiamos'], a: 1, e: 'All three nosotros irregular imperfects carry accents (éramos, íbamos, veíamos), and ver keeps its e.' }
      ]
    },
    rolemodels: {
      title: 'Role models & people who inspire us',
      words: [
        ['Admiro a / al', 'personal a before specific people (a + el contracts to al)', 'es-ES'],
        ['soñar con', 'to dream of / about (never soñar de)', 'es-ES'],
        ['luchar por', 'to fight or campaign for a cause', 'es-ES'],
        ['superó / logró el éxito', 'overcame / achieved success (keep the preterite accent on -ó)', 'es-ES'],
        ['un buen ejemplo', 'a good example (bueno drops -o before a masculine singular noun)', 'es-ES'],
        ['a quien más admiro', 'whom I admire most (high-scoring role-model opener)', 'es-ES']
      ],
      qs: [
        { q: 'Why is the accent on "superó" essential in "La deportista superó una lesión"?', o: ['Without it, supero means "I overcome" (present yo)', 'Without it, it becomes plural', 'Without it, it becomes subjunctive', 'All Spanish verbs end in accented ó'], a: 0, e: 'Superó is 3rd-person singular preterite ("she overcame"), whereas unaccented supero means "I overcome".' },
        { q: 'Fix: "Admiro mucho mi profesor porque sueña de ayudar los demás y luchó para la igualdad."', o: ['Admiro mucho a mi profesor porque sueña en ayudar los demás y luchó por la igualdad.', 'Admiro mucho al mi profesor porque sueña con ayudar a los demás y luchó para la igualdad.', 'Admiro mucho a mi profesor porque sueña con ayudar a los demás y luchó por la igualdad.', 'Admiro mucho mi profesor porque sueña con ayudar a los demás y luchó por la igualdad.'], a: 2, e: 'Insert personal a before people (a mi profesor, a los demás), and use soñar con and luchar por.' }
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
