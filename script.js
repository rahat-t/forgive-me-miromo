const bgMusic = document.getElementById("bg-music");
const muteBtn = document.getElementById("muteBtn");

// Restore state
window.addEventListener("load", () => {
  const time = localStorage.getItem("musicTime");
  const muted = localStorage.getItem("muted");

  if (time) bgMusic.currentTime = parseFloat(time);
  if (muted === "true") {
    bgMusic.muted = true;
    muteBtn.innerText = "🔇";
  } else {
    bgMusic.play().catch(()=>{});
  }
});

// Save progress
setInterval(() => {
  localStorage.setItem("musicTime", bgMusic.currentTime);
}, 500);

// Mute toggle
muteBtn.onclick = () => {
  bgMusic.muted = !bgMusic.muted;
  muteBtn.innerText = bgMusic.muted ? "🔇" : "🔊";
  localStorage.setItem("muted", bgMusic.muted);
};

// Start music on interaction
function startMusic(){
  bgMusic.play().catch(()=>{});
}

// Game logic
const noBtn = document.getElementById("no-btn");
const yesBtn = document.getElementById("yes-btn");
const yesSound = document.getElementById("yes-sound");
const heartsContainer = document.getElementById("hearts-container");

noBtn?.addEventListener("mouseover",()=>{
  noBtn.style.position="absolute";
  noBtn.style.left=Math.random()*80+"%";
  noBtn.style.top=Math.random()*70+"%";
});

yesBtn?.addEventListener("click",()=>{
  startMusic();
  yesSound.play();
  for(let i=0;i<30;i++){
    const h=document.createElement("div");
    h.className="floating-heart";
    h.style.left=Math.random()*window.innerWidth+"px";
    heartsContainer.appendChild(h);
    setTimeout(()=>h.remove(),3000);
  }
  setTimeout(()=>location.href="final.html",2000);
});
