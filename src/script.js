
const slides = [
  {
    emoji: "✨",
    eyebrow: "Your story",
    title: "2026 was a Great year.",
    description: "A year of growth, unexpected adventures and beautiful memories.",
    image: "images/cpt.jpeg"
  },

  {
    emoji: "📸",
    eyebrow: "Favorite memories",
    title: "Moments worth keeping.",
    description: "Some memories deserve a permanent place in your heart.",
    images: [
      "images/hike-buddies.jpeg",
      "images/board.jpeg",
      "images/bowling.jpeg"
    ]
  },

  {
    emoji: "🚀",
    eyebrow: "Personal growth",
    title: "Look how far you've come...",
    description: "New opportunities, big lessons and countless chances to grow.",
    image: "images/solo.jpeg"
  },

  {
    emoji: "🌍",
    eyebrow: "Adventures",
    title: "The world was waiting.",
    description: "New places, new experiences and unforgettable adventures.",
    images: [
      "images/table-mountain.jpeg",
      "images/above-clouds.jpeg",
      "images/cpt.jpeg"
    ]
  },

  {
    emoji: "💜",
    eyebrow: "The people",
    title: "Better together.",
    description: "Friends, family and people who made this year special.",
    image: "images/nwu-friends.jpeg"
  },

  {
    emoji: "🏆",
    eyebrow: "Biggest achievement",
    title: "I actually did it!",
    description: "I turned plans into progress and challenges into lessons.",
    image: 
      "images/GRAD.jpeg"
    
  },

  {
    emoji: "🌟",
    eyebrow: "The finale",
    title: "Here's to what's next.",
    description: "Thank you, 2026. More courage, more memories and bigger dreams in 2027. ❤️"
  }
];

// =====================================
// SLIDE ENGINE
// =====================================

let currentSlide = 0;

const content = document.getElementById("content");
const progress = document.getElementById("progress");
const counter = document.getElementById("counter");

// Build progress bars
slides.forEach((_, index) => {
  const bar = document.createElement("span");
  bar.addEventListener("click", () => showSlide(index));
  progress.appendChild(bar);
});

function showSlide(index) {
  currentSlide = Math.max(0, Math.min(index, slides.length - 1));

  const slide = slides[currentSlide];

  let photoHTML = "";

  if (slide.image) {
    photoHTML = `
      <img class="hero-photo"
           src="${slide.image}"
           alt="Year in review memory"
           loading="lazy">
    `;
  }

  if (slide.images) {
    photoHTML = `
      <div class="photo-grid">
        ${slide.images.map((photo, i) => `
          <img src="${photo}"
               alt="Memory ${i + 1}"
               loading="lazy">
        `).join("")}
      </div>
    `;
  }

  content.innerHTML = `
    <div class="emoji">${slide.emoji}</div>
    <p class="eyebrow">${slide.eyebrow}</p>
    <h1>${slide.title}</h1>
    ${slide.stat ? `<div class="stat">${slide.stat}</div>` : ""}
    ${photoHTML}
    <p class="description">${slide.description}</p>
  `;

  [...progress.children].forEach((bar, i) => {
    bar.classList.toggle("active", i <= currentSlide);
  });

  counter.textContent = `${currentSlide + 1} / ${slides.length}`;

  document.getElementById("prev").disabled = currentSlide === 0;
  document.getElementById("next").disabled =
    currentSlide === slides.length - 1;
}

document.getElementById("next").addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

document.getElementById("prev").addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") showSlide(currentSlide + 1);
  if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
});

// Sharing
document.getElementById("share").addEventListener("click", async () => {
  try {
    if (navigator.share) {
      await navigator.share({
        title: "My 2026 Year in Review",
        text: "Check out my memories!",
        url: 'https://2026rewind.netlify.app/'
      });
    } else {
      await navigator.clipboard.writeText('https://2026rewind.netlify.app/');
      alert("Link copied!");
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      alert("Unable to share. Copy the page URL instead.");
    }
  }
});

showSlide(0);
