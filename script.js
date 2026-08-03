/**
 * Python Basics Adventure - Core Game Logic & Interactivity
 * Built with Vanilla JavaScript
 */

// ==========================================
// 1. DATA STRUCTURES & DATASETS
// ==========================================

const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What Python keyword is used to print output text to the screen?",
    options: ["output()", "display()", "echo()", "print()"],
    correct: 3, // index of print()
    explanation: "In Python, the <code>print()</code> function is used to display text or values inside the terminal/console screen."
  },
  {
    id: 2,
    question: "Which of the following is a VALID Python variable name?",
    options: ["2nd_player", "player_score", "player score", "class"],
    correct: 1, // index of player_score
    explanation: "Variable names cannot start with numbers, cannot contain spaces, and cannot use reserved programming keywords like 'class'. They must start with a letter or underscore."
  },
  {
    id: 3,
    question: "What data type would Python assign to the decimal number 99.9?",
    options: ["int", "float", "str", "bool"],
    correct: 1, // index of float
    explanation: "Numbers with decimal points are represented as floating-point numbers (<code>float</code>) in Python, whereas whole numbers are integers (<code>int</code>)."
  },
  {
    id: 4,
    question: "In Python conditional statements, which block runs if all previous 'if' or 'elif' conditions are False?",
    options: ["else", "elif", "then", "otherwise"],
    correct: 0, // index of else
    explanation: "The <code>else</code> block is the final fallback path that executes if all preceding conditions (<code>if</code> and <code>elif</code>) evaluate to False."
  },
  {
    id: 5,
    question: "How many times will this loop print the word 'Hello'?\nfor i in [10, 20, 30]:\n    print('Hello')",
    options: ["10 times", "1 time", "3 times", "Infinite times"],
    correct: 2, // index of 3 times
    explanation: "The loop iterates over a list of three elements: 10, 20, and 30. Therefore, the block inside the loop runs exactly 3 times."
  }
];

const MASCOT_MESSAGES = {
  home: "Welcome, adventurer! I am Pytho. Let's learn Python together! 🐍✨",
  lesson1: "Python is awesome! It is clean, readable, and used by big companies like Google and Netflix. Click 'Run Code' to see it in action!",
  lesson2: "Variables are like virtual storage boxes. Click values below and match them to the right labeled variable box!",
  lesson3: "Objects have 'types'. Click on the type cards to inspect their classification! See how decimals are different from integers?",
  lesson4: "Slide the thermostat temperature! See how the active line in the code changes based on the condition.",
  lesson5: "Let's step through a loop! With each step, the variable 'number' points to the next item in the list.",
  quizStart: "Time for the challenge! You have 30 seconds per question. Read carefully and do your best! 🧠⚡",
  quizCorrect: "Brilliant! You got it right! Keep going! 🎉",
  quizWrong: "Ah, not quite. Don't worry, read the explanation below to learn why!",
  quizTimeout: "Oh no! Time ran out. Let's look at the correct answer together.",
  resultExcellent: "Wow! You are a Python Master! Outstanding job! 👑🏆",
  resultGood: "Very good! You've got a strong grip on Python basics. Keep learning!",
  resultNeedsImprovement: "A great start! Re-read the lessons and try the quiz again to level up! 🔍💪"
};

// ==========================================
// 2. GAME STATE MANAGEMENT
// ==========================================

const state = {
  currentScreenIndex: 0, // 0: Home, 1-5: Lessons 1-5, 6: Quiz, 7: Results
  score: 0,
  quizQuestionIndex: 0,
  selectedOption: null,
  soundEnabled: true,
  isDarkMode: true,
  timerInterval: null,
  timeRemaining: 30,
  audioCtx: null, // Lazily initialized web audio context
  
  // Lesson 2 Interactive State
  variableAssignment: {
    selectedToken: null,
    assigned: { age: null, name: null }
  },
  
  // Lesson 5 Loop Stepper State
  loopStepIndex: -1,
  loopHistory: []
};

// Map screen indexes to IDs
const SCREEN_IDS = [
  "screen-home",
  "screen-lesson-1",
  "screen-lesson-2",
  "screen-lesson-3",
  "screen-lesson-4",
  "screen-lesson-5",
  "screen-quiz",
  "screen-results"
];

// ==========================================
// 3. DOM ELEMENTS CACHE
// ==========================================

