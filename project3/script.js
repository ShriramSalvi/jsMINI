
let chance=4;

let winFlag=false;
let lostFlag=false;

const enemyId = Math.floor(Math.random() * 6) + 1;

console.log(enemyId);

let chanceLeft=document.querySelector("#chanceLeft");
let resultSection=document.querySelector("#resultSection");

let EnemyArray= document.querySelector("#EnemyContainer");

EnemyArray.addEventListener('click',(event)=>{

   chance-=1;
   // winning position
  if(!lostFlag && event.target.id == enemyId){
    document.getElementById(enemyId).remove();
    let result= document.createElement("h1");
    result.textContent="You Win!!!"
    resultSection.appendChild(result);
    winFlag=true;
    setTimeout(()=>{
     window.location.reload();
    },9000)
    }
 else {
    chanceLeft.textContent=`Chance Left:${chance}`;
    targetToRemove = event.target.id;
    document.getElementById(targetToRemove).remove();
  }
   if(!winFlag && chance==0){
    let result= document.createElement("h1");
    result.textContent="You Lost!!!"
    resultSection.appendChild(result);
    lostFlag=true;

   setTimeout(()=>{
     window.location.reload();
    },9000)
  }
})

