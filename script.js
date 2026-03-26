const envelope = document.getElementById("envelope");
const hint = document.getElementById("hint");
const fade = document.getElementById("fade");
const envelopeScreen = document.getElementById("envelope-screen");
const letterScreen = document.getElementById("letter-screen");

let isOpen = false;

function startPetals() {
  const petalsContainer = document.getElementById('petals-container');

  function createPetal() {
    const petal = document.createElement('div');
    petal.classList.add('petal');

    petal.style.left = Math.random() * window.innerWidth + 'px';
    const size = 10 + Math.random() * 20;
    petal.style.width = size + 'px';
    petal.style.height = size + 'px';
    petal.style.animationDuration = 3 + Math.random() * 5 + 's';

    petalsContainer.appendChild(petal);

    petal.addEventListener('animationend', () => {
      petal.remove();
    });
  }

  setInterval(createPetal, 200); // generate petals every 0.2s
}

const flowersContainer = document.getElementById('flowers-container');

function startFlowers() {
  function spawnFlower() {
    const flower = document.createElement('div');
    flower.classList.add('flower');

    // Random side
    const side = Math.random() < 0.5 ? 'left' : 'right';
    flower.style[side] = Math.random() * 10 + 'px';
    flower.style.top = Math.random() * (window.innerHeight - 50) + 'px';

    // Random size
    const size = 40 + Math.random() * 40; // 40-80px
    flower.style.width = size + 'px';
    flower.style.height = size + 'px';

    // Random flip and rotation
    const flip = Math.random() < 0.5 ? 1 : -1; // horizontal flip
    const rotation = Math.random() * 30 - 15; // -15° to +15°
    flower.style.transform = `translateY(0) scale(0.5) scaleX(${flip}) rotate(${rotation}deg)`;
    flower.style.opacity = 0;

    flowersContainer.appendChild(flower);

    // Trigger bounce in on next frame
    requestAnimationFrame(() => {
      flower.style.opacity = 1;
      flower.style.transform = `translateY(0) scale(1) scaleX(${flip}) rotate(${rotation}deg)`;
    });

    // Stay 2.5s, then fade out
    setTimeout(() => {
      flower.style.opacity = 0;
      flower.style.transform = `translateY(0) scale(0.5) scaleX(${flip}) rotate(${rotation}deg)`;
      setTimeout(() => flower.remove(), 500);
    }, 2500);
  }

  // Spawn flowers every 700ms
  setInterval(spawnFlower, 700);
}

const music = document.getElementById('bg-music');

// Try to play music
music.volume = 0.5; // set desired volume
music.play().catch(e => console.log("Music play blocked:", e));

envelope.addEventListener("click", () => {
  // Step 1: Bounce the envelope
  envelope.classList.add("open-animation");

  // Step 2: Swap envelope image mid-bounce
  setTimeout(() => {
    envelope.src = "open.png";
  }, 150);

  // Step 3: Delay fade to black until bounce completes
  setTimeout(() => {
    fade.style.opacity = 1; // start fade in

    // Step 4: Wait for fade to fully cover screen
    setTimeout(() => {
      envelopeScreen.style.display = "none";   // hide envelope
      letterScreen.style.display = "flex";     // show letter

      fade.style.opacity = 0;                  // fade back out

      // Step 5: Start typing animation after fade out starts
      setTimeout(typeText, 500);

    // ✅ Start petals here (only in Part 2)
      startPetals();
    // ✅ Start flowers here (only in Part 2)
      startFlowers();
    // 7️⃣ Start music only now
      const music = document.getElementById('bg-music');
      music.volume = 0.5;
      music.play().catch(e => console.log("Music play blocked:", e));
    }, 1000); // fade duration (matches CSS transition)
  }, 1500); // wait for bounce animation to finish
});

const text = "Happy Monthsary Rai!❤️\n\nJust wanted to remind you how special you are to me. You make my days brighter and my heart lighter without even trying. I’m really grateful to have you in my life—always.\n\nI just want to take a moment to tell you how truly thankful I am for you. Having you in my life is something I never take for granted, because you’ve brought so much happiness, comfort, and meaning into my world. Every moment we share, whether it’s something big or just the simplest conversation, means so much to me.\n\nI really hope our dreams come true—not just the ones we have as individuals, but the ones we slowly build together. I imagine a future where we keep growing side by side, supporting each other through everything, and turning our plans into reality. I hope we get to build that kind of life together, one filled with love, understanding, and shared goals. The idea of creating a future with you is something that makes me genuinely excited and hopeful.\n\nI also hope you stay. Stay through the happy moments that make us smile and laugh, and even through the hard days when things aren’t easy. Stay when life gets confusing or overwhelming, and when we’re still figuring things out. I hope you choose to stay not because things are perfect, but because what we have is real and worth holding on to.\n\nYou mean so much to me, more than I can fully put into words. I’m thankful for your presence, for your patience, for your kindness, and for the way you make me feel safe and understood. You’ve become such an important part of my life, and I truly appreciate everything about you, even the little things you might not notice.\n\nNo matter where life takes us, I’ll always be grateful that I met you and that I get to experience this kind of connection with you. But deep in my heart, I’m hoping that it’s you and me in the end—still choosing each other, still dreaming together, and still building a future side by side. \n\nI love you to the Moon and Back My Crybaby:)\n\nNever in my life have I been more sure\n(Balisong by Rico Blanco)\n\n1 Corinthians 13:7\nLove bears all things, believes all things, hopes all things, endures all things.";

const typingElement = document.getElementById("typing-text");

let index = 0;

function typeText() {
  if (index < text.length) {
    typingElement.innerHTML += text.charAt(index) === "\n" ? "<br>" : text.charAt(index);
    index++;
    setTimeout(typeText, 60); // speed (lower = faster)
  }
}
