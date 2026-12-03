const roles = {
  admin: {
    name: "Alex Morgan",
    firstName: "Alex",
    label: "Administrator",
    initials: "AM",
    email: "admin@elevar.school",
    password: "admin123",
    subtitle: "Here’s what’s happening across your school today."
  },
  principal: {
    name: "Dr. Maya Chen",
    firstName: "Dr. Chen",
    label: "Principal",
    initials: "MC",
    email: "principal@elevar.school",
    password: "principal123",
    subtitle: "Your school is moving forward. Here’s today’s big picture."
  },
  teacher: {
    name: "Sarah Wilson",
    firstName: "Sarah",
    label: "Teacher",
    initials: "SW",
    email: "teacher@elevar.school",
    password: "teacher123",
    subtitle: "Your classes and campus updates, all in one place."
  },
  staff: {
    name: "Daniel Kim",
    firstName: "Daniel",
    label: "Staff",
    initials: "DK",
    email: "staff@elevar.school",
    password: "staff123",
    subtitle: "Here are today’s operations and priority tasks."
  }
};

const accentThemes = {
  indigo: { accent: "#6d5ce7", dark: "#5848cf", soft: "#efedff", rgb: "109, 92, 231" },
  emerald: { accent: "#169b78", dark: "#0f8061", soft: "#e6f7f0", rgb: "22, 155, 120" },
  coral: { accent: "#e66a55", dark: "#ce5541", soft: "#fff0eb", rgb: "230, 106, 85" },
  ocean: { accent: "#2684d8", dark: "#176cb5", soft: "#e9f3fd", rgb: "38, 132, 216" },
  violet: { accent: "#a159d1", dark: "#8743b6", soft: "#f6ecfc", rgb: "161, 89, 209" }
};

const semesterMetrics = {
  "1st semester": {
    attendance: "19", attendanceDenom: "/20", attendanceDesc: "Strong attendance across all Semester 1 lectures.",
    homework: "118", homeworkDenom: "/120", homeworkDesc: "All Semester 1 problem sets submitted on time.",
    rating: "94", ratingDenom: "/100", ratingDesc: "Dean's List distinction for Fall 2024 term!"
  },
  "2nd semester": {
    attendance: "20", attendanceDenom: "/20", attendanceDesc: "Great, you always attending class, keep it up!",
    homework: "129", homeworkDenom: "/130", homeworkDesc: "Don't forget about your next homework!",
    rating: "91", ratingDenom: "/100", ratingDesc: "Great, you always attending class, keep it up!"
  },
  "Summer session": {
    attendance: "10", attendanceDenom: "/10", attendanceDesc: "Research seminar attendance is 100% so far.",
    homework: "24", homeworkDenom: "/25", homeworkDesc: "1 capstone milestone review scheduled next week.",
    rating: "95", ratingDenom: "/100", ratingDesc: "Outstanding progress in summer AI lab!"
  }
};

const projectsData = {
  energy: {
    title: "AI and Sustainable Energy: Powering a Greener Future",
    image: "assets/project-energy.jpg",
    course: "CS-480 · Neural Networks & Deep Learning",
    mentor: "Dr. Alice Roberts",
    progress: "88% Complete",
    summary: "Multi-horizon wind turbine power forecasting using LSTM and Transformer self-attention encoders trained on regional weather telemetry.",
    milestones: ["Literature review & baseline LSTM", "Self-attention weather spike encoder", "Final validation & poster presentation"]
  },
  nlp: {
    title: "Natural Language Processing in Business Communication",
    image: "assets/project-nlp.jpg",
    course: "DS-305 · Data Science for AI",
    mentor: "Prof. Michael Brown",
    progress: "76% Complete",
    summary: "Automated summarization and intent classification pipeline for high-volume institutional support tickets with domain-tuned embeddings.",
    milestones: ["Ticket taxonomy & dataset cleaning", "Transformer fine-tuning", "Latency benchmarking report"]
  },
  robotics: {
    title: "Robots and Beyond: AI in Robotics and Automation",
    image: "assets/project-robotics.jpg",
    course: "CS-401 · Computer Vision",
    mentor: "Mr. Peter Green",
    progress: "82% Complete",
    summary: "Real-time 6-DoF grasp pose estimation combining YOLOv8 object detection with depth-camera point-cloud filtering.",
    milestones: ["Camera calibration & synthetic data", "Real-time inference loop at 30 FPS", "Physical gripper lab trial"]
  },
  finance: {
    title: "AI in Finance: Transforming Risk Management and Trading",
    image: "assets/project-finance.jpg",
    course: "PHIL-310 · AI Ethics & Philosophy",
    mentor: "Prof. John Smith",
    progress: "92% Complete",
    summary: "Auditing algorithmic risk models for fairness, explainability, and stress-test transparency under market volatility.",
    milestones: ["Explainability SHAP benchmark", "Bias & governance audit", "Executive policy brief"]
  }
};

const eventsData = {
  "creative-arts": {
    title: "AI in Creative Arts: Can Machines be Artists?",
    image: "assets/event-creative-arts.jpg",
    date: "10 April 2025 · 16:00 - 17:30",
    location: "Northwood Main Auditorium",
    speaker: "Prof. John Smith & Guest Panel",
    summary: "An open symposium examining generative media, copyright ethics, and human-AI creative collaboration."
  },
  healthcare: {
    title: "AI in Healthcare: Revolutionizing Patient Care",
    image: "assets/event-healthcare.jpg",
    date: "12 April 2025 · 12:00 - 13:30",
    location: "Innovation Lab 2",
    speaker: "Dr. Alice Roberts & Clinical Partners",
    summary: "Hands-on case studies covering medical imaging diagnostics, triage safety, and privacy-preserving clinical models."
  }
};

