const $=s=>document.querySelector(s),pic=n=>`<img src="assets/p-${String(n).padStart(2,'0')}.png" alt="">`;
function foot(text,check,next){$('main').insertAdjacentHTML('beforeend',`<div class="foot"><div class="d">${text}</div><button class="img" id="go" aria-label="Submit">${pic(3)}</button></div>`);
$('#go').onclick=()=>location.href=check()?next:'submissionerror.html'}
const ADS=[['YOU WON A FREE BOX!!!','https://en.wikipedia.org/wiki/Special:Random'],['Hot singles (cardboard) near you','https://en.wikipedia.org/wiki/Cardboard_box'],['Download more RAM','https://neal.fun'],['Click to see space stuff','https://apod.nasa.gov/apod/'],['Where is the pointer??','https://pointerpointer.com']];
function ad(x,y){const[t,u]=ADS[Math.random()*ADS.length|0],a=document.createElement('div');a.className='ad d';
a.style.left=(x??Math.random()*Math.max(0,innerWidth-240))+'px';a.style.top=(y??Math.random()*Math.max(0,innerHeight-160))+'px';
a.innerHTML=`<button aria-label="Close ad">X</button><a href="${u}" target="_blank" rel="noopener">${t}</a>`;a.firstChild.onclick=()=>a.remove();document.body.append(a)}
function ads(perMin){hot();setTimeout(ad,5000);if(perMin)setInterval(()=>document.hidden||ad(),60000/perMin)}
const HOT=['hot cardboards in ur area','Click me for spicy cardboards','Soggy wet cardboards'];
function hot(){setInterval(()=>{if(document.hidden)return;ad();const a=document.body.lastElementChild,l=a.querySelector('a');a.style.zIndex=8;l.textContent=HOT[Math.random()*HOT.length|0];l.href='https://en.wikipedia.org/wiki/Cardboard'},19000)}
