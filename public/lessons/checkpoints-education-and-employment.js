/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [
        ['aprobar', 'to pass an exam (never use pasar for passing)', 'es-ES'],
        ['el colegio', 'school (false friend: never university, which is la universidad)', 'es-ES'],
        ['Cuando + subjuntivo', 'never put future tense after future cuando', 'es-ES'],
        ['ser médico', 'to be a doctor (drop un/una before unmodified professions)', 'es-ES']
      ],
      qs: [
        { q: 'In Leo\'s Area B draft, why did Idiom flag "el colegio" and "ser un médico"?', o: ['Colegio means university and médico is feminine', 'El colegio means school (not university) and unmodified jobs drop un after ser', 'Both need the preposition para', 'Both require the subjunctive mood'], a: 1, e: 'El colegio is school (university is la universidad), and Spanish drops un/una after ser before unmodified professions.' },
        { q: 'Which error in Leo\'s draft breaks the future "cuando" tense rule?', o: ['Espero pasar mis exámenes', 'Está prohibido para usar el móvil', 'La química es la más difícil en mi instituto', 'Cuando terminaré, aplicaré para el colegio'], a: 3, e: 'Never put the future tense (terminaré) after future cuando — it requires present subjunctive.' }
      ]
    },
    school: {
      title: 'Subjects, facilities & superlatives',
      words: [
        ['aprobar / suspender', 'to pass (o to ue: apruebo) vs to fail an exam', 'es-ES'],
        ['el / la más … de', 'relative superlative: the most … in (always de, never en)', 'es-ES'],
        ['se me da / dan bien', 'I am good at (singular vs plural agreement)', 'es-ES'],
        ['la biblioteca / la librería', 'library vs bookshop (classic C-A-L-A false friend)', 'es-ES'],
        ['el aula equipada', 'the equipped classroom (feminine noun taking el before stressed a-)', 'es-ES'],
        ['cuenta con / dispone de', 'boasts / has (high-scoring school facilities verbs)', 'es-ES']
      ],
      qs: [
        { q: 'Which pair of Spanish school words has the exact right meanings?', o: ['la librería = library; asistir a = to serve', 'el colegio = university; suspender = to pass', 'la biblioteca = library; asistir a = to attend', 'pasar = to pass an exam; la librería = library'], a: 2, e: 'C-A-L-A: el colegio = school, asistir a = attend, la librería = bookshop (biblioteca = library), aprobar = pass.' },
        { q: 'Complete: "La química es la asignatura más difícil ___ mi instituto, pero se me ___ bien las ciencias."', o: ['de … dan', 'de … da', 'en … da', 'que … dan'], a: 0, e: 'Superlatives always take de (never en), and plural las ciencias takes plural se me dan bien.' }
      ]
    },
    rules: {
      title: 'School rules, uniform & pressure',
      words: [
        ['está prohibido + infinitivo', 'it is forbidden to (bare infinitive; no para, no gerund)', 'es-ES'],
        ['es injusto que + subjuntivo', 'it is unfair that (value judgement with que triggers subjunctive)', 'es-ES'],
        ['no se permite / permiten', 'is / are not allowed (singular infinitive vs plural noun)', 'es-ES'],
        ['fomenta la igualdad', 'promotes equality (key pro-uniform argument)', 'es-ES'],
        ['agobiados', 'overwhelmed (used to describe academic pressure)', 'es-ES'],
        ['Si fuera el director', 'If I were the headteacher (imperfect subjunctive + conditional)', 'es-ES']
      ],
      qs: [
        { q: 'Why does "No se permite comer chicle" use singular permite while "No se permiten joyas" uses plural permiten?', o: ['Chicle is masculine and joyas is feminine', 'Negative sentences always change the verb ending', 'Permiten is the subjunctive mood', 'An infinitive acts as a singular subject, while joyas is plural'], a: 3, e: 'In passive se, an infinitive (comer) is singular (permite), whereas plural nouns (joyas) take permiten.' },
        { q: 'Choose the fully accurate pair of school-rule sentences.', o: ['Está prohibido para correr; es injusto que tenemos deberes.', 'Está prohibido correr; es injusto que tengamos deberes.', 'Está prohibido corriendo; es injusto que tengamos deberes.', 'Está prohibido correr; es injusto que tenemos deberes.'], a: 1, e: 'Use the bare infinitive after está prohibido (no para or gerund), and present subjunctive (tengamos) after es injusto que.' }
      ]
    },
    future: {
      title: 'Post-16, gap years & university',
      words: [
        ['cuando / en cuanto + subjuntivo', 'when / as soon as for future events (never simple future)', 'es-ES'],
        ['solicitar una plaza / beca', 'to apply for a place / scholarship (no para; never aplicar)', 'es-ES'],
        ['el bachillerato / la FP', 'academic Sixth Form (16–18) vs vocational training in Spain', 'es-ES'],
        ['un año sabático', 'a gap year (to travel, volunteer, or gain experience)', 'es-ES'],
        ['licenciarse en', 'to graduate in a university subject', 'es-ES'],
        ['seguir estudiando', 'to carry on studying (seguir + gerund, never infinitive)', 'es-ES']
      ],
      qs: [
        { q: 'Why does "Cuando tengo exámenes, repaso" use indicative tengo, whereas "Cuando tenga dieciocho años, viajaré" uses subjunctive tenga?', o: ['Habitual facts take indicative; unfulfilled future events after cuando take present subjunctive', 'Tener is irregular only in the future', 'Repaso is a regular verb', 'Indicative is only for school subjects'], a: 0, e: 'Same cuando, two moods: habitual routines take present indicative, while future events trigger present subjunctive.' },
        { q: 'Fix: "En cuanto terminaré mis exámenes, aplicaré para una plaza en la universidad."', o: ['En cuanto terminaré mis exámenes, solicitaré una plaza en la universidad.', 'En cuanto termino mis exámenes, solicitaré para una plaza en la universidad.', 'En cuanto termine mis exámenes, solicitaré una plaza en la universidad.', 'En cuanto termine mis exámenes, aplicaré una plaza en la universidad.'], a: 2, e: 'Use present subjunctive (termine) after future en cuanto, replace aplicar with solicitar, and drop para.' }
      ]
    },
    work: {
      title: 'Part-time jobs & work experience',
      words: [
        ['hacer prácticas laborales', 'to do work experience (preterite hice for a completed placement)', 'es-ES'],
        ['trabajar de', 'to work as + bare job noun (no un / una)', 'es-ES'],
        ['pasar / gastar / ahorrar', 'to spend time / spend money / save money', 'es-ES'],
        ['atendí a los clientes', 'I served the customers (personal a before people)', 'es-ES'],
        ['Fue inolvidable', 'It was unforgettable (use preterite fue for a closing verdict)', 'es-ES'],
        ['conocí / supe / pude', 'preterite meaning shifts: I met / found out / managed to', 'es-ES']
      ],
      qs: [
        { q: 'In a work-experience story, what does preterite "conocí al director" mean?', o: ['I used to know the manager', 'I wrote to the manager', 'I met the manager for the first time', 'I worked as a manager'], a: 2, e: 'In the preterite, state verbs mark the starting instant: conocí = met, supe = found out, pude = managed to.' },
        { q: 'Complete: "El año pasado ___ (hacer) prácticas; mi jefa ___ (ser) paciente y en resumen ___ (ser) una experiencia útil."', o: ['hice … era … fue', 'hacía … fue … era', 'hice … fue … era', 'hacía … era … era'], a: 0, e: 'Completed placement = preterite hice; ongoing character trait = imperfect era; closing verdict = preterite fue.' }
      ]
    },
    careers: {
      title: 'Careers, CVs & Grade-9 upgrade',
      words: [
        ['ser médico / abogada', 'to be a doctor / lawyer (drop un/una without an adjective)', 'es-ES'],
        ['el / la periodista', 'the journalist (-ista professions never change to -isto)', 'es-ES'],
        ['Adjunto mi currículum', 'I attach my CV (formal job-application phrase)', 'es-ES'],
        ['el paro juvenil', 'youth unemployment', 'es-ES'],
        ['bilingüe', 'bilingual (the dieresis ü makes the u pronounced)', 'es-ES'],
        ['Busco un empleo que esté', 'I am looking for a job that is (subjunctive for dream job)', 'es-ES']
      ],
      qs: [
        { q: 'Why does "Quiero ser una médica muy famosa" include "una", while "Quiero ser médica" drops it?', o: ['Famosa is plural', 'Adding a descriptive adjective restores the indefinite article un/una', 'Médica is a -ista noun', 'Ser always requires una before feminine jobs'], a: 1, e: 'Unmodified professions drop un/una after ser, but adding an adjective (muy famosa) brings un/una back.' },
        { q: 'Choose the accurate translation of "My brother wants to be a journalist and is looking for a job that is varied."', o: ['Mi hermano quiere ser un periodisto y busca un empleo que es variado.', 'Mi hermano quiere ser periodista y busca un empleo que es variado.', 'Mi hermano quiere ser un periodista y busca un empleo que sea variado.', 'Mi hermano quiere ser periodista y busca un empleo que sea variado.'], a: 3, e: 'Drop un, keep -ista (periodista), and use subjunctive sea in the relative clause for a hypothetical dream job.' }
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
