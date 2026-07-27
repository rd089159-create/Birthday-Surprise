/* ===================================
   A Sky Full Of Feelings ❤️
   SCRIPT STEP 1
=================================== */

// Elements
const loader = document.getElementById("loader");
const startBtn = document.getElementById("startBtn");

// Loader Hide
window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

            // Countdown Start
            let count = 7;

            startBtn.disabled = true;

            startBtn.innerHTML = "⏳ Please Wait... " + count;

            const timer = setInterval(() => {

                count--;

                startBtn.innerHTML = "⏳ Please Wait... " + count;

                if(count <= 0){

                    clearInterval(timer);

                    startBtn.innerHTML = "❤️ Touch To Begin ❤️";

                    startBtn.disabled = false;

                }

            },1000);

        }, 800);

    }, 2500);

});

const galaxy = document.getElementById("galaxy");
const startBtn = document.getElementById("startBtn");
const heartScene = document.getElementById("heartScene");
const continueBtn = document.getElementById("continueBtn");
const envelopeScene = document.getElementById("envelopeScene");
const galleryScene = document.getElementById("galleryScene");
const openLetter = document.getElementById("openLetter");
const cakeScene = document.getElementById("cakeScene");
const cakeBtn = document.getElementById("cakeBtn");
const cutCake = document.getElementById("cutCake");

const finalMessage = document.getElementById("finalMessage");

const lastSurpriseBtn = document.getElementById("lastSurpriseBtn");

const endingScene = document.getElementById("endingScene");

startBtn.addEventListener("click", () => {

    galaxy.style.display = "none";
    heartScene.style.display = "flex";


});
continueBtn.addEventListener("click", () => {

    heartScene.style.display = "none";
    envelopeScene.style.display = "flex";

});
openLetter.addEventListener("click", () => {

    const cover = document.querySelector(".cover");
    const letter = document.querySelector(".letter");

cover.style.transform = "rotateX(180deg)";
cover.style.zIndex = "1";

    setTimeout(() => {

        letter.style.bottom = "70px";

        index = 0;

        document.getElementById("typingText").innerHTML = "";

        setTimeout(typeLetter,100);

    },500);

});
const letterMessage = `Dear Soniya ❤️,

Happy Birthday...

Aaj ka din mere liye bhi bahut special hai,
kyunki aaj us insaan ka birthday hai jiske hone se meri duniya thodi aur khoobsurat lagti hai.

Shayad tumhe kabhi pata bhi na chale ki tumhari ek chhoti si smile kisi ke chehre par kitni badi khushi la sakti hai.

Kabhi-kabhi kuch log zindagi me aate hain...
Aur bina kisi wajah ke dil ke ek kone me apni jagah bana lete hain.

Tum bhi mere liye wahi ek khoobsurat ehsaas ho.

Maine kabhi nahi chaha ki meri feelings tumhare liye kisi pressure ki wajah bane.
Bas dil me jo tha, use ek khoobsurat yaad ki tarah sambhal kar rakhna chahta hoon.

Ho sakta hai meri kahani me tum ek special chapter ho...
Aur tumhari kahani me main sirf ek chhota sa hissa.

Lekin mere liye wo chhota sa hissa bhi bahut keemti hai.

Tumhari khushi mere liye hamesha important rahegi.
Chahe main tumhare paas rahun ya nahi...
Chahe meri jagah tumhari life me ho ya na ho...

Meri dua hamesha tumhare saath rahegi.

Main chahta hoon ki jab bhi tum subah aankhein kholo,
tumhari zindagi me naye sapne aur nayi khushiyan tumhara intezar kar rahi ho.

Kabhi apne aap ko kam mat samajhna,
kyunki tum jitni special ho shayad tumhe khud bhi iska andaaza nahi hai.

Is chhoti si website me sirf coding nahi hai...
Isme bahut saari feelings, bahut saari mehnat aur ek sachchi dua chhupi hai.

Main tumse kuch maang nahi raha...
Na koi jawab,
na koi wada.

Bas ek wish hai...

Ki tum hamesha khush raho,
hamesha muskurati raho,
aur tumhari aankhon me kabhi udaasi na aaye.

Agar kabhi zindagi me tumhe lage ki koi tumhari fikr karta hai...
To yaad rakhna, kahin na kahin ek insaan aisa bhi hai jo bina kisi matlab ke tumhari khushi ki dua karta hai.

Kuch feelings ka milna zaroori nahi hota...
Kuch feelings bas isliye khoobsurat hoti hain kyunki wo dil se nikli hoti hain.

Happy Birthday Soniya ❤️

Tumhari life hamesha happiness, success aur beautiful memories se bhari rahe.

Always Keep Smiling 🌸

— Rahul`;