const dom = {
  screens: SCREEN_IDS.map(id => document.getElementById(id)),
  progressBar: document.getElementById("progress-bar"),
  progressText: document.getElementById("progress-percentage"),
  headerScore: document.getElementById("header-score"),
  btnPrev: document.getElementById("btn-prev"),
  btnNext: document.getElementById("btn-next"),
  btnStart: document.getElementById("btn-start"),
  btnFooterHome: document.getElementById("btn-footer-home"),
  btnFooterReset: document.getElementById("btn-footer-reset"),
  btnRestart: document.getElementById("btn-restart"),
  btnHome: document.getElementById("btn-home"),
  footerPageIndicator: document.getElementById("footer-page-indicator"),
  soundToggle: document.getElementById("sound-toggle"),
  themeToggle: document.getElementById("theme-toggle"),
  
  // Mascot elements
  mascotSvg: document.getElementById("python-mascot-svg"),
  mascotGroup: document.getElementById("mascot-group"),
  mascotBubble: document.getElementById("mascot-bubble"),
  
  // Lesson 1 elements
  console1: document.getElementById("console-1"),
  runCodeBtn: document.querySelector(".run-code-btn"),
  
  // Lesson 2 elements
  varBoxes: document.querySelectorAll(".var-box"),
  tokens: document.querySelectorAll(".token"),
  variableCodePreview: document.getElementById("variable-code-preview"),
  
  // Lesson 3 elements
  datatypeCards: document.querySelectorAll(".datatype-card"),
  inspectorVal: document.getElementById("inspector-val"),
  consoleDataType: document.getElementById("console-data-type"),
  
  // Lesson 4 elements
  tempSlider: document.getElementById("temp-slider"),
  tempValDisplay: document.getElementById("temp-val-display"),
  codeTempVal: document.getElementById("code-temp-val"),
  lineIf: document.getElementById("line-if"),
  lineElif: document.getElementById("line-elif"),
  lineElse: document.getElementById("line-else"),
  consoleConditionals: document.getElementById("console-conditionals"),
  
  // Lesson 5 elements
  arrayItems: document.querySelectorAll(".array-item"),
  stepLoopBtn: document.getElementById("step-loop-btn"),
  resetLoopBtn: document.getElementById("reset-loop-btn"),
  consoleLoops: document.getElementById("console-loops"),
  loopLine1: document.getElementById("loop-line-1"),
  loopLine2: document.getElementById("loop-line-2"),
  loopLine3: document.getElementById("loop-line-3"),
  
  // Quiz elements
  quizQuestionNumber: document.getElementById("quiz-question-number"),
  quizTimerBar: document.getElementById("timer-bar"),
  quizTimerText: document.getElementById("timer-text"),
  quizQuestionText: document.getElementById("quiz-question-text"),
  quizOptionsContainer: document.getElementById("quiz-options"),
  feedbackDrawer: document.getElementById("feedback-drawer"),
  feedbackIcon: document.getElementById("feedback-icon"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackExplanation: document.getElementById("feedback-explanation"),
  btnNextQuestion: document.getElementById("btn-next-question"),
  
  // Results elements
  resultBadge: document.getElementById("result-badge"),
  resultHeading: document.getElementById("result-heading"),
  resultScore: document.getElementById("result-score"),
  resultPercentage: document.getElementById("result-percentage"),
  resultPerformance: document.getElementById("result-performance"),
  resultAdvice: document.getElementById("result-advice"),
  confettiCanvas: document.getElementById("confetti-canvas")
};

// ==========================================
// 4. WEB AUDIO SYNTHESIZER
// ==========================================

function initAudio() {
  if (!state.audioCtx) {
    state.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (state.audioCtx.state === "suspended") {
    state.audioCtx.resume();
  }
}

function playSound(type) {
  if (!state.soundEnabled) return;
  try {
    initAudio();
    const ctx = state.audioCtx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    const now = ctx.currentTime;
    
    if (type === "click") {
      // Short friendly high-pitch beep
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } 
    else if (type === "success") {
      // Arpeggio rising major chord
      const freq = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
      freq.forEach((f, i) => {
        const oscNode = ctx.createOscillator();
        const gainNode = ctx.createGain();
        oscNode.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscNode.type = "triangle";
        oscNode.frequency.setValueAtTime(f, now + i * 0.08);
        gainNode.gain.setValueAtTime(0.1, now + i * 0.08);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);
        
        oscNode.start(now + i * 0.08);
        oscNode.stop(now + i * 0.08 + 0.35);
      });
    } 
    else if (type === "failure") {
      // sliding downward sad tone
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, now); // A3
      osc.frequency.linearRampToValueAtTime(110, now + 0.45); // A2
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
      
      osc.start(now);
      osc.stop(now + 0.5);
    } 
    else if (type === "victory") {
      // Short victory fanfare tune
      const notes = [
        { f: 261.63, d: 0.1 }, // C4
        { f: 329.63, d: 0.1 }, // E4
        { f: 392.00, d: 0.1 }, // G4
        { f: 523.25, d: 0.15 }, // C5
        { f: 392.00, d: 0.1 }, // G4
        { f: 523.25, d: 0.4 }  // C5
      ];
      let delay = 0;
      notes.forEach((note) => {
        const oscNode = ctx.createOscillator();
        const gainNode = ctx.createGain();
        oscNode.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscNode.type = "sine";
        oscNode.frequency.setValueAtTime(note.f, now + delay);
        gainNode.gain.setValueAtTime(0.1, now + delay);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + delay + note.d);
        
        oscNode.start(now + delay);
        oscNode.stop(now + delay + note.d + 0.05);
        
        delay += note.d + 0.02;
      });
    }
  } catch (err) {
    console.warn("Web Audio API failed or blocked: ", err);
  }
}

