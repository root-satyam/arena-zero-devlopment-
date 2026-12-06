// ARENA ZERO mini-bot chatter: small rotating conversation, no backend required.
const conversations = [
  [
    "Yo! Is the arena ready? 🔥",
    "Almost! I'm charging up! ⚡",
    "Save me a spot. 😎"
  ],
  [
    "I call the first match!",
    "Only if I get the cool map. 🤖",
    "Deal. See you in game!"
  ],
  [
    "Weapons checked. ✅",
    "Boosters at 100%!",
    "Let's make some noise! 💥"
  ],
  [
    "Anybody seen my energy cell?",
    "It's literally on your head 😂",
    "…I knew that."
  ],
  [
    "Tiny bot. BIG energy.",
    "That's our whole brand.",
    "ARENA ZERO, let's go! 🚀"
  ]
];

const bubbles = [
  document.querySelector("#bubble-red"),
  document.querySelector("#bubble-yellow"),
  document.querySelector("#bubble-cyan")
];
const bots = [...document.querySelectorAll(".bot")];
let conversationIndex = 0;
let lineIndex = 0;

function showLine(index) {
  bubbles.forEach((bubble, i) => {
    bubble.classList.toggle("show", i === index);
    if (i === index) {
      bubble.textContent = conversations[conversationIndex][index];
    }
  });
  bots.forEach((bot, i) => bot.classList.toggle("speaking", i === index));
}

function nextMessage() {
  lineIndex = (lineIndex + 1) % 3;
  if (lineIndex === 0) conversationIndex = (conversationIndex + 1) % conversations.length;
  showLine(lineIndex);
}

showLine(0);
window.setInterval(nextMessage, 2450);

// Tiny pointer parallax for the background; disabled on touch/reduced-motion devices.
const page = document.querySelector(".page");
const bg = document.querySelector(".bg");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  page.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 7;
    const y = (event.clientY / window.innerHeight - 0.5) * 5;
    bg.style.transform = `scale(1.055) translate3d(${x}px, ${y}px, 0)`;
  });
  page.addEventListener("pointerleave", () => {
    bg.style.transform = "";
  });
}
