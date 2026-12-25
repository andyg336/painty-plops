const DRIVE_THUMB_PREFIX = "https://drive.google.com/thumbnail?id=";
const DRIVE_THUMB_SUFFIX = "&sz=w1000";
const DRIVE_FULL_PREFIX = "https://drive.google.com/uc?export=view&id=";

const voteCounts = {};

const galleryStatus = document.getElementById("gallery-status");
const submissionLink = document.getElementById("submission-link");
submissionLink.href = COMPETITION.submissionUrl;
submissionLink.hidden = COMPETITION.phase !== "submissions";
document.title = `Painty Plops ${COMPETITION.year}`;
document.querySelector("h1").textContent = document.title;
document.getElementById("competition-status").textContent = {
  submissions: "Submit your entry using the form below. Voting will open later.",
  voting: "Voting is open! Expand an entry to see its photos, then cast your vote.",
  results: "Voting is now closed. Thanks to everyone who took part!",
}[COMPETITION.phase];

loadEntries();

async function loadEntries() {
  try {
    if (COMPETITION.phase === "voting" && !COMPETITION.votingUrlPrefix) {
      throw new Error("Set votingUrlPrefix in config.js before opening voting.");
    }
    const response = await fetch(COMPETITION.entriesUrl);
    if (!response.ok) throw new Error(`Entries request failed: ${response.status}`);
    const entries = await response.json();
    if (COMPETITION.phase === "results") {
      if (!COMPETITION.resultsCsvUrl) throw new Error("Set resultsCsvUrl in config.js before showing results.");
      const results = await fetch(COMPETITION.resultsCsvUrl);
      if (!results.ok) throw new Error(`Results request failed: ${results.status}`);
      parseResultsCSV(await results.text());
    }
    renderEntries(entries);
    galleryStatus.textContent = entries.length ? "" : "No entries to show yet. Check back soon!";
  } catch (err) {
    console.error("Failed to load data:", err);
    galleryStatus.textContent = "Unable to load the gallery. Please try again later.";
  }
}

function parseResultsCSV(csvText) {
  const rows = csvText.trim().split("\n").map(r => r.split(","));
  processResults(rows);
}

function processResults(rows) {
  const headers = rows[0];
  const data = rows.slice(1);

  data.forEach(row => {
    if(row[0] == "Timestamp") return;
    const entryId = (row[2] || "").trim().replace(/^Entry /, "");
    if (!entryId) return;

    voteCounts[entryId] = (voteCounts[entryId] || 0) + 1;
  });
}

function renderEntries(entries) {
  const container = document.getElementById("entries");

  entries.forEach(entry => {
    const entryDiv = document.createElement("div");
    entryDiv.className = "entry";

    const title = document.createElement("h2");
    title.textContent = "Entry " + entry.id;
    entryDiv.appendChild(title);

    const imageRow = document.createElement("div");
    imageRow.className = "images";
    // Shuffle images per entry
    const shuffledImages = [...entry.images];
    let previewElement;
    // Shuffle isn't actually the best, disable for now
    // shuffle(shuffledImages);

    if (entry.preview) {
      // Gif Preview
      previewElement = createGifWithPreview(shuffledImages[0] || entry.preview, entry.preview, "300px");

    } else if (shuffledImages.length) {
      // IMAGE PREVIEW
      previewElement = document.createElement("img");
      previewElement.src = DRIVE_THUMB_PREFIX + shuffledImages[0] + DRIVE_THUMB_SUFFIX;
    } else {
      previewElement = document.createElement("p");
      previewElement.textContent = "Photos coming soon.";
    }

    previewElement.loading = "lazy";
    previewElement.className = "main-thumbnail";
    previewElement.style.cursor = "pointer";
    previewElement.style.maxWidth = "300px";
    previewElement.style.maxHeight = "300px";
    previewElement.style.margin = "5px";
    imageRow.appendChild(previewElement);

    // Hidden container for the rest of the images
    const hiddenContainer = document.createElement("div");
    hiddenContainer.className = "hidden-images";

    // Populate hidden images
    shuffledImages.slice(0).forEach(id => {
      const link = document.createElement("a");
      link.href = DRIVE_FULL_PREFIX + id;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      const img = document.createElement("img");
      img.src = DRIVE_THUMB_PREFIX + id + DRIVE_THUMB_SUFFIX;
      img.loading = "lazy";
      img.style.maxWidth = "500px";
      img.style.maxHeight = "500px";
      img.style.margin = "5px";

      link.appendChild(img);
      hiddenContainer.appendChild(link);
    });

    imageRow.appendChild(hiddenContainer);

    // Keep one entry expanded, while allowing the current preview to close.
    previewElement.addEventListener("click", () => {
      const openPreview = container.querySelector(".hidden-images.show");
      if (openPreview && openPreview !== hiddenContainer) {
        openPreview.classList.remove("show");
      }
      hiddenContainer.classList.toggle("show");
    });

    entryDiv.appendChild(imageRow);
    container.appendChild(entryDiv);

    if (entry.video) {
      const videoLink = document.createElement("a");
      videoLink.href = `https://drive.google.com/file/d/${entry.video}/view`;
      videoLink.target = "_blank";
      videoLink.rel = "noopener noreferrer";
      videoLink.textContent = "Watch video";
      entryDiv.appendChild(videoLink);
    }
    if (COMPETITION.phase === "voting") {
      const voteButton = document.createElement("a");
      voteButton.href = COMPETITION.votingUrlPrefix + encodeURIComponent("Entry " + entry.id);
      voteButton.target = "_blank";
      voteButton.rel = "noopener noreferrer";
      voteButton.textContent = "Vote!";
      voteButton.className = "vote-button";
      entryDiv.appendChild(voteButton);
    }
    if (COMPETITION.phase === "results") {
      const resultsString = document.createElement("p");
      const voteCount = voteCounts[entry.id] || 0;
      resultsString.textContent = `${getNiceName(entry.name)}, ${voteCount} Votes`;
      entryDiv.appendChild(resultsString);
    }
  });
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function createGifWithPreview(previewSrc, gifSrc, maxWidth = "300px") {
  const img = document.createElement("img");
  img.src = DRIVE_THUMB_PREFIX + previewSrc + DRIVE_THUMB_SUFFIX;
  img.style.maxWidth = maxWidth;
  img.style.cursor = "pointer";
  img.style.transition = "opacity 0.3s";
  img.style.opacity = "1";

  const gif = new Image();
  gif.src = DRIVE_THUMB_PREFIX + gifSrc + DRIVE_THUMB_SUFFIX;

  gif.onload = () => {
    img.style.opacity = "0";
    setTimeout(() => {
      img.src = DRIVE_THUMB_PREFIX + gifSrc + DRIVE_THUMB_SUFFIX;
      img.style.opacity = "1";
    }, 200);
  };

  return img;
}

function getNiceName(name){
  const niceName = name.split(/\.?(?=[A-Z])/).join(' ');
  return niceName;
}