let index = 0;

function typeLetter(){

    const typingText = document.getElementById("typingText");

    const letterBox = document.querySelector(".letter");


    if(index < letterMessage.length){

        typingText.innerHTML += letterMessage.charAt(index);


        // Auto scroll
        letterBox.scrollTop = letterBox.scrollHeight;


        index++;

        setTimeout(typeLetter,90);


    } else {

        setTimeout(()=>{

            envelopeScene.style.display = "none";

            galleryScene.style.display = "flex";

        },3000);

    }

}






/* ===========================
   Flying Hearts ❤️
=========================== */

const effects = document.getElementById("effects");


function createHeart(){

    const heart = document.createElement("div");

    heart.className="flying-heart";

    heart.innerHTML="❤️";


    heart.style.left =
    Math.random()*100+"vw";


    heart.style.animationDuration =
    (3+Math.random()*3)+"s";


    effects.appendChild(heart);


    setTimeout(()=>{

        heart.remove();

    },6000);

}


setInterval(createHeart,500);



/* Sparkles ✨ */

function createSparkle(){

    const star=document.createElement("div");

    star.className="sparkle";


    star.style.left =
    Math.random()*100+"vw";


    star.style.top =
    Math.random()*100+"vh";


    effects.appendChild(star);


    setTimeout(()=>{

        star.remove();

    },2000);

}


setInterval(createSparkle,300);
/* ===========================
   Rose Petals 🌹
=========================== */


function createPetal(){

const petal=document.createElement("div");


petal.className="petal";


petal.innerHTML="🌹";


petal.style.left =
Math.random()*100+"vw";


petal.style.animationDuration =
(4+Math.random()*4)+"s";


effects.appendChild(petal);



setTimeout(()=>{

petal.remove();

},8000);


}


setInterval(createPetal,700);



/* ===========================
   Music Fade 🎵
=========================== */


const bgMusic=document.getElementById("bgMusic");


openLetter.addEventListener("click",()=>{

bgMusic.volume=0;

bgMusic.play();


let volume=0;


const fade=setInterval(()=>{

if(volume<0.8){

volume+=0.05;

bgMusic.volume=volume;

}else{

clearInterval(fade);

}

},300);


});
/* ===========================
   Gallery → Cake Scene
=========================== */

cakeBtn.addEventListener("click",()=>{

    galleryScene.style.display="none";

    cakeScene.style.display="flex";

});

/* ===========================
   Cut Cake 🎂
=========================== */

cutCake.addEventListener("click",()=>{

    // Cake press animation
    const cake=document.querySelector(".cake");

    cake.style.transform="scale(0.95)";

    cake.style.transition=".3s";

    setTimeout(()=>{

        cake.style.transform="scale(1)";

    },300);

    // Final Message Show
    if(finalMessage){

        finalMessage.style.display="block";

    }

   lastSurpriseBtn.style.display="block";
    
    for(let i=0;i<15;i++){

setTimeout(createFirework,i*150);

}

});
/* ===========================
   Fireworks ❤️
=========================== */

function createFirework(){

const fire=document.createElement("div");

fire.className="firework";

fire.style.left=Math.random()*100+"vw";

fire.style.top=Math.random()*70+"vh";

document.body.appendChild(fire);

setTimeout(()=>{

fire.remove();

},1000);

}

/* ===========================
   One Last Surprise ❤️
=========================== */

lastSurpriseBtn.addEventListener("click",()=>{

    // Cake Scene Hide
    cakeScene.style.display="none";

    // Ending Scene Show
    endingScene.style.display="flex";

    // Hearts Effect
    for(let i=0;i<25;i++){

        setTimeout(createHeart,i*120);

    }

});
