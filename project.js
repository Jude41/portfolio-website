const projects = {
  fieldnotes: {
    type: "FULL-STACK PRODUCT · 2025",
    title: "Fieldnotes",
    summary: "A calmer way to find your next favorite trail, share the good ones, and keep a little record of where you’ve been.",
    art: "project-image-green",
    challenge: "Trail information was scattered across outdated lists and noisy forums. People wanted trusted local recommendations, but finding the right route for their time, ability, and interests took too much effort.",
    solution: "I worked with a small product team to design and build a searchable trail guide with community notes at its center. Clear filters, thoughtful defaults, and an uncluttered map help people find a route quickly, while saved lists make it easy to plan the next outing.",
    features: ["Search and filter trails by distance, difficulty, and location", "Save routes to personal collections and share them with friends", "Add community notes about conditions and accessibility", "Responsive, keyboard-friendly trail detail pages"],
    outcome: "The project reminded me that useful discovery tools are as much about trust as they are about search. Investing in readable trail details and a simple contribution flow made the whole experience feel more welcoming.",
    role: "Product design & full-stack development",
    year: "2025",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Mapbox"],
    live: "https://example.com/fieldnotes",
    repo: "https://github.com/YOUR_GITHUB_USERNAME/fieldnotes"
  },
  goodthings: {
    type: "PRODUCT DESIGN · 2024",
    title: "Goodthings",
    summary: "A friendly personal finance dashboard that makes progress feel tangible, not intimidating.",
    art: "project-image-yellow",
    challenge: "The team wanted to help people build a clearer picture of their everyday finances without the intimidating tone and complexity common in budgeting tools.",
    solution: "I shaped a dashboard around small, understandable signals: spending trends, savings goals, and helpful prompts. I paired the interface with a simple Node API and a MongoDB data model that keeps account data organized.",
    features: ["At-a-glance spending and savings overview", "Personal goals with progress tracking", "Thoughtful empty states and clear data visualization", "Responsive layouts for desktop and mobile"],
    outcome: "Starting with interviews helped the team replace assumptions with the questions people actually had. The result uses plain language and approachable visuals to make financial progress easier to understand.",
    role: "Product design & frontend engineering",
    year: "2024",
    tech: ["React", "Node.js", "MongoDB", "Figma"],
    live: "https://example.com/goodthings",
    repo: "https://github.com/YOUR_GITHUB_USERNAME/goodthings"
  },
  "common-ground": {
    type: "WEB DESIGN · 2024",
    title: "Common Ground",
    summary: "A warm, welcoming home for discovering neighborhood events and meeting your people.",
    art: "project-image-lilac",
    challenge: "A neighborhood group had built a vibrant offline community, but residents had no easy way to discover events or know whether a gathering was for them.",
    solution: "I designed and developed a lightweight events website with accessible event details, straightforward categories, and a simple publishing workflow that organizers could manage themselves.",
    features: ["Browse community events by date and interest", "Readable, accessible event listings", "Mobile-first design for finding events on the go", "Simple content editing for volunteer organizers"],
    outcome: "Working with volunteer organizers reinforced the importance of building for the people who will maintain a product, not just the people who visit it. A simpler publishing flow made the site more sustainable.",
    role: "Design & frontend development",
    year: "2024",
    tech: ["Astro", "Tailwind CSS", "Figma"],
    live: "https://example.com/common-ground",
    repo: "https://github.com/YOUR_GITHUB_USERNAME/common-ground"
  },
  "studio-notes": {
    type: "FULL-STACK PRODUCT · 2023",
    title: "Studio Notes",
    summary: "A beautifully simple space for saving ideas, connecting dots, and making sense of it all.",
    art: "project-image-blue",
    challenge: "Notes were spread between documents, browser bookmarks, and scraps of paper. Existing apps felt too heavy for a quick idea or too limited when it was time to connect thoughts.",
    solution: "I built a small, fast workspace focused on effortless capture and lightweight organization. A straightforward API and relational data model support search, collections, and favorites without adding friction to the everyday workflow.",
    features: ["Create and edit notes with lightweight formatting", "Organize notes into collections and favorites", "Search titles and note content", "Keyboard-accessible navigation and responsive layout"],
    outcome: "The most important feature turned out to be speed, not an expansive editor. Keeping the core workflow lean made Studio Notes a tool people could reach for without thinking.",
    role: "Full-stack development",
    year: "2023",
    tech: ["React", "Express", "PostgreSQL", "CSS"],
    live: "https://example.com/studio-notes",
    repo: "https://github.com/YOUR_GITHUB_USERNAME/studio-notes"
  }
};

const project = projects[new URLSearchParams(window.location.search).get("id")] || projects.fieldnotes;
if (localStorage.getItem("portfolio-theme") === "dark") document.body.classList.add("dark-mode");
document.title = `${project.title} — Jordan Lee`;
document.querySelector('meta[name="description"]').content = project.summary;
document.querySelector("#project-kicker").textContent = project.type;
document.querySelector("#project-title").textContent = project.title;
document.querySelector("#project-summary").textContent = project.summary;
document.querySelector("#project-art").className = `project-detail-art ${project.art}`;
document.querySelector("#project-art").innerHTML = `<span class="project-art-mark">✳</span><span>${project.title}</span>`;
document.querySelector("#project-challenge").textContent = project.challenge;
document.querySelector("#project-solution").textContent = project.solution;
document.querySelector("#project-outcome").textContent = project.outcome;
document.querySelector("#project-role").textContent = project.role;
document.querySelector("#project-year").textContent = project.year;
document.querySelector("#project-features").replaceChildren(...project.features.map((feature) => {
  const item = document.createElement("li");
  item.textContent = feature;
  return item;
}));
document.querySelector("#project-tech").replaceChildren(...project.tech.map((technology) => {
  const tag = document.createElement("span");
  tag.textContent = technology;
  return tag;
}));
document.querySelector("#project-live").href = project.live;
document.querySelector("#project-repo").href = project.repo;
document.querySelector("#year").textContent = new Date().getFullYear();