const coursesData = {
  "CS-401": {
    title: "Computer Vision",
    instructor: "Mr. Peter Green",
    schedule: "Mon / Wed / Fri · 15:00 - 16:00",
    room: "Engineering Lab 3B",
    progress: "18 / 25 Lessons (72%)",
    nextTopic: "Real-time YOLO Object Detection",
    overview: "Covers image formation, convolutional architectures, semantic segmentation, object tracking, and real-time edge inference.",
    modules: [
      "Weeks 1–3: Filtering, Edges & Feature Descriptors (Done)",
      "Weeks 4–6: Convolutional Neural Networks & ResNets (Done)",
      "Weeks 7–9: Object Detection — YOLO & DETR (Current)",
      "Weeks 10–12: 3D Vision, SLAM & Capstone Demo"
    ]
  },
  "PHIL-310": {
    title: "AI Ethics & Philosophy",
    instructor: "Prof. John Smith",
    schedule: "Tue / Thu · 16:00 - 17:00",
    room: "Humanities Hall 102",
    progress: "32 / 40 Lessons (80%)",
    nextTopic: "Algorithmic Alignment & Safety",
    overview: "Explores fairness, transparency, accountability, alignment theory, and societal governance of autonomous systems.",
    modules: [
      "Weeks 1–3: Epistemology & Moral Agency (Done)",
      "Weeks 4–6: Bias, Fairness & Auditing Metrics (Done)",
      "Weeks 7–9: AI Alignment & Governance Frameworks (Current)",
      "Weeks 10–12: Policy Debates & Capstone Paper"
    ]
  },
  "DS-305": {
    title: "Data Science for AI",
    instructor: "Prof. Michael Brown",
    schedule: "Mon / Wed · 17:00 - 18:00",
    room: "Analytics Lab 4A",
    progress: "14 / 20 Lessons (70%)",
    nextTopic: "Dimensionality Reduction & PCA",
    overview: "Statistical modeling, feature engineering, clustering benchmarks, dimensionality reduction, and reproducible data pipelines.",
    modules: [
      "Weeks 1–3: Exploratory Analysis & Probability (Done)",
      "Weeks 4–6: Supervised Regression & Tree Ensembles (Done)",
      "Weeks 7–9: Clustering & PCA Embeddings (Current)",
      "Weeks 10–12: Production Pipelines & Model Monitoring"
    ]
  },
  "CS-480": {
    title: "Neural Networks & Deep Learning",
    instructor: "Dr. Alice Roberts",
    schedule: "Mon / Wed / Fri · 18:00 - 19:00",
    room: "AI Research Lab",
    progress: "28 / 35 Lessons (80%)",
    nextTopic: "Transformers & Attention Mechanisms",
    overview: "Deep dive into backpropagation, optimization dynamics, sequence models, attention mechanisms, and multi-modal architectures.",
    modules: [
      "Weeks 1–3: Optimization, BatchNorm & Residual Nets (Done)",
      "Weeks 4–6: Sequence Modeling with LSTMs (Done)",
      "Weeks 7–9: Self-Attention & Transformer Encoders (Current)",
      "Weeks 10–12: Generative Models & Research Symposium"
    ]
  },
  "MATH-204": {
    title: "Linear Algebra for Machine Learning",
    instructor: "Dr. Elena Vance",
    schedule: "Completed · 1st Semester",
    room: "Science Hall 210",
    progress: "30 / 30 Lessons (100%)",
    nextTopic: "Course Archive Available",
    overview: "Vector spaces, eigenvalues, singular value decomposition, matrix calculus, and convex optimization foundations.",
    modules: [
      "Module 1: Vector Spaces & Linear Transformations (100%)",
      "Module 2: Eigenvalues, Eigenvectors & PCA (100%)",
      "Module 3: SVD & Low-Rank Approximations (100%)",
      "Final Capstone: SVD Image Compression (A · 96%)"
    ]
  },
  "CS-201": {
    title: "Python & Algorithmic Structures",
    instructor: "Mr. Peter Green",
    schedule: "Completed · 1st Semester",
    room: "Engineering Lab 2A",
    progress: "28 / 28 Lessons (100%)",
    nextTopic: "Course Archive Available",
    overview: "Algorithmic complexity, trees, graphs, dynamic programming, and clean software engineering practices in Python.",
    modules: [
      "Module 1: Asymptotic Analysis & Recursion (100%)",
      "Module 2: Trees, Heaps & Hash Structures (100%)",
      "Module 3: Graph Search & Shortest Paths (100%)",
      "Final Capstone: A* Search Engine (A+ · 98%)"
    ]
  }
};

const gradeRecords = {
  "2nd": {
    gpa: "3.92", gpaSub: "Top 5% · Dean's List Awardee",
    rating: "91", ratingSub: "Grade Average: A",
    att: "20", credits: "78",
    rows: [
      { code: "CS-401", title: "Computer Vision", instructor: "Mr. Peter Green", credits: "4.0", att: "20/20 (100%)", hw: "32/32 (100%)", mid: "94%", grade: "A (95%)", pill: "grade-a", status: "Passed" },
      { code: "PHIL-310", title: "AI Ethics & Philosophy", instructor: "Prof. John Smith", credits: "3.0", att: "20/20 (100%)", hw: "38/38 (100%)", mid: "98%", grade: "A+ (98%)", pill: "grade-a-plus", status: "Honors" },
      { code: "DS-305", title: "Data Science for AI", instructor: "Prof. Michael Brown", credits: "4.0", att: "20/20 (100%)", hw: "19/20 (95%)", mid: "89%", grade: "B+ (89%)", pill: "grade-b-plus", status: "Passed" },
      { code: "CS-480", title: "Neural Networks & Deep Learning", instructor: "Dr. Alice Roberts", credits: "4.0", att: "20/20 (100%)", hw: "34/35 (97%)", mid: "92%", grade: "A (93%)", pill: "grade-a", status: "Passed" }
    ]
  },
  "1st": {
    gpa: "3.96", gpaSub: "Semester 1 Honor Roll",
    rating: "96", ratingSub: "Grade Average: A+",
    att: "19", credits: "63",
    rows: [
      { code: "MATH-204", title: "Linear Algebra for Machine Learning", instructor: "Dr. Elena Vance", credits: "4.0", att: "19/20 (95%)", hw: "28/28 (100%)", mid: "95%", grade: "A (96%)", pill: "grade-a", status: "Passed" },
      { code: "CS-201", title: "Python & Algorithmic Structures", instructor: "Mr. Peter Green", credits: "4.0", att: "20/20 (100%)", hw: "30/30 (100%)", mid: "98%", grade: "A+ (98%)", pill: "grade-a-plus", status: "Honors" }
    ]
  }
};
gradeRecords.all = {
  gpa: "3.94", gpaSub: "Cumulative Academic Standing",
  rating: "94", ratingSub: "6 Courses · 23.0 Graded Credits",
  att: "20", credits: "78",
  rows: [...gradeRecords["2nd"].rows, ...gradeRecords["1st"].rows]
};

const sessionDetails = {
  "cv-mon": { course: "CS-401", title: "Computer Vision", day: "Monday", time: "15:00 - 16:00", room: "Lab 3B", instructor: "Mr. Peter Green", topic: "Real-time YOLO Object Detection" },
  "cv-wed": { course: "CS-401", title: "Computer Vision", day: "Wednesday", time: "15:00 - 16:00", room: "Lab 3B", instructor: "Mr. Peter Green", topic: "Non-Max Suppression & Bounding Boxes" },
  "cv-fri": { course: "CS-401", title: "Computer Vision", day: "Friday", time: "15:00 - 16:00", room: "Lab 3B", instructor: "Mr. Peter Green", topic: "Hands-on Inference Lab" },
  "ethics-tue": { course: "PHIL-310", title: "AI Ethics & Philosophy", day: "Tuesday", time: "16:00 - 17:00", room: "Hall 102", instructor: "Prof. John Smith", topic: "Algorithmic Alignment & Safety" },
  "ethics-thu": { course: "PHIL-310", title: "AI Ethics & Philosophy", day: "Thursday", time: "16:00 - 17:00", room: "Hall 102", instructor: "Prof. John Smith", topic: "Case Study Seminar & Debate" },
  "ds-mon": { course: "DS-305", title: "Data Science for AI", day: "Monday", time: "17:00 - 18:00", room: "Lab 4A", instructor: "Prof. Michael Brown", topic: "Dimensionality Reduction & PCA" },
  "ds-wed": { course: "DS-305", title: "Data Science for AI", day: "Wednesday", time: "17:00 - 18:00", room: "Lab 4A", instructor: "Prof. Michael Brown", topic: "Clustering Evaluation Lab" },
  "nn-mon": { course: "CS-480", title: "Neural Networks & Deep Learning", day: "Monday", time: "18:00 - 19:00", room: "AI Lab", instructor: "Dr. Alice Roberts", topic: "Transformers & Self-Attention" },
  "nn-wed": { course: "CS-480", title: "Neural Networks & Deep Learning", day: "Wednesday", time: "18:00 - 19:00", room: "AI Lab", instructor: "Dr. Alice Roberts", topic: "Multi-Head Attention Architecture" },
  "nn-fri": { course: "CS-480", title: "Neural Networks & Deep Learning", day: "Friday", time: "18:00 - 19:00", room: "AI Lab", instructor: "Dr. Alice Roberts", topic: "Capstone Research Office Hours" }
};

