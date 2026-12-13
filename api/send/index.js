<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Данила & Ангелина — Приглашение на свадьбу</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Great+Vibes&family=Montserrat:wght@300;400;500&display=swap" rel="stylesheet">
<style>
:root{--bg1:#e6eaf0;--ink:#2c3a52;--ink2:#4a5568;--ink3:#718096;--accent:#5c6b8a;--accent2:#46536e;--serif:'Cormorant Garamond',serif;--script:'Great Vibes',cursive;--sans:'Montserrat',sans-serif}
*{margin:0;padding:0;box-sizing:border-box}html{scroll-behavior:smooth}
body{font-family:var(--sans);color:var(--ink);overflow-x:hidden;background:var(--bg1);position:relative}
body::before,body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:0}
body::before{background:linear-gradient(115deg,transparent 20%,rgba(255,255,255,.55) 38%,transparent 55%),linear-gradient(200deg,transparent 55%,rgba(255,255,255,.4) 72%,transparent 88%)}
body::after{background:linear-gradient(70deg,transparent 60%,rgba(180,190,210,.25) 78%,transparent 92%)}
.wrap{position:relative;z-index:1}section{max-width:1180px;margin:0 auto;padding:110px 24px;position:relative}
.script{font-family:var(--script);font-weight:400}.up{text-transform:uppercase;letter-spacing:4px;font-size:.72rem}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:15px 38px;border-radius:50px;font-family:var(--sans);font-size:.85rem;font-weight:500;text-decoration:none;cursor:pointer;border:none;transition:.3s}
.btn--p{background:var(--accent);color:#fff}.btn--p:hover{background:var(--accent2);transform:translateY(-2px);box-shadow:0 12px 28px rgba(92,107,138,.3)}
.btn--o{background:transparent;color:var(--accent);border:1.5px solid var(--accent)}.btn--o:hover{background:var(--accent);color:#fff}
.a-up,.a-l,.a-r,.a-in{opacity:0;transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1)}
.a-up{transform:translateY(45px)}.a-l{transform:translateX(-50px)}.a-r{transform:translateX(50px)}.a-in{transform:scale(.94)}
.a-up.v,.a-l.v,.a-r.v,.a-in.v{opacity:1;transform:none}
.hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:40px 20px}
.hero .lbl{color:var(--ink3);margin-bottom:70px;animation:fd .9s .2s both}
.hero .sc{font-size:2.2rem;color:var(--ink2);margin-bottom:14px;animation:fu 1s .5s both}
.hero h1{font-family:var(--serif);font-weight:400;font-size:clamp(2.8rem,10vw,7rem);line-height:1.05;animation:fu 1s .8s both}
.hero h1 .amp{font-style:italic;font-weight:300;color:var(--accent);font-size:.62em;margin:0 14px}
.hero .dt{display:flex;gap:16px;align-items:center;margin-top:34px;font-family:var(--serif);font-size:1.4rem;color:var(--ink2);animation:fu 1s 1.1s both}
.hero .dt i{width:4px;height:4px;border-radius:50%;background:var(--ink3);display:inline-block}
.hero .scr{position:absolute;bottom:36px;left:50%;transform:translateX(-50%);text-align:center;color:var(--ink3);animation:fu 1s 1.4s both}
.hero .scr p{font-size:.78rem;margin-bottom:8px}.hero .scr span{font-size:1.4rem;display:inline-block;animation:bnc 2s infinite}
@keyframes fu{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
@keyframes fd{from{opacity:0;transform:translateY(-18px)}to{opacity:1;transform:none}}
@keyframes bnc{0%,100%{transform:translateY(0)}40%{transform:translateY(8px)}60%{transform:translateY(4px)}}
.std{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center}
.std__l h2{font-family:var(--serif);font-size:3rem;margin-bottom:6px}.std__l .script{font-size:2rem;color:var(--accent);margin-bottom:26px}
.std__l p{font-size:.92rem;color:var(--ink2);line-height:2;font-weight:300;max-width:420px}
.std__r{text-align:center}.std__r .big{font-family:var(--serif);font-size:3.4rem;letter-spacing:4px}
.std__r .mo{font-size:.78rem;letter-spacing:4px;text-transform:uppercase;color:var(--ink3);margin:6px 0 22px}
.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;max-width:330px;margin:0 auto}
.cal b{font-size:.68rem;color:var(--ink3);font-weight:400;text-transform:uppercase;padding:6px 0}
.cal span{font-size:.85rem;color:var(--ink2);width:38px;height:38px;display:flex;align-items:center;justify-content:center;margin:0 auto;border-radius:50%}
.cal span.hi{background:var(--ink);color:#fff;font-weight:500}
.venue{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center}
.venue__img{width:100%;max-width:440px;aspect-ratio:3/4;border-radius:220px 220px 18px 18px;overflow:hidden;box-shadow:0 30px 60px rgba(44,58,82,.12);margin:0 auto}
.venue__img img{width:100%;height:100%;object-fit:cover}
.venue__i h2{font-family:var(--serif);font-size:3rem;margin-bottom:6px}.venue__i .script{font-size:2rem;color:var(--accent);margin-bottom:26px}
.venue__i .ad{font-size:.92rem;color:var(--ink2);line-height:1.9;margin-bottom:38px;font-weight:300}.venue__i .bt{display:flex;gap:18px;flex-wrap:wrap}
.timing{text-align:center}.timing h2{font-family:var(--serif);font-size:3rem}.timing .script{font-size:2rem;color:var(--accent);margin:6px 0 70px}
.tl{position:relative;max-width:720px;margin:0 auto}
.tl::before{content:"";position:absolute;left:50%;top:10px;bottom:10px;width:1.5px;background:var(--ink3);opacity:.4;transform:translateX(-50%)}
.tl__i{position:relative;margin-bottom:70px;width:50%}
.tl__i:nth-child(odd){left:0;padding-right:46px;text-align:right}.tl__i:nth-child(even){left:50%;padding-left:46px;text-align:left}
.tl__i::after{content:"";position:absolute;top:18px;width:9px;height:9px;border-radius:50%;background:var(--ink)}
.tl__i:nth-child(odd)::after{right:-4.5px}.tl__i:nth-child(even)::after{left:-4.5px}
.tl__ic{width:64px;height:64px;margin-bottom:12px;opacity:.75}.tl__i:nth-child(odd) .tl__ic{margin-left:auto}
.tl__ic svg{width:100%;height:100%;stroke:var(--ink);fill:none;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}
.tl__t{font-family:var(--serif);font-size:2.1rem}.tl__e{font-size:.82rem;color:var(--ink2);font-weight:300;margin-top:4px}
.dc{text-align:center}.dc h2{font-family:var(--serif);font-size:3rem}
.dc .txt{font-size:.9rem;color:var(--ink2);max-width:560px;margin:18px auto 46px;line-height:1.9;font-weight:300}
.pal{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-bottom:70px}
.pal i{width:68px;height:88px;border-radius:34px 34px 0 0;display:block;transition:.3s}.pal i:hover{transform:translateY(-6px) scale(1.05)}
.dc__g{display:grid;grid-template-columns:1fr 1fr;gap:60px;text-align:left}
.dc__g h3{font-size:.82rem;letter-spacing:3px;text-transform:uppercase;color:var(--ink2);margin-bottom:24px;font-weight:400}
.dc__g .gal{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.dc__g .gal img{width:100%;height:170px;object-fit:cover;border-radius:10px;box-shadow:0 12px 28px rgba(44,58,82,.1);transition:.3s}
.dc__g .gal img:hover{transform:scale(1.04)}
.cd{text-align:center}.cd h2{font-family:var(--serif);font-size:3rem}.cd .script{font-size:2rem;color:var(--accent);margin:6px 0 50px}
.cd__grid{display:flex;justify-content:center;gap:46px;flex-wrap:wrap}
.cd__b{text-align:center}.cd__b b{font-family:var(--serif);font-weight:400;font-size:4rem;display:block;line-height:1;min-width:84px}
.cd__b span{font-size:.72rem;text-transform:uppercase;letter-spacing:3px;color:var(--ink3);margin-top:8px;display:block}
.wish{text-align:center}.wish h2{font-family:var(--serif);font-size:3rem}.wish .script{font-size:2rem;color:var(--accent);margin:6px 0 46px}
.wish__stage{max-width:640px;margin:0 auto;min-height:120px;display:flex;align-items:center;justify-content:center}
.wish__slide{display:none;font-size:.95rem;color:var(--ink2);line-height:2;font-weight:300;animation:fd .5s}.wish__slide.on{display:block}
.wish__nav{display:flex;align-items:center;justify-content:center;gap:22px;margin-top:40px}
.wish__nav button{width:46px;height:46px;border-radius:50%;border:none;background:rgba(255,255,255,.7);color:var(--ink);font-size:1.1rem;cursor:pointer;transition:.3s;box-shadow:0 6px 16px rgba(44,58,82,.08)}
.wish__nav button:hover{background:#fff;transform:scale(1.08)}.wish__nav .cnt{font-size:.85rem;color:var(--ink3);min-width:34px}
.ct{text-align:center}.ct h2{font-family:var(--serif);font-size:3rem;margin-bottom:30px}
.ct .txt{font-size:.92rem;color:var(--ink2);max-width:480px;margin:0 auto 34px;line-height:1.9;font-weight:300}
.ct__ph{font-family:var(--serif);font-size:1.7rem}.ct__nm{font-size:.85rem;color:var(--ink3);margin:6px 0 30px}
.ct .vkico{display:block;margin:0 auto 26px;width:30px;height:30px;fill:var(--ink)}
.rsvp{display:grid;grid-template-columns:.8fr 1.2fr;gap:60px;align-items:start}
.rsvp__l h2{font-family:var(--serif);font-size:3rem;margin-bottom:18px}
.rsvp__l p{font-size:.9rem;color:var(--ink2);line-height:1.9;font-weight:300}.rsvp__l .dl{font-family:var(--serif);font-size:1.6rem;margin-top:14px}
.fg{margin-bottom:26px}.fg>label{display:block;font-size:.78rem;text-transform:uppercase;letter-spacing:1.5px;color:var(--accent);margin-bottom:10px;font-weight:500}
.fg input[type=text]{width:100%;padding:14px 16px;border:1.5px solid rgba(92,107,138,.18);border-radius:10px;font-family:var(--sans);font-size:.9rem;font-weight:300;background:rgba(255,255,255,.6);outline:none;transition:.3s}
.fg input[type=text]:focus{border-color:var(--accent);background:#fff;box-shadow:0 6px 18px rgba(92,107,138,.1)}
.opt{display:flex;align-items:center;gap:10px;padding:13px 16px;border:1.5px solid rgba(92,107,138,.18);border-radius:10px;margin-bottom:10px;font-size:.9rem;color:var(--ink2);font-weight:300;cursor:pointer;background:rgba(255,255,255,.5);transition:.25s}
.opt:hover{border-color:var(--accent)}.opt input{accent-color:var(--accent);width:18px;height:18px}
.opt:has(input:checked){border-color:var(--accent);background:rgba(92,107,138,.08)}
.fg .sub{font-size:.78rem;color:var(--ink3);margin:18px 0 10px;font-weight:400}
.btn--sub{width:100%;padding:18px;font-size:.9rem;letter-spacing:2px;text-transform:uppercase;margin-top:8px}
.fin{text-align:center;min-height:80vh;display:flex;flex-direction:column;justify-content:center;align-items:center}
.fin .top{font-size:.85rem;color:var(--ink2);line-height:1.8;margin-bottom:24px}
.fin h2{font-family:var(--serif);font-size:clamp(2.4rem,7vw,4.5rem);margin-bottom:40px}
.fin h2 .amp{font-style:italic;font-weight:300;color:var(--accent);font-size:.6em;margin:0 12px}
.fin__img{width:100%;max-width:420px;aspect-ratio:3/4;border-radius:220px 220px 18px 18px;overflow:hidden;box-shadow:0 30px 60px rgba(44,58,82,.14)}
.fin__img img{width:100%;height:100%;object-fit:cover}
footer{text-align:center;padding:40px;font-size:.78rem;color:var(--ink3);letter-spacing:2px}
.note{display:none;margin-top:18px;padding:16px;border-radius:12px;font-size:.88rem;line-height:1.7}
.note.ok{background:#d4edda;color:#155724}.note.warn{background:#fff3cd;color:#856404}.note.err{background:#f8d7da;color:#721c24}
.note a{color:inherit;font-weight:600}
@media(max-width:820px){.std,.venue,.rsvp,.dc__g{grid-template-columns:1fr;gap:46px}.venue__i{text-align:center}.venue__i .bt{justify-content:center}.tl::before{left:14px}.tl__i{width:100%;left:0!important;padding:0 0 0 46px!important;text-align:left!important}.tl__i::after{left:9px!important;right:auto!important}.tl__i .tl__ic{margin-left:0!important}.cd__grid{gap:24px}.cd__b b{font-size:2.6rem}section{padding:80px 20px}}
</style>
</head>
<body>
<div class="wrap">
<header class="hero">
  <p class="lbl up">Приглашение на свадьбу</p>
  <p class="sc script">Один день. Целая жизнь.</p>
  <h1>Данила <span class="amp">&</span> Ангелина</h1>
  <div class="dt"><span>26</span><i></i><span>08</span><i></i><span>2027</span></div>
  <a href="#std" class="scr"><p>Разделите этот день с нами</p><span>↓</span></a>
</header>
<section class="std" id="std">
  <div class="std__l a-up"><h2>Дорогие друзья!</h2><p class="script">Save the date</p>
    <p>Дорогие наши родные и друзья! Нам будет приятно, если вы разделите с нами радость неповторимого для нас дня — дня нашей свадьбы!<br><br>Приглашаем присоединиться к нашему празднику и украсить его своим присутствием!</p></div>
  <div class="std__r a-up"><p class="big">26 · 08 · 27</p><p class="mo">Август</p>
    <div class="cal"><b>Пн</b><b>Вт</b><b>Ср</b><b>Чт</b><b>Пт</b><b>Сб</b><b>Вс</b>
      <span></span><span></span><span></span><span></span><span></span><span></span><span>1</span>
      <span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span>
      <span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span><span>15</span>
      <span>16</span><span>17</span><span>18</span><span>19</span><span>20</span><span>21</span><span>22</span>
      <span>23</span><span>24</span><span>25</span><span class="hi">26</span><span>27</span><span>28</span><span>29</span>
      <span>30</span><span>31</span></div></div>
</section>
<section class="venue">
  <div class="venue__img a-l"><img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80" alt="Место проведения"></div>
  <div class="venue__i a-r"><h2>Место проведения</h2><p class="script">Save the place!</p>
    <p class="ad">Дворец бракосочетания города Псков,<br>ул. Детская, д. 2</p>
    <div class="bt"><a class="btn btn--p" target="_blank" href="https://yandex.ru/maps/25/pskov/house/detskaya_ulitsa_2/ZkEYdQRiSEcAQFttfXRwc3hlYg==/?ll=28.332170%2C57.812463&utm_source=share&z=17">Как добраться</a>
    <button class="btn btn--o" id="calBtn">В календарь</button></div></div>
</section>
<section class="timing">
  <h2 class="a-up">Тайминг</h2><p class="script a-up">Один прекрасный день</p>
  <div class="tl">
    <div class="tl__i a-up"><div class="tl__ic"><svg viewBox="0 0 64 64"><path d="M32 6v8M26 14h12M22 14v26h20V14M22 40l-4 14h32l-4-14M30 26v10M34 26v10M26 50h12"/></svg></div><p class="tl__t">14:00</p><p class="tl__e">Сбор гостей</p></div>
    <div class="tl__i a-up"><div class="tl__ic"><svg viewBox="0 0 64 64"><circle cx="24" cy="38" r="12"/><circle cx="40" cy="38" r="12"/><path d="M24 26c0-4 4-8 8-8s8 4 8 8"/></svg></div><p class="tl__t">14:30</p><p class="tl__e">Церемония регистрации</p></div>
    <div class="tl__i a-up"><div class="tl__ic"><svg viewBox="0 0 64 64"><ellipse cx="32" cy="44" rx="20" ry="8"/><path d="M12 44v-8c0-8 8-12 20-12s20 4 20 12v8M28 20v4M36 20v4M32 18v6"/></svg></div><p class="tl__t">17:00</p><p class="tl__e">Банкет на базе отдыха Калацкое</p></div>
    <div class="tl__i a-up"><div class="tl__ic"><svg viewBox="0 0 64 64"><path d="M12 40v-8c0-4 4-8 8-8h24c4 0 8 4 8 8v8h4v8H8v-8zM20 48a4 4 0 100-8 4 4 0 000 8zM44 48a4 4 0 100-8 4 4 0 000 8zM16 32h12v8H16zM36 32h12v8H36z"/></svg></div><p class="tl__t">23:00</p><p class="tl__e">Завершение вечера</p></div>
  </div>
</section>
<section class="dc">
  <h2 class="a-up">Дресс-код</h2>
  <p class="txt a-up">Мы очень ждём и готовимся к нашему незабываемому дню! Поддержите нас Вашими улыбками и объятиями, а также красивыми нарядами в палитре мероприятия</p>
  <div class="pal a-up"><i style="background:#89b8d4"></i><i style="background:#1a2d4a"></i><i style="background:#5bbcb4"></i><i style="background:#f5f0e8"></i><i style="background:#c9b896"></i></div>
  <div class="dc__g">
    <div class="a-l"><h3>01 / Ladies</h3><div class="gal">
      <img src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&q=80" alt=""><img src="https://images.unsplash.com/photo-1566173107679-28582dbb485e?auto=format&fit=crop&w=400&q=80" alt="">
      <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80" alt=""><img src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=400&q=80" alt=""></div></div>
    <div class="a-r"><h3>02 / Gents</h3><div class="gal">
      <img src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=400&q=80" alt=""><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" alt="">
      <img src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=400&q=80" alt=""><img src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=400&q=80" alt=""></div></div>
  </div>
</section>
<section class="cd">
  <h2 class="a-up">До свадьбы осталось</h2><p class="script a-up">совсем скоро</p>
  <div class="cd__grid a-up"><div class="cd__b"><b id="d">000</b><span>дней</span></div><div class="cd__b"><b id="h">00</b><span>часов</span></div><div class="cd__b"><b id="m">00</b><span>минут</span></div><div class="cd__b"><b id="s">00</b><span>секунд</span></div></div>
</section>
<section class="wish">
  <h2 class="a-up">Пожелания</h2><p class="script a-up">Несколько важных слов</p>
  <div class="wish__stage a-up">
    <p class="wish__slide on">Не ломайте голову насчет подарков! Ваши пожелания в конверте — лучший вариант!</p>
    <p class="wish__slide">Пожалуйста, откажитесь от цветов в пользу подарка в конверте, ведь почти сразу после свадьбы мы уезжаем в путешествие!</p>
    <p class="wish__slide">Будем признательны, если вы воздержитесь от криков «Горько!» на празднике, ведь поцелуй — это знак выражения чувств, и он не может быть исполнен по заказу.</p>
  </div>
  <div class="wish__nav a-up"><button id="wPrev">‹</button><span class="cnt" id="wCnt">1/3</span><button id="wNext">›</button></div>
</section>
<section class="ct">
  <h2 class="a-up">Контакты</h2>
  <p class="txt a-up">По всем вопросам, связанным с мероприятием, вы можете обратиться к молодоженам</p>
  <p class="ct__ph a-up">Ангелина</p><p class="ct__nm a-up">+7 (953) 530-24-77</p>
  <svg class="vkico a-in" viewBox="0 0 24 24"><path d="M12.79 16.24s.28-.03.43-.19c.14-.15.13-.43.13-.43s-.02-1.3.58-1.5c.59-.19 1.34 1.26 2.14 1.82.61.42 1.06.33 1.06.33l2.14-.03s1.11-.07.58-.95c-.04-.07-.3-.66-1.58-1.87-1.34-1.27-1.16-1.06.45-3.25.98-1.33 1.38-2.14 1.25-2.49-.12-.33-.84-.24-.84-.24l-2.4.01s-.18-.02-.31.06c-.13.08-.21.26-.21.26s-.38 1.02-.89 1.89c-1.07 1.84-1.5 1.93-1.67 1.82-.46-.3-.34-1.2-.34-1.84 0-2 .3-2.84-.58-3.06-.29-.07-.5-.12-1.25-.13-.95-.01-1.76 0-2.21.23-.31.15-.54.48-.4.5.18.03.58.11.8.4.27.38.26 1.22.26 1.22s.16 2.34-.37 2.63c-.36.2-.85-.2-1.9-2.03-.54-.88-.95-1.86-.95-1.86s-.08-.19-.22-.29c-.16-.13-.44-.17-.44-.17l-2.29.02s-.34.01-.47.16c-.11.13-.01.41-.01.41s1.79 4.19 3.82 6.3c1.86 1.94 3.97 1.81 3.97 1.81h.95z"/></svg>
  <a class="btn btn--p a-up" target="_blank" href="https://vk.ru/linka_0_0_8">Связаться</a>
</section>
<section class="rsvp" id="rsvp">
  <div class="rsvp__l a-up"><h2>Анкета гостя</h2><p>Пожалуйста, подтвердите ваше присутствие на нашей свадьбе до</p><p class="dl">01 Июля 2027</p></div>
  <form class="rsvp__r a-up" id="rsvpForm">
    <div class="fg"><label>Ваше имя и фамилия</label><input type="text" id="fName" placeholder="Имя и Фамилия" required></div>
    <div class="fg"><label>Планируете ли вы присутствовать?</label>
      <label class="opt"><input type="radio" name="att" value="С удовольствием приду!" required> С удовольствием приду!</label>
      <label class="opt"><input type="radio" name="att" value="К сожалению, не смогу"> К сожалению, не смогу</label></div>
    <div class="fg"><label>Если вы будете не одни, заполните поле ниже</label><input type="text" id="fPlus" placeholder="Имя и фамилия вашего спутника/спутницы"></div>
    <div class="fg"><label>Ваши предпочтения</label>
      <p class="sub">Напитки</p>
      <label class="opt"><input type="checkbox" name="drink" value="Шампанское"> Шампанское</label><label class="opt"><input type="checkbox" name="drink" value="Белое вино"> Белое вино</label>
      <label class="opt"><input type="checkbox" name="drink" value="Красное вино"> Красное вино</label><label class="opt"><input type="checkbox" name="drink" value="Виски"> Виски</label>
      <label class="opt"><input type="checkbox" name="drink" value="Водка"> Водка</label><label class="opt"><input type="checkbox" name="drink" value="Самогоночка"> Самогоночка</label>
      <label class="opt"><input type="checkbox" name="drink" value="Безалкогольные напитки"> Безалкогольные напитки</label>
      <p class="sub">Предпочтения по еде</p>
      <label class="opt"><input type="checkbox" name="food" value="Птица"> Птица</label><label class="opt"><input type="checkbox" name="food" value="Рыба"> Рыба</label><label class="opt"><input type="checkbox" name="food" value="Мясо"> Мясо</label>
      <p class="sub">Нужна ли вам помощь с поиском жилья во Пскове?</p>
      <label class="opt"><input type="checkbox" name="home" value="да"> да</label><label class="opt"><input type="checkbox" name="home" value="нет"> нет</label></div>
    <button type="submit" class="btn btn--p btn--sub" id="subBtn">Подтвердить</button>
    <div class="note" id="note"></div>
  </form>
</section>
<section class="fin">
  <p class="top a-up">До скорой встречи!<br>С любовью</p>
  <h2 class="a-up">Данила <span class="amp">&</span> Ангелина</h2>
  <div class="fin__img a-in"><img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80" alt="Данила и Ангелина"></div>
</section>
<footer>Данила & Ангелина · 26.08.2027</footer>
</div>

<script>
/* ⚙️════════ НАСТРОЙКА ════════ */
const WORKER = "https://wedding-cyberdva78.vercel.app/api/send";
const VK_GROUP_ID = 244212664;
// Впиши сюда ID молодожёнов (по одному на строку). Тебе ничего приходить не будет.
const VK_RECIPIENTS = [
  292435588   // ← ЗАМЕНИ на ID Данилы / Ангелины (см. инструкцию ниже)
];
/* ⚙️════════════════════════════ */

const io = new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.a-up,.a-l,.a-r,.a-in').forEach(el=>io.observe(el));

const WED = new Date(2027,7,26,14,0,0).getTime();
function tick(){let d=WED-Date.now();if(d<0){document.querySelector('.cd__grid').innerHTML='<p class="script" style="font-size:2rem;color:var(--accent)">Сегодня наш день! 🎉</p>';return;}
  document.getElementById('d').textContent=String(Math.floor(d/864e5)).padStart(3,'0');
  document.getElementById('h').textContent=String(Math.floor(d/36e5%24)).padStart(2,'0');
  document.getElementById('m').textContent=String(Math.floor(d/6e4%60)).padStart(2,'0');
  document.getElementById('s').textContent=String(Math.floor(d/1e3%60)).padStart(2,'0');}
tick();setInterval(tick,1000);

let wi=0;const slides=[...document.querySelectorAll('.wish__slide')],cnt=document.getElementById('wCnt');
function showW(i){wi=(i+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('on',k===wi));cnt.textContent=(wi+1)+'/'+slides.length;}
document.getElementById('wNext').onclick=()=>showW(wi+1);
document.getElementById('wPrev').onclick=()=>showW(wi-1);

document.getElementById('calBtn').onclick=()=>{const ics='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nSUMMARY:Свадьба Данила и Ангелина\r\nDTSTART:20270826T110000Z\r\nDTEND:20270826T200000Z\r\nLOCATION:Псков, ул. Детская, д. 2\r\nDESCRIPTION:Дворец бракосочетания\r\nEND:VEVENT\r\nEND:VCALENDAR';const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='wedding.ics';a.click();};

function buildMsg(){
  const name=document.getElementById('fName').value.trim()||'—';
  const att=document.querySelector('input[name=att]:checked');
  const plus=document.getElementById('fPlus').value.trim()||'—';
  const drinks=[...document.querySelectorAll('input[name=drink]:checked')].map(x=>x.value).join(', ')||'—';
  const food=[...document.querySelectorAll('input[name=food]:checked')].map(x=>x.value).join(', ')||'—';
  const home=[...document.querySelectorAll('input[name=home]:checked')].map(x=>x.value).join(', ')||'—';
  return '💍 АНКЕТА НА СВАДЬБУ (Данила & Ангелина)\n━━━━━━━━━━━━━━━━━━\n👤 Имя: '+name+'\n✅ Присутствие: '+(att?att.value:'—')+'\n👥 Спутник/ца: '+plus+'\n🍷 Напитки: '+drinks+'\n🍽 Еда: '+food+'\n🏠 Помощь с жильём: '+home+'\n📅 26.08.2027 · Псков, ул. Детская, 2';
}

async function sendViaVk(pid, msg){
  const r = await fetch(WORKER + "?peer_id=" + pid + "&message=" + encodeURIComponent(msg));
  return await r.json();
}

document.getElementById('rsvpForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const btn=document.getElementById('subBtn'),note=document.getElementById('note');
  const msg=buildMsg();
  btn.disabled=true;btn.textContent='Отправка...';note.className='note';note.style.display='none';
  let ok=0,lastErr=null;
  for(const pid of VK_RECIPIENTS){
    try{const res=await sendViaVk(pid,msg);if(res.response)ok++;else lastErr=res.error;}catch(err){lastErr={error_msg:err.message};}
  }
  if(ok>0){
    note.className='note ok';note.style.display='block';
    note.innerHTML='✓ Спасибо, '+document.getElementById('fName').value.trim()+'! Ваш ответ отправлен молодожёнам в ВКонтакте.';
    e.target.reset();note.scrollIntoView({behavior:'smooth',block:'center'});
  }else{
    try{await navigator.clipboard.writeText(msg);}catch(_){}
    note.className='note err';note.style.display='block';
    note.innerHTML='⚠ ВК не принял: '+(lastErr?.error_code||'')+' '+(lastErr?.error_msg||'')+'.<br>Каждый получатель должен ОДИН раз написать в сообщество: <a href="https://vk.com/write-'+VK_GROUP_ID+'" target="_blank">vk.com/write-'+VK_GROUP_ID+'</a>. Анкета скопирована — можно вставить вручную.';
  }
  btn.disabled=false;btn.textContent='Подтвердить';
});
</script>
</body>
</html>
