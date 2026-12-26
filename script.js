// Personalize these values before sharing your birthday page.
const CONFIG = {
  password: "240626",       // Exactly 6 digits
  name: "",                 // Extra text shown after the heading; empty = nothing
  date: "05-01-2003"
};

const screens = {
  password: document.getElementById("passwordScreen"),
  greeting: document.getElementById("greetingScreen"),
  gifts: document.getElementById("giftsScreen"),
  message: document.getElementById("messageScreen"),
  flower: document.getElementById("flowerScreen")
};
const dots = [...document.querySelectorAll("#passwordDots span")];
const hint = document.getElementById("passwordHint");
let enteredPassword = "";

function showScreen(screenName) {
  Object.values(screens).forEach(screen => screen.classList.remove("active"));
  screens[screenName].classList.add("active");
}
function updateDots() {
  dots.forEach((dot, index) => {
    dot.textContent = index < enteredPassword.length ? "•" : "";
  });
}
function submitPassword() {
  if (enteredPassword === CONFIG.password) {
    document.getElementById("birthdayName").textContent = CONFIG.name;
    document.getElementById("birthdayDate").textContent = CONFIG.date;
    hint.textContent = "";
    showScreen("greeting");
  } else {
    hint.textContent = "Incorrect password. Try again ♡";
    enteredPassword = "";
    updateDots();
  }
}
function pressKey(key) {
  if (key === "clear") {
    enteredPassword = "";
  } else if (key === "enter") {
    if (enteredPassword.length === 6) submitPassword();
    else hint.textContent = "Please enter all 6 digits.";
  } else if (enteredPassword.length < 6) {
    enteredPassword += key;
    if (enteredPassword.length === 6) submitPassword();
  }
  updateDots();
}

document.getElementById("keypad").addEventListener("click", event => {
  const button = event.target.closest("button[data-key]");
  if (button) pressKey(button.dataset.key);
});
document.addEventListener("keydown", event => {
  if (!screens.password.classList.contains("active")) return;
  if (/^[0-9]$/.test(event.key)) dialDigit(event.key);
  if (event.key === "Backspace") { cancelDial(); pressKey("clear"); }
  if (event.key === "Enter") pressKey("enter");
});

document.getElementById("openGifts").addEventListener("click", () => showScreen("gifts"));
document.getElementById("backToGreeting").addEventListener("click", () => showScreen("greeting"));

const giftContent = {
  cake: {
    emoji: "🍰",
    title: "A sweet treat for you!",
    message: "ຂໍໃຫ້ວັນເກີດປີນີ້ຂອງເພິ່ນເຕັມໄປດ້ວຍສຽງຫົວແລະຮອຍຍີ້ມ."
  },
  flower: {
    emoji: "💐",
    title: "Flowers for you",
    message: "ຮູບຖ່າຍທີ່ມີຄວາມສຸກແລະຄວາມຊົງຈຳຂອງເຮົາ."
  },
  message: {
    emoji: "💌",
    title: "A little message",
    message: " Happy Birthday ♡"
  }
};
const modal = document.getElementById("giftModal");
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.querySelectorAll(".gift-choice").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.gift === "cake") {
      openCakeScene();
      return;
    }
    if (button.dataset.gift === "flower") {
      openFlowerPage();
      return;
    }
    if (button.dataset.gift === "message") {
      openMessagePage();
      return;
    }
    const gift = giftContent[button.dataset.gift];
    document.getElementById("modalEmoji").textContent = gift.emoji;
    document.getElementById("modalTitle").textContent = gift.title;
    document.getElementById("modalMessage").textContent = gift.message;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});
document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("modalOk").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

// Cake celebration: letter balloons drop in above the number cake.
const BALLOON_WORDS = ["HAPPY", "BIRTHDAY", "MY LOVE"];
const cakeScene = document.getElementById("cakeScene");
const letterBalloons = document.getElementById("letterBalloons");
let balloonIndex = 0;
BALLOON_WORDS.forEach(line => {
  const row = document.createElement("div");
  row.className = "balloon-row";
  line.split(" ").forEach(word => {
    const group = document.createElement("div");
    group.className = "balloon-word";
    [...word].forEach(letter => {
      const balloon = document.createElement("span");
      balloon.className = "letter-balloon";
      balloon.style.setProperty("--delay", `${balloonIndex * .09}s`);
      balloon.style.setProperty("--tilt", `${balloonIndex % 2 ? 5 : -5}deg`);
      const body = document.createElement("b");
      body.textContent = letter;
      balloon.appendChild(body);
      group.appendChild(balloon);
      balloonIndex++;
    });
    row.appendChild(group);
  });
  letterBalloons.appendChild(row);
});

