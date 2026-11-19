(() => {
  const items = [...document.querySelectorAll(".nav-item")];
  const selection = document.getElementById("selection");

  function activate(item) {
    items.forEach((entry) => {
      const selected = entry === item;
      entry.classList.toggle("active", selected);
      const button = entry.querySelector("button");
      if (selected) {
        button.setAttribute("aria-current", "page");
      } else {
        button.removeAttribute("aria-current");
      }
    });
    selection.innerHTML = `Selected: <strong>${item.dataset.label}</strong>`;
  }

  items.forEach((item) => {
    const button = item.querySelector("button");
    button.addEventListener("click", () => activate(item));
  });
})();