// ==========================================
// 5. ANIMATED MASCOT CONTROL
// ==========================================

function updateMascotReaction(stateClass, message = "") {
  // Clear any mood classes
  dom.mascotGroup.classList.remove("sad", "excited");
  
  if (stateClass === "sad") {
    dom.mascotGroup.classList.add("sad");
  } else if (stateClass === "excited") {
    dom.mascotGroup.classList.add("excited");
  }

  // Update bubble text if provided
  if (message) {
    // Typing animation for speech bubble
    animateBubbleTyping(message);
  }
}

function animateBubbleTyping(text) {
  dom.mascotBubble.innerHTML = "";
  let i = 0;
  const speed = 15; // ms per char
  
  function typeWriter() {
    if (i < text.length) {
      dom.mascotBubble.innerHTML += text.charAt(i);
      i++;
      setTimeout(typeWriter, speed);
    }
  }
  typeWriter();
}

// ==========================================
// 6. SCREEN SWITCHER & PROGRESS LOGIC
// ==========================================

function navigateToScreen(index) {
  if (index < 0 || index >= SCREEN_IDS.length) return;
  playSound("click");
  
  // Transition out active screen
  const activeScreen = document.querySelector(".game-screen.active");
  if (activeScreen) {
    activeScreen.classList.remove("active");
    activeScreen.classList.add("slide-out");
    setTimeout(() => {
      activeScreen.classList.remove("slide-out");
    }, 400);
  }

  state.currentScreenIndex = index;
  
  // Render new active screen
  const targetScreen = dom.screens[index];
  targetScreen.style.display = "flex";
  
  // Force reflow
  targetScreen.offsetHeight;
  targetScreen.classList.add("active");

  // Clear display other screens
  dom.screens.forEach((screen, idx) => {
    if (idx !== index) {
      screen.classList.remove("active", "slide-out");
      screen.style.display = "none";
    }
  });

  // Update Top Progress indicators
  updateProgress();
  
  // Set up screen-specific states
  handleScreenEnter(index);
}

function updateProgress() {
  const totalSteps = SCREEN_IDS.length - 2; // Exclude Home and Results
  let percentage = 0;
  
  if (state.currentScreenIndex === 0) {
    percentage = 0;
  } else if (state.currentScreenIndex <= 5) {
    // Lessons 1-5 map to 20%, 40%, 60%, 80%, 100%
    percentage = state.currentScreenIndex * 20;
  } else {
    // Quiz & Results are 100% complete learning
    percentage = 100;
  }
  
  dom.progressBar.style.width = `${percentage}%`;
  dom.progressText.innerText = `${percentage}%`;
  
  // Update footer buttons and text
  if (state.currentScreenIndex === 0) {
    dom.btnPrev.disabled = true;
    dom.btnNext.innerHTML = `Start Adventure <i class="fa-solid fa-chevron-right"></i>`;
    dom.btnNext.className = "btn btn-purple";
    dom.footerPageIndicator.innerText = "Welcome";
  } else if (state.currentScreenIndex <= 5) {
    dom.btnPrev.disabled = false;
    dom.footerPageIndicator.innerText = `Lesson ${state.currentScreenIndex} of 5`;
    
    if (state.currentScreenIndex === 5) {
      dom.btnNext.innerHTML = `Start Quiz <i class="fa-solid fa-graduation-cap"></i>`;
      dom.btnNext.className = "btn btn-teal";
    } else {
      dom.btnNext.innerHTML = `Next <i class="fa-solid fa-chevron-right"></i>`;
      dom.btnNext.className = "btn btn-purple";
    }
  } else if (state.currentScreenIndex === 6) {
    dom.btnPrev.disabled = false;
    dom.btnNext.innerHTML = `Next Question <i class="fa-solid fa-chevron-right"></i>`;
    dom.btnNext.disabled = true; // Quiz logic dictates next button flow
    dom.footerPageIndicator.innerText = `Quiz Section`;
  } else if (state.currentScreenIndex === 7) {
    dom.btnPrev.disabled = true;
    dom.btnNext.disabled = true;
    dom.footerPageIndicator.innerText = `Results`;
  }
}

