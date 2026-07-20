function openLetter(type){

let title="";
let message="";


if(type=="happy"){

title="💛 Open When You're Happy";

message=
"Hey ❤️\n\n"+
"Aaj tum khush ho ye dekhkar mujhe bahut achha lagta hai.\n\n"+
"Hamesha aise hi smile karte rehna kyunki tumhari khushi bahut important hai.\n\n"+
"Apne har chhote moment ko enjoy karo aur yaad rakho ki tumhari smile duniya ki sabse pyari cheez hai ✨";

}



else if(type=="miss"){

title="💌 Open When You Miss Me";

message=
"Hey ❤️\n\n"+
"Agar kabhi meri yaad aaye to ye letter open karna.\n\n"+
"Dooriyan sirf jagah ki hoti hain, dil ki nahi.\n\n"+
"Hamari saari achhi memories ko yaad karna aur smile karna 🤍";

}



else if(type=="sad"){

title="🥺 Open When You're Sad";

message=
"Hey ❤️\n\n"+
"Agar kabhi tum sad feel karo to yaad rakhna ki har problem ka ek solution hota hai.\n\n"+
"Thoda rest lo, khud ka care karo aur apni smile wapas lao.\n\n"+
"Tumhari happiness bahut zaroori hai 🤍";

}



else if(type=="motivation"){

title="✨ Open When You Need Motivation";

message=
"Hey ❤️\n\n"+
"Khud par bharosa rakho.\n\n"+
"Har chhoti mehnat tumhe tumhare dreams ke kareeb le jaati hai.\n\n"+
"Kabhi give up mat karna ✨";

}



else if(type=="alone"){

title="🤍 Open When You Feel Alone";

message=
"Hey ❤️\n\n"+
"Kabhi bhi khud ko akela mat samajhna.\n\n"+
"Tum bahut special ho aur tumhari value bahut hai.\n\n"+
"Hamesha apni smile ko sambhal kar rakhna 🤍";

}



else if(type=="smile"){

title="😊 Open When You Want To Smile";

message=
"Hey 😊\n\n"+
"Bas ek cute si smile karo.\n\n"+
"Achhe moments ko yaad karo aur khush raho.\n\n"+
"Smile hamesha tum par achhi lagti hai ❤️";

}



else if(type=="us"){

title="❤️ Open When You're Thinking About Us";

message=
"Hey ❤️\n\n"+
"Kuch memories hamesha dil ke kareeb hoti hain.\n\n"+
"Jo bhi beautiful moments hain unhe hamesha smile ke saath yaad rakhna.\n\n"+
"Special memories hamesha special rehti hain ✨";

}



document.getElementById("letterTitle").innerHTML=title;

document.getElementById("letterMessage").innerHTML=message.replace(/\n/g,"<br>");

document.getElementById("letterBox").classList.remove("hidden");

}