const chatThreadsData = {
  "Dr. Alice Roberts": {
    initials: "AR",
    role: "Professor · Neural Networks & Deep Learning",
    avatarClass: "",
    officeHours: "Mon/Wed 19:00 - 20:00 · AI Research Lab",
    messages: [
      { from: "peer", text: "Hello Alex! I reviewed your project submission on \"AI and Sustainable Energy: Powering a Greener Future\".", time: "14:15" },
      { from: "peer", text: "The mathematical formulation for the wind turbine power forecasting model using LSTM and Transformer encoders is exceptionally thorough.", time: "14:18" },
      { from: "self", text: "Thank you Dr. Roberts! I incorporated the self-attention mechanism we discussed in Wednesday's lecture to capture multi-horizon seasonal weather spikes.", time: "14:20" },
      { from: "peer", text: "Great progress on your Neural Networks draft. Let's discuss attention heads in lab during today's 18:00 session!", time: "14:22" }
    ]
  },
  "Prof. John Smith": {
    initials: "JS",
    role: "Professor · AI Ethics & Philosophy",
    avatarClass: "avatar-blue",
    officeHours: "Tue/Thu 17:00 - 18:00 · Hall 102",
    messages: [
      { from: "peer", text: "Hi Alex, I finished grading your essay on AI alignment and algorithmic transparency.", time: "10:50" },
      { from: "peer", text: "Your essay on AI Ethics and alignment scored 98%. Excellent arguments and clear philosophical framing.", time: "11:05" }
    ]
  },
  "Mr. Peter Green": {
    initials: "PG",
    role: "Instructor · Computer Vision",
    avatarClass: "avatar-green",
    officeHours: "Fri 16:00 - 17:00 · Lab 3B",
    messages: [
      { from: "peer", text: "Good morning class! Please make sure your local setup is ready for real-time inference.", time: "09:30" },
      { from: "peer", text: "Remember to update your OpenCV conda environment before tomorrow's class.", time: "09:40" }
    ]
  },
  "Prof. Michael Brown": {
    initials: "MB",
    role: "Professor · Data Science for AI",
    avatarClass: "avatar-purple",
    officeHours: "Wed 18:00 - 19:00 · Lab 4A",
    messages: [
      { from: "peer", text: "The clustering benchmarks dataset has been uploaded to the shared repository.", time: "Yesterday" }
    ]
  },
  "AI Robotics Team": {
    initials: "RT",
    role: "Student Research Group",
    avatarClass: "avatar-orange",
    officeHours: "Sat 10:00 · Innovation Lab",
    messages: [
      { from: "peer", text: "Team sync scheduled for Saturday 10 AM in the Innovation Lab. Bring your kinematic simulation models!", time: "2d ago" }
    ]
  },
  "Academic Registrar": {
    initials: "NA",
    role: "Northwood Academy Administration",
    avatarClass: "avatar-gray",
    officeHours: "Mon–Fri 08:30 - 16:30 · Admin Building",
    messages: [
      { from: "peer", text: "Official course registrations for Semester 2 have been approved. Your schedule is up to date.", time: "3d ago" }
    ]
  }
};

try {
  const savedThreads = JSON.parse(sessionStorage.getItem("elevar-chat-threads") || "null");
  if (savedThreads && typeof savedThreads === "object") {
    Object.keys(savedThreads).forEach(key => {
      if (chatThreadsData[key] && Array.isArray(savedThreads[key].messages)) {
        chatThreadsData[key].messages = savedThreads[key].messages;
      }
    });
  }
} catch {}

const pageRoutes = {
  landing: "index.html",
  login: "login.html",
  dashboard: "dashboard.html",
  classes: "classes.html",
  grades: "grades.html",
  schedule: "schedule.html",
  messages: "messages.html",
  settings: "settings.html"
};

const calendarMonths = [
  { name: "March 2025", startOffset: 6, days: 31, prevDays: 28 },
  { name: "April 2025", startOffset: 2, days: 30, prevDays: 31 },
  { name: "May 2025", startOffset: 4, days: 31, prevDays: 30 }
];
let currentMonthIdx = 1;

const pages = [...document.querySelectorAll(".page")];
const dashboardPage = document.getElementById("dashboard-page");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const toast = document.querySelector("[data-toast-message]");
let selectedRole = "admin";
try {
  const storedRole = localStorage.getItem("elevar-active-role");
  if (storedRole && roles[storedRole]) selectedRole = storedRole;
} catch {}
let activeChatPeer = "Dr. Alice Roberts";
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.querySelector("p").textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function setPendingToast(message) {
  try {
    sessionStorage.setItem("elevar-pending-toast", message);
  } catch {}
}

function consumePendingToast() {
  try {
    const msg = sessionStorage.getItem("elevar-pending-toast");
    if (msg) {
      sessionStorage.removeItem("elevar-pending-toast");
      showToast(msg);
    }
  } catch {}
}

function closePopovers() {
  document.querySelectorAll(".notifications-popover, .add-popover, .dash-dropdown-popover").forEach(panel => {
    panel.classList.remove("is-open");
  });
}

function closeSidebar() {
  const sb = document.querySelector("[data-sidebar]");
  const ov = document.querySelector("[data-sidebar-overlay]");
  if (sb) sb.classList.remove("is-open");
  if (ov) ov.classList.remove("is-visible");
}

function closeMobileNav() {
  const mn = document.querySelector("[data-mobile-nav]");
  if (mn) mn.classList.remove("is-open");
}

function openCustomizer() {
  const cp = document.querySelector("[data-customizer-panel]");
  if (cp) {
    cp.classList.add("is-open");
    cp.setAttribute("aria-hidden", "false");
  }
}

function closeCustomizer() {
  const cp = document.querySelector("[data-customizer-panel]");
  if (cp) {
    cp.classList.remove("is-open");
    cp.setAttribute("aria-hidden", "true");
  }
}

function openModal(title, bodyHtml, footerHtml = `<button class="button button-small" data-modal-close>Close</button>`) {
  const backdrop = document.getElementById("dash-modal-backdrop");
  const titleEl = document.getElementById("dash-modal-title");
  const bodyEl = document.getElementById("dash-modal-body");
  const footerEl = document.getElementById("dash-modal-footer");
  if (!backdrop || !titleEl || !bodyEl || !footerEl) return;
  titleEl.textContent = title;
  bodyEl.innerHTML = bodyHtml;
  footerEl.innerHTML = footerHtml;
  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
}

function closeModal() {
  const backdrop = document.getElementById("dash-modal-backdrop");
  if (backdrop) {
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
  }
}

function getProfileSettings() {
  try {
    return JSON.parse(localStorage.getItem("elevar-profile-settings") || "{}");
  } catch {
    return {};
  }
}

function saveProfileSettings(data) {
  try {
    localStorage.setItem("elevar-profile-settings", JSON.stringify({ ...getProfileSettings(), ...data }));
  } catch {}
}

function getInitials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "AM";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function renderRole() {
  const role = roles[selectedRole] || roles.admin;
  const saved = getProfileSettings();
  const displayName = saved.name || role.name;
  const displayEmail = saved.email || role.email;
  const initials = getInitials(displayName);

  document.querySelectorAll("[data-user-initials]").forEach(el => {
    el.textContent = initials;
  });
  document.querySelectorAll("[data-user-name]").forEach(el => {
    el.textContent = displayName;
  });
  document.querySelectorAll("[data-user-role]").forEach(el => {
    el.textContent = role.label;
  });

  const nameInput = document.getElementById("settings-name-input");
  const emailField = document.getElementById("settings-email-input");
  const majorField = document.getElementById("settings-major-input");
  if (nameInput) nameInput.value = displayName;
  if (emailField) emailField.value = displayEmail;
  if (majorField && saved.major) majorField.value = saved.major;

  if (saved.prefs) {
    document.querySelectorAll("[data-pref-toggle]").forEach(cb => {
      const key = cb.dataset.prefToggle;
      if (typeof saved.prefs[key] === "boolean") cb.checked = saved.prefs[key];
    });
  }
}

