// Birthday Message page. Loaded after script.js.

// ===== Edit your letter and photos here =====
const LETTER = {
  recipient: "My Love",
  sender: "Khn Ngarm Khrng Jao",
  title: "Happy Birthday, My Love ♡",
  paragraphs: [
    "ສຸກສັນວັນເກີດນ່ະຈ່ະອ້າຍຄົນຫຼໍ່ຂອງຂ້ອຍ.",
    "ເຂົາຂໍໃຫ້ເປັນປີທີ່ເລີ່ມຕົ້ນດ້ວຍດີຂອງເພິ່ນແລະຂໍໃຫ້ເພິ່ນມີຄວາມສຸກຫຼາຍໆສຸຂະພາບແຂງແຮງຫາເງິນໄດ້ຫຼາຍໆ, ເຮັງໆລວຍໆຈະໄດ້ພາເຂົາໄປກິນແນວແຊບໆນຳ555.",
    "ຢູ່ເປັນຄວາມສຸກໃຫ້ກັນແລະກັນໃນທຸກໆມື້ໄປຕະຫຼອດເດີ້.",
    "ເຂົາຢູ່ຂ້າງເພິ່ນສະເໝີຈະຄອຍຊັບພອດເພິ່ນທຸກເລື່ອງ ແລະ ຈະຢູ່ຂ້າງເພິ່ນທັງຕອນມີຄວາມສຸກ ແລະ ຄວາມທຸກ ຈູ໊ບໆ.",
    "ອວຍພອນບໍ່ເກັ່ງດອກແຕ່ເຂົາກາຕັ້ງໃຈເຮັດໃຫ້ເບບີນ່ະ."
  ],
  closing: "Forever yours,",
  // Put your pictures in a "photos" folder, then fill in src, e.g. "photos/1.jpg".
  photos: [
    { src: "photos/TM-1.JPG", caption: "ຄົນຊ້າຍກາຫຼໍ່ ຄົນຂວາກາງາມ" },
    { src: "photos/TM-2.JPG", caption: "ຕອນນິເຂີນໆກັນຢູ່ ເປີດໂຕຄັ້ງແລກອ່ະເນາະ555" },
    { src: "photos/TM-3.JPG", caption: "ບ່ະ!! ໂຄດເທ້ ຈໍລະເຂ້ຟາດຫາງເອົາໂລດ" },
    { src: "photos/TM-4.JPG", caption: "ຜູ້ບ່າວລໍ້ຈັບມື5555 ເຂີນເດະ" },
    { src: "photos/TM-5.JPG", caption: "ພາຜູ້ບ່າວໄປເລາະ ເລາະໄປເລາະມາລະກາ ຈຸໆ5555" }
  ]
};
// ============================================

const HEART_PATH = "M12 21C5 16.5 2 13 2 8.8 2 5.6 4.4 3.5 7.2 3.5c2 0 3.8 1.1 4.8 2.9 1-1.8 2.8-2.9 4.8-2.9C19.600 3.500 22 5.600 22 8.800 22 13 19 16.500 12 21Z";

// Inline SVG artwork shown until a real photo is added.
function placeholderPhoto(index) {
  const [light, dark] = [
    ["#ffd9e6", "#f29abb"], ["#e9ddff", "#b59ae8"], ["#ffeec4", "#e8c270"],
    ["#ffe0ea", "#c9a4ee"], ["#e4d8ff", "#f4a0c0"]
  ][index % 5];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="600" height="600">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${dark}"/>
    </linearGradient></defs>
    <rect width="300" height="300" fill="url(#g)"/>
    <path transform="translate(90 70) scale(5)" fill="#fff" opacity=".9" d="${HEART_PATH}"/>
    <text x="150" y="245" text-anchor="middle" font-family="Arial" font-size="22" fill="#6d3f5a">Photo ${index + 1}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const messageScreen = screens.message;
const letterScroll = document.getElementById("letterScroll");
const lightbox = document.getElementById("photoLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const gallery = document.getElementById("photoGallery");
let currentPhoto = 0;
let lastPhotoButton = null;

// Letter text
document.getElementById("letterTitle").textContent = LETTER.title;
document.getElementById("letterRecipient").textContent = `My dearest ${LETTER.recipient},`;
document.getElementById("letterClosing").textContent = LETTER.closing;
document.getElementById("letterSender").textContent = LETTER.sender;
LETTER.paragraphs.forEach(text => {
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  document.getElementById("letterBody").appendChild(paragraph);
});

// Polaroid photos
LETTER.photos.forEach((photo, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "polaroid";
  button.setAttribute("aria-label", `View photo: ${photo.caption}`);

  const image = document.createElement("img");
  image.alt = photo.caption;
  // A missing or misspelled file falls back to the placeholder.
  image.addEventListener("error", () => { image.src = placeholderPhoto(index); }, { once: true });
  image.src = photo.src || placeholderPhoto(index);

  const caption = document.createElement("span");
  caption.textContent = photo.caption;

  button.append(image, caption);
  button.addEventListener("click", () => {
    lastPhotoButton = button;
    showPhoto(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.getElementById("lightboxClose").focus();
  });
  gallery.appendChild(button);
});

// Large photo viewer
function showPhoto(index) {
  const photos = gallery.querySelectorAll(".polaroid img");
  currentPhoto = (index + photos.length) % photos.length;
  lightboxImage.src = photos[currentPhoto].src;
  lightboxImage.alt = photos[currentPhoto].alt;
  lightboxCaption.textContent = photos[currentPhoto].alt;
}
function closePhoto() {
  if (!lightbox.classList.contains("open")) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lastPhotoButton.focus();
}
document.getElementById("lightboxClose").addEventListener("click", closePhoto);
document.getElementById("lightboxPrev").addEventListener("click", () => showPhoto(currentPhoto - 1));
document.getElementById("lightboxNext").addEventListener("click", () => showPhoto(currentPhoto + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closePhoto(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closePhoto();
  if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
  if (event.key === "ArrowRight") showPhoto(currentPhoto + 1);
});

// Navigation
function openMessagePage() {
  showScreen("message");
  letterScroll.scrollTop = 0;
}
document.getElementById("backToGifts").addEventListener("click", () => showScreen("gifts"));

// Floating hearts and sparkles
const heartTones = ["#f48fb1", "#c3a6f0", "#ffffff", "#e8c270"];
const heartLayer = document.getElementById("floatingHearts");
for (let index = 0; index < 18; index++) {
  const heart = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  heart.setAttribute("viewBox", "0 0 24 24");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", HEART_PATH);
  path.setAttribute("fill", heartTones[index % heartTones.length]);
  heart.appendChild(path);
  heart.style.left = `${(index + Math.random()) / 18 * 100}%`;
  heart.style.width = `${10 + Math.random() * 16}px`;
  heart.style.animationDuration = `${9 + Math.random() * 8}s`;
  heart.style.animationDelay = `${-Math.random() * 17}s`;
  heartLayer.appendChild(heart);
}
addDecorationEffect(document.getElementById("letterSparkles"), "deco-sparkle", 14, 9, 19);
