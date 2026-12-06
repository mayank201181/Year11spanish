# Subjuntivo Squad — Year 11 IGCSE Spanish Sitcom Bible

## Show Premise
**Subjuntivo Squad** is a mockumentary comedy set in **Room S6** (IGCSE Spanish Studio (Edexcel 4SP1), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **Year 11 IGCSE Spanish** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `leo` | LEO TAN, 15 | `am_puck` | Year 11 Spanish student · Tries to write every essay in present tense. |
| `vega` | PROFE VEGA | `bf_emma` | IGCSE Spanish Coach · Turns Grade-6 drafts into Grade-9 gems. |
| `acento` | ACENTO | `af_bella` | Subjunctive & accent orb · Pops out whenever 'cuando + future' appears. |
| `tiempo` | TIEMPO | `bm_george` | Five-tense shield · Splits preterite vs imperfect in one click. |
| `idiom` | IDIOM | `af_sky` | Grade-9 phrase card · Drops 'ojalá' and 'si pudiera' effortlessly. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "es11"]`.
6. **Spanish Kokoro rule:** Show exact Spanish with accents (`á, é, í, ó, ú, ñ, ¿, ¡`) in `cap` and SVG cards; speak clear English + readable Spanish in `say` (use phonetic cues if Whisper flags any word).

## Visual Kit (`lessons/engine/es11.js`)
- `es11Director(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `es11Title(parent, epLine)` — Cold-open / title card for **SUBJUNTIVO SQUAD**.
- `es11Room(parent)` & `es11StageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `es11Cast(parent, kind, o)` — Animated cast puppets (`leo, vega, acento, tiempo, idiom`).
- `es11Card`, `es11Steps`, `es11Compare`, `es11Stamp`, `es11QuizScene(S, o)`.
