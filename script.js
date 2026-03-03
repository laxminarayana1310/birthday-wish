const SECRET_PASSWORD = "05/03/2026";

let currentSlide = 0;
let typingIndex = 0;
let currentText = "";

const slides = [
  { img1:"suprise1.jpeg", img2:"suprise2.jpeg", text:"OOEEII CUTEEEIIII🐼.. U kNOW U R THE BEST UNPLANNED tHING THAT HAS HAPPENED TO MY LIFE💌. AND YEAH GOD WAS ON MY SIDE THIS TIME BCOZ HE WROTE U FOR ME.❤️✨" },

  { img1:"excite1.jpeg", img2:"excite2.jpeg", text:"HELLLOOOO MY SWEET LITTLE BUJJI PELLAMAA🤗🫂 I HOPE U WILL LIKE THIS (^_^). ARE YOU READY FOR THE SURPRISE DARLUUUUU..🥰💖?👉👉👉" },

  /* LOVE SLIDE - SINGLE IMAGE */
  { img1:"happypanda1.jpeg", single:true, text:"LET'S GET INTO THISSSS 👀..I REALLY HOPE U WOULD LIKE THISSSS CUTIEEEE(●'◡'●)💞👉👉👉.." },

  { img1:"birthday1.jpeg", img2:"birthday2.jpeg", text:"HELLO DEAR✨I JUST WANT TO CONFESS U THAT YOU HAVE BEEN MY FAVOURITE PLOT TWIST SINCE THE DAY WE MEET🫂❤️. You TURNED MY ORDINARY DAYS INTO MAGICAL MEMORIES🌇💟. YOUR SMILE HEALS PARTS OF ME WHICH I NEVER TALK ABOUT(＞︿＜).. YOUR VOICE CLAMS STORMS INSIDE ME🪄✨. I WISH YOU A VERY HAPPY BIRTHDAY🎂 TO THE LOVE💓OF MY LIFE MY PARAM SUNDHARI JII💖🌍" },

  { img1:"propose1.jpeg", img2:"propose2.jpeg", text:"(≦❤️≧)TODAY IT isn't JUST A NRML CELEBRATION DAY BCOZ U BORN. IT'S THE CELEBRATION OF THE DAY THAT UNIVERSE DECIDED TO CREATE SOMEONE WOULD BECOME MY ENTIRE WORLD🌍. WILL YOU STAND BESIDE WITH ME BUJJI PELLAM GARU...AND RULE MY HEART FOR ETERNITY (as you are currently doing)💌✨💍", proposal:true },

  { img1:"sad panda1.jpeg", img2:"sad panda2.jpeg", text:"🐼PLEASE DON'T SAY NOO 🥺🥲. DON'T BE SO HARSH WITH ME (＞︿＜) PLEASE SAY YES MADAM JII.💖", panda:true },

  { img1:"forever1.jpeg", img2:"forever2.jpeg", text:"WE FIGHT, WE FIX, WE STAY, WE LIVE TOGETHER FOREVER🫂✨THANK YOU FOR SELECTING ME AS YOURS", final:true }
];

function checkPassword(){
  const input = document.getElementById("passwordInput").value;
  if(input === SECRET_PASSWORD){
    document.getElementById("passwordScreen").style.display="none";
    document.getElementById("mainContent").style.display="block";
  } else {
    document.getElementById("errorMsg").innerText="Wrong password 💔";
  }
}

function openLetter(){
  document.getElementById("mainEnvelope").classList.add("open");
  setTimeout(()=>{
    loadSlide();
    document.getElementById("nextBtn").style.display="block";
  },1000);
}

function loadSlide(){
  const slide = slides[currentSlide];
  const container = document.getElementById("imageContainer");
  const img1 = document.getElementById("img1");
  const img2 = document.getElementById("img2");

  typingIndex=0;
  document.getElementById("typeText").innerHTML="";
  currentText = slide.text;
  typeWriter();

  if(slide.single){
    container.classList.add("single-image");
    img1.src = slide.img1;
    img2.style.display="none";
  } else {
    container.classList.remove("single-image");
    img1.src = slide.img1;
    img2.src = slide.img2;
    img2.style.display="block";
  }

  if(slide.proposal){
    document.getElementById("nextBtn").style.display="none";
    document.getElementById("proposalButtons").style.display="block";
  } 
  else if(slide.panda){
    document.getElementById("proposalButtons").style.display="block";
    document.getElementById("nextBtn").style.display="none";
  } 
  else if(slide.final){
    document.getElementById("proposalButtons").style.display="none";
    document.getElementById("nextBtn").style.display="none";
    document.getElementById("finalProposal").style.display="block";
  } 
  else {
    document.getElementById("proposalButtons").style.display="none";
    document.getElementById("nextBtn").style.display="block";
    document.getElementById("finalProposal").style.display="none";
  }
}

function typeWriter(){
  if(typingIndex < currentText.length){
    document.getElementById("typeText").innerHTML += currentText.charAt(typingIndex);
    typingIndex++;
    setTimeout(typeWriter,50);
  }
}

function nextSlide(){
  if(currentSlide < slides.length - 1){
    currentSlide++;
    loadSlide();

    setTimeout(() => {
      const letter = document.querySelector(".letter");
      letter.style.height = "auto";
    }, 100);
  }
}

function yesClicked(){
  currentSlide = slides.length - 1;
  loadSlide();
}

function noClicked(){
  currentSlide = slides.length - 2;
  loadSlide();
}
// HEART RAIN EFFECT
function createHeart(){
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 5) + "s";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    document.getElementById("heartRain").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 400);