{
// label stacked table cells on phones
for(const c of document.querySelectorAll('.stack td')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}
// quizzes
const qd=document.getElementById('quizdata');
if(qd){
  const Q=JSON.parse(qd.textContent),box=document.getElementById('quiz');
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  box.innerHTML=Q.map((q,i)=>`<div class="qz"><p class="q">${i+1}. ${q.q}</p>${q.o.map((o,j)=>`<label><input type="radio" name="q${i}" id="q${i}_${j}" value="${j}"> <span>${o}</span></label>`).join('')}<p class="fb" id="fb${i}" hidden></p></div>`).join('');
  box.addEventListener('change',e=>{const m=e.target.name.match(/^q(\d+)$/);if(!m)return;const i=+m[1],q=Q[i],ok=+e.target.value===q.a,fb=document.getElementById('fb'+i);
    fb.hidden=false;fb.className='fb'+(ok?' ok':'');fb.innerHTML=`<b>${ok?'Tepat.':'Belum tepat.'}</b> ${q.e}`});
}
// checklists remembered per viewer
document.querySelectorAll('.check').forEach(ul=>{const key='pk-'+ul.dataset.key;let st={};try{st=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
  ul.querySelectorAll('input').forEach(c=>{c.checked=!!st[c.id];c.addEventListener('change',()=>{st[c.id]=c.checked;try{localStorage.setItem(key,JSON.stringify(st))}catch(e){}})})});
// copy CSV data
document.querySelectorAll('[data-csv]').forEach(b=>b.addEventListener('click',async()=>{const msg=b.parentElement.querySelector('.msg');
  try{const r=await fetch(b.dataset.csv);const t=await r.text();
    if(b.dataset.mode==='show'){const pre=document.getElementById(b.dataset.target);pre.textContent=t;pre.hidden=false;msg.textContent='Data ditampilkan di bawah.';return}
    await navigator.clipboard.writeText(t.replace(/,/g,'\t'));msg.textContent='Tersalin. Tempel (Ctrl+V) ke sel A1 di Excel atau ke JASP/SPSS.'}
  catch(e){msg.textContent='Tidak bisa menyalin di peramban ini. Pakai tombol Tampilkan data lalu salin manual, atau minta file dari dosen.'}}));
}
