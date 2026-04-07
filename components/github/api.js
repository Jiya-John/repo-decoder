const githubBase = "https://api.github.com";

//Function to retrieve README text. Owner and repo names passed as parameters.
async function getReadme(owner, repo) {
  let reqUrl = `${githubBase}/repos/${owner}/${repo}/readme`;

  let result = await fetch(reqUrl, {
    headers: {
      "Accept": "application/vnd.github.v3.raw",
      "Authorization": process.env.GITHUB_TOKEN ? `token ${process.env.GITHUB_TOKEN}` : ""
    }
  });

  if (!result.ok) {
    throw new Error("Repo not found");
  }

  return await result.text();
}

// function to extract technologies from text
function extractTechnologies(text) {
  const techList = [
    "javascript","node","express","react","python","java","docker", "dotnet", "github", "firebase", "MAMP", "phpmyadmin",
    "kubernetes","mongodb","mysql","api","graphql","typescript", "html", "css", "aws", "php", "C", "C++", "sql"
  ];

  let found = [];

  techList.forEach(t => {
    // make the tech name safe for regex and match it as a whole word (case‑insensitive)
    const escapedT = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escapedT}\\b`, 'i');
    if (regex.test(text)) {
      found.push(t);
    }
  });
  return found;
}

export default {
  getReadme,
  extractTechnologies
};