function handleScreenEnter(index) {
  // Clear any existing active intervals
  clearInterval(state.timerInterval);

  switch (index) {
    case 0: // Home
      updateMascotReaction("normal", MASCOT_MESSAGES.home);
      break;
      
    case 1: // Lesson 1: Intro
      updateMascotReaction("normal", MASCOT_MESSAGES.lesson1);
      dom.console1.innerText = "Click Run Code to see results...";
      break;
      
    case 2: // Lesson 2: Variables
      updateMascotReaction("normal", MASCOT_MESSAGES.lesson2);
      resetVariableWorkspace();
      break;
      
    case 3: // Lesson 3: Data Types
      updateMascotReaction("normal", MASCOT_MESSAGES.lesson3);
      resetDataTypesInspector();
      break;
      
    case 4: // Lesson 4: Conditionals
      updateMascotReaction("normal", MASCOT_MESSAGES.lesson4);
      triggerThermostatUpdate(parseInt(dom.tempSlider.value));
      break;
      
    case 5: // Lesson 5: Loops
      updateMascotReaction("normal", MASCOT_MESSAGES.lesson5);
      resetLoopsSimulator();
      break;
      
    case 6: // Quiz
      state.quizQuestionIndex = 0;
      state.score = 0;
      dom.headerScore.innerText = state.score;
      updateMascotReaction("excited", MASCOT_MESSAGES.quizStart);
      startQuizFlow();
      break;
      
    case 7: // Results
      renderResultsPage();
      break;
  }
}

// ==========================================
// 7. LESSON 1 INTERACTIVE LOGIC
// ==========================================

dom.runCodeBtn.addEventListener("click", () => {
  playSound("click");
  const expectedText = dom.runCodeBtn.getAttribute("data-output");
  dom.console1.innerText = "";
  let i = 0;
  
  dom.runCodeBtn.disabled = true;
  updateMascotReaction("excited", "Nice job running the Python command!");

  function typeConsole() {
    if (i < expectedText.length) {
      dom.console1.innerText += expectedText.charAt(i);
      i++;
      setTimeout(typeConsole, 40);
    } else {
      dom.runCodeBtn.disabled = false;
      playSound("success");
    }
  }
  typeConsole();
});

// ==========================================
// 8. LESSON 2 VARIABLES GAME LOGIC (Click Matching)
// ==========================================

function resetVariableWorkspace() {
  state.variableAssignment.selectedToken = null;
  state.variableAssignment.assigned = { age: null, name: null };
  
  dom.tokens.forEach(tok => tok.classList.remove("selected"));
  dom.varBoxes.forEach(box => {
    box.classList.remove("glow-active", "correct");
    box.querySelector(".box-interior").innerHTML = `<span class="placeholder">Empty</span>`;
  });
  
  dom.variableCodePreview.innerHTML = `# Complete the variables above...`;
}

dom.tokens.forEach(token => {
  token.addEventListener("click", () => {
    playSound("click");
    dom.tokens.forEach(tok => tok.classList.remove("selected"));
    token.classList.add("selected");
    state.variableAssignment.selectedToken = token;
    
    // Highlight empty boxes to indicate target
    dom.varBoxes.forEach(box => {
      const boxVarName = box.getAttribute("data-var-name");
      if (!state.variableAssignment.assigned[boxVarName]) {
        box.classList.add("glow-active");
      }
    });
  });
});

dom.varBoxes.forEach(box => {
  box.addEventListener("click", () => {
    const selected = state.variableAssignment.selectedToken;
    if (!selected) {
      updateMascotReaction("normal", "Click one of the token values below first!");
      return;
    }
    
    const boxVarName = box.getAttribute("data-var-name");
    const expectedVal = box.getAttribute("data-expected");
    const selectedVal = selected.getAttribute("data-value");
    
    if (selectedVal === expectedVal) {
      // Correct assignment
      playSound("success");
      box.classList.remove("glow-active");
      box.classList.add("correct");
      box.querySelector(".box-interior").innerHTML = `<code class="code-string">${selectedVal}</code>`;
      
      state.variableAssignment.assigned[boxVarName] = selectedVal;
      selected.style.visibility = "hidden"; // Hide token
      
      // Update code preview
      updateVariablePreviewCode();
      updateMascotReaction("excited", `Awesome! You loaded ${selectedVal} into '${boxVarName}'!`);
    } else {
      // Incorrect assignment
      playSound("failure");
      box.classList.add("glow-active");
      box.classList.remove("correct");
      updateMascotReaction("sad", `Oh, that doesn't fit! Remember data types match their label names.`);
      
      // Shake box animation
      box.style.animation = "shake 0.5s ease";
      setTimeout(() => box.style.animation = "", 500);
    }
    
    // Reset selection
    dom.tokens.forEach(tok => tok.classList.remove("selected"));
    dom.varBoxes.forEach(b => {
      if (!state.variableAssignment.assigned[b.getAttribute("data-var-name")]) {
        b.classList.remove("glow-active");
      }
    });
    state.variableAssignment.selectedToken = null;
  });
});

function updateVariablePreviewCode() {
  const age = state.variableAssignment.assigned.age;
  const name = state.variableAssignment.assigned.name;
  
  let codeStr = "";
  if (age) codeStr += `<span class="code-keyword">age</span> = <span class="code-number">${age}</span>\n`;
  if (name) codeStr += `<span class="code-keyword">name</span> = <span class="code-string">${name}</span>\n`;
  
  if (age && name) {
    codeStr += `<span class="code-comment"># Awesome! Variables set perfectly!</span>`;
    updateMascotReaction("excited", "Incredible! Both variables are assigned correctly. Ready for the next lesson!");
  } else {
    codeStr += `<span class="code-comment"># Complete the variables above...</span>`;
  }
  
  dom.variableCodePreview.innerHTML = codeStr;
}

