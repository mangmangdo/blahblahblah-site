// Shared by index.html (English) and ko/index.html (Korean). The page's lang picks the strings.
{
const CONTACT = 'advisor@adsurgo.org'; // 문의 받는 이메일
const TEXT = {
  en: {
    kinds: ['Single kit','Two-pack','Workshop','Wholesale for my shop'],
    hello: 'Hi blah blah blah,', kind: 'Inquiry: ', qty: 'Quantity / group size: ', dates: 'In Korea: ',
    thanks: 'Thanks,',
    byMail: "Email didn't open? Copy this and send it to us.", byDm: 'Copied. Paste it in the DM and hit send.', byDmFail: 'Copy this, then paste it in the DM.',
    subject: 'blah blah blah inquiry: ',
    sendTo: a => 'Send it to '+a, noContact: 'Our contact email is coming soon.',
    copy: 'Copy message', copied: 'Copied', copyFail: 'Select the text to copy'
  },
  ko: {
    kinds: ['1팩','2팩 세트','체험','매장 납품'],
    hello: '안녕하세요, blah blah blah 담당자님.', kind: '문의 종류: ', qty: '수량/인원: ', dates: '희망 날짜: ',
    thanks: '감사합니다.',
    byMail: '메일이 안 열렸다면 아래 글을 복사해서 보내 주세요.', byDm: '문의 글을 복사했어요. DM 창에 붙여 넣고 보내 주세요.', byDmFail: '아래 글을 복사해서 DM 창에 붙여 넣어 주세요.',
    subject: 'blah blah blah 문의: ',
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
box.addEventListener('change', syncFields);
document.querySelectorAll('[data-pick]').forEach(a=>a.addEventListener('click',()=>{
  document.getElementById('k'+a.dataset.pick).checked = true;
  syncFields();
}));
// 숙소·가게 사장님용 페이지(host/)에서 ?for=shop#inquire 로 오면 '매장 납품'을 미리 골라 둔다
if (new URLSearchParams(location.search).get('for') === 'shop') {
  document.getElementById('k3').checked = true;
  addEventListener('load', () => document.getElementById('inquire').scrollIntoView({behavior:'instant'})); // 위쪽 사진이 늦게 떠서 밀린 자리를 다시 맞춤
}
syncFields();
const v = id => { const el = document.getElementById(id); return el.closest('[hidden]') ? '' : el.value.trim(); };
const out = document.getElementById('out'), txt = document.getElementById('txt'), to = document.getElementById('to');
// 고른 종류와 적은 내용으로 문의 글을 만들고, DM(by='dm')인지 메일(by='mail')인지에 맞는 안내를 보여 줌
const write = by => {
  const kind = (document.querySelector('input[name=kind]:checked')||{}).value||'';
  const lines = [
    T.hello,'',
    T.kind+kind,
    v('qty') ? T.qty+v('qty') : '',
    v('dates') ? T.dates+v('dates') : '',
    v('msg') ? '\n'+v('msg') : '',
    '', T.thanks, v('name')
  ].filter((l,i,a)=>l!==''||(a[i-1]!==''));
  txt.textContent = lines.join('\n').trim();
  out.dataset.sent = by;
  to.textContent = CONTACT ? T.sendTo(CONTACT) : T.noContact;
  const mail = document.getElementById('mail');
  mail.href = 'mailto:'+CONTACT+'?subject='+encodeURIComponent(T.subject+kind)+'&body='+encodeURIComponent(txt.textContent);
  out.style.display = 'block';
};
const reveal = () => out.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
const say = t => { document.getElementById('outmsg').textContent = t; };
document.getElementById('f').addEventListener('submit', e=>{
  e.preventDefault();
  write('mail');
  say(T.byMail);
  if (CONTACT) location.href = document.getElementById('mail').href; // 메일 앱을 바로 연다. 안 열리는 브라우저를 위해 아래 글·복사 버튼도 함께 보여 줌
  reveal();
});
// DM 창은 링크가 연다. 복사가 끝나기를 기다렸다가 열면 휴대폰 브라우저가 새 창을 막으므로 기다리지 않는다
const dm = document.getElementById('dm');
if (!matchMedia('(pointer: coarse)').matches) dm.href = 'https://www.instagram.com/__blah_x3/'; // PC에서는 ig.me가 지원되지 않아 프로필을 연다
dm.addEventListener('click', ()=>{
  write('dm');
  const c = navigator.clipboard;
  if (c) c.writeText(txt.textContent).then(()=>say(T.byDm), ()=>say(T.byDmFail)); else say(T.byDmFail);
  reveal();
});
document.getElementById('copy').addEventListener('click', async e=>{
  try{ await navigator.clipboard.writeText(txt.textContent); e.target.textContent=T.copied; }
  catch{ e.target.textContent=T.copyFail; }
  setTimeout(()=>e.target.textContent=T.copy,1800);
});
}
