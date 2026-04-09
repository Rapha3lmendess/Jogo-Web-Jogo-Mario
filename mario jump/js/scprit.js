const mario = document.querySelector('.mario');
const piper = document.querySelector('.piper');

const jump = () => {
    mario.classList.add('jump');
    
    setTimeout(() => {
    mario.classList.remove('jump'); 
    }, 500);
}

const loop = setInterval(() =>{

  const piperPosition= piper.offsetLeft;
  const marioPosition= +window.getComputedStyle(mario).bottom.replace('px','');
  
  if(piperPosition < 125 && piperPosition> 0 && marioPosition < 90 ) {

    piper.style.animation = 'none';
    piper.style.left = `${piperPosition}px`;

    mario.style.animation = 'none';
    mario.style.left = `${marioPosition}px`;
    
    mario.src = './img/game-over.png';
    mario.style.width = '75px'
    mario.style.marginLeft = '70px'
    
    clearInterval(loop);

  }

}, 10);

document.addEventListener("keydown", jump);
