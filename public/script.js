document.addEventListener("mouseover", (e) => {
  if (e.target.classList.contains("word")) {
    const tooltip = document.createElement("div");
    tooltip.className = "tooltip";
    tooltip.innerText = e.target.dataset.definition;
    document.body.appendChild(tooltip);

    const rect = e.target.getBoundingClientRect();
    tooltip.style.left = rect.left + "px";
    tooltip.style.top = rect.bottom + "px";

    e.target.addEventListener("mouseout", () => tooltip.remove(), { once: true });
  }
});
