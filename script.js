const dificulty = document.getElementById('dificulty');
const inputPlace = document.getElementById('input');
const submitBtn = document.getElementById('submit');
const resultMes = document.getElementById('resultMes');
const attemptMes = document.getElementById('attemptMes');
const loseSound = document.getElementById('loseSound');
const winSound = document.getElementById('winSound');
const incorrectInsert = document.getElementById('incorrectInsert');
const progressBar =  document.getElementById('progressBar');
const finish = document.getElementById('missionFailed');


let attempts = 0;
let maxAttempts;
let changeValue = 10;
let random;

function getAttempsNumber(value){
    if(value == 10) return 3;
    if(value == 50) return 4;
    if(value == 100) return 6;
};

function startGame(){
    changeValue = Number(dificulty.value);
    random = Math.floor(Math.random() * changeValue) + 1;
    attempts = 0;
    maxAttempts = getAttempsNumber(changeValue);
    progressBar.style.width = '100%';
    inputPlace.value = "";
    attemptMes.innerHTML = "";
    resultMes.innerHTML = "";
    inputPlace.focus();
};
dificulty.addEventListener('change',startGame);
submitBtn.addEventListener('click',()=>{
    let guess = Number(inputPlace.value);
    if(guess == "" || isNaN(guess)){
       resultMes.innerHTML = 'please enter a valid number';
       resultMes.style.color = 'orange';
       incorrectInsert.play();
       return;
    };
    if(guess < 1 || guess > changeValue){
        resultMes.innerHTML = `value must be between 1 & ${changeValue}`;
        resultMes.style.color = 'red';
        incorrectInsert.play();
        setTimeout(startGame,2000);
        return;
    };
    attempts++;
    const remaining = maxAttempts - attempts;
    progressBar.style.width = `${(remaining / maxAttempts) * 100}%`
    if(guess == random){
       resultMes.innerHTML = `you guessed it in ${attempts} attempts`;
       resultMes.style.color = 'blueviolet';
       winSound.play();
       setTimeout(startGame,2500);
    } else if(attempts >= maxAttempts){
        resultMes.innerHTML = `you lost , number is ${random}`;
        resultMes.style.color = 'red';
        finish.play();
        setTimeout(startGame,2500);
    }
    else if(guess < random){
        resultMes.innerHTML = 'low';
        loseSound.play();
    } else{
        resultMes.innerHTML = 'high';
        loseSound.play();
    };
    attemptMes.innerHTML = `Attempts: ${attempts} / ${maxAttempts}`;
    inputPlace.value = "";
    inputPlace.focus();
});
startGame();