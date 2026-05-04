let startButton=document.getElementById('start_button');
let startScreen=document.getElementById('start-screen');
let gameScreen=document.getElementById('game-screen');
let scoreScreen=document.getElementById('score-screen');

startButton.addEventListener('click', function(){
    
    //画面切り替え
    startScreen.style.display="none";
    gameScreen.style.display="block";

    startGame();

}, false);

let play_again_button=document.getElementById('play_again_button');
play_again_button.addEventListener('click', function(){
    
    //画面切り替え
    scoreScreen.style.display="none";
    gameScreen.style.display="block";

    startGame();

}, false);



function startGame() {

    let misstyping=0;
    let final_score=0;
    let currentLength=0;

    // 残時間表示    
    let left_time=20.0;
    let timer = setInterval(function(){
            left_time-=0.1;
            document.getElementById('left_time').textContent=left_time.toFixed(1);
            if(left_time<=0){
                clearInterval(timer);
                gameScreen.style.display="none";
                scoreScreen.style.display='block';
                final_score=current_score+currentLength;
                document.getElementById('final_score').textContent=final_score;
                document.getElementById('typing_speed').textContent=(final_score*3).toFixed(1);
                document.getElementById('miss_times').textContent=misstyping;
            }
    }, 100);


    // お題表示
    let topic_id=Math.floor(topics.length * Math.random());
    let topic_word= topics[topic_id];
    let current_score=0;
    document.getElementById('typing_topic').textContent=topic_word.japanese;
    document.getElementById('current_score').textContent=current_score;

    // お題入力
    document.geyElementById('my_typing').removeEventLißstener('keydown', typing_score(e));
    document.getElementById('my_typing').addEventListener('keydown', typing_score(e));
}

    
function typing_score(e){
        currentLength=document.getElementById('my_typing').value.length;
        if(e.key!==topic_word.roman[currentLength]){
            e.preventDefault();
            misstyping+=1;
        }
        
        // 点数加算表示,お題切り替え
        if(currentLength+1==topic_word.roman.length){
            current_score+=currentLength+1;
            document.getElementById('current_score').textContent=current_score;
            document.getElementById('my_typing').value = "";
            topic_id=Math.floor(topics.length * Math.random());
            topic_word= topics[topic_id];
            document.getElementById('typing_topic').textContent=topic_word.japanese;
            e.preventDefault();
        }
        document.getElementById('my_typing').removeEventListener('keydown', typing_score(e))
    }