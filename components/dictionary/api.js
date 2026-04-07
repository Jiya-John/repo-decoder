// //Function to retrieve definitions for a list of words
// async function getDefinitions(words) {
//   let results = {};

//   for (let w of words) {
//     try {
//       let reqUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${w}`;
//       let result = await fetch(reqUrl);
//       let json = await result.json();

//       if (Array.isArray(json)) {
//         results[w] = json[0].meanings[0].definitions[0].definition;
//       }
//     } catch (err) {
//       //ignore missing words
      
//     }
//   }

//   return results;
// }

async function getDefinitions(words) {
  let results = {};

  for (let w of words) {
    console.log("Fetching definition for:", w);

    try {
      let reqUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${w}`;
      let result = await fetch(reqUrl);

      console.log("Response status for", w, ":", result.status);

      let json = await result.json();

      if (Array.isArray(json)) {
        results[w] = json[0].meanings[0].definitions[0].definition;
      }
    } catch (err) {
      console.log("Error fetching:", w);
    }
  }

  return results;
}


export default {
  getDefinitions
};
