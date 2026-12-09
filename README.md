# Interview Practice Room

A one-page interview practice tool for candidates in the Canadian job market.

- Pick a question, or add your own with optional key points
- Timed answers (1, 1.5, 2 or 3 min) with a countdown ring
- Speech-to-text while you answer, or type the answer
- AI score out of 10, five criteria (STAR structure, relevance, examples, results, clarity), strengths, fixes and an improved answer
- Re-record the same question: earlier takes, the new take and the improved answer side by side, with score changes
- 18 starter questions in 6 categories, including Canada-specific ones

## Files
- `index.html`: the whole app (HTML, CSS and JavaScript in one file, no build step)

## Where the features work
The page was built as a Claude artifact. Inside Claude it uses these capabilities through `window.claude.use(...)`:

| Feature | Capability | Outside Claude |
|---|---|---|
| AI rating | `sample` | Not available |
| Speech-to-text | `dictation` | Not available, so you type the answer |
| Saved takes and questions | `db` + `user` | Saved in the browser with `localStorage` |

Outside Claude (for example on GitHub Pages), the page still runs: questions, timer, typing and saving in the browser all work.

To get AI rating and voice input outside Claude, replace:
- `CL.use('sample')` with a call to your own backend, which calls an LLM API. Keep the API key on the server.
- `CL.use('dictation')` with the browser's Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`).

The prompt and the JSON format the app expects are in the `rateBtn` click handler in `index.html`.
