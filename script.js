document.documentElement.classList.add('js');
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
const tabs=document.querySelector('.tabs'),panels=[...document.querySelectorAll('.panel')];
const names=['Connection','Compassion','Coping','Community','Care'];
const buttons=names.map((name,i)=>{const b=document.createElement('button');b.type='button';b.id='tab'+i;b.textContent=name;b.setAttribute('role','tab');b.setAttribute('aria-controls',panels[i].id);panels[i].setAttribute('role','tabpanel');panels[i].setAttribute('aria-labelledby',b.id);panels[i].tabIndex=0;b.addEventListener('click',()=>select(i));b.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight')j=(i+1)%names.length;else if(e.key==='ArrowLeft')j=(i+names.length-1)%names.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=names.length-1;else return;e.preventDefault();select(j);buttons[j].focus();});tabs.append(b);return b;});
function select(i){buttons.forEach((b,j)=>{b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1;panels[j].hidden=i!==j;});}select(0);
