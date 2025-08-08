
// Simple interactivity + lightweight confetti
document.addEventListener('DOMContentLoaded', ()=>{
  const modal = document.getElementById('letter-modal');
  const open = document.getElementById('open-letter');
  const close = document.getElementById('close-letter');
  const copyBtn = document.getElementById('copy-link');
  const dlBtn = document.getElementById('download-letter');
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext && canvas.getContext('2d');
  let confettiPieces = [];

  function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function spawnConfetti(){
    confettiPieces = [];
    const colors = ['#ffd166','#06d6a0','#118ab2','#ef476f','#8338ec','#ffd6a5'];
    for(let i=0;i<120;i++){
      confettiPieces.push({
        x: Math.random()*canvas.width,
        y: Math.random()*-canvas.height,
        r: 6+Math.random()*8,
        d: Math.random()*40+10,
        color: colors[Math.floor(Math.random()*colors.length)],
        tilt: Math.random()*10,
        speed: 2+Math.random()*4
      });
    }
    requestAnimationFrame(updateConfetti);
    setTimeout(()=> confettiPieces = [], 3000);
  }

  function updateConfetti(){
    if(!confettiPieces.length) return ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    confettiPieces.forEach((p)=>{
      p.y += p.speed;
      p.x += Math.sin(p.y/20)*2;
      p.tilt += 0.05;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.tilt);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.r/2, -p.r/2, p.r, p.r*0.6);
      ctx.restore();
    });
    requestAnimationFrame(updateConfetti);
  }

  open?.addEventListener('click', ()=>{
    modal.setAttribute('aria-hidden','false');
    spawnConfetti();
  });
  close?.addEventListener('click', ()=>{
    modal.setAttribute('aria-hidden','true');
  });
  modal.addEventListener('click', (e)=>{
    if(e.target === modal) modal.setAttribute('aria-hidden','true');
  });
  copyBtn?.addEventListener('click', async ()=>{
    try{
      await navigator.clipboard.writeText(location.href);
      copyBtn.textContent = 'Link Copied!';
      setTimeout(()=> copyBtn.textContent = 'Copy Page Link', 1800);
    }catch(e){
      copyBtn.textContent = 'Unable to copy';
      setTimeout(()=> copyBtn.textContent = 'Copy Page Link', 1800);
    }
  });

  dlBtn?.addEventListener('click', ()=>{
    const letter = `Brooklyn — A Letter\n\nBrooklyn,\n\nI love you so much. You're the best person I have ever met. Your personality, your laugh, your eyes — everything about you makes me feel safe and happy. I’m sorry for falling asleep; I really didn't mean to. I promise I’ll do better. You mean the world to me and I want a future where we’re both happy. I’ll always want what’s best for you.\n\nYours,\nChristian \u2661`;
    const blob = new Blob([letter], {type:'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Love_Letter_for_Brooklyn.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    dlBtn.textContent = 'Downloaded';
    setTimeout(()=> dlBtn.textContent = 'Download Love Letter', 1800);
  });
});
