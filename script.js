document.addEventListener("DOMContentLoaded", () => {

  // Elements
  const giftOverlay = document.getElementById("gift-overlay");
  const giftBox = document.getElementById("gift-box");
  const mainContent = document.getElementById("main-content");
  const particlesContainer = document.getElementById("particles");

  // 1. Particle Generation for Background Sparkles
  function createParticles() {
    const particleCount = window.innerWidth < 768 ? 25 : 50;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.classList.add("particle");

      // Random sizes, positions, animations
      const size = Math.random() * 6 + 2; // 2px to 8px
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}vw`;
      particle.style.animationDelay = `${Math.random() * 8}s`;
      particle.style.animationDuration = `${Math.random() * 5 + 6}s`; // 6s to 11s

      // Random gold colors
      const opacity = Math.random() * 0.4 + 0.1;
      particle.style.opacity = opacity;

      particlesContainer.appendChild(particle);
    }
  }
  createParticles();



  // 3. Gift Opening Interaction
  giftBox.addEventListener("click", () => {
    // Add rapid shake class
    giftBox.style.animation = "shake-fast 0.2s infinite";

    // Confetti burst from gift
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });

    // Animate lid off
    const lid = document.querySelector(".gift-lid");
    lid.style.transform = "translateY(-50px) rotate(-15deg)";
    lid.style.opacity = "0";

    // Transition overlay
    setTimeout(() => {
      giftOverlay.classList.add("fade-out");
      mainContent.classList.remove("main-content-hidden");
      mainContent.classList.add("main-content-visible");


      // Massive welcome confetti
      setTimeout(() => {
        const duration = 2.5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

        function randomInRange(min, max) {
          return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function () {
          const timeLeft = animationEnd - Date.now();

          if (timeLeft <= 0) {
            return clearInterval(interval);
          }

          const particleCount = 50 * (timeLeft / duration);
          // since particles fall down, start a bit higher than random
          confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
          confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
      }, 500);

    }, 850);
  });

  // 4. Interactive Cake Candle Blowing
  const flames = document.querySelectorAll(".flame");
  let blownCount = 0;
  const successMsg = document.getElementById("cake-success-msg");

  flames.forEach((flame, index) => {
    const parentCandle = flame.parentElement;

    parentCandle.addEventListener("click", () => {
      if (!flame.classList.contains("blown-out")) {
        flame.classList.add("blown-out");
        blownCount++;

        // Single candle pop sound/confetti
        const rect = parentCandle.getBoundingClientRect();
        const x = (rect.left + rect.width / 2) / window.innerWidth;
        const y = rect.top / window.innerHeight;

        confetti({
          particleCount: 15,
          spread: 40,
          origin: { x, y }
        });

        // Check if all are blown out
        if (blownCount === flames.length) {
          celebrateCakeBlow();
        }
      }
    });
  });

  function celebrateCakeBlow() {
    // Show success card with delay
    setTimeout(() => {
      successMsg.classList.remove("d-none");
      successMsg.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 600);

    // Big confetti blast from corners
    const end = Date.now() + (3 * 1000);

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }

  // 5. Wish Wall
  const wishesGrid = document.getElementById("wishes-grid");

  // Your wish
  const defaultWishes = [
    {
      id: 1,
      author: "🌸From your well wisher",
      message: "happy 21st birthday maaa , epovum happy ya iru... namba pesikrathu mattum tha illa but namba bond epovum apdiye tha irukum nu unakee therium . Happy ya iru un future oda anni oda epovum :)..take care maa . Once again \"Many more Happy returns of the day\"...!",
      color: "purple",
      date: "16 June 2026"
    }
  ];

  // Render a wish card
  function renderWish(wish) {
    const card = document.createElement("div");
    card.classList.add("wish-card", `note-${wish.color}`);

    const rot = (Math.random() * 8 - 4).toFixed(1);
    card.style.transform = `rotate(${rot}deg)`;

    card.innerHTML = `
      <div class="wish-card-msg">"${wish.message}"</div>
      <div class="wish-card-footer">
        <span class="wish-card-author">${wish.author}</span>
        <span class="wish-card-date">${wish.date}</span>
      </div>
    `;

    wishesGrid.appendChild(card);
  }

  // Display wishes
  function displayWishes() {
    wishesGrid.innerHTML = "";
    defaultWishes.forEach(renderWish);
  }

  // Initial display
  displayWishes();
});
