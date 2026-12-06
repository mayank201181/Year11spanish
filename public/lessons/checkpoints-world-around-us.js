/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [
        ['el problema / nuestro planeta', 'masculine nouns despite ending in -a', 'es-ES'],
        ['el agua contaminada', 'polluted water (feminine noun taking el before stressed a-)', 'es-ES'],
        ['los sin techo', 'homeless people (invariable: never add -s to techo)', 'es-ES'],
        ['antes de subir', 'before uploading (always use infinitive after prepositions, never gerund)', 'es-ES']
      ],
      qs: [
        { q: 'Why did Tiempo flag "Se debería reciclamos" and "antes de subiendo" in Leo\'s draft?', o: ['Both should be followed by the infinitive (reciclar, subir), not a conjugated verb or gerund', 'Both need plural nouns', 'Both require the preterite tense', 'Both need the preposition por'], a: 0, e: 'Conditional modal se debería and prepositions like antes de must be followed directly by the infinitive.' },
        { q: 'Which correction fixes all three gender traps in "La problema de nuestra planeta es la agua contaminado"?', o: ['El problema de nuestro planeta es el agua contaminado.', 'El problema de nuestra planeta es el agua contaminada.', 'La problema de nuestro planeta es el agua contaminada.', 'El problema de nuestro planeta es el agua contaminada.'], a: 3, e: 'Problema and planeta are masculine, while agua is feminine (taking el before stressed a-, with feminine contaminada).' }
      ]
    },
    climate: {
      title: 'Climate threats & gender traps',
      words: [
        ['el problema / el clima', 'Greek -ma nouns are masculine (with masculine adjectives)', 'es-ES'],
        ['el agua limpia / mucha hambre', 'feminine stressed a-/ha- nouns keep feminine adjectives and mucha', 'es-ES'],
        ['el efecto invernadero', 'the greenhouse effect (linked to el calentamiento global)', 'es-ES'],
        ['la huella de carbono', 'carbon footprint', 'es-ES'],
        ['la sequía / las inundaciones', 'drought vs floods', 'es-ES'],
        ['provocar / amenazar', 'to cause or trigger / to threaten (cause-and-effect verbs)', 'es-ES']
      ],
      qs: [
        { q: 'Why do we say "el agua limpia" and "las aguas contaminadas" in Spanish?', o: ['Agua changes gender in the plural', 'Limpia is an invariable adjective', 'Agua is always feminine, taking singular el only for euphony before stressed a-', 'Contaminadas agrees with las only'], a: 2, e: 'Agua is genuinely feminine; singular la flips to el before stressed a- solely for smooth pronunciation.' },
        { q: 'Choose the fully accurate translation of "Climate change is a serious problem because it pollutes clean water."', o: ['El cambio climático es una problema grave porque contamina la agua limpia.', 'El cambio climático es un problema grave porque contamina el agua limpia.', 'El cambio climático es un problema grave porque contamina el agua limpio.', 'La cambio climático es un problema grave porque contamina el agua limpia.'], a: 1, e: 'Problema is masculine (un problema grave), and agua takes el with feminine adjective limpia.' }
      ]
    },
    eco: {
      title: 'Eco-solutions & subjunctive trigger',
      words: [
        ['se debería + infinitivo', 'people should (impersonal conditional, no que, takes infinitive)', 'es-ES'],
        ['es imprescindible que + subjuntivo', 'it is essential that (WEIRDO urgency trigger + present subjunctive)', 'es-ES'],
        ['para / en vez de + infinitivo', 'in order to (never por) / instead of doing something', 'es-ES'],
        ['protejamos / apaguemos / reduzcamos', 'eco-verb subjunctive spelling shifts (g to j, -gar, -zc-)', 'es-ES'],
        ['Si todo el mundo reciclara, habría', 'If everyone recycled, there would be (-ra + conditional)', 'es-ES'],
        ['ahorrar / guardar / salvar', 'save energy or money / save files / rescue lives or Earth', 'es-ES']
      ],
      qs: [
        { q: 'Which Spanish verb means "save" in "save energy", "save a computer file", and "save the planet" (in that order)?', o: ['salvar, ahorrar, guardar', 'ahorrar, guardar, salvar', 'guardar, salvar, ahorrar', 'ahorrar, salvar, guardar'], a: 1, e: 'Ahorrar = Allowance & Amps (energy/water/money), Guardar = Google Doc (files), Salvar = Superhero (planet/lives).' },
        { q: 'Rewrite "Deberíamos proteger el planeta y apagar las luces" after "Es imprescindible que nosotros…"', o: ['protegemos el planeta y apagamos las luces', 'protegamos el planeta y apagemes las luces', 'protejamos el planeta y apaguemos las luces', 'protejer el planeta y apagar las luces'], a: 2, e: 'Es imprescindible que triggers present subjunctive: proteger shifts g to j (protejamos) and apagar shifts g to gu (apaguemos).' }
      ]
    },
    social: {
      title: 'Poverty, homelessness & inequality',
      words: [
        ['me preocupa / me preocupan', 'worries / worry me (gustar-type: agrees with the issue)', 'es-ES'],
        ['los sin techo', 'homeless people (invariable: never write techos)', 'es-ES'],
        ['el paro / el desempleo', 'unemployment (both terms appear in Edexcel exams)', 'es-ES'],
        ['haya', 'present subjunctive of hay (frozen singular for singular or plural)', 'es-ES'],
        ['el comercio justo', 'fair trade', 'es-ES'],
        ['Lo más preocupante es', 'The most worrying thing is (neuter lo + adjective opener)', 'es-ES']
      ],
      qs: [
        { q: 'Why does "Es una lástima que haya tantos sin techo" use singular "haya" before plural "tantos sin techo"?', o: ['Sin techo is singular', 'Es una lástima only allows singular nouns', 'Haya is an infinitive', 'Impersonal existential haber (hay / haya) always stays frozen in 3rd-person singular'], a: 3, e: 'Just like indicative hay, subjunctive haya stays frozen in 3rd-person singular for both singular and plural nouns.' },
        { q: 'Choose the accurate Grade-9 sentence expressing concern about homelessness and unemployment.', o: ['Me preocupan los sin techo, y es injusto que haya tanto paro.', 'Me preocupa los sin techos, y es injusto que hay tanto paro.', 'Me preocupa los sin techo, y es injusto que hayan tanto paro.', 'Me preocupan los sin techos, y es injusto que haya tanto paro.'], a: 0, e: 'Plural los sin techo (no -s on techo!) takes me preocupan, and es injusto que triggers subjunctive haya.' }
      ]
    },
    volunteer: {
      title: 'Volunteering & 3-time-frame action',
      words: [
        ['ayudar a los necesitados', 'to help those in need (requires personal a before people)', 'es-ES'],
        ['recaudar fondos', 'to raise funds (inanimate object: zero personal a)', 'es-ES'],
        ['un comedor social / una ONG', 'a soup kitchen / an NGO (charity organisation)', 'es-ES'],
        ['aportar mi granito de arena', 'to do my bit (Grade-9 volunteering idiom)', 'es-ES'],
        ['organicé / entregué', 'yo preterite shifts: -zar to -cé and -gar to -gué', 'es-ES'],
        ['Cuando termine, trabajaré', 'When I finish, I will work (future cuando + subjunctive)', 'es-ES']
      ],
      qs: [
        { q: 'Why does "Ayudamos a los necesitados" require "a", while "Recaudamos fondos" does not?', o: ['Fondos is plural', 'Recaudar never takes any preposition', 'Personal a is required before specific people as direct objects, not inanimate things', 'Necesitados is an infinitive'], a: 2, e: 'Insert personal a before specific human direct objects (a los necesitados, al prójimo), never before things like fondos.' },
        { q: 'Translate accurately: "Last Sunday I organised a charity run to help homeless people."', o: ['El domingo pasado organicé una carrera benéfica para ayudar a los sin techo.', 'El domingo pasado organizé una carrera benéfica por ayudar los sin techo.', 'El domingo pasado organicé una carrera benéfica para ayudar los sin techos.', 'El domingo pasado organizaba una carrera benéfica por ayudar a los sin techo.'], a: 0, e: 'Use -zar to -cé preterite (organicé), para + infinitive for purpose, personal a, and invariable los sin techo.' }
      ]
    },
    digital: {
      title: 'Digital media & Grade-9 upgrade',
      words: [
        ['estar enganchado al móvil', 'to be hooked / addicted to one\'s phone (uses estar)', 'es-ES'],
        ['el ciberacoso / el robo de identidad', 'cyberbullying / identity theft', 'es-ES'],
        ['la brecha digital', 'the digital divide (unequal internet and device access)', 'es-ES'],
        ['es aconsejable que no compartan', 'it is advisable that they do not share (WEIRDO subjunctive)', 'es-ES'],
        ['antes de subir fotos', 'before uploading photos (preposition + infinitive, never gerund)', 'es-ES'],
        ['actualmente', 'currently / nowadays (false friend: "actually" is en realidad)', 'es-ES']
      ],
      qs: [
        { q: 'What does the Spanish false friend "actualmente" mean in a Paper 1 or Paper 2 text?', o: ['Actually / in fact', 'Currently / nowadays', 'Accurately', 'Suddenly'], a: 1, e: 'Actualmente means currently or nowadays; to say "actually", Spanish uses en realidad or de hecho.' },
        { q: 'Choose the accurate Grade-9 safety sentence.', o: ['Para evitar el robo de identidad, es aconsejable que los jóvenes no comparten datos antes de subiendo fotos.', 'Por evitar el robo de identidad, es aconsejable que los jóvenes no compartan datos antes de subir fotos.', 'Para evitar el robo de identidad, es aconsejable que los jóvenes no comparten datos antes de subir fotos.', 'Para evitar el robo de identidad, es aconsejable que los jóvenes no compartan datos antes de subir fotos.'], a: 3, e: 'Use para + infinitive for purpose, subjunctive compartan after es aconsejable que, and infinitive subir after antes de.' }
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
