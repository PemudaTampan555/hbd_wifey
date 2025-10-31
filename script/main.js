window.addEventListener('load', () => {
  Swal.fire({
    title: 'Mau sama musik nda sayang?',
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#ff80ab',
    cancelButtonColor: '#d63384',
    confirmButtonText: 'Yash honey',
    cancelButtonText: 'No no ya',
  }).then((result) => {
    const song = document.querySelector('.song');
    if (result.isConfirmed) fadeInAudio(song);
    animationTimeline();
  });
});

function fadeInAudio(audio) {
  audio.volume = 0;
  audio.play();
  const fade = setInterval(() => {
    if (audio.volume < 1) audio.volume += 0.05;
    else clearInterval(fade);
  }, 300);
}

// 🌸 kelopak sakura jatuh lembut
function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = 6 + Math.random() * 4 + "s";
  petal.style.opacity = 0.6 + Math.random() * 0.4;
  document.querySelector(".petals-container").appendChild(petal);
  setTimeout(() => petal.remove(), 10000);
}
setInterval(createPetal, 900);

// 💧 tetesan air jatuh
function dropWater() {
  const waterDrop = document.querySelector('.water-drop');
  waterDrop.classList.add('falling');
  
  // Remove class setelah animasi selesai
  setTimeout(() => {
    waterDrop.classList.remove('falling');
  }, 2000);
}

// 🌱 rumput tumbuh
function growGrass() {
  const grassBlades = document.querySelectorAll('.grass-blade');
  grassBlades.forEach(blade => {
    blade.classList.add('growing');
  });
}

// 🌸 munculkan semua bunga sakura di akhir
function showSakuraFlowers() {
  const flowers = document.querySelectorAll('.sakura-flower');
  
  // Semua bunga muncul bersamaan
  flowers.forEach((flower, index) => {
    setTimeout(() => {
      flower.classList.add('show');
    }, index * 200);
  });
  
  // TIDAK remove class - biarkan bunga tetap ada!
}

// 🦋 kupu-kupu mulai terbang (dipanggil bersamaan dengan bunga)
function startButterflies() {
  const butterflies = document.querySelectorAll('.butterfly');
  butterflies.forEach(butterfly => {
    butterfly.classList.add('flying');
  });
}

// 🌸 animasi utama
const animationTimeline = () => {
  const textBoxChars = document.getElementsByClassName("hbd-chatbox")[0];
  const hbd = document.getElementsByClassName("wish-hbd")[0];
  textBoxChars.innerHTML = `<span>${textBoxChars.innerHTML.split("").join("</span><span>")}</span>`;
  hbd.innerHTML = `<span>${hbd.innerHTML.split("").join("</span><span>")}</span>`;

  const ideaTextTrans = { opacity: 0, y: -20, rotationX: 5, skewX: "15deg" };
  const ideaTextTransLeave = { opacity: 0, y: 20, rotationY: 5, skewX: "-15deg" };

  const tl = new TimelineMax();
  tl.to(".container", 0.6, { visibility: "visible" })
    .from(".one", 0.7, { opacity: 0, y: 10 })
    .from(".two", 0.4, { opacity: 0, y: 10 })
    .to(".one", 0.7, { opacity: 0, y: 10 }, "+=3.5")
    .to(".two", 0.7, { opacity: 0, y: 10 }, "-=1")
    .from(".three", 0.7, { opacity: 0, y: 10 })
    .to(".three", 0.7, { opacity: 0, y: 10 }, "+=3")
    .from(".four", 0.7, { scale: 0.2, opacity: 0 })
    .from(".fake-btn", 0.3, { scale: 0.2, opacity: 0 })
    .staggerTo(".hbd-chatbox span", 1.5, { visibility: "visible" }, 0.05)
    .to(".fake-btn", 0.1, { backgroundColor: "#ff80ab" }, "+=4")
    .to(".four", 0.5, { scale: 0.2, opacity: 0, y: -150 }, "+=1")
    .from(".idea-1", 0.7, ideaTextTrans)
    .to(".idea-1", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-2", 0.7, ideaTextTrans)
    .to(".idea-2", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-3", 0.7, ideaTextTrans)
    .to(".idea-3 strong", 0.5, { scale: 1.2, x: 10, backgroundColor: "#ff80ab", color: "#fff" })
    .to(".idea-3", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-4", 0.7, ideaTextTrans)
    .to(".idea-4", 0.7, ideaTextTransLeave, "+=2.5")
    .from(".idea-5", 0.7, { rotationX: 15, opacity: 0 }, "+=1.5")
    .to(".idea-5", 0.7, { opacity: 1 }, "+=0.5")
    .to(".idea-5", 0.7, { opacity: 0, y: -10 }, "+=2")
    .from(".idea-6", 0.7, { opacity: 0, y: 20 }, "+=1.5")
    .staggerFrom(".idea-6 span", 0.8, { scale: 3, opacity: 0, rotation: 15, ease: Expo.easeOut }, 0.2)
    .staggerTo(".idea-6 span", 0.8, { scale: 3, opacity: 0, rotation: -15, ease: Expo.easeOut }, 0.2, "+=1.5")
    .from(".profile-picture", 0.5, { scale: 3.5, opacity: 0, x: 25, y: -25, rotationZ: -45 }, "-=2")
    .from(".hat", 0.5, { x: -100, y: 350, rotation: -180, opacity: 0 })
    .staggerFrom(".wish-hbd span", 0.7, { opacity: 0, y: -50, rotation: 150, skewX: "30deg", ease: Elastic.easeOut.config(1, 0.5) }, 0.1)
    .staggerFromTo(".wish-hbd span", 0.7, { scale: 1.4, rotationY: 150 }, { scale: 1, rotationY: 0, color: "#ff69b4", ease: Expo.easeOut }, 0.1, "party")
    .from(".wish h5", 0.5, { opacity: 0, y: 10, skewX: "-15deg" }, "party")
    .to(".six", 0.5, { opacity: 0, y: 30, zIndex: "-1" })
    .staggerFrom(".nine p", 1, ideaTextTrans, 1.2)
    .add(() => dropWater())  // 💧 Tetesan air jatuh dulu
    .add(() => {}, "+=2.2")  // Tunggu air jatuh selesai
    .add(() => growGrass())  // 🌱 Rumput tumbuh
    .add(() => {}, "+=1")    // Tunggu rumput tumbuh sedikit
    .add(() => showSakuraFlowers())  // 🌸 Bunga tumbuh
    .add(() => startButterflies())   // 🦋 Kupu-kupu mulai terbang bareng bunga
    .to(".last-smile", 0.5, { rotation: 90 }, "+=1");

  document.getElementById("replay").addEventListener("click", () => {
    // Reset semua animasi
    const flowers = document.querySelectorAll('.sakura-flower');
    const butterflies = document.querySelectorAll('.butterfly');
    const grassBlades = document.querySelectorAll('.grass-blade');
    const waterDrop = document.querySelector('.water-drop');
    
    flowers.forEach(f => f.classList.remove('show'));
    butterflies.forEach(b => b.classList.remove('flying'));
    grassBlades.forEach(g => g.classList.remove('growing'));
    waterDrop.classList.remove('falling');
    
    // Restart timeline
    tl.restart();
  });
};