// ==========================================
// 9. LESSON 3 DATA TYPES GAME LOGIC
// ==========================================

function resetDataTypesInspector() {
  dom.datatypeCards.forEach(c => c.classList.remove("active"));
  dom.inspectorVal.innerText = '"Click a card"';
  dom.inspectorVal.className = "code-string";
  dom.consoleDataType.innerText = "<class 'Select a Card'>";
}

dom.datatypeCards.forEach(card => {
  card.addEventListener("click", () => {
    playSound("click");
    dom.datatypeCards.forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    
    const type = card.getAttribute("data-type");
    let displayVal = "";
    let codeClass = "";
    let classLabel = "";
    let fact = "";
    
    if (type === "int") {
      displayVal = "42";
      codeClass = "code-number";
      classLabel = "<class 'int'>";
      fact = "Integers (int) hold positive and negative whole numbers. There's no limit to how big they can get in Python!";
    } else if (type === "float") {
      displayVal = "3.1415";
      codeClass = "code-number";
      classLabel = "<class 'float'>";
      fact = "Floats hold decimal numbers. Essential for high-precision calculations like math, physics, or percentages.";
    } else if (type === "str") {
      displayVal = '"Hello, World!"';
      codeClass = "code-string";
      classLabel = "<class 'str'>";
      fact = "Strings (str) store textual information. You must always wrap string text in single or double quotes.";
    } else if (type === "bool") {
      displayVal = "True";
      codeClass = "code-keyword";
      classLabel = "<class 'bool'>";
      fact = "Booleans (bool) store flags that are either True or False. Essential for logic, conditions, and game state loops.";
    }
    
    dom.inspectorVal.innerText = displayVal;
    dom.inspectorVal.className = codeClass;
    
    // Typewriter effect on data type console
    dom.consoleDataType.innerText = "";
    let i = 0;
    function typeInspect() {
      if (i < classLabel.length) {
        dom.consoleDataType.innerText += classLabel.charAt(i);
        i++;
        setTimeout(typeInspect, 35);
      } else {
        playSound("success");
      }
    }
    typeInspect();
    
    updateMascotReaction("normal", fact);
  });
});

// ==========================================
// 10. LESSON 4 CONDITIONALS GAME LOGIC
// ==========================================

dom.tempSlider.addEventListener("input", (e) => {
  const val = parseInt(e.target.value);
  triggerThermostatUpdate(val);
});

function triggerThermostatUpdate(val) {
  dom.tempValDisplay.innerText = val;
  dom.codeTempVal.innerText = val;
  
  // Reset line highlights
  dom.lineIf.classList.remove("highlight");
  dom.lineElif.classList.remove("highlight");
  dom.lineElse.classList.remove("highlight");
  
  let resultText = "";
  if (val > 30) {
    dom.lineIf.classList.add("highlight");
    resultText = "It's hot! ☀️";
  } else if (val > 18) {
    dom.lineElif.classList.add("highlight");
    resultText = "It's pleasant. 🌤️";
  } else {
    dom.lineElse.classList.add("highlight");
    resultText = "It's cold! ❄️";
  }
  
  dom.consoleConditionals.innerText = resultText;
  
  // Play subtle ticking click noise
  playSound("click");
}

// ==========================================
// 11. LESSON 5 LOOPS GAME LOGIC
// ==========================================

function resetLoopsSimulator() {
  state.loopStepIndex = -1;
  state.loopHistory = [];
  dom.consoleLoops.innerText = "Click Step Loop to start executing the loop...";
  dom.arrayItems.forEach(item => item.classList.remove("active"));
  
  dom.loopLine1.classList.remove("highlight");
  dom.loopLine2.classList.remove("highlight");
  dom.loopLine3.classList.remove("highlight");
  
  dom.stepLoopBtn.disabled = false;
  dom.resetLoopBtn.disabled = true;
}

