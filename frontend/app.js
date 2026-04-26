let startButton=document.getElementById('start_button');
startButton.addEventListener('click', function(){
    let startScreen=document.getElementById('start-screen');
    let gameScreen=document.getElementById('game-screen');

    startScreen.style.display="none";
    gameScreen.style.display="block";

}, false);