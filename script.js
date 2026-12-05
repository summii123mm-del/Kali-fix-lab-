
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".guide-card");
const resultCount = document.getElementById("resultCount");

// Search installation and troubleshooting sections
searchInput.addEventListener("input", function () {
  const query = this.value.toLowerCase().trim();
  let visible = 0;

  cards.forEach(card => {
    const content = (
      card.innerText + " " +
      (card.dataset.search || "")
    ).toLowerCase();

    const matched = content.includes(query);

    card.classList.toggle("hidden", !matched);

    if (matched) visible++;
  });

  resultCount.textContent =
    visible + " of " + cards.length + " sections found";
});

// Copy the nearest command block above each button
document.querySelectorAll(".copy-btn").forEach(button => {
  button.addEventListener("click", async function () {
    const previousText = this.innerText;
    let element = this.previousElementSibling;

    while (element && element.tagName !== "PRE") {
      element = element.previousElementSibling;
    }

    if (!element) {
      this.innerText = "No command found";
      setTimeout(() => {
        this.innerText = previousText;
      }, 1500);
      return;
    }

    const command = element.innerText;

    try {
      await navigator.clipboard.writeText(command);
      this.innerText = "Copied!";
    } catch (error) {
      const temporary = document.createElement("textarea");
      temporary.value = command;
      document.body.appendChild(temporary);
      temporary.select();

      try {
        document.execCommand("copy");
        this.innerText = "Copied!";
      } catch (copyError) {
        this.innerText = "Copy failed";
      }

      temporary.remove();
    }

    setTimeout(() => {
      this.innerText = previousText;
    }, 1800);
  });
});

// Show initial section count
resultCount.textContent =
  cards.length + " guide sections available";
