function wish(){
    document.getElementById("message").innerHTML = `
    <b>Happy Birthday to the one who makes my world brighter every single day...🎂</b><br><br>

     You deserve all the happiness, love, and success in life. Stay amazing, always...❤️<br><br>

    Every moment with you feels special, and I'm grateful to have you in my life. Wishing you endless smiles today and always...💖<br><br>

    You are the reason so many of my days become unforgettable...🫰<br><br>

    🎉✨ Again Happy Birthday! May all your dreams come true. 🎂💝
    `;

    for(let i=0;i<100;i++){
        let confetti=document.createElement("div");
        confetti.innerHTML=["🎉","✨","🎊","💖","⭐"][Math.floor(Math.random()*5)];
        confetti.style.position="absolute";
        confetti.style.left=Math.random()*100+"vw";
        confetti.style.top="-20px";
        confetti.style.fontSize=(20+Math.random()*20)+"px";
        confetti.style.animation=`fall ${3+Math.random()*3}s linear`;
        document.body.appendChild(confetti);

        setTimeout(()=>confetti.remove(),6000);
    }
}

const style=document.createElement("style");
style.innerHTML=`
@keyframes fall{
0%{transform:translateY(0) rotate(0deg);}
100%{transform:translateY(110vh) rotate(720deg);}
}`;
document.head.appendChild(style);
