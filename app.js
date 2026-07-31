// VTOP Dummy App Logic

// App State
let currentCaptcha = '';
let sessionTimer = null;
let sessionTimeRemaining = 1200; // 20 minutes in seconds

// DOM Elements
const views = {
  landing: document.getElementById('view-landing'),
  login: document.getElementById('view-login'),
  academics: document.getElementById('view-dashboard-academics'),
  profile: document.getElementById('view-dashboard-profile')
};

// --- CAPTCHA GENERATOR ---
function generateCaptcha() {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz'; // Exclude ambiguous chars like 1, 0, I, O, l
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  currentCaptcha = code;
  drawCaptcha(code);
}

function drawCaptcha(code) {
  const canvas = document.getElementById('captcha-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Background styling
  ctx.fillStyle = '#f4f5f7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Draw grid lines (looks like security background)
  ctx.strokeStyle = '#cbd5e0';
  ctx.lineWidth = 1;
  const gridSize = 10;
  for (let x = 0; x < canvas.width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }
  for (let y = 0; y < canvas.height; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
  
  // Add some security noise lines
  ctx.strokeStyle = '#a0aec0';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
    ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
    ctx.stroke();
  }
  
  // Draw CAPTCHA characters
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 24px Courier New, Courier, monospace';
  
  const charWidth = canvas.width / (code.length + 1);
  for (let i = 0; i < code.length; i++) {
    const char = code.charAt(i);
    ctx.save();
    
    // Position character with some variation
    const x = charWidth * (i + 1) - 5 + (Math.random() * 10 - 5);
    const y = canvas.height / 2 + (Math.random() * 10 - 5);
    
    // Apply random rotation
    const angle = (Math.random() * 30 - 15) * Math.PI / 180;
    ctx.translate(x, y);
    ctx.rotate(angle);
    
    // Alternate dark red and brown colors
    ctx.fillStyle = i % 2 === 0 ? '#7a1a2b' : '#2d3748';
    ctx.fillText(char, 0, 0);
    
    ctx.restore();
  }
}

// --- SESSION COUNTDOWN TIMER ---
function startSessionTimer() {
  stopSessionTimer();
  sessionTimeRemaining = 1200; // Reset to 20 mins
  updateSessionTimerUI();
  
  sessionTimer = setInterval(() => {
    sessionTimeRemaining--;
    if (sessionTimeRemaining <= 0) {
      stopSessionTimer();
      alert("Session expired! Logging out.");
      showView('landing');
    } else {
      updateSessionTimerUI();
    }
  }, 1000);
}

function stopSessionTimer() {
  if (sessionTimer) {
    clearInterval(sessionTimer);
    sessionTimer = null;
  }
}

function updateSessionTimerUI() {
  const minutes = Math.floor(sessionTimeRemaining / 60);
  const seconds = sessionTimeRemaining % 60;
  const timeString = `${minutes}m ${seconds < 10 ? '0' : ''}${seconds}s`;
  
  const values = document.querySelectorAll('.session-time-value');
  values.forEach(el => {
    el.textContent = timeString;
  });
}

// --- ROUTER VIEW TOGGLER ---
function showView(viewId) {
  // Hide all views
  Object.keys(views).forEach(key => {
    views[key].classList.remove('active');
  });
  
  // Show requested view
  if (views[viewId]) {
    views[viewId].classList.add('active');
  }
  
  // Specific view actions
  if (viewId === 'login') {
    generateCaptcha();
    const captchaInput = document.getElementById('login-captcha-input');
    if (captchaInput) captchaInput.value = '';
    const errorAlert = document.getElementById('login-error-msg');
    if (errorAlert) errorAlert.classList.add('hidden');
  }
  
  if (viewId === 'academics' || viewId === 'profile') {
    if (!sessionTimer) {
      startSessionTimer();
    }
  } else {
    stopSessionTimer();
  }
  
  // Scroll to top
  window.scrollTo(0, 0);
}

// --- EVENT HANDLERS & LISTENERS ---
document.addEventListener('DOMContentLoaded', () => {
  // 1. Navigation from landing to login
  const studentGateBtn = document.getElementById('gate-student-btn');
  if (studentGateBtn) {
    studentGateBtn.addEventListener('click', () => showView('login'));
  }
  
  // Make card click take to login too (standard behavior)
  const cardStudent = document.getElementById('card-student');
  if (cardStudent) {
    cardStudent.addEventListener('click', (e) => {
      // Don't double trigger if clicking button directly
      if (!e.target.closest('.btn-login-gate')) {
        showView('login');
      }
    });
  }
  
  // Setup Employee, Parent, Alumni cards for dummy redirection to login
  ['employee', 'parent', 'alumni'].forEach(gate => {
    const card = document.getElementById(`card-${gate}`);
    if (card) {
      card.addEventListener('click', () => showView('login'));
    }
  });

  // 2. Go to home page
  const homeLinks = document.querySelectorAll('.go-home-link');
  homeLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showView('landing');
    });
  });

  // 3. CAPTCHA Refresh
  const refreshCaptchaBtn = document.getElementById('refresh-captcha-btn');
  if (refreshCaptchaBtn) {
    refreshCaptchaBtn.addEventListener('click', () => {
      generateCaptcha();
      const captchaInput = document.getElementById('login-captcha-input');
      if (captchaInput) {
        captchaInput.value = '';
        captchaInput.focus();
      }
    });
  }

  // 4. Toggle Password Visibility
  const togglePwd = document.getElementById('toggle-pwd');
  if (togglePwd) {
    togglePwd.addEventListener('click', () => {
      const pwdInput = document.getElementById('login-password');
      const eyeIcon = document.getElementById('eye-icon');
      if (pwdInput) {
        if (pwdInput.type === 'password') {
          pwdInput.type = 'text';
          // Eye closed slash path
          eyeIcon.innerHTML = `<path d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.82l2.92 2.92c1.63-1.44 2.81-3.32 3.44-5.44-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.36-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.18-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z" fill="#0076c0"/>`;
        } else {
          pwdInput.type = 'password';
          // Eye open path
          eyeIcon.innerHTML = `<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" fill="#e53e3e"/>`;
        }
      }
    });
  }

  // 5. Login Submission
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const usernameInput = document.getElementById('login-username').value.trim();
      const passwordInput = document.getElementById('login-password').value.trim();
      const captchaInput = document.getElementById('login-captcha-input').value.trim();
      const errorAlert = document.getElementById('login-error-msg');
      
      // CAPTCHA check bypassed per user request (accepts any value)
      
      // Enforce basic mock authentication
      if (usernameInput === '') {
        errorAlert.textContent = '❌ Please enter a username.';
        errorAlert.classList.remove('hidden');
        return;
      }
      
      // Navigate to Academics view (Course Registration Dashboard)
      errorAlert.classList.add('hidden');
      showView('academics');
    });
  }

  // 6. User Dropdown Menu Toggles
  const badgeTriggerAca = document.getElementById('user-badge-menu-trigger');
  const badgeTriggerProf = document.getElementById('user-badge-menu-trigger-profile');
  const dropdownMenuAca = document.getElementById('user-menu-dropdown');
  const dropdownMenuProf = document.getElementById('user-menu-dropdown-profile');
  
  if (badgeTriggerAca && dropdownMenuAca) {
    badgeTriggerAca.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdownMenuAca.classList.toggle('active');
    });
  }
  
  if (badgeTriggerProf && dropdownMenuProf) {
    badgeTriggerProf.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdownMenuProf.classList.toggle('active');
    });
  }
  
  // Close dropdowns when clicking elsewhere
  document.addEventListener('click', () => {
    if (dropdownMenuAca) dropdownMenuAca.classList.remove('active');
    if (dropdownMenuProf) dropdownMenuProf.classList.remove('active');
  });

  // 7. Navigation inside Dashboard (Sidebar & Menu Items)
  const profileTriggers = document.querySelectorAll('.view-profile-trigger');
  const academicsTriggers = document.querySelectorAll('.view-academics-trigger');
  const signoutTriggers = document.querySelectorAll('.btn-sign-out');
  
  profileTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      showView('profile');
    });
  });
  
  academicsTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      showView('academics');
    });
  });
  
  signoutTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      showView('landing');
    });
  });

  // 8. Mobile Sidebar Hamburger Menu Toggle
  const hamburgerBtns = document.querySelectorAll('.hamburger-menu-btn');
  hamburgerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const sidebar = btn.closest('.dashboard-view').querySelector('.dashboard-sidebar');
      if (sidebar) {
        sidebar.classList.toggle('active');
      }
    });
  });
  
  // Hide active sidebar when clicking content
  const contentAreas = document.querySelectorAll('.dashboard-content');
  contentAreas.forEach(area => {
    area.addEventListener('click', () => {
      const sidebars = document.querySelectorAll('.dashboard-sidebar');
      sidebars.forEach(s => s.classList.remove('active'));
    });
  });

  // 9. Accordion Collapse Logic
  const accordionButtons = [
    { btn: 'accordion-personal-btn', body: 'accordion-personal-body' },
    { btn: 'accordion-educational-btn', body: 'accordion-educational-body' },
    { btn: 'accordion-family-btn', body: 'accordion-family-body' },
    { btn: 'accordion-proctor-btn', body: 'accordion-proctor-body' },
    { btn: 'accordion-hostel-btn', body: 'accordion-hostel-body' }
  ];
  
  accordionButtons.forEach(item => {
    const btn = document.getElementById(item.btn);
    const body = document.getElementById(item.body);
    if (btn && body) {
      btn.addEventListener('click', () => {
        const isCollapsed = body.classList.contains('collapse');
        const chevron = btn.querySelector('.accordion-chevron');
        
        if (isCollapsed) {
          body.classList.remove('collapse');
          btn.classList.add('active');
          if (chevron) chevron.textContent = '▲';
        } else {
          body.classList.add('collapse');
          btn.classList.remove('active');
          if (chevron) chevron.textContent = '▼';
        }
      });
    }
  });

  // 10. Interactive Mess Canteen Selection (CRITICAL)
  const messCell = document.getElementById('mess-info-cell');
  const messDropdown = document.getElementById('mess-custom-dropdown-container');
  const currentSelectionLabel = document.getElementById('mess-current-selection');
  
  if (messCell && messDropdown && currentSelectionLabel) {
    // Open/Close Dropdown on cell click
    messCell.addEventListener('click', (e) => {
      e.stopPropagation();
      messDropdown.classList.toggle('hidden');
    });
    
    // Select Option
    const options = messDropdown.querySelectorAll('.mess-dropdown-option');
    options.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const newValue = opt.getAttribute('data-value');
        
        // Update display text
        currentSelectionLabel.textContent = newValue;
        
        // Update active class on options
        options.forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        
        // Hide dropdown
        messDropdown.classList.add('hidden');
      });
    });
    
    // Close dropdown if click occurs outside the mess cell
    document.addEventListener('click', (e) => {
      if (!messCell.contains(e.target)) {
        messDropdown.classList.add('hidden');
      }
    });
  }
});