dom.stepLoopBtn.addEventListener("click", () => {
  playSound("click");
  state.loopStepIndex++;
  
  const step = state.loopStepIndex;
  
  // Highlight code lines based on steps
  dom.loopLine1.classList.remove("highlight");
  dom.loopLine2.classList.remove("highlight");
  dom.loopLine3.classList.remove("highlight");
  
  if (step === 0) {
    // First step: Initialize array
    dom.loopLine1.classList.add("highlight");
    dom.consoleLoops.innerHTML = "Initializing items list: [1, 2, 3, 4, 5]";
    dom.resetLoopBtn.disabled = false;
    updateMascotReaction("normal", "We defined the items list. Next step enters the 'for' loop condition.");
  } 
  else {
    // Loop Iteration Steps
    const listIndex = Math.floor((step - 1) / 2);
    const lineToggle = (step - 1) % 2; // 0 = check header, 1 = print body
    
    if (listIndex < 5) {
      // Highlight element in array visualizer
      dom.arrayItems.forEach((item, idx) => {
        if (idx === listIndex) {
          item.classList.add("active");
        } else {
          item.classList.remove("active");
        }
      });
      
      const val = dom.arrayItems[listIndex].innerText;
      
      if (lineToggle === 0) {
        // Highlight for line
        dom.loopLine2.classList.add("highlight");
        dom.consoleLoops.innerHTML = `Loop pointer checking position: item index ${listIndex} (value ${val})`;
        updateMascotReaction("normal", `Evaluating next element. The loop variable 'number' now holds the value ${val}.`);
      } 
      else {
        // Highlight print line
        dom.loopLine3.classList.add("highlight");
        state.loopHistory.push(`Current loop number: ${val}`);
        dom.consoleLoops.innerHTML = state.loopHistory.join("<br>");
        
        // Auto scroll console
        dom.consoleLoops.scrollTop = dom.consoleLoops.scrollHeight;
        playSound("success");
      }
    } 
    else {
      // Loop finished
      dom.loopLine2.classList.add("highlight");
      state.loopHistory.push("Loop finished! 🏁");
      dom.consoleLoops.innerHTML = state.loopHistory.join("<br>");
      dom.consoleLoops.scrollTop = dom.consoleLoops.scrollHeight;
      
      dom.arrayItems.forEach(item => item.classList.remove("active"));
      dom.stepLoopBtn.disabled = true;
      playSound("success");
      updateMascotReaction("excited", "Success! The loop completed all elements and stopped automatically!");
    }
  }
});

dom.resetLoopBtn.addEventListener("click", () => {
  playSound("click");
  resetLoopsSimulator();
});

// ==========================================
// 12. QUIZ SECTION SYSTEM LOGIC
// ==========================================

function startQuizFlow() {
  state.quizQuestionIndex = 0;
  state.score = 0;
  dom.headerScore.innerText = state.score;
  loadQuizQuestion(0);
}

function loadQuizQuestion(index) {
  state.selectedOption = null;
  state.timeRemaining = 30;
  
  // Hide feedback drawer
  dom.feedbackDrawer.classList.remove("active", "correct-style", "wrong-style");
  dom.btnNextQuestion.disabled = true;
  
  // Get question info
  const questionData = QUIZ_QUESTIONS[index];
  
  // Update UI questions counters
  dom.quizQuestionNumber.innerText = `Question ${index + 1} of 5`;
  dom.quizQuestionText.innerHTML = questionData.question.replace(/\n/g, "<br>");
  
  // Clear and inject options
  dom.quizOptionsContainer.innerHTML = "";
  questionData.options.forEach((opt, idx) => {
    const letter = String.fromCharCode(65 + idx); // A, B, C, D
    const optionBtn = document.createElement("div");
    optionBtn.className = "quiz-option";
    optionBtn.setAttribute("data-index", idx);
    optionBtn.innerHTML = `
      <div style="display: flex; align-items: center; gap: 12px;">
        <span class="option-letter">${letter}</span>
        <span>${opt}</span>
      </div>
      <i class="option-status-icon fa-solid"></i>
    `;
    
    optionBtn.addEventListener("click", () => handleOptionClick(idx));
    dom.quizOptionsContainer.appendChild(optionBtn);
  });
  
  // Restart timer
  resetQuizTimer();
}

function resetQuizTimer() {
  clearInterval(state.timerInterval);
  
  dom.quizTimerBar.style.transition = "none";
  dom.quizTimerBar.style.width = "100%";
  dom.quizTimerText.innerText = "30s";
  
  // Force layout reflow
  dom.quizTimerBar.offsetHeight;
  
  dom.quizTimerBar.style.transition = "width 1s linear";
  
  state.timerInterval = setInterval(() => {
    state.timeRemaining--;
    
    const percentage = (state.timeRemaining / 30) * 100;
    dom.quizTimerBar.style.width = `${percentage}%`;
    dom.quizTimerText.innerText = `${state.timeRemaining}s`;
    
    if (state.timeRemaining <= 0) {
      clearInterval(state.timerInterval);
      handleQuizTimeout();
    }
  }, 1000);
}

