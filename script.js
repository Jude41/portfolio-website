const titles = ["full-stack developer", "thoughtful problem solver", "curious builder"];
const titleElement = document.querySelector("#typed-title");
let titleIndex = 0;
let characterIndex = titles[0].length;
let deleting = false;

function typeTitle() {
  const currentTitle = titles[titleIndex];
  if (deleting) {
    characterIndex -= 1;
    titleElement.textContent = currentTitle.slice(0, characterIndex);
  } else {
    characterIndex += 1;
    titleElement.textContent = currentTitle.slice(0, characterIndex);
  }

  let delay = deleting ? 38 : 72;
  if (!deleting && characterIndex === currentTitle.length) {
    deleting = true;
    delay = 1700;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    titleIndex = (titleIndex + 1) % titles.length;
    delay = 300;
  }
  window.setTimeout(typeTitle, delay);
}

window.setTimeout(typeTitle, 1900);

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !isOpen);
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("is-open");
  });
});

const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") document.body.classList.add("dark-mode");
themeToggle.setAttribute("aria-label", document.body.classList.contains("dark-mode") ? "Switch to light mode" : "Switch to dark mode");
themeToggle.addEventListener("click", () => {
  const darkMode = document.body.classList.toggle("dark-mode");
  localStorage.setItem("portfolio-theme", darkMode ? "dark" : "light");
  themeToggle.setAttribute("aria-label", darkMode ? "Switch to light mode" : "Switch to dark mode");
  document.querySelector('meta[name="theme-color"]').content = darkMode ? "#18221c" : "#f7f7f2";
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll(".filter-button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".project-card").forEach((project) => {
      project.classList.toggle("is-hidden", filter !== "all" && project.dataset.category !== filter);
    });
  });
});

const resumeText = `JORDAN LEE
Full-stack Developer
Portland, Oregon | judeidemudia@gmail.com

PROFILE
Product-minded software developer with 5+ years of experience creating useful, accessible web products. Enjoys turning complex ideas into clear, human-centered experiences.

EXPERIENCE
Senior Software Engineer | Brightside Studio | 2023–Present
Lead frontend architecture, mentor engineers, and partner with product teams to bring ideas from prototype to production.

Full-stack Developer | Goodwell Digital | 2021–2023
Built products for education and climate tech teams. Improved core web vitals by 38% and introduced a shared component library.

Developer & Design Intern | Northstar Labs | 2020–2021
Contributed to small-business tools across design and engineering.

EDUCATION
B.S. Computer Science | Oregon State University | 2016–2020

SKILLS
JavaScript, TypeScript, React, Next.js, Node.js, Python, PostgreSQL, MongoDB, AWS, Docker, accessibility, API design`;

document.querySelector("#download-cv").addEventListener("click", () => {
  const file = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const download = document.createElement("a");
  download.href = url;
  download.download = "Jordan-Lee-Resume.txt";
  document.body.append(download);
  download.click();
  download.remove();
  URL.revokeObjectURL(url);
});

const articles = {
  1: {
    category: "DESIGN THINKING · 6 MIN READ",
    title: "Simple is a feature, not a shortcut.",
    paragraphs: [
      "The most useful things often look obvious in hindsight. That feeling of ease is not an accident; it comes from asking better questions, removing the things that get in the way, and caring about the details that help people find their footing.",
      "Simplicity does not mean doing less work. It means doing the work to understand what matters, then making that important thing easier to reach. Sometimes that takes more prototypes, more listening, and a few uncomfortable conversations about what not to build.",
      "I try to keep one question close throughout a project: what is the smallest, clearest way to make this genuinely useful? It is a good starting point, even when the answer turns out to be complicated."
    ]
  },
  2: {
    category: "ACCESSIBILITY · 8 MIN READ",
    title: "Making accessibility part of how we build.",
    paragraphs: [
      "Accessibility works best when it is part of the first conversation, not a final checklist. Early choices about structure, contrast, keyboard interactions, and content shape the whole experience.",
      "That can be as practical as testing a new flow with a keyboard before it ships, using semantic HTML instead of recreating controls, or asking whose needs have not made it into the room yet.",
      "No single audit makes a product accessible to everyone. But small, deliberate habits across a team make the next decision better — and make the web a little more welcoming."
    ]
  },
  3: {
    category: "ENGINEERING · 5 MIN READ",
    title: "A few thoughts on giving better code reviews.",
    paragraphs: [
      "A good review helps a teammate move forward. It starts with curiosity: what is this change trying to do, what constraints shaped it, and what feedback would make the next version better?",
      "I try to separate must-fix issues from preferences, explain the reason behind a suggestion, and call out the clever bits too. A review is an opportunity to share context, not just point at lines.",
      "The best teams make reviews feel like collaboration rather than a gate. That takes practice, clear expectations, and a little generosity on all sides."
    ]
  }
};

