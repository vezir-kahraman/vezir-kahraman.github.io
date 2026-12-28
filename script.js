
let siteLang=localStorage.getItem('mvk-site-language')||'en';
function applyLanguage(){
 document.documentElement.lang=siteLang;
 document.querySelectorAll('[data-en][data-tr]').forEach(el=>{el.textContent=el.getAttribute('data-'+siteLang)});
 document.querySelectorAll('.lang').forEach(btn=>{btn.textContent=siteLang==='en'?'TR':'EN'});
}
document.querySelectorAll('.lang').forEach(btn=>btn.addEventListener('click',()=>{siteLang=siteLang==='en'?'tr':'en';localStorage.setItem('mvk-site-language',siteLang);applyLanguage()}));
applyLanguage();
const year=document.getElementById('year'); if(year) year.textContent=new Date().getFullYear();
const search=document.getElementById('publicationSearch');
if(search){search.addEventListener('input',()=>{const q=search.value.toLowerCase();document.querySelectorAll('[data-publication]').forEach(card=>{card.hidden=!card.innerText.toLowerCase().includes(q)})})}
