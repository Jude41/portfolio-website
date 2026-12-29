const owner = "Jude41";
const repoName = new URLSearchParams(window.location.search).get("repo");
const projectTitle = document.querySelector("#project-title");
const projectSummary = document.querySelector("#project-summary");
const projectArt = document.querySelector("#project-art");
const projectContent = document.querySelector(".project-detail-grid");

function showUnavailable(message) {
  document.title = `Repository unavailable — Jude Praise`;
  projectTitle.textContent = "Repository unavailable";
  projectSummary.textContent = message;
  projectArt.hidden = true;
  projectContent.hidden = true;
}

async function loadRepository() {
  if (!repoName || !/^[\w.-]+$/.test(repoName)) {
    showUnavailable("Choose a public repository from the portfolio to view its details.");
    return;
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${owner}/${encodeURIComponent(repoName)}`);
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const repo = await response.json();

    document.title = `${repo.name} — Jude Praise`;
    document.querySelector('meta[name="description"]').content = repo.description || `${repo.name} repository by Jude Praise.`;
    document.querySelector("#project-kicker").textContent = "PUBLIC GITHUB REPOSITORY";
    projectTitle.textContent = repo.name;
    projectSummary.textContent = repo.description || "This repository does not have a public description yet.";
    projectArt.className = "project-detail-art project-image-green";
    const mark = document.createElement("span");
    mark.className = "project-art-mark";
    mark.textContent = "✳";
    projectArt.replaceChildren(mark, document.createTextNode(repo.name));

    document.querySelector("#project-challenge").textContent = `${repo.full_name} is a public repository owned by Jude Praise.`;
    document.querySelector("#project-solution").textContent = repo.description || "No project summary has been published in the repository metadata.";
    document.querySelector("#project-outcome").textContent = "Review the source code and README for implementation details, setup instructions, and project progress.";
    document.querySelector("#project-role").textContent = repo.full_name;
    document.querySelector("#project-year").textContent = new Date(repo.created_at).getFullYear();

    const facts = [
      `Primary language: ${repo.language || "Not specified"}`,
      `Default branch: ${repo.default_branch}`,
      `Last updated: ${new Date(repo.pushed_at).toLocaleDateString()}`
    ];
    if (repo.license && repo.license.name) facts.push(`License: ${repo.license.name}`);
    document.querySelector("#project-features").replaceChildren(...facts.map((fact) => {
      const item = document.createElement("li");
      item.textContent = fact;
      return item;
    }));

    const technologies = [repo.language, ...(repo.topics || [])].filter(Boolean);
    document.querySelector("#project-tech").replaceChildren(...[...new Set(technologies)].map((technology) => {
      const tag = document.createElement("span");
      tag.textContent = technology;
      return tag;
    }));

    const liveLink = document.querySelector("#project-live");
    if (repo.homepage) {
      liveLink.href = repo.homepage;
      liveLink.hidden = false;
    } else {
      liveLink.hidden = true;
    }
    document.querySelector("#project-repo").href = repo.html_url;
  } catch (error) {
    console.error("Could not load the GitHub repository:", error);
    showUnavailable("GitHub repository details could not be loaded. The repository may be unavailable or the API may be temporarily rate-limited.");
  }
}

if (localStorage.getItem("portfolio-theme") === "dark") document.body.classList.add("dark-mode");
document.querySelector("#year").textContent = new Date().getFullYear();
loadRepository();