function handleOptionClick(optionIdx) {
  if (state.selectedOption !== null) return; // Prevent double select
  
  clearInterval(state.timerInterval); // Stop timer
  state.selectedOption = optionIdx;
  
  const questionData = QUIZ_QUESTIONS[state.quizQuestionIndex];
  const isCorrect = (optionIdx === questionData.correct);
  
  const options = dom.quizOptionsContainer.querySelectorAll(".quiz-option");
  
  // Disable all options
  options.forEach(opt => opt.classList.add("disabled"));
  
  if (isCorrect) {
    // User picked correct answer
    playSound("success");
    state.score++;
    dom.headerScore.innerText = state.score;
    
    options[optionIdx].classList.remove("disabled");
    options[optionIdx].classList.add("correct");
    options[optionIdx].querySelector(".option-status-icon").classList.add("fa-check");
    
    revealFeedbackDrawer(true, questionData.explanation);
  } else {
    // User picked wrong answer
    playSound("failure");
    
    // Mark incorrect
    options[optionIdx].classList.remove("disabled");
    options[optionIdx].classList.add("incorrect");
    options[optionIdx].querySelector(".option-status-icon").classList.add("fa-xmark");
    
    // Highlight correct answer
    const correctIdx = questionData.correct;
    options[correctIdx].classList.remove("disabled");
    options[correctIdx].classList.add("correct");
    options[correctIdx].querySelector(".option-status-icon").classList.add("fa-check");
    
    revealFeedbackDrawer(false, questionData.explanation);
  }
}

function handleQuizTimeout() {
  state.selectedOption = -1; // Flag timeout
  
  const questionData = QUIZ_QUESTIONS[state.quizQuestionIndex];
  const options = dom.quizOptionsContainer.querySelectorAll(".quiz-option");
  
  options.forEach(opt => opt.classList.add("disabled"));
  
  // Highlight correct answer
  const correctIdx = questionData.correct;
  options[correctIdx].classList.remove("disabled");
  options[correctIdx].classList.add("correct");
  options[correctIdx].querySelector(".option-status-icon").classList.add("fa-check");
  
  playSound("failure");
  revealFeedbackDrawer(false, questionData.explanation, true);
}

function revealFeedbackDrawer(isCorrect, explanation, isTimeout = false) {
  dom.feedbackDrawer.classList.remove("correct-style", "wrong-style");
  
  if (isCorrect) {
    dom.feedbackDrawer.classList.add("correct-style");
    dom.feedbackIcon.className = "feedback-icon fa-solid fa-circle-check text-teal";
    dom.feedbackTitle.innerText = "Correct Answer!";
    updateMascotReaction("excited", MASCOT_MESSAGES.quizCorrect);
  } else {
    dom.feedbackDrawer.classList.add("wrong-style");
    dom.feedbackIcon.className = "feedback-icon fa-solid fa-triangle-exclamation text-salmon";
    dom.feedbackTitle.innerText = isTimeout ? "Time Ran Out!" : "Incorrect!";
    updateMascotReaction("sad", isTimeout ? MASCOT_MESSAGES.quizTimeout : MASCOT_MESSAGES.quizWrong);
  }
  
  dom.feedbackExplanation.innerHTML = explanation;
  
  dom.feedbackDrawer.style.display = "block";
  // Force reflow
  dom.feedbackDrawer.offsetHeight;
  dom.feedbackDrawer.classList.add("active");
  
  dom.btnNextQuestion.disabled = false;
  
  // Auto-scroll inside Card to see feedback on mobile devices
  const viewport = document.querySelector(".content-viewport");
  viewport.scrollTop = viewport.scrollHeight;
}

dom.btnNextQuestion.addEventListener("click", () => {
  state.quizQuestionIndex++;
  
  if (state.quizQuestionIndex < QUIZ_QUESTIONS.length) {
    loadQuizQuestion(state.quizQuestionIndex);
  } else {
    // Show results
    navigateToScreen(7);
  }
});

// ==========================================
// 13. RESULTS PAGE CALCULATION & TIER
// ==========================================

function renderResultsPage() {
  const percentage = Math.round((state.score / QUIZ_QUESTIONS.length) * 100);
  
  dom.resultScore.innerText = `${state.score} / ${QUIZ_QUESTIONS.length}`;
  dom.resultPercentage.innerText = `${percentage}%`;
  
  let badgeIcon = "";
  let performanceTitle = "";
  let feedbackMsg = "";
  let mood = "normal";
  
  if (percentage >= 90) {
    badgeIcon = "👑";
    performanceTitle = "Excellent (Python Master)";
    feedbackMsg = MASCOT_MESSAGES.resultExcellent;
    mood = "excited";
    // Trigger victory sound and confetti shower
    playSound("victory");
    startConfettiShower();
  } 
  else if (percentage >= 70) {
    badgeIcon = "🧠";
    performanceTitle = "Very Good (Byte Guru)";
    feedbackMsg = MASCOT_MESSAGES.resultGood;
    mood = "excited";
    playSound("victory");
    startConfettiShower();
  } 
  else if (percentage >= 50) {
    badgeIcon = "🛠️";
    performanceTitle = "Good (Code Apprentice)";
    feedbackMsg = MASCOT_MESSAGES.resultGood;
    mood = "normal";
    playSound("success");
  } 
  else {
    badgeIcon = "🔍";
    performanceTitle = "Needs Improvement (Syntax Explorer)";
    feedbackMsg = MASCOT_MESSAGES.resultNeedsImprovement;
    mood = "sad";
    playSound("failure");
  }
  
  dom.resultBadge.innerText = badgeIcon;
  dom.resultPerformance.innerText = performanceTitle;
  dom.resultPerformance.className = `stat-value ${percentage >= 70 ? 'text-teal' : 'text-salmon'}`;
  
  dom.resultAdvice.innerText = `Pytho says: ${feedbackMsg}`;
  updateMascotReaction(mood, `Adventure concluded! Your accuracy is ${percentage}%. Check out your badge!`);
}

