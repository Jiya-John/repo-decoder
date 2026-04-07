//import required modules
import express from "express";
import path from "path";
import "dotenv/config";

import github from "./components/github/api.js";
import dictionary from "./components/dictionary/api.js";

const __dirname = import.meta.dirname;

//set up Express app
const app = express();
const port = process.env.PORT || 8888;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

//setup public folder
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

//PAGE ROUTES
app.get("/", (request, response) => {
  response.render("index", { title: "Repo Decoder" });
});

app.post("/scan", async (request, response) => {
  const owner = request.body.owner;
  const repo = request.body.repo;

  try {
    let readmeText = await github.getReadme(owner, repo);

    //scan technologies from github api.js
    let technologies = github.extractTechnologies(readmeText);

    //extract words
    let words = readmeText
      .replace(/[^a-zA-Z ]/g, " ") //replave non alphabetic characters with space
      .toLowerCase() // convert to lowercase
      .split(/\s+/); // split by space

    //filter common words
    const commonWords = new Set([
      "the","and","is","in","to","for","with","a","an","of","on","this","that",
      "it","as","by","from","be","are","or","at","your","you","we","our"
    ]);

    // get jargon words - creating a set with unique words that has more than 3 chars and in not in commonWords.
    let baseJargon = words.filter(w => w.length > 3 && !commonWords.has(w));
    // merge the technologies into this list so that short tech words also get definitions.
    let jargon = [...new Set([...baseJargon, ...technologies])];

    //get definitions from dictionary api
    let definitions = await dictionary.getDefinitions(jargon);

    response.render("result", {
      title: "Repo Scan Results",
      owner,
      repo,
      readme: readmeText,
      definitions,
      technologies
    });

  } catch (err) {
    response.render("index", {
      title: "Repo Decoder",
      error: "Could not fetch repository. Check owner/repo name."
    });
  }
});

//set up server listening
app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});
