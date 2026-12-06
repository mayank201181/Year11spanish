/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: 'Cold open',
      words: [
        ['creo que / no creo que', 'affirmative certainty takes indicative; negated doubt triggers subjunctive', 'es-ES'],
        ['Cuando tenga', 'future cuando triggers present subjunctive, never simple future', 'es-ES'],
        ['gracias por', 'thank you for (cause uses por, never para)', 'es-ES'],
        ['se lo di', 'I gave it to him/her (le flips to se before lo)', 'es-ES']
      ],
      qs: [
        { q: 'Why did Idiom flag "le lo di" and "sé cómo nadar" in Leo\'s finale draft?', o: ['Both need the imperfect tense', 'Nadar is irregular', 'Two l- pronouns flip le to se (se lo di), and saber + infinitive drops cómo (sé nadar)', 'Di needs a written accent'], a: 2, e: 'Never put two l- pronouns together (le lo becomes se lo), and "to know how to" is saber + infinitive without cómo.' },
        { q: 'Which correction fixes "Creo que el examen sea fácil; no creo que es verdad"?', o: ['Creo que el examen será fácil; no creo que es verdad.', 'Creo que el examen sea fácil; no creo que sea verdad.', 'Creo que el examen es fácil; no creo que es verdad.', 'Creo que el examen es fácil; no creo que sea verdad.'], a: 3, e: 'Affirmative creo que declares a fact (indicative es), while negated no creo que triggers subjunctive (sea).' }
      ]
    },
    yoflip: {
      title: 'Present Subjunctive: Yo-Flip & DISHES',
      words: [
        ['Yo-Flip', 'present yo, drop -o, swap vowel (-ar to -e; -er/-ir to -a)'],
        ['tenga / conozca / haga', 'yo-go and -zco verbs carry their yo stem into subjunctive', 'es-ES'],
        ['busque / lleguemos / empecemos', '-car/-gar/-zar spelling shifts apply across all six subjunctive persons', 'es-ES'],
        ['pensemos / durmamos', '-ar/-er boot verbs revert in nosotros; -ir keeps a single shift', 'es-ES'],
        ['dé / vaya / sea', 'D-I-S of DISHES irregulars (dar, ir, ser; keep accent on dé)', 'es-ES'],
        ['haya / esté / sepa', 'H-E-S of DISHES irregulars (haber, estar, saber; no accent on estemos)', 'es-ES']
      ],
      qs: [
        { q: 'Why do the six DISHES verbs bypass the Yo-Flip rule?', o: ['Their present indicative yo forms (doy, voy, soy, hay, estoy, sé) do not end in -o', 'They are all -ir verbs', 'They never appear in Edexcel exams', 'They only exist in the past tense'], a: 0, e: 'DISHES verbs cannot "drop -o" because doy, voy, soy, he/hay, estoy, and sé do not end in -o.' },
        { q: 'Put the verbs into present subjunctive: "Espero que nosotros ___ (llegar) a tiempo y que los gobiernos ___ (hacer) más."', o: ['llegemos … hacan', 'lleguemos … hagan', 'lleguemos … hacen', 'llegamos … hagan'], a: 1, e: 'Llegar shifts g to gu before e across all six persons (lleguemos), and Yo-Flip turns yo hago into hagan.' }
      ]
    },
    weirdo: {
      title: 'WEIRDO triggers, Ojalá & doubt',
      words: [
        ['WEIRDO', 'subjunctive triggers: Wishes, Emotions, Impersonal, Recommendations, Doubt, Ojalá'],
        ['Espero aprobar', 'same subject drops que and uses the infinitive, not subjunctive', 'es-ES'],
        ['es imprescindible que + subjuntivo', 'it is essential that (impersonal judgement with a subject change)', 'es-ES'],
        ['ojalá + subjuntivo', 'I hope / if only + subjunctive mood (always triggers subjunctive)', 'es-ES'],
        ['creo que es / no creo que sea', 'affirmative certainty takes indicative; negated belief triggers subjunctive', 'es-ES'],
        ['¡Que tengas buen viaje!', 'Have a good trip! (standalone wish using que + subjunctive)', 'es-ES']
      ],
      qs: [
        { q: 'When should you write an infinitive after "espero" instead of "que + subjunctive"?', o: ['Whenever the verb is irregular', 'Only when speaking about the weather', 'Whenever the sentence is negative', 'When both halves of the sentence share the exact same subject (Espero aprobar)'], a: 3, e: 'Same subject drops que and uses the infinitive (Espero aprobar); a new subject requires que + subjunctive.' },
        { q: 'Choose the right forms of ser: "Pienso que el cambio climático ___ grave, pero no pienso que las redes sociales ___ malas."', o: ['es … sean', 'sea … son', 'es … son', 'sea … sean'], a: 0, e: 'Affirmative pienso que declares a fact (indicative es); negated no pienso que triggers plural subjunctive (sean).' }
      ]
    },
    cuando: {
      title: 'Future Cuando, ESCAPA & Aunque',
      words: [
        ['Cuando vaya / termine', 'future cuando / en cuanto takes present subjunctive, never future tense', 'es-ES'],
        ['ESCAPA', 'always-subjunctive: en caso de, sin, con tal de, antes de, para, a menos que'],
        ['para que + subjuntivo', 'so that (new subject takes subjunctive; same subject uses para + inf)', 'es-ES'],
        ['a menos que + subjuntivo', 'unless (ESCAPA conjunction and Paper 1 Listening trap)', 'es-ES'],
        ['aunque llueve / aunque llueva', 'although it is raining (fact) vs even if it rains (hypothetical)', 'es-ES'],
        ['No sé cuándo vendrá', 'accented question word cuándo keeps future indicative, not subjunctive', 'es-ES']
      ],
      qs: [
        { q: 'How does switching the mood after "aunque" change the meaning of "Aunque llueve" vs "Aunque llueva"?', o: ['Indicative = even if; subjunctive = although', 'Indicative = although (known fact); subjunctive = even if (hypothetical)', 'Both mean unless', 'Indicative is future and subjunctive is past'], a: 1, e: 'Aunque + indicative states a known fact ("although it IS raining"), while aunque + subjunctive means "even if".' },
        { q: 'Complete: "Cuando ___ (ir, yo) a la universidad, estudiaré informática, y ahorro para que mi hermano ___ (poder) comprar un portátil."', o: ['iré … puede', 'voy … pueda', 'vaya … pueda', 'vaya … podrá'], a: 2, e: 'Future cuando triggers DISHES subjunctive vaya, and ESCAPA para que with a new subject triggers subjunctive pueda.' }
      ]
    },
    siclause: {
      title: 'Si Clauses & Imperfect Subjunctive',
      words: [
        ['Imperfect subjunctive', 'ellos preterite minus -ron + -ra/-se (zero exceptions; accent before -ramos)'],
        ['Si tengo …, iré', 'Type 1 real if-clause: present indicative + future (never si tenga)', 'es-ES'],
        ['Si tuviera …, viajaría', 'Type 2 hypothetical if-clause: imperfect subjunctive (-ra) + conditional (-ía)', 'es-ES'],
        ['Si fuera / pudiera / hubiera', 'Big 5 Grade-9 imperfect subjunctive si-starters (with tuviera, hiciera)', 'es-ES'],
        ['fuéramos / tuviéramos', 'nosotros imperfect subjunctive always carries an accent before -ramos', 'es-ES'],
        ['como si fuera', 'as if he/she were (como si always triggers imperfect subjunctive)', 'es-ES']
      ],
      qs: [
        { q: 'How do you form the imperfect subjunctive for ANY Spanish verb with zero exceptions?', o: ['Ellos preterite minus -ron plus -ra/-se endings (accent before -ramos)', 'Present yo minus -o plus opposite vowel', 'Infinitive plus -ía endings', 'Present nosotros minus -mos plus -ra'], a: 0, e: 'Every Spanish verb takes its ellos preterite, drops -ron, and adds -ra (or -se), with an accent before -ramos.' },
        { q: 'Complete: "Si yo ___ (ser) el director, ___ (permitir) el uso responsable del móvil; y si ___ (tener) tiempo mañana, iré al cine."', o: ['sería … permitiría … tenga', 'fuera … permitiría … tengo', 'fuera … permitiré … tenga', 'era … permitiría … tengo'], a: 1, e: 'Type 2 hypothetical takes imperfect subjunctive (fuera) + conditional (permitiría); Type 1 real takes present indicative (tengo).' }
      ]
    },
    precision: {
      title: 'Por/Para, Verbs & Se lo Pronouns',
      words: [
        ['para / por', 'forward target (purpose, recipient, deadline) vs cause, exchange, route, duration', 'es-ES'],
        ['buscar / pedir / esperar / pagar', 'zero-preposition verbs that already include "for" (never add por/para)', 'es-ES'],
        ['El concierto es en', 'event locations take ser (DOCTOR), while map locations take estar (PLACE)', 'es-ES'],
        ['sé nadar / conozco a', 'saber + infinitive (no cómo!) vs conocer + familiar place or person', 'es-ES'],
        ['se lo / se la / se las', 'ID pronoun order: le/les always flips to se before lo/la/los/las', 'es-ES'],
        ['dado que / sin embargo', 'Grade-9 essay upgrades replacing flat porque and pero', 'es-ES']
      ],
      qs: [
        { q: 'Which sentence uses "por" and "para" with 100% accuracy?', o: ['Gracias para tu ayuda; estudio por sacar un nueve.', 'Busco para mi móvil; pagué 20 € para la camiseta.', 'Gracias por tu ayuda; estudio para sacar un nueve.', 'El tren sale por Sevilla; es por mi abuela.'], a: 2, e: 'Por marks backward cause/exchange (gracias por, 20 € por), while para marks forward purpose/recipient/destination (para sacar).' },
        { q: 'Replace "la revista" and "a mi madre" with double object pronouns: "Compré la revista para mi madre y ___ ___ di."', o: ['la le', 'le la', 'se lo', 'se la'], a: 3, e: 'ID order puts indirect le before feminine direct la, and the Double-L rule flips le to se: se la di.' }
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
