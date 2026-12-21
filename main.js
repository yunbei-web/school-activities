const photos=Array.from({length:22},(_,i)=>i+1).filter(n=>n!==7).map(n=>`images/cover-${String(n).padStart(2,'0')}.jpg`);
const hero=document.querySelector('.hero'),field=document.querySelector('.photo-field');
const spots=[[8,18],[25,17],[47,11],[72,16],[92,20],[12,40],[29,34],[72,34],[89,43],[7,63],[26,66],[76,65],[94,66],[12,84],[32,87],[51,91],[70,86],[89,84],[43,23],[58,72],[18,51],[84,53]];
photos.forEach((src,i)=>{const im=document.createElement('img');im.className='hero-photo';im.src=src;im.alt='';im.style.left=spots[i][0]+'%';im.style.top=spots[i][1]+'%';im.style.setProperty('--rot',`${(i%2?1:-1)*(2+(i*7)%5)}deg`);im.style.transitionDelay=`${Math.min(i*24,420)}ms`;field.append(im)});
const grid=document.querySelector('.gallery-grid');photos.forEach((src,i)=>{const im=document.createElement('img');im.src=src;im.alt=`校外学習の写真 ${i+1}`;im.loading='lazy';grid.append(im)});
// Begin as soon as the page is ready; do not wait for every full-size photo to finish downloading.
requestAnimationFrame(()=>requestAnimationFrame(()=>hero.classList.add('started')));