function getReadThreads() {
  try {
    return JSON.parse(sessionStorage.getItem("elevar-read-threads") || "[]");
  } catch {
    return [];
  }
}

function markThreadRead(name) {
  const readList = getReadThreads();
  if (!readList.includes(name)) {
    readList.push(name);
    try {
      sessionStorage.setItem("elevar-read-threads", JSON.stringify(readList));
    } catch {}
  }
  syncUnreadBadges();
}

function syncUnreadBadges() {
  const totalThreads = Object.keys(chatThreadsData).length;
  const readList = getReadThreads();
  const unread = Math.max(0, totalThreads - readList.length);

  document.querySelectorAll("[data-unread-badge]").forEach(el => {
    el.textContent = unread;
    el.style.display = unread > 0 ? "" : "none";
  });

  document.querySelectorAll(".dash-thread-item").forEach(item => {
    const isRead = readList.includes(item.dataset.teacherThread);
    item.classList.toggle("is-read", isRead);
  });
}

function navigate(page) {
  const route = pageRoutes[page];
  if (document.getElementById(`${page}-page`)) {
    pages.forEach(section => section.classList.toggle("is-active", section.id === `${page}-page`));
    closePopovers();
    closeSidebar();
    closeMobileNav();
    closeCustomizer();
    window.scrollTo({ top: 0, behavior: "instant" });
    if (page === "dashboard") renderRole();
    if (page === "login" && emailInput) setTimeout(() => emailInput.focus(), 250);
    return;
  }
  if (route) {
    window.location.href = route;
  }
}

