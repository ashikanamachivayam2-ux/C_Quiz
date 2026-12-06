# 🦊 Fox C Quiz

A cosy, pastel-aesthetic **C programming quiz** with **25 levels**, **animated fox figurines**, and a **reward for every level you clear**. Beginner to intermediate questions, fully playable in the browser. No build step, no dependencies.

## ✨ Features

- **25 levels × 3 questions**, from `Hello, C!` up to pointers, structs, dynamic memory, file I/O and bitwise ops
- **Animated fox** (pure SVG + CSS): tail wag, blinking, breathing, a happy hop on correct answers and a sad droop on wrong ones
- **Rewards**: clear a level (2 of 3 correct) to unlock a collectible on your reward shelf, with confetti
- **Star ratings** per level (best score is kept)
- **Locked level map**: each level unlocks after clearing the previous one
- **Colour theme shifts** with every level
- **Progress saved** in your browser (`localStorage`)
- **Keyboard shortcuts**: press `A`–`D` to answer, `Enter` for next
- Responsive layout and `prefers-reduced-motion` support

## 🚀 Run it

Just open `index.html` in a browser, or serve the folder:

```bash
# Python
python3 -m http.server 8000
# then visit http://localhost:8000
```

## 🌐 Host it free on GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Under **Source**, choose `main` branch and `/ (root)`
4. Your quiz will be live at `https://<your-username>.github.io/<repo-name>/`

## 📁 Project structure

```
fox-c-quiz/
├── index.html      # page layout (home map, quiz, result screens)
├── style.css       # aesthetic theme + fox animations
├── questions.js    # all 25 levels, questions and rewards
├── app.js          # game logic, save data, fox, confetti
└── README.md
```

## 🗺️ Levels

| # | Topic | Reward |
|---|-------|--------|
| 1 | Hello, C! | 🌸 Cherry Blossom |
| 2 | Data Types | 🎀 Silk Ribbon |
| 3 | Variables | 🧣 Cosy Scarf |
| 4 | Operators | 🕶️ Cool Shades |
| 5 | Input & Output | 🎩 Magic Top Hat |
| 6 | If / Else | 🍡 Sweet Dango |
| 7 | Switch | ⭐ Wishing Star |
| 8 | While Loops | 🌙 Moon Charm |
| 9 | For Loops | 🍃 Leaf Crown |
| 10 | Break & Continue | 🦋 Blue Butterfly |
| 11 | Functions | 🧁 Frosted Cupcake |
| 12 | Recursion & Scope | 🎧 Lo-fi Headphones |
| 13 | Arrays | 🌈 Tiny Rainbow |
| 14 | Strings | 🔮 Crystal Ball |
| 15 | 2D Arrays | 🎐 Wind Chime |
| 16 | Pointer Basics | 🪄 Starlight Wand |
| 17 | Pointers & Arrays | 🍓 Juicy Strawberry |
| 18 | Pointers & Functions | 🎨 Pastel Palette |
| 19 | Structures | 🛡️ Moonstone Shield |
| 20 | Unions & Enums | 👑 Tiny Crown |
| 21 | Dynamic Memory | 🚀 Mini Rocket |
| 22 | File Handling | 🧪 Bubbly Potion |
| 23 | Preprocessor | 💎 Pink Gem |
| 24 | Bitwise Magic | 🏆 Little Trophy |
| 25 | Boss Level | 🌟 Golden Fox Charm |

## ➕ Add or edit questions

Open `questions.js`. Each level is one `L(...)` call:

```js
L("Level name", "🦊", "🌸", "Reward name",
  ["Question text with `inline code`", ["option A", "option B", "option C", "option D"], indexOfCorrect],
  // ...more questions
)
```

Options are shuffled automatically every time. Change `PASS_MARK` in `app.js` to make levels harder or easier.

## 🛠️ Tech

Plain HTML, CSS and JavaScript. Fonts: [Fredoka](https://fonts.google.com/specimen/Fredoka) and Fira Code via Google Fonts.

## 📜 License

MIT, free to use, remix and learn from.
