// ================= STORAGE INIT =================
if (!localStorage.getItem("users"))
  localStorage.setItem("users", JSON.stringify([]));

if (!localStorage.getItem("ideas"))
  localStorage.setItem("ideas", JSON.stringify([]));

// ================= GLOBAL CATEGORY VALUE =================
let selectedCategoryValue = "all";

// ================= TOAST =================
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.innerText = msg;
  toast.style.display = "block";
  setTimeout(() => (toast.style.display = "none"), 3000);
}

// ================= SIGNUP =================
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users"));

    users.push({
      name: signupName.value,
      email: signupEmail.value,
      password: signupPassword.value,
    });

    localStorage.setItem("users", JSON.stringify(users));
    showToast("Account created!");
    window.location = "login.html";
  });
}

// ================= LOGIN =================
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users"));
    let user = users.find(
      (u) =>
        u.email === loginEmail.value &&
        u.password === loginPassword.value
    );

    if (user) {
      localStorage.setItem("session", JSON.stringify(user));
      showToast("Login successful!");
      window.location = "index.html";
    } else {
      showToast("Invalid credentials!");
    }
  });
}

// ================= NAVBAR SESSION =================
function updateNavbar() {
  const authLink = document.getElementById("authLink");
  const session = JSON.parse(localStorage.getItem("session"));

  if (!authLink) return;

  if (session) {
    authLink.innerHTML = `<a href="#" id="logoutBtn">Logout</a>`;
    document
      .getElementById("logoutBtn")
      .addEventListener("click", () => {
        localStorage.removeItem("session");
        window.location = "index.html";
      });
  } else {
    authLink.innerHTML = `<a href="login.html">Login</a>`;
  }
}

// ================= PROFILE INFO =================
const profileInfo = document.getElementById("profileInfo");
if (profileInfo) {
  let session = JSON.parse(localStorage.getItem("session"));
  if (session) {
    profileInfo.innerHTML = `
      <p><strong>Name:</strong> ${session.name}</p>
      <p><strong>Email:</strong> ${session.email}</p>
    `;
  }
}

// ================= UPLOAD IDEA =================
const ideaForm = document.getElementById("ideaForm");
if (ideaForm) {
  ideaForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let ideas = JSON.parse(localStorage.getItem("ideas"));

    ideas.push({
      id: Date.now(),
      title: ideaTitle.value,
      category: ideaCategory.value,
      desc: ideaDesc.value,
      goal: Number(ideaGoal.value),
      supports: 0,
      views: 0,
    });

    localStorage.setItem("ideas", JSON.stringify(ideas));
    showToast("🚀 Idea Published!");
    ideaForm.reset();
  });
}

// ================= SCORE ANIMATION =================
function animateCount(element, target) {
  let count = 0;
  const interval = setInterval(() => {
    if (count >= target) {
      clearInterval(interval);
    } else {
      count++;
      element.innerText = "🔥 Score: " + count;
    }
  }, 15);
}

// ================= RENDER IDEAS =================
function renderIdeas() {
  const container = document.getElementById("ideasContainer");
  if (!container) return;

  const searchInput = document.getElementById("searchInput");
  const searchValue = searchInput
    ? searchInput.value.toLowerCase()
    : "";

  const selectedCategory = selectedCategoryValue;

  let ideas = JSON.parse(localStorage.getItem("ideas")) || [];
  container.innerHTML = "";

  const filtered = ideas.filter((idea) => {
    const matchSearch = idea.title
      .toLowerCase()
      .includes(searchValue);

    const matchCategory =
      selectedCategory === "all" ||
      idea.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  if (filtered.length === 0) {
    container.innerHTML = "<p>No matching ideas found.</p>";
    return;
  }

  filtered.forEach((idea) => {
    const score = idea.supports * 5 + idea.views;

    const percent = Math.min(
      (idea.supports * 1000) / idea.goal * 100,
      100
    );

    container.innerHTML += `
      <div class="card">
        <h3>${idea.title}</h3>
        <p>${idea.category}</p>
        <p>${idea.desc}</p>

        <div class="progress-bar">
          <div class="progress" style="width:${percent}%"></div>
        </div>

        <p class="score" data-score="${score}">🔥 Score: 0</p>

        <button onclick="supportIdea(${idea.id})" class="btn">
          Back This Idea
        </button>
      </div>
    `;
  });

  document.querySelectorAll(".score").forEach((el) => {
    animateCount(el, parseInt(el.dataset.score));
  });
}

// ================= SUPPORT =================
function supportIdea(id) {
  let ideas = JSON.parse(localStorage.getItem("ideas"));
  let idea = ideas.find((i) => i.id === id);

  idea.supports++;
  idea.views++;

  localStorage.setItem("ideas", JSON.stringify(ideas));

  showToast("You backed this idea!");

  renderIdeas();
  renderTop();
}

// ================= LEADERBOARD =================
function renderTop() {
  const top = document.getElementById("topIdeas");
  if (!top) return;

  let ideas = JSON.parse(localStorage.getItem("ideas")) || [];

  ideas.sort(
    (a, b) =>
      b.supports * 5 + b.views -
      (a.supports * 5 + a.views)
  );

  top.innerHTML = "";

  ideas.slice(0, 5).forEach((i, index) => {
    const score = i.supports * 5 + i.views;

    top.innerHTML += `
      <div class="card leaderboard-card ${
        index === 0 ? "top-rank" : ""
      }">
        <h4>${index === 0 ? "🏆 " : ""}${i.title}</h4>
        <p>🔥 Score: ${score}</p>
      </div>
    `;
  });

  animateHomeCounters();
}

// ================= HOME COUNTER =================
function animateHomeCounters() {
  const cards = document.querySelectorAll(
    ".leaderboard-card p"
  );

  cards.forEach((el) => {
    const value = parseInt(
      el.innerText.replace(/\D/g, "")
    );
    let count = 0;

    const interval = setInterval(() => {
      if (count >= value) {
        clearInterval(interval);
      } else {
        count++;
        el.innerText = "🔥 Score: " + count;
      }
    }, 15);
  });
}

// ================= CUSTOM DROPDOWN =================
const customSelect =
  document.getElementById("categoryFilter");

if (customSelect) {
  const selected =
    customSelect.querySelector(".select-selected");
  const items =
    customSelect.querySelector(".select-items");

  selected.addEventListener("click", () => {
    items.classList.toggle("select-hide");
  });

  items.querySelectorAll("div").forEach((option) => {
    option.addEventListener("click", () => {
      selected.innerText = option.innerText;
      selectedCategoryValue =
        option.getAttribute("data-value");
      items.classList.add("select-hide");
      renderIdeas();
    });
  });

  document.addEventListener("click", (e) => {
    if (!customSelect.contains(e.target)) {
      items.classList.add("select-hide");
    }
  });
}

// ================= DARK MODE =================
const toggleBtn = document.querySelector(
  ".toggle-mode"
);

if (toggleBtn) {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    localStorage.setItem(
      "theme",
      document.body.classList.contains("light-mode")
        ? "light"
        : "dark"
    );
  });
}

// ================= INIT =================
document.addEventListener(
  "DOMContentLoaded",
  () => {
    updateNavbar();
    renderIdeas();
    renderTop();

    const searchInput =
      document.getElementById("searchInput");

    if (searchInput)
      searchInput.addEventListener(
        "input",
        renderIdeas
      );
  }
);

// ================= PAGE FADE =================
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});