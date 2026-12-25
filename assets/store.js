const key = "blackdress-favorites-v1";
let saved = {};
try {
  saved = JSON.parse(localStorage.getItem(key)) || {};
} catch {}
function syncFavorites() {
  const panel = document.querySelector("#saved-items");
  panel.replaceChildren();
  for (const [url, title] of Object.entries(saved)) {
    if (!/^\/(?:[a-z-]+\/)?products\/[\w%-]+$/i.test(url)) continue;
    const link = document.createElement("a");
    link.href = url;
    link.textContent = title;
    panel.append(link);
  }
  if (!panel.childElementCount)
    panel.textContent = "Save a fragrance with the heart on its photo.";
  for (const button of document.querySelectorAll("[data-save]")) {
    const active = !!saved[button.dataset.save];
    button.setAttribute("aria-pressed", String(active));
    button.textContent = button.classList.contains("heart")
      ? active
        ? "♥"
        : "♡"
      : active
        ? "Remove from favorites"
        : "Save to favorites";
  }
}
function photo(url, alt) {
  const img = document.querySelector("#main-photo");
  if (!img || !url) return;
  img.removeAttribute("srcset");
  img.alt = alt || "";
  img.src = url;
}
document.addEventListener("click", (event) => {
  const el = event.target.closest("button,a");
  if (!el) return;
  if (el.matches("[data-close],dialog a,[data-open]"))
    document.querySelector("dialog[open]")?.close();
  if (el.dataset.open) document.getElementById(el.dataset.open).showModal();
  if (el.dataset.photo) photo(el.dataset.photo, el.dataset.alt);
  const url = el.dataset.save;
  if (url) {
    if (saved[url]) delete saved[url];
    else saved[url] = el.dataset.title;
    try {
      localStorage.setItem(key, JSON.stringify(saved));
    } catch {}
    syncFavorites();
  }
});
document.querySelector("#variant")?.addEventListener("change", (event) => {
  const option = event.target.selectedOptions[0];
  const add = document.querySelector("#add");
  add.disabled = option.dataset.available !== "true";
  add.textContent = add.disabled ? "Sold out" : "Add to bag";
  document.querySelector("#price").textContent = option.dataset.price;
  const description = document.querySelector("#format-description");
  if (description) {
    description.textContent = option.dataset.format === "wax square"
      ? description.dataset.squareCopy
      : description.dataset.tinCopy;
  }
  photo(option.dataset.image, option.dataset.alt);
  const url = new URL(location.href);
  url.searchParams.set("variant", option.value);
  history.replaceState(null, "", url);
});
syncFavorites();