function switchDashTab(tabId) {
  const view = document.getElementById(`dash-view-${tabId}`);
  if (!view) {
    if (pageRoutes[tabId]) {
      window.location.href = pageRoutes[tabId];
    }
    return;
  }
  document.querySelectorAll(".dash-nav-item").forEach(btn => {
    btn.classList.toggle("is-active", btn.dataset.dashTab === tabId);
  });
  document.querySelectorAll(".dash-view").forEach(v => {
    v.classList.toggle("is-active", v.id === `dash-view-${tabId}`);
  });
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function openDemo(role = "admin") {
  selectedRole = role;
  try {
    localStorage.setItem("elevar-active-role", role);
  } catch {}
  updateRoleSelection();
  if (emailInput) emailInput.value = roles[role].email;
  if (passwordInput) passwordInput.value = roles[role].password;
  if (loginError) loginError.classList.remove("is-visible");
  if (document.getElementById("dashboard-page")) {
    navigate("dashboard");
    switchDashTab("dashboard");
  } else {
    window.location.href = pageRoutes.dashboard;
  }
}

function updateRoleSelection() {
  document.querySelectorAll(".role-option").forEach(option => {
    option.classList.toggle("is-selected", option.dataset.role === selectedRole);
  });
  const role = roles[selectedRole];
  const demoEmail = document.getElementById("demo-email");
  const demoPassword = document.getElementById("demo-password");
  if (demoEmail) demoEmail.textContent = role.email;
  if (demoPassword) demoPassword.textContent = role.password;
  if (emailInput) emailInput.placeholder = role.email;
}

function setAccent(name, persist = true) {
  const theme = accentThemes[name];
  if (!theme) return;
  const root = document.documentElement.style;
  root.setProperty("--accent", theme.accent);
  root.setProperty("--accent-dark", theme.dark);
  root.setProperty("--accent-soft", theme.soft);
  root.setProperty("--accent-rgb", theme.rgb);
  document.querySelectorAll(".accent-swatch").forEach(swatch => {
    swatch.classList.toggle("is-active", swatch.dataset.accent === name);
  });
  if (persist) saveSettings({ accent: name });
}

function getSettings() {
  try {
    return JSON.parse(localStorage.getItem("elevar-ui-settings") || "{}");
  } catch {
    return {};
  }
}

function saveSettings(update) {
  try {
    localStorage.setItem("elevar-ui-settings", JSON.stringify({ ...getSettings(), ...update }));
  } catch {
    return;
  }
}

function applySettings(settings) {
  setAccent(settings.accent || "indigo", false);
  const appearance = settings.appearance === "dark" ? "dark" : "light";
  document.body.dataset.appearance = appearance;
  if (dashboardPage) dashboardPage.dataset.appearance = appearance;
  document.querySelectorAll("[data-appearance]").forEach(button => {
    button.classList.toggle("is-active", button.dataset.appearance === appearance);
  });
  const radius = ["soft", "round", "sharp"].includes(settings.radius) ? settings.radius : "soft";
  document.body.dataset.radius = radius;
  document.querySelectorAll("[data-radius]").forEach(button => {
    button.classList.toggle("is-active", button.dataset.radius === radius);
  });
  const density = settings.density === "compact" ? "compact" : "comfortable";
  document.body.dataset.density = density;
  document.querySelectorAll("[data-density]").forEach(button => {
    button.classList.toggle("is-active", button.dataset.density === density);
  });
}

function renderCalendar(idx) {
  const calData = calendarMonths[idx];
  const titleEl = document.getElementById("cal-month-name");
  const gridEl = document.getElementById("cal-days-grid");
  if (!titleEl || !gridEl) return;

  titleEl.textContent = calData.name;
  gridEl.innerHTML = "";

  for (let i = calData.startOffset - 1; i >= 0; i--) {
    const span = document.createElement("span");
    span.className = "dash-cal-day is-muted";
    span.textContent = calData.prevDays - i;
    gridEl.appendChild(span);
  }
  for (let d = 1; d <= calData.days; d++) {
    const span = document.createElement("span");
    span.className = "dash-cal-day" + (d === 4 ? " is-active" : "");
    span.textContent = d;
    gridEl.appendChild(span);
  }
  const totalCells = calData.startOffset + calData.days;
  const remaining = (7 - (totalCells % 7)) % 7;
  for (let next = 1; next <= remaining; next++) {
    const span = document.createElement("span");
    span.className = "dash-cal-day is-muted";
    span.textContent = next;
    gridEl.appendChild(span);
  }
}

function updateSummarySemester(semName) {
  const data = semesterMetrics[semName];
  if (!data) return;
  const att = document.getElementById("sum-attendance");
  const attDesc = document.getElementById("sum-attendance-desc");
  const hw = document.getElementById("sum-homework");
  const hwDesc = document.getElementById("sum-homework-desc");
  const rat = document.getElementById("sum-rating");
  const ratDesc = document.getElementById("sum-rating-desc");

  if (att) att.innerHTML = `${data.attendance}<span class="dash-card-denom">${data.attendanceDenom}</span>`;
  if (attDesc) attDesc.textContent = data.attendanceDesc;
  if (hw) hw.innerHTML = `${data.homework}<span class="dash-card-denom">${data.homeworkDenom}</span>`;
  if (hwDesc) hwDesc.textContent = data.homeworkDesc;
  if (rat) rat.innerHTML = `${data.rating}<span class="dash-card-denom">${data.ratingDenom}</span>`;
  if (ratDesc) ratDesc.textContent = data.ratingDesc;
}

function renderGradesSemester(semKey) {
  const data = gradeRecords[semKey] || gradeRecords["2nd"];
  const gpaVal = document.getElementById("grades-gpa-val");
  const gpaSub = document.getElementById("grades-gpa-sub");
  const ratingVal = document.getElementById("grades-rating-val");
  const ratingSub = document.getElementById("grades-rating-sub");
  const attVal = document.getElementById("grades-att-val");
  const creditsVal = document.getElementById("grades-credits-val");
  const tbody = document.getElementById("grades-table-body");

  if (gpaVal) gpaVal.innerHTML = `${data.gpa}<span>/4.0</span>`;
  if (gpaSub) gpaSub.textContent = data.gpaSub;
  if (ratingVal) ratingVal.innerHTML = `${data.rating}<span>/100</span>`;
  if (ratingSub) ratingSub.textContent = data.ratingSub;
  if (attVal) attVal.innerHTML = `${data.att}<span>/20</span>`;
  if (creditsVal) creditsVal.innerHTML = `${data.credits}<span>/120</span>`;

  if (tbody) {
    tbody.innerHTML = data.rows.map(row => `
      <tr class="dash-clickable-row" data-grade-course="${row.code}">
        <td><b>${row.title}</b><small>${row.code} · ${row.instructor}</small></td>
        <td>${row.credits}</td>
        <td>${row.att}</td>
        <td>${row.hw}</td>
        <td>${row.mid}</td>
        <td><span class="dash-grade-pill ${row.pill}">${row.grade}</span></td>
        <td><span class="status-badge approved"><i></i> ${row.status}</span></td>
      </tr>
    `).join("");
  }
}

function renderScheduleMonthGrid() {
  const grid = document.getElementById("schedule-month-grid");
  if (!grid || grid.dataset.rendered) return;
  grid.dataset.rendered = "1";

  const specialEvents = {
    1: [{ label: "AI Ethics 16:00", cls: "indigo", session: "ethics-tue" }],
    2: [{ label: "CV Lab 15:00", cls: "blue", session: "cv-wed" }, { label: "NN & DL 18:00", cls: "purple", session: "nn-wed" }],
    4: [{ label: "CV Lab 15:00", cls: "blue", session: "cv-fri" }, { label: "NN & DL 18:00", cls: "purple", session: "nn-fri" }],
    7: [{ label: "Data Sci 17:00", cls: "cyan", session: "ds-mon" }],
    8: [{ label: "YOLO Lab Due", cls: "amber", session: "cv-mon" }],
    10: [{ label: "AI Arts Seminar", cls: "amber", session: "ethics-thu" }],
    12: [{ label: "Healthcare Workshop", cls: "amber", session: "nn-fri" }],
    14: [{ label: "CV Lab 15:00", cls: "blue", session: "cv-mon" }],
    16: [{ label: "Data Sci 17:00", cls: "cyan", session: "ds-wed" }],
    21: [{ label: "NN & DL 18:00", cls: "purple", session: "nn-mon" }],
    24: [{ label: "AI Ethics 16:00", cls: "indigo", session: "ethics-thu" }],
    28: [{ label: "Final Review", cls: "blue", session: "cv-mon" }]
  };

  let html = "";
  [30, 31].forEach(d => {
    html += `<div class="dash-month-cell is-muted"><span class="dash-month-num">${d}</span></div>`;
  });
  for (let d = 1; d <= 30; d++) {
    const chips = (specialEvents[d] || []).map(ev =>
      `<span class="dash-month-chip ${ev.cls}" data-session="${ev.session}">${ev.label}</span>`
    ).join("");
    html += `<div class="dash-month-cell${d === 4 ? " is-today" : ""}"><span class="dash-month-num">${d}</span>${chips}</div>`;
  }
  [1, 2, 3].forEach(d => {
    html += `<div class="dash-month-cell is-muted"><span class="dash-month-num">${d}</span></div>`;
  });
  grid.innerHTML = html;
}

function loadChatThread(teacherName, markAsRead = false) {
  const data = chatThreadsData[teacherName];
  if (!data) return;
  activeChatPeer = teacherName;

  if (markAsRead) {
    markThreadRead(teacherName);
  }

  document.querySelectorAll(".dash-thread-item").forEach(item => {
    item.classList.toggle("is-active", item.dataset.teacherThread === teacherName);
  });

  const avatarEl = document.getElementById("chat-peer-avatar");
  const nameEl = document.getElementById("chat-peer-name");
  const roleEl = document.getElementById("chat-peer-role");
  const inputEl = document.getElementById("dash-chat-input");
  const container = document.getElementById("chat-messages-container");

  if (avatarEl) {
    avatarEl.textContent = data.initials;
    avatarEl.className = `dash-thread-avatar ${data.avatarClass}`;
  }
  if (nameEl) nameEl.textContent = teacherName;
  if (roleEl) roleEl.innerHTML = `${data.role} · <i class="online-indicator"></i> Active now`;
  if (inputEl) inputEl.placeholder = `Type a message to ${teacherName}...`;

  if (container) {
    container.innerHTML = "";
    data.messages.forEach(msg => {
      const bubble = document.createElement("div");
      bubble.className = `dash-bubble ${msg.from === "self" ? "dash-bubble-self" : "dash-bubble-peer"}`;
      bubble.innerHTML = `<p>${msg.text}</p><small>${msg.time}</small>`;
      container.appendChild(bubble);
    });
    container.scrollTop = container.scrollHeight;
  }

  // Update thread preview snippet on left list
  const threadItem = document.querySelector(`.dash-thread-item[data-teacher-thread="${teacherName}"]`);
  const lastMsg = data.messages[data.messages.length - 1];
  if (threadItem && lastMsg) {
    const p = threadItem.querySelector("p");
    const small = threadItem.querySelector(".dash-thread-top small");
    if (p) p.textContent = lastMsg.text;
    if (small) small.textContent = lastMsg.time;
  }
}

// Global click handler
document.addEventListener("click", event => {
  const modalClose = event.target.closest("[data-modal-close]");
  if (modalClose || event.target.id === "dash-modal-backdrop") {
    closeModal();
    return;
  }

  if (event.target.closest("[data-customizer-open]")) {
    closeSidebar();
    openCustomizer();
    return;
  }

  if (event.target.closest("[data-customizer-close]")) {
    closeCustomizer();
    return;
  }

  const goButton = event.target.closest("[data-go]");
  if (goButton) {
    event.preventDefault();
    const target = goButton.dataset.go;
    if (target === "dashboard") {
      openDemo("admin");
    } else {
      navigate(target);
    }
    return;
  }

  const demoButton = event.target.closest("[data-demo]");
  if (demoButton) {
    event.preventDefault();
    openDemo("admin");
    return;
  }

  const dashTabBtn = event.target.closest("[data-dash-tab]");
  if (dashTabBtn) {
    const tabId = dashTabBtn.dataset.dashTab;
    if (document.getElementById(`dash-view-${tabId}`)) {
      event.preventDefault();
      switchDashTab(tabId);
    } else if (!dashTabBtn.hasAttribute("href")) {
      switchDashTab(tabId);
    }
    return;
  }

  const openChatBtn = event.target.closest("[data-open-chat]");
  if (openChatBtn) {
    const teacherName = openChatBtn.dataset.openChat;
    if (document.getElementById("dash-view-messages")) {
      switchDashTab("messages");
      loadChatThread(teacherName, true);
      showToast(`Opened conversation with ${teacherName}`);
    } else {
      try {
        sessionStorage.setItem("elevar-active-chat", teacherName);
      } catch {}
      setPendingToast(`Opened conversation with ${teacherName}`);
      window.location.href = `messages.html?chat=${encodeURIComponent(teacherName)}`;
    }
    return;
  }

  const threadItem = event.target.closest("[data-teacher-thread]");
  if (threadItem) {
    loadChatThread(threadItem.dataset.teacherThread, true);
    return;
  }

  const calDay = event.target.closest(".dash-cal-day");
  if (calDay && !calDay.classList.contains("is-muted")) {
    document.querySelectorAll(".dash-cal-day").forEach(d => d.classList.remove("is-active"));
    calDay.classList.add("is-active");
    showToast(`Schedule updated for ${document.getElementById("cal-month-name").textContent.split(" ")[0]} ${calDay.textContent}`);
    return;
  }

  const lessonCard = event.target.closest(".dash-lesson-card");
  if (lessonCard) {
    switchDashTab("classes");
    return;
  }

  const projectCard = event.target.closest("[data-project]");
  if (projectCard) {
    const proj = projectsData[projectCard.dataset.project];
    if (proj) {
      openModal(
        proj.title,
        `<img class="dash-modal-media" src="${proj.image}" alt="${proj.title}">
         <p style="margin:0;">${proj.summary}</p>
         <div class="dash-modal-meta-grid">
           <div class="dash-modal-meta-box"><small>Course</small><b>${proj.course}</b></div>
           <div class="dash-modal-meta-box"><small>Faculty Mentor</small><b>${proj.mentor}</b></div>
           <div class="dash-modal-meta-box"><small>Completion</small><b>${proj.progress}</b></div>
           <div class="dash-modal-meta-box"><small>Term</small><b>2nd Semester 2025</b></div>
         </div>
         <div class="dash-syllabus-list">
           ${proj.milestones.map((m, i) => `<div class="dash-syllabus-row"><span>Milestone ${i + 1}: ${m}</span><b style="color:var(--accent);">Verified</b></div>`).join("")}
         </div>`,
        `<a class="button button-secondary button-small" href="classes.html">View Related Class</a>
         <button class="button button-small" data-modal-close>Done</button>`
      );
    }
    return;
  }

  const eventBtn = event.target.closest("[data-event-open]");
  if (eventBtn) {
    const ev = eventsData[eventBtn.dataset.eventOpen];
    if (ev) {
      openModal(
        ev.title,
        `<img class="dash-modal-media" src="${ev.image}" alt="${ev.title}">
         <p style="margin:0;">${ev.summary}</p>
         <div class="dash-modal-meta-grid">
           <div class="dash-modal-meta-box"><small>Date &amp; Time</small><b>${ev.date}</b></div>
           <div class="dash-modal-meta-box"><small>Location</small><b>${ev.location}</b></div>
           <div class="dash-modal-meta-box"><small>Host</small><b>${ev.speaker}</b></div>
           <div class="dash-modal-meta-box"><small>Registration</small><b>Open · Free for Students</b></div>
         </div>`,
        `<button class="button button-secondary button-small" data-modal-close>Close</button>
         <button class="button button-small" data-toast="RSVP confirmed! Added '${ev.title}' to your calendar." data-modal-close>Add to Calendar</button>`
      );
    }
    return;
  }

  const enterClassBtn = event.target.closest("[data-enter-class]");
  if (enterClassBtn) {
    const code = enterClassBtn.dataset.enterClass;
    const course = coursesData[code];
    if (course) {
      openModal(
        `${code} · ${course.title}`,
        `<div class="dash-modal-meta-grid">
           <div class="dash-modal-meta-box"><small>Instructor</small><b>${course.instructor}</b></div>
           <div class="dash-modal-meta-box"><small>Room / Location</small><b>${course.room}</b></div>
           <div class="dash-modal-meta-box"><small>Schedule</small><b>${course.schedule}</b></div>
           <div class="dash-modal-meta-box"><small>Next Topic</small><b>${course.nextTopic}</b></div>
         </div>
         <p style="margin:0;">${course.overview}</p>
         <div class="dash-syllabus-list">
           <div class="dash-syllabus-row"><span>Lecture Slides &amp; Notebook</span><button class="link-button" data-toast="Downloaded ${code} lecture slides.">Download PDF</button></div>
           <div class="dash-syllabus-row"><span>Live Stream / Recording Room</span><button class="link-button" data-toast="Connected to ${course.title} classroom stream.">Join Room</button></div>
         </div>`,
        `<button class="button button-secondary button-small" data-open-chat="${course.instructor}">Message Instructor</button>
         <button class="button button-small" data-modal-close>Done</button>`
      );
    }
    return;
  }

  const syllabusBtn = event.target.closest("[data-syllabus]");
  if (syllabusBtn) {
    const code = syllabusBtn.dataset.syllabus;
    const course = coursesData[code];
    if (course) {
      openModal(
        `${code} Syllabus · ${course.title}`,
        `<p style="margin:0;">${course.overview}</p>
         <div class="dash-syllabus-list">
           ${course.modules.map(m => `<div class="dash-syllabus-row"><span>${m}</span></div>`).join("")}
         </div>
         <div class="dash-modal-meta-grid">
           <div class="dash-modal-meta-box"><small>Grading Breakdown</small><b>20% Att · 35% HW · 45% Exams</b></div>
           <div class="dash-modal-meta-box"><small>Progress</small><b>${course.progress}</b></div>
         </div>`,
        `<button class="button button-secondary button-small" data-toast="${code} syllabus PDF downloaded.">Download PDF</button>
         <button class="button button-small" data-modal-close>Close</button>`
      );
    }
    return;
  }

  const gradeRow = event.target.closest("[data-grade-course]");
  if (gradeRow) {
    const code = gradeRow.dataset.gradeCourse;
    const allRows = gradeRecords.all.rows;
    const row = allRows.find(r => r.code === code);
    if (row) {
      openModal(
        `${row.code} · ${row.title}`,
        `<div class="dash-modal-meta-grid">
           <div class="dash-modal-meta-box"><small>Final / Current Grade</small><b>${row.grade}</b></div>
           <div class="dash-modal-meta-box"><small>Instructor</small><b>${row.instructor}</b></div>
           <div class="dash-modal-meta-box"><small>Attendance</small><b>${row.att}</b></div>
           <div class="dash-modal-meta-box"><small>Homework</small><b>${row.hw}</b></div>
           <div class="dash-modal-meta-box"><small>Midterm Score</small><b>${row.mid}</b></div>
           <div class="dash-modal-meta-box"><small>Course Credits</small><b>${row.credits} Credits · ${row.status}</b></div>
         </div>`,
        `<button class="button button-secondary button-small" data-open-chat="${row.instructor}">Message Instructor</button>
         <button class="button button-small" data-modal-close>Close</button>`
      );
    }
    return;
  }

  const sessionCard = event.target.closest("[data-session]");
  if (sessionCard) {
    const s = sessionDetails[sessionCard.dataset.session];
    if (s) {
      openModal(
        `${s.course} · ${s.title}`,
        `<div class="dash-modal-meta-grid">
           <div class="dash-modal-meta-box"><small>Day &amp; Time</small><b>${s.day} · ${s.time}</b></div>
           <div class="dash-modal-meta-box"><small>Location</small><b>${s.room}</b></div>
           <div class="dash-modal-meta-box"><small>Instructor</small><b>${s.instructor}</b></div>
           <div class="dash-modal-meta-box"><small>Focus Topic</small><b>${s.topic}</b></div>
         </div>`,
        `<a class="button button-secondary button-small" href="classes.html">Open Course</a>
         <button class="button button-small" data-open-chat="${s.instructor}">Message Instructor</button>`
      );
    }
    return;
  }

  const classFilter = event.target.closest("[data-class-filter]");
  if (classFilter) {
    const filter = classFilter.dataset.classFilter;
    document.querySelectorAll(".dash-class-card").forEach(card => {
      const show = filter === "all" || card.dataset.status === filter;
      card.classList.toggle("is-hidden", !show);
    });
  }

  const gradesSem = event.target.closest("[data-grades-semester]");
  if (gradesSem) {
    renderGradesSemester(gradesSem.dataset.gradesSemester);
  }

  const schedMode = event.target.closest("[data-schedule-mode]");
  if (schedMode) {
    const mode = schedMode.dataset.scheduleMode;
    document.getElementById("schedule-panel-weekly")?.classList.toggle("is-active", mode === "weekly");
    document.getElementById("schedule-panel-monthly")?.classList.toggle("is-active", mode === "monthly");
    if (mode === "monthly") renderScheduleMonthGrid();
  }

  const filterPill = event.target.closest(".dash-filter-pill");
  if (filterPill) {
    const parent = filterPill.parentElement;
    parent.querySelectorAll(".dash-filter-pill").forEach(p => p.classList.remove("is-active"));
    filterPill.classList.add("is-active");
    return;
  }

  const toastButton = event.target.closest("[data-toast]");
  if (toastButton) {
    if (toastButton.getAttribute("href")?.startsWith("#")) event.preventDefault();
    showToast(toastButton.dataset.toast);
    closePopovers();
    return;
  }

  if (event.target.closest("[data-mobile-menu]")) {
    document.querySelector("[data-mobile-nav]").classList.toggle("is-open");
    return;
  }

  if (event.target.closest("[data-mobile-nav] a")) closeMobileNav();

  if (event.target.closest("[data-fill-demo]")) {
    const role = roles[selectedRole];
    emailInput.value = role.email;
    passwordInput.value = role.password;
    loginError.classList.remove("is-visible");
    showToast(`${role.label} demo credentials filled in.`);
    return;
  }

  if (event.target.closest("[data-forgot]")) {
    showToast("Password recovery instructions have been sent to your school email.");
    return;
  }

  if (event.target.closest("[data-password-toggle]")) {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    const button = event.target.closest("[data-password-toggle]");
    button.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
    button.querySelector("use").setAttribute("href", isPassword ? "#i-eye-off" : "#i-eye");
    return;
  }

  if (event.target.closest("[data-logout]")) {
    if (passwordInput) passwordInput.value = "";
    if (document.getElementById("login-page")) {
      navigate("login");
      showToast("You’ve been signed out.");
    } else {
      setPendingToast("You’ve been signed out.");
      window.location.href = pageRoutes.login;
    }
    return;
  }

  if (event.target.closest("[data-sidebar-toggle]")) {
    document.querySelector("[data-sidebar]").classList.add("is-open");
    document.querySelector("[data-sidebar-overlay]").classList.add("is-visible");
    return;
  }

  if (event.target.closest("[data-sidebar-overlay]")) {
    closeSidebar();
    return;
  }

  if (event.target.closest("#dash-semester-btn")) {
    const menu = document.getElementById("dash-semester-menu");
    const wasOpen = menu.classList.contains("is-open");
    closePopovers();
    menu.classList.toggle("is-open", !wasOpen);
    return;
  }

  const semItem = event.target.closest(".dash-popover-item");
  if (semItem) {
    const semName = semItem.dataset.semester;
    document.getElementById("dash-current-semester").textContent = semName;
    document.querySelectorAll(".dash-popover-item").forEach(i => i.classList.remove("is-selected"));
    semItem.classList.add("is-selected");
    updateSummarySemester(semName);
    closePopovers();
    showToast(`Switched view to ${semName}`);
    return;
  }

  if (!event.target.closest(".dash-dropdown-container")) {
    closePopovers();
  }
});

// Calendar navigation
const prevBtn = document.getElementById("cal-btn-prev");
const nextBtn = document.getElementById("cal-btn-next");
if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    currentMonthIdx = (currentMonthIdx - 1 + calendarMonths.length) % calendarMonths.length;
    renderCalendar(currentMonthIdx);
  });
}
if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    currentMonthIdx = (currentMonthIdx + 1) % calendarMonths.length;
    renderCalendar(currentMonthIdx);
  });
}

