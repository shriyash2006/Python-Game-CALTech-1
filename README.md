# Python Basics Adventure - Interactive Learning Mini-Game

Welcome to the **Python Basics Adventure**! This is a complete, gamified educational mini-game designed to teach Python programming fundamentals to beginners through rich interactions, coding simulations, visual feedback, and an interactive quiz.

---

## 🚀 How to Run the Game

To launch the game immediately:
1. Double-click or open **`index.html`** in any modern web browser (Google Chrome, Firefox, Safari, Microsoft Edge).
2. Ensure you have internet access on first launch to fetch standard styling icons and fonts from:
   - Google Fonts (Outfit, Inter, Fira Code)
   - Font Awesome CDN (for UI action icons)

---

## 🎨 Design & Theme

- **Aesthetic**: Premium dark mode mesh gradient (Dark Blue + Purple + White) inspired by modern coding dashboards and gamified learn-to-code platforms like Duolingo.
- **Glassmorphism**: Semi-transparent overlays using CSS `backdrop-filter: blur(...)` and subtle border lines.
- **Dynamic Responsiveness**: Completely responsive layout adapting smoothly from mobile screens (320px) up to 4K monitors.
- **Themes**: Live theme toggle between **Dark Mode** and **Light Mode** (soft lavender theme).

---

## 🌟 Interactive Features

1. **Animated Python Mascot ("Pytho")**:
   - Built with inline SVG vectors, featuring custom CSS keyframe animations for floating, blinking, tail-wagging, and tongue-flicking.
   - Reacts dynamically to learning progress (excited/sad/happy expressions) and speaks directly to you via typewriter dialogue bubbles.
   
2. **5 Interactive Learning Lessons**:
   - **Lesson 1: Introduction**: Execute a code block inside a simulated IDE editor and see text typewriter output on the terminal.
   - **Lesson 2: Variables**: A storage box matching game. Drag/click token values to load them inside correct variables with interactive code synthesis.
   - **Lesson 3: Data Types**: Inspector terminal. Click on data type cards (`int`, `float`, `str`, `bool`) to print their class classifications in real time.
   - **Lesson 4: Conditionals**: Adjust a temperature slider to see how Python evaluates branches (`if`, `elif`, `else`) line-by-line.
   - **Lesson 5: Loops**: Step through a list iteration loop node-by-node, tracking pointer highlights and printing historical indexes.

3. **Gamified 30-Second Quiz Section**:
   - 5 custom Multiple Choice Questions (MCQs).
   - Animated timer bar countdown.
   - Instant visual feedback: Green cards with checkmarks for correct picks, red cards with shake animations for wrong picks.
   - Automatic score update and dropdown explanation drawer revealing the logic behind the solution.

4. **Web Audio Synthesizer**:
   - Dynamic sound generator using the browser's native **Web Audio API**. Generates clicks, rising success chords, descending failure slides, and victory fanfares out-of-the-box with no external audio file dependencies.

5. **Particle Confetti Shower**:
   - Custom canvas-based confetti particle explosion on results page for score achievements above 70%.

---

## 📁 File Structure

```
├── index.html                   # Game structure & inline SVG Mascot
├── style.css                    # Theme, layouts, keyframe animations & responsiveness
├── script.js                     # Core state machine, audio synth, and game mechanics
├── assets/
│   └── images/
│       └── mascot.svg           # Scalable vector backup mascot file
└── README.md                    # Setup and guide documentation
```