function closeLetter(){

document.getElementById("letterBox").classList.add("hidden");

}
function openSecretLetter(){

document.getElementById("secretLetter").style.display="block";


let message = 
"Mera pyaara baccha 💋💋\n\n"+
"Sabse pehle Happy Birthday 🎂🌟\n\n"+
"Aaj aapka birthday hai... aur pata hai, mujhe sabse zyada kis baat ki khushi hoti hai? aap mere hoo Kabhi kabhi dooriyan bahut mehsoos hoti hain. Mann karta hai ki aaj ke din main aapke saamne hoti, aapko dekhkar HAPPY BIRTHDAY 🎂❤️ bolti aur aapke chehre ki woh smile apni aankhon se dekhti. Lekin shayad hamari kahani mein filhaal yeh dooriyan bhi ek hissa hain.🌷✨\n\n"+
"Pata hai... main kabhi kabhi sochti hoon ki aakhir aisa kya hai aap mein jo mera dil baar baar aapke paas hi chala jaata hai. Aur har baar jawab alag hota hai. Kabhi lagta hai aapki baatein, kabhi aapka nature, kabhi aapka gussa jo kuch der baad pighal jaata hai, kabhi aapka care karne ka tareeka...mujhe pyaar karna aur kabhi sirf yeh ehsaas ki aap, aap hain. aap mere haii Shayad pyaar ka koi ek reason hota hi nahi. Kuch log bas dil ko apne lagne lagte hain waise hi shyd aap mujhe lagte hooo 🌻💗 \n\n"+
"Mujhe aapki yeh baat bahut pasand hai ki aap har cheez ko dil se karte hain. apne logon ki parwah karte hain aur chahe kitne bhi strong dikhte ho... phir bhi aapke dil mein kitni softness hai, woh main mehsoos kar paati hoon. aap itne kind or innocent hoo Shayad isi wajah se main aapse itna jud gayi hoon.🫠🌟💕\n\n"+
"Kabhi kabhi door rehna mushkil lagta hai. Jab aapka din kharab hota hai, mann karta hai bas aapke paas baith jaun. Jab aap khush hote hain, mann karta hai woh khushi saamne se dekhun. Jab aap thak jaate hain, mann karta hai bas itna kahun, Ab thoda aaraam kar lijiye.Shayad long-distance mein pyaar ka matlab hi yeh hota hai... har pal paas rehne ki chahat, chahe paas na ho sakein.🫠🤌🏻 \n\n"+
"Kabhi kabhi mujhe lagta hai long-distance ne ek cheez bahut achhe se sikha raha hai kisi ko sirf dekhkar nahi, balki uski har baat, har aadat aur har ehsaas se pyaar karna \n\n"+
"Aaj aapke birthday par main bas itna kehna chahti hoon ki kabhi mat badliyega. Wahi insaan baniyega jisse dekhkar mujhe pehle crush hua tha... aur jisse jaante jaante mujhe pyaar ho gaya.🥹🫀🧿🫶🏻 \n\n"+
"Aur haan... 🥹🤌🏻 ek birthday wish meri bhi hai. Agla birthday sirf phone ki screen par nahi, balki aapke saamne baithkar wish karna hai. Mujhe bas itna sa khwab sach hote dekhna hai. aapke sath 😭💋\n\n"+
"Happy Birthday babyyyy... aur yaad rakhiye, chahe humare beech kitni bhi doori ho, mere dil mein aapki jagah kabhi kam nahi hogi. 🥺🤍 Bas hamesha khush rehna, your the source of my happiness sooo smile karte rehna aur apna khayal rakhna bubu 😘💖\n\n"+
"Once again Happy Birthday mera baccha 🥰🤍";


let i=0;


function typing(){

if(i < message.length){

document.getElementById("secretText").innerHTML += 
message.charAt(i) == "\n" ? "<br>" : message.charAt(i);

i++;

setTimeout(typing,60);

}

}

typing();



setInterval(function(){

let item=document.createElement("div");

item.className="flower";

let emojis=["🌸","❤️","💗","🌹","💕"];

item.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];

item.style.left=Math.random()*100+"%";

item.style.fontSize=(20+Math.random()*20)+"px";

document.body.appendChild(item);


setTimeout(function(){

item.remove();

},5000);


},300);

}
const container = document.getElementById("falling-container");

if(container){
    setInterval(() => {

        const item = document.createElement("div");
        item.className = "fall";

        const emojis = ["❤️","🌸","🌹","💖","🌺","💕"];
        item.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];

        item.style.left = Math.random()*100 + "vw";
        item.style.fontSize = (18 + Math.random()*18) + "px";
        item.style.animationDuration = (5 + Math.random()*5) + "s";

        container.appendChild(item);

        setTimeout(()=>{
            item.remove();
        },10000);

    },400);
}
function checkPassword(){

    let pass = document.getElementById("password").value;

    if(pass === "tanviloves@mit"){

        window.location.href = "kit.html";

    }else{

        alert("Oops! ❤️\n\nThis surprise is only for my Sirr jiiiii 🥰");

    }

}