// Export Transcript (Grades page)
const exportTranscriptBtn = document.getElementById("export-transcript-btn");
if (exportTranscriptBtn) {
  exportTranscriptBtn.addEventListener("click", () => {
    const role = roles[selectedRole] || roles.admin;
    const saved = getProfileSettings();
    const studentName = saved.name || role.name;
    openModal(
      "Official Academic Transcript Preview",
      `<div class="dash-modal-meta-grid">
         <div class="dash-modal-meta-box"><small>Student Name</small><b>${studentName}</b></div>
         <div class="dash-modal-meta-box"><small>Student ID</small><b>#ST-2025-4891</b></div>
         <div class="dash-modal-meta-box"><small>Cumulative GPA</small><b>3.92 / 4.0 (Dean's List)</b></div>
         <div class="dash-modal-meta-box"><small>Program</small><b>AI &amp; Machine Learning</b></div>
       </div>
       <div class="dash-syllabus-list">
         ${gradeRecords.all.rows.map(r => `<div class="dash-syllabus-row"><span><b>${r.code}</b> · ${r.title}</span><b>${r.grade}</b></div>`).join("")}
       </div>`,
      `<button class="button button-secondary button-small" data-modal-close>Close</button>
       <button class="button button-small" onclick="window.print()">Print / Save PDF</button>`
    );
  });
}

