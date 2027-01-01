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
// 수량·날짜 칸은 필요한 문의 종류(data-for)를 골랐을 때만 보임
const fields = document.querySelectorAll('[data-for]');
const syncFields = () => {
  const now = document.querySelector('input[name=kind]:checked').id.slice(1);
  fields.forEach(l => { l.hidden = !l.dataset.for.split(' ').includes(now); });
};
// 키트(1팩·2팩)를 고르면 '가격이 정해지면 알려 주세요' 글을 미리 적어 둔다. 손님이 쓰거나 고친 글은 건드리지 않는다
const NOTIFY = document.documentElement.lang === 'ko' ? '가격과 주문 방법이 정해지면 알려 주세요.' : "Please let me know the price and how to order once they're set.";
const syncNote = () => {
  const m = document.getElementById('msg');
  const kit = ['k0','k1'].includes(document.querySelector('input[name=kind]:checked').id);
  if (kit && !m.value.trim()) m.value = NOTIFY;
  else if (!kit && m.value === NOTIFY) m.value = '';
};
box.addEventListener('change', () => { syncFields(); syncNote(); });
document.querySelectorAll('[data-pick]').forEach(a=>a.addEventListener('click',()=>{
  document.getElementById('k'+a.dataset.pick).checked = true;
  syncFields(); syncNote();
}));
syncNote();
// 숙소·가게 사장님용 페이지(host/)에서 ?for=shop#inquire 로 오면 '매장 납품'을 미리 골라 둔다
if (new URLSearchParams(location.search).get('for') === 'shop') {
  document.getElementById('k3').checked = true;
  syncNote();
  addEventListener('load', () => document.getElementById('inquire').scrollIntoView({behavior:'instant'})); // 위쪽 사진이 늦게 떠서 밀린 자리를 다시 맞춤
}
syncFields();
const v = id => { const el = document.getElementById(id); return el.closest('[hidden]') ? '' : el.value.trim(); };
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
    '', T.thanks, v('name')||T.noName
  ].filter((l,i,a)=>l!==''||(a[i-1]!==''));
  txt.textContent = lines.join('\n');
  to.textContent = CONTACT ? T.sendTo(CONTACT) : T.noContact;
  const mail = document.getElementById('mail');
  mail.style.display = CONTACT ? '' : 'none';
  mail.href = 'mailto:'+CONTACT+'?subject='+encodeURIComponent(T.subject+kind)+'&body='+encodeURIComponent(txt.textContent);
  out.style.display = 'block';
  if (CONTACT) location.href = mail.href; // 메일 앱을 바로 연다. 안 열리는 브라우저를 위해 아래 글·복사 버튼도 함께 보여 줌
  out.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
});
document.getElementById('copy').addEventListener('click', async e=>{
  try{ await navigator.clipboard.writeText(txt.textContent); e.target.textContent=T.copied; }
  catch{ e.target.textContent=T.copyFail; }
  setTimeout(()=>e.target.textContent=T.copy,1800);
});
}
