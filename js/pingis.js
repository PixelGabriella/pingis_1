let canvas = document.querySelector("canvas");
let c = canvas.getContext("2d");

let x = 200;
let y = 150;
let xHastighet = 2;
let yHastighet = 2;
let racketstorlek = 10;
let spelID;          // håller intervallet
let förlorat = false; 


function ritning(){
  c.clearRect(0,0,400,300);
  if (y > 290){
    yHastighet = -2;
  }
  if (y < 0){
    yHastighet = 2;
  }
  if (x > 390){
    xHastighet = -2;
  }
  if (x < 20 && y > racketstorlek && y < racketstorlek+100){
    xHastighet = 2;
  }
  // STOPPA SPELET
  if (x < 0 && !förlorat){
    console.log("Du förlorade");
    förlorat = true;
    clearInterval(spelID); // stoppar spelet
    return; // rita inget mer
  }
  x = x + xHastighet; 
  y = y + yHastighet;
  c.fillRect(x,y,10,10);
  c.fillRect(10, racketstorlek, 10, 100);
}

function tangent(tg){
  if (tg.keyCode == 40 && racketstorlek < 200){
    racketstorlek = racketstorlek + 10;
  }
  if (tg.keyCode == 38 && racketstorlek > 0){
    racketstorlek = racketstorlek - 10;
  }
}
spelID = setInterval(ritning, 20); window.addEventListener("keydown", tangent);