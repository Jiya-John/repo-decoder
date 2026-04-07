//listen for mouseover events on words and show tooltip with definition
document.addEventListener("mouseover", (e) => {

  //check if hovered element has class "word"
  if (e.target.classList.contains("word")) {
    //create tooltip element
    const tooltip = document.createElement("div");
    tooltip.className = "tooltip"; // for styling
    //set the text to definition 
    tooltip.innerText = e.target.dataset.definition;
    //make tooltip visible
    document.body.appendChild(tooltip);

    //positioning tooltip below the word
    const rect = e.target.getBoundingClientRect();
    tooltip.style.left = rect.left + "px";
    tooltip.style.top = rect.bottom + "px";

    //remove the tooltip when mouse leaves the word
    e.target.addEventListener("mouseout", () => tooltip.remove(), { once: true });
  }
});
