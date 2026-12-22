const data = {
  "2026": [
    {
      title: "星の王子さま",
      note: "まだ読んでない。",
      cover: "images/img_cf4d5d9e5d5cb8362d71132cc34b1229540596.avif",
      colorClass: "book--prince",
    },
    { title: "本B", note: "感想B", colorClass: "book--sky" },
    { title: "本C", note: "感想C", colorClass: "book--rose" },
  ],
  "2025": [
    { title: "本D", note: "感想D", colorClass: "book--sage" },
  ],
};

const app = document.getElementById("app");
const popup = document.getElementById("popup");

for (const [year, books] of Object.entries(data)) {
  const h2 = document.createElement("h2");
  h2.textContent = year;
  app.appendChild(h2);

  const shelf = document.createElement("div");
  shelf.className = "shelf";

  for (const book of books) {
    const el = document.createElement("div");
    el.className = "book";
    el.textContent = book.title;

    if (book.colorClass) {
    el.classList.add(book.colorClass);
}

    el.onmousemove = (e) => {
      const coverHtml = book.cover
        ? `<img class="popup-cover" src="${book.cover}" alt="${book.title}の表紙" />`
        : "";

      popup.innerHTML = `
        <div class="popup-inner">
          ${coverHtml}
          <div class="popup-text">
            <strong>${book.title}</strong><br>${book.note}
          </div>
        </div>
      `;
      popup.style.display = "block";

      const rect = popup.getBoundingClientRect();
      const left = Math.min(e.clientX + 12, window.innerWidth - rect.width - 8);
      const top = Math.min(e.clientY + 12, window.innerHeight - rect.height - 8);

      popup.style.left = `${Math.max(8, left)}px`;
      popup.style.top = `${Math.max(8, top)}px`;
    };

    el.onmouseleave = () => {
      popup.style.display = "none";
    };

    shelf.appendChild(el);
  }

  app.appendChild(shelf);
}