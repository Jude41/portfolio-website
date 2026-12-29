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

const resumeText = `JUDE PRAISE
Software Developer
Kano, Nigeria | judeidemudia@gmail.com | https://github.com/Jude41

PROFILE
Software developer building web products and exploring application, AI, mobile, and cloud projects. Public work and repository details: https://github.com/Jude41

PROJECT AREAS
E-commerce, fintech, AI tools, mobile applications, VPN products, and cloud infrastructure.

TECHNOLOGIES SEEN IN PUBLIC REPOSITORIES
JavaScript, TypeScript, React Native, Expo, Next.js, Node.js, PostgreSQL, and Fastify.

PRIVATE PROJECT
foodie_app — source and details shared on request.`;

document.querySelector("#download-cv").addEventListener("click", () => {
  const file = new Blob([resumeText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const download = document.createElement("a");
  download.href = url;
  download.download = "Jude-Praise-Profile.txt";
  document.body.append(download);
  download.click();
  download.remove();
  URL.revokeObjectURL(url);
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

const projects = [{
  name: "foodie_app",
  description: "Private project; further details are available on request.",
  private: true
}, {
  name: "MenoraSMS",
  description: "View the repository for source code and project details.",
  repositoryUrl: "https://github.com/Jude41/MenoraSMS"
}, {
  name: "Yandutse School Portal",
  description: "View the repository for source code and project details.",
  repositoryUrl: "https://github.com/Jude41/yandutse-school-portal"
}];
const projectColors = ["green", "yellow", "lilac", "blue"];
const projectGrid = document.querySelector("#project-grid");

function createProjectCard(project, index) {
  const isPrivate = Boolean(project.private);
  const card = document.createElement("article");
  card.className = "project-card reveal is-visible";

  const artwork = document.createElement(isPrivate ? "div" : "a");
  artwork.className = `project-image project-repo-art project-image-${projectColors[index % projectColors.length]}`;
  if (!isPrivate) {
    artwork.href = project.repositoryUrl;
    artwork.target = "_blank";
    artwork.rel = "noreferrer";
    artwork.setAttribute("aria-label", `Open the ${project.name} GitHub repository`);
  }

  const label = document.createElement("span");
  label.className = "project-repo-label";
  label.textContent = isPrivate ? "PRIVATE PROJECT" : "GITHUB REPOSITORY";
  const name = document.createElement("strong");
  name.textContent = project.name;
  const action = document.createElement("span");
  action.className = "project-repo-action";
  action.textContent = isPrivate ? "Details available on request" : "Open repository ↗";
  artwork.append(label, name, action);

  const info = document.createElement("div");
  info.className = "project-info";
  const heading = document.createElement("div");
  const type = document.createElement("span");
  type.className = "project-type";
  type.textContent = isPrivate ? "PRIVATE PROJECT" : "REPOSITORY";
  const title = document.createElement("h3");
  title.textContent = project.name;
  heading.append(type, title);

  const links = document.createElement("div");
  links.className = "project-links";
  if (isPrivate) {
    const contactLink = document.createElement("a");
    contactLink.className = "project-details-link";
    contactLink.href = "mailto:judeidemudia@gmail.com?subject=Question%20about%20foodie_app";
    contactLink.textContent = "Ask about this project ↗";
    links.append(contactLink);
  } else {
    const repoLink = document.createElement("a");
    repoLink.className = "project-details-link";
    repoLink.href = project.repositoryUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noreferrer";
    repoLink.textContent = "View repository ↗";
    links.append(repoLink);
  }
  info.append(heading, links);

  const description = document.createElement("p");
  description.className = "project-description";
  description.textContent = project.description || "Open the repository to explore its code and documentation.";

  const tags = document.createElement("div");
  tags.className = "tag-list";
  if (isPrivate) {
    const visibility = document.createElement("span");
    visibility.textContent = "Details on request";
    tags.append(visibility);
  }

  card.append(artwork, info, description);
  if (tags.childElementCount) card.append(tags);
  return card;
}

projectGrid.replaceChildren(...projects.map(createProjectCard));

document.querySelector("#year").textContent = new Date().getFullYear();
