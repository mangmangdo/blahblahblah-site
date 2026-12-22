// Shared by index.html (English) and ko/index.html (Korean). The page's lang picks the strings.
{
const CONTACT = 'advisor@adsurgo.org'; // 문의 받는 이메일
const TEXT = {
  en: {
    kinds: ['Single kit','Two-pack','Workshop','Wholesale for my shop'],
    hello: 'Hi blah blah blah,', kind: 'Inquiry: ', qty: 'Quantity / group size: ', dates: 'In Korea: ',
    thanks: 'Thanks,', noName: '(your name)', subject: 'blah blah blah inquiry: ',
    sendTo: a => 'Send it to '+a, noContact: 'Our contact email is coming soon.',
    copy: 'Copy message', copied: 'Copied', copyFail: 'Select the text to copy'
  },
  ko: {
    kinds: ['1팩','2팩 세트','체험','매장 납품'],
    hello: '안녕하세요, blah blah blah 담당자님.', kind: '문의 종류: ', qty: '수량/인원: ', dates: '희망 날짜: ',
    thanks: '감사합니다.', noName: '(이름)', subject: 'blah blah blah 문의: ',
    sendTo: a => '받는 주소: '+a, noContact: '문의 이메일을 준비하고 있어요.',
    copy: '내용 복사', copied: '복사했어요', copyFail: '글을 직접 선택해 복사해 주세요'
  }
};
const T = TEXT[document.documentElement.lang] || TEXT.en;
const box = document.getElementById('kinds');
box.innerHTML = T.kinds.map((k,i)=>`<input type="radio" name="kind" id="k${i}" value="${k}"${i===1?' checked':''}><label for="k${i}">${k}</label>`).join('');
document.querySelectorAll('[data-pick]').forEach(a=>a.addEventListener('click',()=>{
  document.getElementById('k'+a.dataset.pick).checked = true;
}));
const v = id => document.getElementById(id).value.trim();
const out = document.getElementById('out'), txt = document.getElementById('txt'), to = document.getElementById('to');
document.getElementById('f').addEventListener('submit', e=>{
  e.preventDefault();
  const kind = (document.querySelector('input[name=kind]:checked')||{}).value||'';
  const lines = [
    T.hello,'',
    T.kind+kind,
    v('qty') ? T.qty+v('qty') : '',
    v('dates') ? T.dates+v('dates') : '',
    v('msg') ? '\n'+v('msg') : '',
    '', T.thanks, v('name')||T.noName, v('email')
  ].filter((l,i,a)=>l!==''||(a[i-1]!==''));
  txt.textContent = lines.join('\n');
  to.textContent = CONTACT ? T.sendTo(CONTACT) : T.noContact;
  const mail = document.getElementById('mail');
  mail.style.display = CONTACT ? '' : 'none';
  mail.href = 'mailto:'+CONTACT+'?subject='+encodeURIComponent(T.subject+kind)+'&body='+encodeURIComponent(txt.textContent);
  out.style.display = 'block';
  out.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
});
document.getElementById('copy').addEventListener('click', async e=>{
  try{ await navigator.clipboard.writeText(txt.textContent); e.target.textContent=T.copied; }
  catch{ e.target.textContent=T.copyFail; }
  setTimeout(()=>e.target.textContent=T.copy,1800);
});
}
