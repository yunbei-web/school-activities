const photos=['cover-01.jpg','cover-02.jpg','cover-03.jpg','cover-04.jpg','cover-05.jpg','cover-06.jpg','cover-08.jpg','cover-09.jpg','cover-10.jpg','cover-11.jpg','cover-12.jpg','cover-13.jpg','cover-14.jpg','cover-15.jpg','cover-16.jpg','cover-17.jpg','cover-18.jpg','cover-19.jpg','cover-20.jpg','cover-21.jpg','cover-22.jpg'];
const hero=document.querySelector('.hero'),field=document.querySelector('.photo-field');
const spots=[[8,18],[25,17],[47,11],[72,16],[92,20],[12,40],[29,34],[72,34],[89,43],[7,63],[26,66],[76,65],[94,66],[12,84],[32,87],[51,91],[70,86],[89,84],[43,23],[58,72],[18,51],[84,53]];
photos.forEach((src,i)=>{const im=document.createElement('img');im.className='hero-photo';im.src=src;im.alt='';im.style.left=spots[i][0]+'%';im.style.top=spots[i][1]+'%';im.style.setProperty('--rot',`${(i%2?1:-1)*(2+(i*7)%5)}deg`);im.style.transitionDelay=`${Math.min(i*24,420)}ms`;field.append(im)});
const grid=document.querySelector('.gallery-grid');photos.forEach((src,i)=>{const im=document.createElement('img');im.src=src;im.alt=`校外学习的照片 ${i+1}`;im.loading='lazy';grid.append(im)});
requestAnimationFrame(()=>requestAnimationFrame(()=>hero.classList.add('started')));
