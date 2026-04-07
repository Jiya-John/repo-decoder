const githubBase = "https://api.github.com";

//Function to retrieve README text
async function getReadme(owner, repo) {
  let reqUrl = `${githubBase}/repos/${owner}/${repo}/readme`;

  let result = await fetch(reqUrl, {
    headers: {
      "Accept": "application/vnd.github.v3.raw"
    }
  });

  if (!result.ok) {
    throw new Error("Repo not found");
  }

  return await result.text();
}

//Scan for technologies
function extractTechnologies(text) {
  const techList = [
    "javascript","node","express","react","python","java","docker", "dotnet", "github", "firebase", "MAMP", "phpmyadmin",
    "kubernetes","mongodb","mysql","api","rest","graphql","typescript", "html", "css", "aws", "php", "C", "C++"
  ];

  let found = [];

  techList.forEach(t => {
    if (text.toLowerCase().includes(t)) {
      found.push(t);
    }
  });
  return found;
}

export default {
  getReadme,
  extractTechnologies
};
