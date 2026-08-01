
function showPage(n){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));document.getElementById('s'+n).classList.add('active');if(n===4)thanks();}
function makeWish(){document.getElementById('candle').textContent='💨';wish.classList.remove('hidden');next1.classList.remove('hidden')}
const lines=['Thank you...','for every memory.','every laugh.','every moment.'];function thanks(){let i=0,e=document.getElementById('thanks');e.innerHTML='';let t=setInterval(()=>{if(i<lines.length){e.innerHTML+=lines[i]+'<br><br>';i++;}else{clearInterval(t);lastBtn.classList.remove('hidden')}},2000)}