// ==========================================
// 14. CANVAS CONFETTI ENGINE
// ==========================================

let confettiActive = false;
let confettiParticles = [];
let confettiAnimationFrame = null;

function startConfettiShower() {
  const canvas = dom.confettiCanvas;
  const ctx = canvas.getContext("2d");
  
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  confettiActive = true;
  confettiParticles = [];
  
  const colors = ["#a855f7", "#6366f1", "#10b981", "#fbbf24", "#f43f5e", "#38bdf8"];
  
  // Populate particles
  for (let i = 0; i < 150; i++) {
    confettiParticles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * canvas.height,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 5,
      tiltAngleIncremental: Math.random() * 0.07 + 0.02,
      tiltAngle: 0
    });
  }
  
  function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let remaining = 0;
    confettiParticles.forEach((p) => {
      p.tiltAngle += p.tiltAngleIncremental;
      p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
      p.x += Math.sin(p.tiltAngle);
      p.tilt = Math.sin(p.tiltAngle - p.r / 2) * 15;
      
      if (p.y <= canvas.height) {
        remaining++;
      }
      
      ctx.beginPath();
      ctx.lineWidth = p.r;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
      ctx.stroke();
    });
    
    // Stop loop if no particles are left or active is cleared
    if (remaining > 0 && confettiActive) {
      confettiAnimationFrame = requestAnimationFrame(drawConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiActive = false;
    }
  }
  
  cancelAnimationFrame(confettiAnimationFrame);
  drawConfetti();
  
  // Auto stop particles addition after 5 seconds to reduce browser load
  setTimeout(() => {
    confettiActive = false;
  }, 6000);
}

// Adjust canvas dimensions on resize
window.addEventListener("resize", () => {
  if (confettiActive) {
    dom.confettiCanvas.width = window.innerWidth;
    dom.confettiCanvas.height = window.innerHeight;
  }
});

// ==========================================
// 15. USER DECK INTERACTION HANDLERS
// ==========================================

// Global Navigation Flow (Prev/Next/Footer Home)
dom.btnPrev.addEventListener("click", () => {
  if (state.currentScreenIndex > 0) {
    // If inside quiz, previous jumps to the last lesson card
    if (state.currentScreenIndex === 6) {
      navigateToScreen(5);
    } else {
      navigateToScreen(state.currentScreenIndex - 1);
    }
  }
});

dom.btnNext.addEventListener("click", () => {
  if (state.currentScreenIndex === 6) {
    // If on quiz, next question button handled by drawer,
    // but in case timer runs out or triggers, update here
    return;
  }
  
  if (state.currentScreenIndex < SCREEN_IDS.length - 1) {
    navigateToScreen(state.currentScreenIndex + 1);
  }
});

dom.btnStart.addEventListener("click", () => navigateToScreen(1));
dom.btnRestart.addEventListener("click", () => navigateToScreen(1));
dom.btnHome.addEventListener("click", () => navigateToScreen(0));

// Footer controls
dom.btnFooterHome.addEventListener("click", () => navigateToScreen(0));
dom.btnFooterReset.addEventListener("click", () => {
  if (confirm("Are you sure you want to reset all game scores and start from the beginning?")) {
    state.score = 0;
    dom.headerScore.innerText = state.score;
    navigateToScreen(0);
  }
});

// ==========================================
// 16. SOUND & TOGGLE CONFIGURATORS
// ==========================================

dom.soundToggle.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  playSound("click");
  
  if (state.soundEnabled) {
    dom.soundToggle.innerHTML = `<i class="fa-solid fa-volume-high"></i>`;
    dom.soundToggle.classList.remove("muted");
  } else {
    dom.soundToggle.innerHTML = `<i class="fa-solid fa-volume-xmark"></i>`;
    dom.soundToggle.classList.add("muted");
  }
});

dom.themeToggle.addEventListener("click", () => {
  state.isDarkMode = !state.isDarkMode;
  playSound("click");
  
  if (state.isDarkMode) {
    document.body.classList.add("dark-theme");
    document.body.classList.remove("light-theme");
    dom.themeToggle.innerHTML = `<i class="fa-solid fa-moon"></i>`;
  } else {
    document.body.classList.remove("dark-theme");
    document.body.classList.add("light-theme");
    dom.themeToggle.innerHTML = `<i class="fa-solid fa-sun"></i>`;
  }
});

// Initial boot
navigateToScreen(0);
console.log("Python Basics Adventure Mini-Game loaded successfully!");