const articleDialog = document.querySelector("#article-dialog");
document.querySelectorAll(".article-card").forEach((card) => {
  card.addEventListener("click", () => {
    const article = articles[card.dataset.article];
    document.querySelector("#dialog-category").textContent = article.category;
    document.querySelector("#dialog-title").textContent = article.title;
    document.querySelector("#dialog-content").replaceChildren(...article.paragraphs.map((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      return paragraph;
    }));
    articleDialog.showModal();
  });
});
document.querySelector(".dialog-close").addEventListener("click", () => articleDialog.close());
articleDialog.addEventListener("click", (event) => {
  if (event.target === articleDialog) articleDialog.close();
});

const contactForm = document.querySelector("#contact-form");
const contactSubmitButton = contactForm.querySelector('button[type="submit"]');
const contactSubmitLabel = contactSubmitButton.querySelector(".submit-label");
const contactFormStatus = document.querySelector("#form-status");

contactForm.addEventListener("submit", async (event) => {
  if (window.location.protocol === "file:") {
    contactFormStatus.textContent = "Sending through FormSubmit…";
    return;
  }

  event.preventDefault();
  if (!contactForm.reportValidity() || contactSubmitButton.disabled) return;

  contactSubmitButton.disabled = true;
  contactSubmitButton.setAttribute("aria-busy", "true");
  contactSubmitLabel.textContent = "Sending…";
  contactFormStatus.textContent = "Sending your message…";

  try {
    const response = await fetch("https://formsubmit.co/ajax/judeidemudia@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(Object.fromEntries(new FormData(contactForm)))
    });
    const result = await response.json();
    if (!response.ok || String(result.success).toLowerCase() !== "true") {
      throw new Error(result.message || `Form service returned ${response.status}`);
    }

    contactFormStatus.textContent = "Thanks—your message was sent. I’ll be in touch soon.";
    contactForm.reset();
  } catch (error) {
    console.error("Could not send the contact form:", error);
    contactFormStatus.textContent = `Your message could not be sent (${error.message}). Check that FormSubmit is activated, then try again or email judeidemudia@gmail.com directly.`;
  } finally {
    contactSubmitButton.disabled = false;
    contactSubmitButton.removeAttribute("aria-busy");
    contactSubmitLabel.textContent = "Send me a note";
  }
});

async function loadGitHubRepos() {
  const username = document.body.dataset.githubUser;
  if (!username || username === "YOUR_GITHUB_USERNAME") return;
  const status = document.querySelector("#github-status");
  const repoContainer = document.querySelector("#github-repos");
  status.textContent = "Loading selected public repositories…";
  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=3`);
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const repos = await response.json();
    repoContainer.replaceChildren(...repos.slice(0, 3).map((repo) => {
      const link = document.createElement("a");
      link.className = "github-repo";
      link.href = repo.html_url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = `${repo.name}${repo.language ? ` · ${repo.language}` : ""}`;
      return link;
    }));
    status.textContent = repos.length ? "Recently updated public repositories." : "No public repositories to show just yet.";
  } catch (error) {
    status.textContent = "GitHub repositories are unavailable right now. You can still explore my profile.";
    console.error("Could not load GitHub repositories:", error);
  }
}
loadGitHubRepos();

document.querySelector("#year").textContent = new Date().getFullYear();
