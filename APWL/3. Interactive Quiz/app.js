let questions = [
{q:"5 + 3", a:8},
{q:"10 - 4", a:6},
{q:"6 x 7", a:42},
{q:"20 / 5", a:4}
];

let currentQuestion = 0;
let score = 0;

function loadQuestion(){
document.getElementById("question").innerText =
questions[currentQuestion].q;
}

function addNumber(num){
document.getElementById("answerBox").value += num;
}

function clearAnswer(){
document.getElementById("answerBox").value = "";
}

function submitAnswer(){

let userAnswer = document.getElementById("answerBox").value;

if(userAnswer == questions[currentQuestion].a){
score++;
}

document.getElementById("score").innerText = score;

document.getElementById("answerBox").value="";

currentQuestion++;

if(currentQuestion < questions.length){
loadQuestion();
}
else{
alert("Quiz Finished! Score: "+score);
}

}

function goToQuestion(num){
currentQuestion = num;
loadQuestion();
}

loadQuestion();


let time = 60;

setInterval(function(){

time--;

document.getElementById("timer").innerText = time;

if(time == 0){
alert("Time Up!");
location.reload();
}

},1000);