const confettiTones = ["#f48fb1", "#b79ae8", "#e8c270", "#ffffff", "#dc3b55"];
for (let index = 0; index < 45; index++) {
  const piece = document.createElement("span");
  piece.style.left = `${Math.random() * 100}%`;
  piece.style.background = confettiTones[index % confettiTones.length];
  piece.style.animationDuration = `${4 + Math.random() * 4}s`;
  piece.style.animationDelay = `${-Math.random() * 8}s`;
  document.getElementById("cakeConfetti").appendChild(piece);
}

// Candles: blow both out together, or light them again.
const blowButton = document.getElementById("blowCandles");
const partyCake = document.querySelector(".party-cake");
function setCandles(blownOut) {
  cakeScene.classList.toggle("blown", blownOut);
  blowButton.textContent = blownOut ? "ຈູດທຽນອີກຄັ້ງ \u{1F56F}\uFE0F" : "ອະຖິທານ ແລະ ເປົ່າທຽນ \u{1F32C}\uFE0F";
  document.getElementById("cakeSceneMessage").textContent = blownOut
    ? "Yay! ຂໍໃຫ້ຄຳອວຍພອນ \u2728 ທຸກຄຳຂໍຂອງເພິ່ນໄດ້ຕາມທີ່ຫວັງແລະປະສົບຜົນສຳເລັດ."
    : giftContent.cake.message;
}
blowButton.addEventListener("click", () => setCandles(!cakeScene.classList.contains("blown")));
partyCake.addEventListener("click", () => setCandles(true));

function openCakeScene() {
  setCandles(false);
  cakeScene.classList.add("open");
  cakeScene.setAttribute("aria-hidden", "false");
  cakeScene.scrollTop = 0;
  document.getElementById("closeCakeScene").focus();
}
function closeCakeScene() {
  cakeScene.classList.remove("open");
  cakeScene.setAttribute("aria-hidden", "true");
}
document.getElementById("closeCakeScene").addEventListener("click", closeCakeScene);
document.getElementById("cakeSceneOk").addEventListener("click", closeCakeScene);
document.addEventListener("keydown", event => { if (event.key === "Escape") closeCakeScene(); });

// Sparkles and particles around the gift and balloon decorations.
const decorationTones = ["#ffffff", "#ffe6a3", "#ffc2d8", "#dccbff"];
function addDecorationEffect(container, className, count, minSize, maxSize) {
  for (let index = 0; index < count; index++) {
    const effect = document.createElement("span");
    const size = minSize + Math.random() * (maxSize - minSize);
    // Spread evenly around the artwork so the effects do not bunch together.
    const angle = (index + Math.random() * .6) / count * Math.PI * 2;
    effect.className = className;
    effect.style.width = effect.style.height = `${size}px`;
    effect.style.left = `${46 + Math.cos(angle) * 48}%`;
    effect.style.top = `${46 + Math.sin(angle) * 48}%`;
    effect.style.setProperty("--tone", decorationTones[index % decorationTones.length]);
    effect.style.setProperty("--duration", `${2 + Math.random() * 2.5}s`);
    effect.style.setProperty("--delay", `${-Math.random() * 4}s`);
    container.appendChild(effect);
  }
}
document.querySelectorAll(".corner-decoration").forEach(decoration => {
  addDecorationEffect(decoration, "deco-sparkle", 8, 9, 20);
  addDecorationEffect(decoration, "deco-particle", 10, 3, 6);
});
document.querySelectorAll(".gift-art").forEach(art => {
  addDecorationEffect(art, "deco-sparkle", 7, 8, 17);
  addDecorationEffect(art, "deco-particle", 6, 3, 5);
});

