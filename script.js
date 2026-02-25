// LIVE CLOCK
function updateClock(){
let now = new Date();
let clock = document.getElementById("clock");
if(clock){
clock.innerHTML = now.toLocaleTimeString();
}
}
setInterval(updateClock,1000);

// MOTIVATIONAL MESSAGE
function showMessage(){
let messages = [
"Keep learning every day!",
"Practice makes perfect!",
"You are capable of great things!",
"Never give up!",
"Small steps lead to big success!"
];
let random = Math.floor(Math.random()*messages.length);
let msg = document.getElementById("message");
if(msg){
msg.innerHTML = messages[random];
}
}

// DARK MODE
function toggleDarkMode(){
document.body.classList.toggle("dark");
}

// MULTIPLICATION TABLE
function generateTable(){
let num = parseInt(document.getElementById("tableNumber").value);
let resultDiv = document.getElementById("tableResult");

if(isNaN(num)){
resultDiv.innerHTML = "Please enter a valid number";
return;
}

let output = "";
for(let i=1;i<=10;i++){
output += num + " x " + i + " = " + (num*i) + "<br>";
}
resultDiv.innerHTML = output;
}

// MINI MATH GAME
function generateQuestion(){
let a = Math.floor(Math.random()*20);
let b = Math.floor(Math.random()*20);
let question = document.getElementById("question");
if(question){
question.innerHTML = a + " + " + b + " = ?";
document.getElementById("answer").dataset.correct = a+b;
}
}

function checkAnswer(){
let user = parseInt(document.getElementById("answer").value);
let correct = parseInt(document.getElementById("answer").dataset.correct);

if(user === correct){
alert("Correct 🎉");
}else{
alert("Wrong ❌ Correct Answer: " + correct);
}
generateQuestion();
}

// SIMPLE CALCULATOR
function calculate(operator){
let n1 = parseFloat(document.getElementById("num1").value);
let n2 = parseFloat(document.getElementById("num2").value);
let result;

if(isNaN(n1) || isNaN(n2)){
document.getElementById("calcResult").innerHTML="Please enter both numbers";
return;
}

if(operator==="+") result = n1+n2;
if(operator==="-") result = n1-n2;
if(operator==="*") result = n1*n2;
if(operator==="/") result = n2!==0 ? n1/n2 : "Cannot divide by zero";

document.getElementById("calcResult").innerHTML="Result: " + result;
}