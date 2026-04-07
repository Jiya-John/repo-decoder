## Repo Decoder

Repo Decoder is a Node.js + Express application that analyzes a GitHub repository’s README file and highlights useful information with their meanings for beginners. It extracts technologies, identifies jargon, and shows definitions through hover‑tooltips.

**Features**
- Fetches README content from any public GitHub repo
- Detects technologies
- Extracts uncommon or technical words
- Shows definitions using a tooltip on hover

**How It Works**
- Enter a GitHub username and repository name
- The app retrieves the README using the GitHub API
- The text is processed
- Technologies and jargon words are identified
- Hovering over a jargon word shows its definition using Dictionary API

**Tech Stack**
- Node.js
- Express
- Pug
- CSS
- GitHub API
- Dictionary API
