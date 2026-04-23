# 🧮 VoiceMath – Multiplication Tables with Voice Recognition

> An interactive, bilingual educational web app to practise **multiplication tables** using **voice answers** — in **English** or **Portuguese**.

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Web Speech API](https://img.shields.io/badge/Web%20Speech%20API-🎤-green)
![Chrome](https://img.shields.io/badge/Chrome-Recommended-blue?logo=googlechrome)

---

## 🎯 Educational Purpose

VoiceMath was designed for **primary and middle school students** to practise their multiplication tables in a fun, engaging way. By requiring spoken answers, it simultaneously:

- Reinforces **mental maths** and **times tables** fluency
- Builds **English number vocabulary** (one, two, three… twenty, thirty…)
- Develops **spoken language confidence** in English or Portuguese
- Encourages **active recall** rather than passive reading

It is particularly useful in **EFL (English as a Foreign Language)** contexts where students can practise saying numbers in English while solving maths problems.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🌐 Bilingual | Full English 🇬🇧 and Portuguese 🇵🇹 interface |
| 🎤 Voice input | Speak your answer — no typing needed |
| 🔊 Text-to-speech | Questions are read aloud in the active language |
| ⏱️ Timer | Configurable countdown (no limit / 5s / 10s / 15s) |
| 🎚️ Difficulty | Easy (1–5), Medium (1–10), Hard (1–12) |
| 📊 Progress tracker | Score bar with dot indicators per question |
| 🏆 Results screen | Stars, emoji and motivational feedback |
| 📱 Responsive | Works on desktop and Android Chrome |
| 🗣️ Number words | Accepts spoken digits AND words ("56" or "fifty-six" / "cinquenta e seis") |

---

## 🚀 How to Run

No installation or server required. Just three files.

1. Download `index.html`, `style.css` and `script.js`
2. Open `index.html` in **Google Chrome**
3. Allow microphone access when prompted
4. Choose your language, difficulty and time limit
5. Click **Start Game** and speak your answers!

> ⚠️ **Chrome is required** for the Web Speech API (voice recognition). Firefox and Safari do not support `SpeechRecognition`.

---

## 🎤 Microphone Notes

- Chrome may require **HTTPS or localhost** for microphone access. If you open the file directly from your desktop (`file://`), the mic may be blocked.
- To run locally with mic support, use a simple local server:
  ```bash
  # Python 3
  python -m http.server 8000
  # then open http://localhost:8000
  ```
- If the mic fails, check the **lock icon** in Chrome's address bar and allow the permission manually.
- Speak **clearly** at a **normal pace**. The app understands:
  - Digits: `"56"`
  - English words: `"fifty six"`, `"forty five"`
  - Portuguese words: `"cinquenta e seis"`, `"quarenta e cinco"`

---

## 🗂️ Project Structure

```
voicemath/
├── index.html    # App structure and layout
├── style.css     # Styling, animations, responsive design
└── script.js     # Game logic, Web Speech API, bilingual strings
```

No frameworks, no dependencies, no build step — pure **Vanilla HTML / CSS / JS**.

---

## 🛠️ Technologies Used

- **HTML5** – semantic structure
- **CSS3** – animations, gradients, responsive grid
- **JavaScript (ES6+)** – game logic, state management
- **Web Speech API**
  - `SpeechSynthesis` – reads questions aloud
  - `SpeechRecognition` – listens to spoken answers

---

## 🌍 Languages Supported

| Language | Speech Code | Number words recognised |
|---|---|---|
| 🇬🇧 English | `en-US` | zero → nineteen, twenty, thirty… ninety, hundred, thousand |
| 🇵🇹 Portuguese | `pt-PT` | zero → dezanove, vinte, trinta… noventa, cem/cento, duzentos… novecentos, mil |

---

## 💡 Ideas for Extension (Student Projects)

These are suggestions for learners who want to take the project further:

- ➕ **Add more operations** – division, addition, subtraction
- 🏅 **High scores** – save records using `localStorage`
- 👥 **Multiplayer** – turn-based mode for two players
- 🌍 **More languages** – Spanish, French, German…
- 📱 **Progressive Web App (PWA)** – install on mobile, work offline
- 🎵 **Sound effects** – correct/wrong answer sounds
- 📈 **Statistics dashboard** – track progress over time
- 🧩 **Other maths topics** – fractions, Roman numerals, mental arithmetic

---

## 📄 Licence

This project is released for **educational use**. Feel free to use, adapt and share it in classrooms and learning environments.

---

## 🙏 Acknowledgements

Built with the [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) · Vanilla HTML / CSS / JS · No external libraries required.