// Sync Calendar (.ics download on Schedule page)
const syncCalBtn = document.getElementById("sync-calendar-btn");
if (syncCalBtn) {
  syncCalBtn.addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Elevar//Student Schedule//EN",
      "BEGIN:VEVENT",
      "SUMMARY:Computer Vision (CS-401)",
      "LOCATION:Lab 3B",
      "DTSTART:20250404T150000",
      "DTEND:20250404T160000",
      "END:VEVENT",
      "BEGIN:VEVENT",
      "SUMMARY:Neural Networks & Deep Learning (CS-480)",
      "LOCATION:AI Lab",
      "DTSTART:20250404T180000",
      "DTEND:20250404T190000",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "elevar-schedule.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded elevar-schedule.ics for calendar sync.");
  });
}

// New Message & Chat Details (Messages page)
const newMsgBtn = document.getElementById("new-message-btn");
if (newMsgBtn) {
  newMsgBtn.addEventListener("click", () => {
    const recipients = Object.keys(chatThreadsData);
    openModal(
      "New Message",
      `<form id="new-msg-modal-form" style="display:flex;flex-direction:column;gap:12px;">
         <div class="dash-modal-field">
           <label for="new-msg-recipient">Recipient</label>
           <select id="new-msg-recipient">${recipients.map(r => `<option value="${r}">${r}</option>`).join("")}</select>
         </div>
         <div class="dash-modal-field">
           <label for="new-msg-text">Message</label>
           <textarea id="new-msg-text" rows="4" placeholder="Write your message..." required></textarea>
         </div>
       </form>`,
      `<button class="button button-secondary button-small" data-modal-close>Cancel</button>
       <button class="button button-small" id="send-new-msg-btn">Send Message</button>`
    );
    const sendBtn = document.getElementById("send-new-msg-btn");
    if (sendBtn) {
      sendBtn.addEventListener("click", () => {
        const peer = document.getElementById("new-msg-recipient").value;
        const text = document.getElementById("new-msg-text").value.trim();
        if (!text) return showToast("Please enter a message first.");
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        if (chatThreadsData[peer]) {
          chatThreadsData[peer].messages.push({ from: "self", text, time: timeStr });
          try { sessionStorage.setItem("elevar-chat-threads", JSON.stringify(chatThreadsData)); } catch {}
        }
        closeModal();
        loadChatThread(peer, true);
        showToast(`Message sent to ${peer}.`);
      });
    }
  });
}

const chatDetailsBtn = document.getElementById("chat-details-btn");
if (chatDetailsBtn) {
  chatDetailsBtn.addEventListener("click", () => {
    const peer = chatThreadsData[activeChatPeer];
    if (!peer) return;
    openModal(
      activeChatPeer,
      `<div class="dash-modal-meta-grid">
         <div class="dash-modal-meta-box"><small>Role / Department</small><b>${peer.role}</b></div>
         <div class="dash-modal-meta-box"><small>Office Hours</small><b>${peer.officeHours || "By appointment"}</b></div>
         <div class="dash-modal-meta-box"><small>Status</small><b>Active now</b></div>
         <div class="dash-modal-meta-box"><small>Messages in Thread</small><b>${peer.messages.length}</b></div>
       </div>`,
      `<button class="button button-small" data-modal-close>Close</button>`
    );
  });
}

