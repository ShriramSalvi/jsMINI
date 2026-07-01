
const weightIP = document.querySelector('#WeightIP');
const heightIP = document.querySelector('#HeightIP');
const submitBTN=document.querySelector('#submitBTN');
const result=document.querySelector('#result');

submitBTN.addEventListener('click',()=>{
  // Overrides even the stubborn "!important" rules in your CSS
result.style.display="block";
 result.innerHTML=`<h4>BMI=${weightIP.value*heightIP.value}</h4>`
})