// ===== Flower photo gallery =====
// Photos saved with the website: put files in "photos" and fill in src, e.g. "photos/flower-1.jpg".
// The first one is the large photo in the middle.
const FLOWER_PHOTOS = [
  { src: "photos/TM-15.JPG", caption: "" }, { src: "photos/TM-7.JPG", caption: "" }, { src: "photos/TM-6.JPG", caption: "" },
  { src: "photos/TM-11.JPG", caption: "" }, { src: "photos/TM-9.JPG", caption: "" }, { src: "photos/TM-10.JPG", caption: "" },
  { src: "photos/TM-12.JPG", caption: "" }, { src: "photos/TM-14.JPG", caption: "" }, { src: "photos/TM-16.JPG", caption: "" }
];
const FLOWER_STORE = "flowerGallery.";
const flowerGrid = document.getElementById("flowerGrid");
const flowerFile = document.getElementById("flowerFile");
const flowerNotice = document.getElementById("flowerNotice");
const flowerLightbox = document.getElementById("flowerLightbox");
const flowerCards = [];
let flowerUploadTarget = 0;
let flowerCurrent = 0;

// Photos and captions chosen in the page are remembered in this browser only.
function readSaved(key) {
  try { return localStorage.getItem(FLOWER_STORE + key); } catch { return null; }
}
function saveValue(key, value) {
  try { localStorage.setItem(FLOWER_STORE + key, value); return true; } catch { return false; }
}

const cameraIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4"/></svg>';

FLOWER_PHOTOS.forEach((photo, index) => {
  const item = document.createElement("figure");
  item.className = index === 0 ? "snap snap-main" : "snap";
  item.style.setProperty("--order", index);
  item.innerHTML = `
    <div class="snap-card">
      <button class="snap-photo" type="button">
        <img alt="" hidden>
        <span class="snap-empty">${cameraIcon}<b>Add photo</b></span>
      </button>
      <button class="snap-change" type="button" aria-label="Change photo ${index + 1}" hidden>${cameraIcon}</button>
      <input class="snap-caption" type="text" maxlength="40" placeholder="Add Text" aria-label="Caption for photo ${index + 1}">
    </div>`;
  const image = item.querySelector("img");
  const caption = item.querySelector(".snap-caption");
  const card = {
    image, caption,
    empty: item.querySelector(".snap-empty"),
    open: item.querySelector(".snap-photo"),
    change: item.querySelector(".snap-change")
  };
  flowerCards.push(card);

  caption.value = readSaved(`caption.${index}`) ?? photo.caption;
  caption.addEventListener("input", () => saveValue(`caption.${index}`, caption.value));
  image.addEventListener("load", () => setFlowerFilled(card, true));
  image.addEventListener("error", () => setFlowerFilled(card, false));
  setFlowerFilled(card, false);
  const source = readSaved(`photo.${index}`) || photo.src;
  if (source) image.src = source;

  card.open.addEventListener("click", () => {
    if (image.hidden) chooseFlowerPhoto(index);
    else openFlowerViewer(index);
  });
  card.change.addEventListener("click", () => chooseFlowerPhoto(index));
  flowerGrid.appendChild(item);
});

