function createHeart() {
  const heart = document.createElement("div");
  heart.className="heart";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 2 + 3 +"s";
  document.body.appendChild(heart);
  setTimeout(() =>{ heart.remove();},5000);
}

function sendLove() {
  let name = "Oscar";
  let message = document.getElementById("message");
  message.innerHTML="I Love You, "+name,"1";
setTimeout(()=>{
  message.style.opacity = 1;
},100);

  for (let i = 0; i < 50; i++) {
    setTimeout(createHeart, i * 100);
  }
}

sendLove();
