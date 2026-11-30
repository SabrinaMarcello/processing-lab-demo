'use strict';
document.addEventListener('DOMContentLoaded',()=>{
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=q=>q.type==='multi'?q.answer.map(i=>`${Number(i)+1}. ${q.options[Number(i)]}`).join('; '):q.type==='number'?'+$'+q.answer.toFixed(2):`${Number(q.answer)+1}. ${q.options[Number(q.answer)]}`;
document.getElementById('key').innerHTML=`<section class="block"><h2>Practice walkthrough</h2>${LAB.practiceKey.map(([title,answer])=>`<div class="result-item"><h3>${e(title)}</h3><p>${e(answer)}</p></div>`).join('')}</section><section class="block"><h2>Final assessment answers</h2><p>10 items, one point each. 8/10 = 80%, passing. Select every correct answer and no extra answers on multi-select items.</p>${LAB.questions.map(q=>`<div class="result-item"><h3>${q.id} · ${e(q.title)}</h3><p><strong>${e(text(q))}</strong></p><p>${e(q.why)}</p></div>`).join('')}</section>`;
});