function setFlowerFilled(card, filled) {
  card.image.hidden = !filled;
  card.change.hidden = !filled;
  card.empty.hidden = filled;
  card.open.setAttribute("aria-label", filled ? "View photo" : "Add photo");
}
function chooseFlowerPhoto(index) {
  flowerUploadTarget = index;
  flowerFile.value = "";
  flowerFile.click();
}
// Shrinks the picture so that nine of them fit in browser storage.
flowerFile.addEventListener("change", () => {
  const file = flowerFile.files[0];
  if (!file) return;
  const index = flowerUploadTarget;
  const url = URL.createObjectURL(file);
  const picture = new Image();
  picture.onload = () => {
    const scale = Math.min(1, 900 / Math.max(picture.width, picture.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(picture.width * scale);
    canvas.height = Math.round(picture.height * scale);
    canvas.getContext("2d").drawImage(picture, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL("image/jpeg", .82);
    URL.revokeObjectURL(url);
    flowerCards[index].image.src = data;
    flowerNotice.textContent = saveValue(`photo.${index}`, data)
      ? "" : "This photo is shown now but could not be saved: browser storage is full or blocked.";
  };
  picture.onerror = () => {
    URL.revokeObjectURL(url);
    flowerNotice.textContent = "This file cannot be opened. Please choose a JPG or PNG picture.";
  };
  picture.src = url;
});

// Large photo viewer
function filledFlowerPhotos() {
  return flowerCards.map((card, index) => index).filter(index => !flowerCards[index].image.hidden);
}
function showFlowerPhoto(index) {
  flowerCurrent = index;
  const { image, caption } = flowerCards[index];
  const large = document.getElementById("flowerLargeImage");
  large.src = image.src;
  large.alt = caption.value || `Photo ${index + 1}`;
  document.getElementById("flowerLargeCaption").textContent = caption.value;
}
function stepFlowerPhoto(step) {
  const filled = filledFlowerPhotos();
  showFlowerPhoto(filled[(filled.indexOf(flowerCurrent) + step + filled.length) % filled.length]);
}
function openFlowerViewer(index) {
  showFlowerPhoto(index);
  flowerLightbox.classList.add("open");
  flowerLightbox.setAttribute("aria-hidden", "false");
  document.getElementById("flowerClose").focus();
}
function closeFlowerViewer() {
  if (!flowerLightbox.classList.contains("open")) return;
  flowerLightbox.classList.remove("open");
  flowerLightbox.setAttribute("aria-hidden", "true");
  flowerCards[flowerCurrent].open.focus();
}
document.getElementById("flowerClose").addEventListener("click", closeFlowerViewer);
document.getElementById("flowerPrev").addEventListener("click", () => stepFlowerPhoto(-1));
document.getElementById("flowerNext").addEventListener("click", () => stepFlowerPhoto(1));
flowerLightbox.addEventListener("click", event => { if (event.target === flowerLightbox) closeFlowerViewer(); });
document.addEventListener("keydown", event => {
  if (!flowerLightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeFlowerViewer();
  if (event.key === "ArrowLeft") stepFlowerPhoto(-1);
  if (event.key === "ArrowRight") stepFlowerPhoto(1);
});

// Navigation
function openFlowerPage() {
  showScreen("flower");
  document.getElementById("flowerScroll").scrollTop = 0;
}
document.getElementById("flowerBack").addEventListener("click", () => showScreen("gifts"));
document.getElementById("flowerSubtitle").textContent = giftContent.flower.message;

// Floating hearts and sparkles
const flowerHeartTones = ["#f48fb1", "#c3a6f0", "#ffffff"];
for (let index = 0; index < 12; index++) {
  const heart = document.createElement("span");
  heart.textContent = "\u2665";
  heart.style.left = `${(index + Math.random()) / 12 * 100}%`;
  heart.style.color = flowerHeartTones[index % flowerHeartTones.length];
  heart.style.fontSize = `${13 + Math.random() * 14}px`;
  heart.style.animationDuration = `${10 + Math.random() * 8}s`;
  heart.style.animationDelay = `${-Math.random() * 18}s`;
  document.getElementById("flowerHearts").appendChild(heart);
}
addDecorationEffect(document.getElementById("flowerSparkles"), "deco-sparkle", 12, 9, 18);

// ===== Rotary telephone dial =====
// Angles are in degrees, clockwise from 12 o'clock.
const DIAL_STOP = 130;
const dialAngle = digit => 70 - ((digit || 10) - 1) * 30;        // where each hole rests
const dialTravel = digit => 60 + ((digit || 10) - 1) * 30;       // how far it turns to the stop
const dialPoint = (angle, radius) => [
  +(Math.sin(angle * Math.PI / 180) * radius).toFixed(2),
  +(-Math.cos(angle * Math.PI / 180) * radius).toFixed(2)
];
const dialQueue = [];
let dialRotation = 0;
let dialFrame = 0;
let dialTimer = 0;
let dialBusy = false;
let dialDrag = null;

const dialDigits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
const dialCircles = (attributes, radius) => dialDigits.map(digit => {
  const [x, y] = dialPoint(dialAngle(digit), 102);
  return `<circle cx="${x}" cy="${y}" r="${radius}" ${attributes}/>`;
}).join("");
const [stopX, stopY] = dialPoint(DIAL_STOP, 138);
const [tipX, tipY] = dialPoint(DIAL_STOP, 98);

document.getElementById("rotaryDial").innerHTML = `
  <svg viewBox="-150 -150 300 300" role="group" aria-label="Rotary dial">
    <defs>
      <linearGradient id="dialGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff1c9"/><stop offset=".45" stop-color="#d9ac62"/><stop offset=".7" stop-color="#f6dca0"/><stop offset="1" stop-color="#96692f"/>
      </linearGradient>
      <radialGradient id="dialPlate" cx=".4" cy=".35" r=".7">
        <stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#eddcc6"/>
      </radialGradient>
      <linearGradient id="dialWheel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f8cdd2"/><stop offset=".5" stop-color="#d99aa5"/><stop offset="1" stop-color="#ae6d7d"/>
      </linearGradient>
      <mask id="dialHoles" maskUnits="userSpaceOnUse" x="-150" y="-150" width="300" height="300">
        <circle r="130" fill="white"/>${dialCircles('fill="black"', 23)}
      </mask>
    </defs>
    <circle r="146" fill="url(#dialGold)"/>
    <circle r="136" fill="url(#dialPlate)"/>
    ${dialDigits.map(digit => {
      const [x, y] = dialPoint(dialAngle(digit), 102);
      return `<text class="dial-number" x="${x}" y="${y}">${digit}</text>`;
    }).join("")}
    <g id="dialWheelGroup">
      <circle r="130" fill="url(#dialWheel)" mask="url(#dialHoles)"/>
      ${dialCircles('fill="none" stroke="url(#dialGold)" stroke-width="3"', 23)}
      <circle r="72" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2"/>
    </g>
    <circle r="62" fill="url(#dialGold)"/>
    <circle r="55" fill="url(#dialPlate)"/>
    <text class="dial-number" y="-9" style="font-size:26px;fill:#c2477a">&#9829;</text>
    <text class="dial-number" y="19" style="font-size:12px;letter-spacing:2px">DIAL PIN</text>
    <path d="M${stopX} ${stopY} L${tipX} ${tipY}" stroke="url(#dialGold)" stroke-width="11" stroke-linecap="round"/>
    <circle cx="${stopX}" cy="${stopY}" r="8" fill="url(#dialGold)"/>
    ${dialDigits.map(digit => {
      const [x, y] = dialPoint(dialAngle(digit), 102);
      return `<circle class="dial-hit" cx="${x}" cy="${y}" r="23" data-digit="${digit}" tabindex="0" role="button" aria-label="Dial ${digit}"/>`;
    }).join("")}
  </svg>`;

const dialSvg = document.querySelector("#rotaryDial svg");
const dialWheelGroup = document.getElementById("dialWheelGroup");

function turnDial(rotation) {
  dialRotation = rotation;
  dialWheelGroup.setAttribute("transform", `rotate(${rotation})`);
}
function animateDial(target, msPerDegree, done) {
  const from = dialRotation;
  const duration = Math.max(120, Math.abs(target - from) * msPerDegree);
  const start = performance.now();
  const step = now => {
    const progress = Math.min(1, Math.max(0, (now - start) / duration));
    turnDial(from + (target - from) * progress);
    if (progress < 1) dialFrame = requestAnimationFrame(step);
    else done();
  };
  dialFrame = requestAnimationFrame(step);
}
// The wheel springs back; a completed turn then enters the digit.
function releaseDial(digit) {
  dialBusy = true;
  animateDial(0, 2.4, () => {
    dialBusy = false;
    if (digit !== null) pressKey(String(digit));
    runDialQueue();
  });
}
function runDialQueue() {
  if (dialBusy || dialDrag || !dialQueue.length) return;
  const digit = dialQueue.shift();
  dialBusy = true;
  animateDial(dialTravel(digit), 3, () => {
    dialTimer = setTimeout(() => releaseDial(digit), 110);
  });
}
function dialDigit(digit) {
  if (enteredPassword.length + dialQueue.length >= 6) return;
  hint.textContent = "";
  dialQueue.push(Number(digit));
  runDialQueue();
}
function cancelDial() {
  cancelAnimationFrame(dialFrame);
  clearTimeout(dialTimer);
  dialQueue.length = 0;
  dialBusy = false;
  dialDrag = null;
  turnDial(0);
}

// Tap a hole to dial it, or drag it clockwise round to the stop like a real telephone.
function pointerAngle(event) {
  const box = dialSvg.getBoundingClientRect();
  return Math.atan2(event.clientX - box.left - box.width / 2, box.top + box.height / 2 - event.clientY) * 180 / Math.PI;
}
dialSvg.addEventListener("pointerdown", event => {
  const digit = event.target.dataset.digit;
  if (digit === undefined || dialBusy) return;
  event.preventDefault();
  dialSvg.setPointerCapture(event.pointerId);
  dialDrag = { digit: Number(digit), last: pointerAngle(event), turned: 0, moved: 0 };
});
dialSvg.addEventListener("pointermove", event => {
  if (!dialDrag) return;
  const angle = pointerAngle(event);
  const delta = ((angle - dialDrag.last + 540) % 360) - 180;
  dialDrag.last = angle;
  dialDrag.moved += Math.abs(delta);
  dialDrag.turned = Math.min(dialTravel(dialDrag.digit), Math.max(0, dialDrag.turned + delta));
  turnDial(dialDrag.turned);
});
function endDialDrag(event) {
  if (!dialDrag) return;
  const { digit, turned, moved } = dialDrag;
  dialDrag = null;
  if (moved < 6 && event.type === "pointerup") {
    turnDial(0);
    dialDigit(digit);
  } else {
    const reachedStop = turned >= dialTravel(digit) - 15;
    releaseDial(reachedStop && enteredPassword.length < 6 ? digit : null);
  }
}
dialSvg.addEventListener("pointerup", endDialDrag);
dialSvg.addEventListener("pointercancel", endDialDrag);
dialSvg.addEventListener("keydown", event => {
  const digit = event.target.dataset.digit;
  if (digit === undefined || (event.key !== "Enter" && event.key !== " ")) return;
  event.preventDefault();
  event.stopPropagation();
  dialDigit(digit);
});
document.querySelector('#keypad [data-key="clear"]').addEventListener("click", cancelDial);

// ===== Falling gifts, balloons and stars on the password screen =====
const fallingTones = ["#f48fb1", "#b79ae8", "#e8c270", "#ff9ebb", "#ffffff"];
const fallingShapes = {
  gift: tone => `<rect x="6" y="17" width="28" height="20" rx="2" fill="${tone}"/><rect x="3" y="11" width="34" height="8" rx="2" fill="${tone}" stroke="#fff" stroke-width="1"/><path d="M17 11h6v26h-6z" fill="#d9a441"/><path d="M20 11C11 0 4 8 20 11C36 8 29 0 20 11Z" fill="#e8c270" stroke="#b98a42" stroke-width="1"/>`,
  balloon: tone => `<path d="M20 2C11 2 7 9 7 15c0 8 7 14 13 15 6-1 13-7 13-15 0-6-4-13-13-13Z" fill="${tone}"/><ellipse cx="14" cy="11" rx="3" ry="5" transform="rotate(30 14 11)" fill="#fff" opacity=".65"/><path d="M18 33l2-3 2 3Z" fill="${tone}"/><path d="M20 33c-4 3 4 5 0 9" fill="none" stroke="#b9879f" stroke-width="1"/>`,
  star: () => `<path d="M20 3l5 11 12 1-9 8 3 13-11-7-11 7 3-13-9-8 12-1Z" fill="#f4cd6c" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>`
};
const fallingLayer = document.getElementById("fallingLayer");
const fallingKinds = ["gift", "balloon", "star"];
for (let index = 0; index < 24; index++) {
  const kind = fallingKinds[index % 3];
  const item = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  item.setAttribute("viewBox", "0 0 40 44");
  item.innerHTML = fallingShapes[kind](fallingTones[index % fallingTones.length]);
  const size = kind === "star" ? 14 + Math.random() * 14 : 28 + Math.random() * 24;
  const duration = 9 + Math.random() * 9;
  item.style.width = `${size}px`;
  item.style.left = `${(index + Math.random() * .7) / 24 * 96}%`;
  item.style.animationDuration = `${duration}s`;
  // Negative delays fill the whole screen as soon as the page opens.
  item.style.animationDelay = `${-((index * 7) % 24) / 24 * duration}s`;
  fallingLayer.appendChild(item);
}
