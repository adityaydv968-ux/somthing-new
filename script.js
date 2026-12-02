// 1. Hide placeholder automatically if us.mp4 loads successfully
const video = document.getElementById('ourVideo');
const placeholder = document.getElementById('videoPlaceholder');

video.addEventListener('loadeddata', () => {
  placeholder.style.display = 'none';
});

// 2. Smooth Scroll Reveal
const reveals = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;
  reveals.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 80) {
      el.classList.add('active');
    }
  });
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Trigger on initial load

// 3. Playful Dodging "Make me wait" Button
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const btnGroup = document.getElementById('btnGroup');
const successMsg = document.getElementById('successMsg');

const dodgePhrases = [
  "Are you sure?",
  "Nice try 😄",
  "Not an option!",
  "Wrong button ✨",
  "Too slow!"
];
let phraseIndex = 0;

function moveButton() {
  const x = Math.floor(Math.random() * 160) - 80;
  const y = Math.floor(Math.random() * 100) - 50;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  noBtn.textContent = dodgePhrases[phraseIndex % dodgePhrases.length];
  phraseIndex++;
}

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveButton();
});

// 4. Show celebration state when she clicks Yes
yesBtn.addEventListener('click', () => {
  btnGroup.style.display = 'none';
  successMsg.style.display = 'block';
  launchHearts();

  const phoneNumber = '919717553216'; // Replace with your number: 91 + 10 digits
  const message = encodeURIComponent("Hey Aditya, I saw the page — let's meet soon ✨");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  setTimeout(() => {
    window.open(whatsappUrl, '_blank');
  }, 900);
});
function launchHearts() {
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement('div');
    heart.textContent = ['✨', '💖', '💫', '🌸'][Math.floor(Math.random() * 4)];
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.fontSize = Math.random() * 16 + 16 + 'px';
    heart.style.pointerEvents = 'none';
    heart.style.transition = `transform ${Math.random() * 2 + 2}s ease-out, opacity 2.5s ease`;
    document.body.appendChild(heart);

    requestAnimationFrame(() => {
      heart.style.transform = `translateY(-110vh) rotate(${Math.random() * 360}deg)`;
      heart.style.opacity = '0';
    });

    setTimeout(() => heart.remove(), 4000);
  }
}