// Chat message submission
const chatForm = document.getElementById("dash-chat-form");
if (chatForm) {
  chatForm.addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("dash-chat-input");
    const text = input.value.trim();
    if (!text) return;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

    if (chatThreadsData[activeChatPeer]) {
      chatThreadsData[activeChatPeer].messages.push({ from: "self", text, time: timeStr });
      try {
        sessionStorage.setItem("elevar-chat-threads", JSON.stringify(chatThreadsData));
      } catch {}
    }
    loadChatThread(activeChatPeer, true);
    input.value = "";
  });
}

// Thread search filter
const threadSearch = document.getElementById("thread-search-input");
if (threadSearch) {
  threadSearch.addEventListener("input", event => {
    const q = event.target.value.trim().toLowerCase();
    document.querySelectorAll(".dash-thread-item").forEach(item => {
      item.style.display = item.textContent.toLowerCase().includes(q) ? "flex" : "none";
    });
  });
}

// Settings save button & Change Password modal
const saveSettingsBtn = document.getElementById("save-settings-btn");
if (saveSettingsBtn) {
  saveSettingsBtn.addEventListener("click", () => {
    const name = document.getElementById("settings-name-input")?.value.trim();
    const email = document.getElementById("settings-email-input")?.value.trim();
    const major = document.getElementById("settings-major-input")?.value.trim();
    const prefs = {};
    document.querySelectorAll("[data-pref-toggle]").forEach(cb => {
      prefs[cb.dataset.prefToggle] = cb.checked;
    });
    saveProfileSettings({ name, email, major, prefs });
    renderRole();
    showToast("Your profile & preferences have been saved.");
  });
}

const changePwBtn = document.getElementById("change-password-btn");
if (changePwBtn) {
  changePwBtn.addEventListener("click", () => {
    openModal(
      "Change Workspace Password",
      `<div style="display:flex;flex-direction:column;gap:12px;">
         <div class="dash-modal-field"><label for="pw-cur">Current Password</label><input id="pw-cur" type="password" placeholder="Enter current password"></div>
         <div class="dash-modal-field"><label for="pw-new">New Password</label><input id="pw-new" type="password" placeholder="At least 8 characters"></div>
       </div>`,
      `<button class="button button-secondary button-small" data-modal-close>Cancel</button>
       <button class="button button-small" id="save-pw-btn">Update Password</button>`
    );
    document.getElementById("save-pw-btn")?.addEventListener("click", () => {
      const next = document.getElementById("pw-new")?.value || "";
      if (next.length < 6) return showToast("Password must be at least 6 characters.");
      closeModal();
      showToast("Workspace password updated successfully.");
    });
  });
}

// Role switcher on login
document.querySelectorAll(".role-option").forEach(option => {
  option.addEventListener("click", () => {
    selectedRole = option.dataset.role;
    updateRoleSelection();
    loginError.classList.remove("is-visible");
  });
});

// Login submit
if (loginForm) {
  loginForm.addEventListener("submit", event => {
    event.preventDefault();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const role = roles[selectedRole];

    if (!email || !password) {
      loginError.textContent = "Please enter both your email address and password.";
      loginError.classList.add("is-visible");
      return;
    }

    if (email !== role.email || password !== role.password) {
      loginError.textContent = `These details don’t match the ${role.label.toLowerCase()} demo account. Use “Use demo account” to fill them in.`;
      loginError.classList.add("is-visible");
      return;
    }

    if (document.getElementById("remember").checked) {
      try {
        localStorage.setItem("elevar-remembered-email", email);
      } catch {}
    } else {
      try {
        localStorage.removeItem("elevar-remembered-email");
      } catch {}
    }

    loginError.classList.remove("is-visible");
    try {
      localStorage.setItem("elevar-active-role", selectedRole);
    } catch {}
    if (document.getElementById("dashboard-page")) {
      navigate("dashboard");
      switchDashTab("dashboard");
      showToast(`Welcome back, ${role.firstName}.`);
    } else {
      setPendingToast(`Welcome back, ${role.firstName}.`);
      window.location.href = pageRoutes.dashboard;
    }
  });
}

// Customizer handlers
document.querySelectorAll(".accent-swatch").forEach(swatch => {
  swatch.addEventListener("click", () => setAccent(swatch.dataset.accent));
});
document.querySelectorAll("[data-appearance]").forEach(button => {
  button.addEventListener("click", () => {
    const val = button.dataset.appearance;
    document.body.dataset.appearance = val;
    if (dashboardPage) dashboardPage.dataset.appearance = val;
    document.querySelectorAll("[data-appearance]").forEach(item => item.classList.toggle("is-active", item.dataset.appearance === val));
    saveSettings({ appearance: val });
  });
});
document.querySelectorAll("[data-radius]").forEach(button => {
  button.addEventListener("click", () => {
    document.body.dataset.radius = button.dataset.radius;
    document.querySelectorAll("[data-radius]").forEach(item => item.classList.toggle("is-active", item === button));
    saveSettings({ radius: button.dataset.radius });
  });
});
document.querySelectorAll("[data-density]").forEach(button => {
  button.addEventListener("click", () => {
    document.body.dataset.density = button.dataset.density;
    document.querySelectorAll("[data-density]").forEach(item => item.classList.toggle("is-active", item === button));
    saveSettings({ density: button.dataset.density });
  });
});
const resetBtn = document.querySelector("[data-customizer-reset]");
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    try { localStorage.removeItem("elevar-ui-settings"); } catch {}
    applySettings({});
    showToast("Customization reset to default.");
  });
}

// Escape key
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
    closePopovers();
    closeCustomizer();
    closeSidebar();
    closeMobileNav();
  }
});

// Hash routing support (redirects legacy #page hashes to actual pages)
function handleHashRoute() {
  const hash = window.location.hash.replace("#", "").toLowerCase();
  if (hash === "login" && !document.getElementById("login-page")) {
    window.location.href = pageRoutes.login;
  } else if (hash === "dashboard" && !document.getElementById("dash-view-dashboard")) {
    window.location.href = pageRoutes.dashboard;
  } else if (["classes", "grades", "schedule", "messages", "settings"].includes(hash) && !document.getElementById(`dash-view-${hash}`)) {
    window.location.href = pageRoutes[hash];
  }
}

window.addEventListener("hashchange", handleHashRoute);

// Init
applySettings(getSettings());
updateRoleSelection();
if (dashboardPage) {
  renderRole();
  syncUnreadBadges();
}
try {
  const rememberedEmail = localStorage.getItem("elevar-remembered-email");
  if (rememberedEmail && emailInput) {
    emailInput.value = rememberedEmail;
    document.getElementById("remember").checked = true;
    const matchedRole = Object.keys(roles).find(key => roles[key].email === rememberedEmail);
    if (matchedRole) {
      selectedRole = matchedRole;
      updateRoleSelection();
    }
  }
} catch {}

if (document.getElementById("dash-view-messages")) {
  let initialPeer = "Dr. Alice Roberts";
  try {
    const params = new URLSearchParams(window.location.search);
    const paramPeer = params.get("chat");
    const storedPeer = sessionStorage.getItem("elevar-active-chat");
    if (paramPeer && chatThreadsData[paramPeer]) {
      initialPeer = paramPeer;
    } else if (storedPeer && chatThreadsData[storedPeer]) {
      initialPeer = storedPeer;
    }
    sessionStorage.removeItem("elevar-active-chat");
  } catch {}
  loadChatThread(initialPeer, true);
}

consumePendingToast();
handleHashRoute();
