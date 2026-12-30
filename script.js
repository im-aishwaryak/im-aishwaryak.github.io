const phrases = [
  "an Engineer. ",
  "a Researcher. ",
  "a whimsical stem girlie :) ",
  "a DIY Kid @ <3 ",
];

document.addEventListener("DOMContentLoaded", () => {
  const dynamicText = document.querySelector(".dynamic-text");
  const menuButton = document.getElementById('menu-icon');
  const dropdownMenu = document.querySelector('.vertical-nav');

  // Handle menu toggle
  if (menuButton && dropdownMenu) {
    menuButton.addEventListener('click', () => {
      dropdownMenu.classList.toggle('show');
    });
  }

  // Typing effect logic
  if (dynamicText) {
    let currentPhraseIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentPhrase = phrases[currentPhraseIndex];
      dynamicText.textContent = "a";

      if (!isDeleting) {
        dynamicText.textContent += currentPhrase.slice(1, currentCharIndex++);
      } else {
        dynamicText.textContent += currentPhrase.slice(1, currentCharIndex--);
      }

      let delay = isDeleting ? 100 : 200;

      if (!isDeleting && currentCharIndex === currentPhrase.length) {
        isDeleting = true;
        delay = 1000;
      } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
        delay = 500;
      }

      setTimeout(typeEffect, delay);
    }

    typeEffect();
  }

  // "Currently Listening" logic
  function currentlyListening() {
    const artists = Object.keys(songsByArtist);
    let randomArtist, randomSong;

    do {
      randomArtist = artists[Math.floor(Math.random() * artists.length)];
      randomSong = songsByArtist[randomArtist][Math.floor(Math.random() * songsByArtist[randomArtist].length)];
    } while (!randomSong);

    const currentlyListeningElement = document.getElementById("currentlyListening");
    if (currentlyListeningElement) {
      currentlyListeningElement.innerHTML = 
        `Currently vibing to <b>${randomSong}</b> by <b>${randomArtist}</b>`;
    }
  }

  currentlyListening();
  setInterval(currentlyListening, 45000); // Update every 45 seconds
});

