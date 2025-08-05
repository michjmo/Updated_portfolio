// githubProjects.js
const username = "your-github-username"; // <-- Replace with your GitHub username
const repoCount = 3; // Number of repos to display
const container = document.getElementById("project-container");

async function loadProjects() {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos`);
    const repos = await response.json();
    const recent = repos.slice(0, repoCount);

    container.innerHTML = recent.map(repo => `
      <div class="project glass-card">
        <h3>${repo.name}</h3>
        <p>${repo.description || "No description available."}</p>
        <a href="${repo.html_url}" class="btn-glow" target="_blank">View</a>
      </div>
    `).join('');
  } catch (error) {
    container.innerHTML = "<p>Unable to load projects right now.</p>";
    console.error("GitHub API error:", error);
  }
}

loadProjects();
