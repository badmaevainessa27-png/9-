(function(){
"use strict";

const $=s=>document.querySelector(s);
const $$=s=>Array.from(document.querySelectorAll(s));
const clamp=(n,min,max)=>Math.max(min,Math.min(n,max));

/* ---------- Частицы ---------- */
const particles=$("#particles");
for(let i=0;i<26;i++){
const p=document.createElement("span");
p.className="particle";
p.style.left=Math.random()*100+"%";
p.style.animationDuration=(14+Math.random()*22)+"s";
p.style.animationDelay=(-Math.random()*30)+"s";
p.style.background=["var(--cyan)","var(--magenta)","var(--lime)","var(--blue)"][i%4];
p.style.opacity=(.25+Math.random()*.4).toFixed(2);
particles.appendChild(p);
}

/* ---------- Toast ---------- */
const toast=$("#toast");let toastTimer;
function showToast(msg){
toast.textContent=msg;toast.classList.add("show");
clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);
}

/* ---------- Навигация ---------- */
const menuBtn=$("#menuBtn"),navLinks=$("#navLinks"),progressLine=$("#progressLine"),toTop=$("#toTop");
function closeMenu(){navLinks.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");menuBtn.setAttribute("aria-label","Открыть меню");}
menuBtn.addEventListener("click",()=>{
const open=navLinks.classList.toggle("open");
menuBtn.setAttribute("aria-expanded",String(open));
menuBtn.setAttribute("aria-label",open?"Закрыть меню":"Открыть меню");
});
$$(".nav-links a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu();});

const sections=$$("main section[id]");
const navMap=new Map($$(".nav-links a").map(a=>[a.getAttribute("href").slice(1),a]));
function onScroll(){
const y=window.scrollY;
const h=document.documentElement.scrollHeight-window.innerHeight;
progressLine.style.width=(h>0?(y/h)*100:0)+"%";
toTop.classList.toggle("show",y>600);
let current="";
for(const sec of sections){if(y>=sec.offsetTop-140)current=sec.id;}
navMap.forEach((a,id)=>a.classList.toggle("active",id===current));
}
window.addEventListener("scroll",onScroll,{passive:true});
onScroll();
toTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

/* ---------- Reveal ---------- */
const revealEls=$$(".reveal");
if("IntersectionObserver" in window){
const io=new IntersectionObserver(entries=>{
entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target);}});
},{threshold:.12,rootMargin:"0px 0px -40px 0px"});
revealEls.forEach(el=>io.observe(el));
}else{revealEls.forEach(el=>el.classList.add("in"));}

/* ---------- Роли ---------- */
const specs=[
{icon:"◧",title:"Верстальщик / UI Engineer",short:"HTML, CSS, адаптив, доступность",
desc:"Отвечает за точную, быструю и доступную вёрстку: кросс-браузерность, адаптивность, семантику и CSS-архитектуру.",
skills:["HTML5","CSS3","Grid/Flex","Sass","A11y","БЭМ"],
demand:78,entry:32,
tasks:"Сверстать страницу по макету, обеспечить адаптив и доступность, оптимизировать стили и шрифты.",
meta:{Порог:"Низкий",Старт:"1–2 месяца"}},
{icon:"⚛",title:"SPA-разработчик (React/Vue)",short:"Компоненты, состояние, роутинг",
desc:"Собирает интерфейсы из компонентов, управляет состоянием и маршрутизацией. Самый массовый путь во фронтенде.",
skills:["React","Vue","TS","Router","State","Vite"],
demand:94,entry:50,
tasks:"Разработать SPA: компоненты, формы, запросы к API, состояния загрузки и ошибок.",
meta:{Порог:"Средний",Старт:"3–5 месяцев"}},
{icon:"⇄",title:"Fullstack-разработчик",short:"Фронтенд + API + база",
desc:"Закрывает весь путь фичи: от кнопки до базы данных. Ценится в стартапах и небольших командах.",
skills:["Node.js","Express","SQL","REST","Auth","Deploy"],
demand:86,entry:62,
tasks:"Сделать фичу целиком: интерфейс, endpoint, схема БД, авторизация, деплой.",
meta:{Порог:"Высокий",Старт:"6–9 месяцев"}},
{icon:"▤",title:"Мобильная разработка",short:"React Native, PWA",
desc:"Переносит веб-навыки на мобильные платформы: нативные приложения или прогрессивные веб-приложения.",
skills:["React Native","PWA","SW","Storage","Push"],
demand:68,entry:54,
tasks:"Собрать мобильное приложение или PWA с офлайн-режимом и push-уведомлениями.",
meta:{Порог:"Средний",Старт:"4–6 месяцев"}},
{icon:"✦",title:"Frontend + Design",short:"UI/UX, дизайн-системы",
desc:"На стыке дизайна и кода: дизайн-системы, компонентные библиотеки, прототипы и внимание к деталям.",
skills:["Figma","Design System","Storybook","CSS","Motion"],
demand:64,entry:46,
tasks:"Создать дизайн-систему с токенами, компонентами и документацией.",
meta:{Порог:"Средний",Старт:"4–7 месяцев"}},
{icon:"⚡",title:"Performance / Quality",short:"Оптимизация, тесты, метрики",
desc:"Отвечает за скорость, стабильность и качество: Core Web Vitals, тесты, мониторинг, CI.",
skills:["Web Vitals","Jest","Playwright","CI/CD","Bundlers"],
demand:58,entry:66,
tasks:"Провести аудит производительности, внедрить тесты и метрики, ускорить загрузку.",
meta:{Порог:"Высокий",Старт:"6–10 месяцев"}}
];
const specList=$("#specList"),specDetail=$("#specDetail");
let activeSpec=0;
function renderSpecList(){
specList.innerHTML=specs.map((s,i)=>`
<button class="spec-item${i===activeSpec?" active":""}" role="tab" aria-selected="${i===activeSpec}" data-i="${i}" type="button">
<span class="spec-ico" aria-hidden="true">${s.icon}</span>
<span><b>${s.title}</b><small>${s.short}</small></span>
</button>`).join("");
}
function renderSpecDetail(){
const s=specs[activeSpec];
specDetail.innerHTML=`
<div class="spec-detail-head">
<div><h3>${s.title}</h3><p>${s.desc}</p></div>
<span class="badge cyan">${s.meta.Порог} порог</span>
</div>
<div class="skill-tags">${s.skills.map(k=>`<span class="tag">${k}</span>`).join("")}</div>
<div class="meter">
<div class="meter-label"><span>Востребованность</span><span>${s.demand}%</span></div>
<div class="meter-track"><div class="meter-fill" style="width:0"></div></div>
</div>
<div class="meter">
<div class="meter-label"><span>Порог входа</span><span>${s.entry}%</span></div>
<div class="meter-track"><div class="meter-fill" style="width:0"></div></div>
</div>
<div class="spec-meta">
<div class="meta-box"><span>Старт</span><b>${s.meta.Старт}</b></div>
<div class="meta-box"><span>Задачи</span><b style="font-weight:600;font-size:.82rem">${s.tasks}</b></div>
</div>`;
requestAnimationFrame(()=>{
const fills=specDetail.querySelectorAll(".meter-fill");
if(fills[0])fills[0].style.width=s.demand+"%";
if(fills[1])fills[1].style.width=s.entry+"%";
});
}
renderSpecList();renderSpecDetail();
specList.addEventListener("click",e=>{
const btn=e.target.closest(".spec-item");
if(!btn)return;
activeSpec=Number(btn.dataset.i);
renderSpecList();renderSpecDetail();
});

/* ---------- Фреймворки ---------- */
const frameworks=[
{name:"React",file:"Button.jsx",
info:{"Подход":"Компоненты + хуки","Состояние":"useState","Стиль":"JSX + CSS"},
code:`function Button({ label, count, variant = "primary" }) {
  return (
    <button className={\`btn btn--\${variant}\`}>
      {label}
      {count > 0 && <span className="badge">{count}</span>}
    </button>
  );
}`},
{name:"Vue",file:"Button.vue",
info:{"Подход":"SFC-компоненты","Состояние":"ref / reactive","Стиль":"template + scoped CSS"},
code:`<script setup>
import { ref } from "vue";
const count = ref(3);
defineProps({ label: String, variant: { type: String, default: "primary" } });
</script>

<template>
  <button :class="['btn', 'btn--' + variant]">
    {{ label }}
    <span v-if="count > 0" class="badge">{{ count }}</span>
  </button>
</template>`},
{name:"Svelte",file:"Button.svelte",
info:{"Подход":"Компилятор, без VDOM","Состояние":"реактивные переменные","Стиль":"scoped по умолчанию"},
code:`<script>
  export let label = "Записаться";
  export let count = 3;
  export let variant = "primary";
</script>

<button class="btn btn--{variant}">
  {label}
  {#if count > 0}<span class="badge">{count}</span>{/if}
</button>

<style>
  .btn { border-radius: 12px; }
</style>`},
{name:"Vanilla JS",file:"button.js",
info:{"Подход":"DOM API","Состояние":"переменные + события","Стиль":"CSS-классы"},
code:`export function createButton({ label, count, variant = "primary" }) {
  const btn = document.createElement("button");
  btn.className = \`btn btn--\${variant}\`;
  btn.innerHTML = \`<span>\${label}</span>\`;
  if (count > 0) {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = count;
    btn.appendChild(badge);
  }
  return btn;
}`}
];
const fwTabs=$("#fwTabs"),fwInfo=$("#fwInfo"),codeOut=$("#codeOut"),codeFile=$("#codeFile");
let activeFw=0;
function renderFwTabs(){
fwTabs.innerHTML=frameworks.map((f,i)=>`
<button class="tab${i===activeFw?" active":""}" role="tab" aria-selected="${i===activeFw}" data-i="${i}" type="button">${f.name}</button>`).join("");
}
function renderFw(){
const f=frameworks[activeFw];
fwInfo.innerHTML=Object.entries(f.info).map(([k,v])=>
`<div class="fw-box"><span>${k}</span><b>${v}</b></div>`).join("");
codeFile.textContent=f.file;
codeOut.textContent=f.code;
}
renderFwTabs();renderFw();
fwTabs.addEventListener("click",e=>{
const btn=e.target.closest(".tab");
if(!btn)return;
activeFw=Number(btn.dataset.i);
renderFwTabs();renderFw();
});

/* ---------- Песочница ---------- */
const demoBtn=$("#demoBtn");
const labelInput=$("#labelInput");
const countOut=$("#countOut");
const countMinus=$("#countMinus");
const countPlus=$("#countPlus");
const variantSelect=$("#variantSelect");
const sizeRange=$("#sizeRange"),sizeVal=$("#sizeVal");
const radiusRange=$("#radiusRange"),radiusVal=$("#radiusVal");
const padRange=$("#padRange"),padVal=$("#padVal");
const badgeToggle=$("#badgeToggle");
const disabledToggle=$("#disabledToggle");
const glowToggle=$("#glowToggle");
const iconToggle=$("#iconToggle");
const resetSandbox=$("#resetSandbox");
const randomSandbox=$("#randomSandbox");
const exportSandbox=$("#exportSandbox");
const copyCode=$("#copyCode");
let count=3;
const variants={
primary:{bg:"linear-gradient(120deg,var(--cyan),var(--blue))",fg:"#06101c"},
ghost:{bg:"rgba(22,34,61,.7)",fg:"var(--text)",border:"1px solid var(--line2)"},
danger:{bg:"linear-gradient(120deg,var(--red),var(--magenta))",fg:"#fff"},
success:{bg:"linear-gradient(120deg,var(--lime),var(--green))",fg:"#06101c"}
};
function renderDemo(){
const v=variants[variantSelect.value]||variants.primary;
const size=Number(sizeRange.value);
const radius=Number(radiusRange.value);
const pad=Number(padRange.value);
demoBtn.style.background=v.bg;
demoBtn.style.color=v.fg;
demoBtn.style.border=v.border||"none";
demoBtn.style.fontSize=size+"px";
demoBtn.style.borderRadius=radius+"px";
demoBtn.style.padding=pad+"px "+(pad*1.6)+"px";
demoBtn.style.boxShadow=glowToggle.checked?"0 0 "+(18+radius)+"px rgba(0,229,255,.45)":"none";
demoBtn.disabled=disabledToggle.checked;
const label=labelInput.value||"Кнопка";
const showBadge=badgeToggle.checked&&count>0;
const icon=iconToggle.checked?'<span aria-hidden="true">✦</span>':"";
demoBtn.innerHTML=`${icon}<span>${label}</span>${showBadge?`<span class="demo-badge">${count}</span>`:""}`;
countOut.textContent=count;
sizeVal.textContent=size;
radiusVal.textContent=radius;
padVal.textContent=pad;
}
[labelInput,countMinus,countPlus,variantSelect,sizeRange,radiusRange,padRange,
 badgeToggle,disabledToggle,glowToggle,iconToggle].forEach(el=>{
el.addEventListener("input",renderDemo);
el.addEventListener("change",renderDemo);
});
countMinus.addEventListener("click",()=>{count=clamp(count-1,0,99);renderDemo();});
countPlus.addEventListener("click",()=>{count=clamp(count+1,0,99);renderDemo();});
demoBtn.addEventListener("click",()=>{
if(demoBtn.disabled)return;
count=clamp(count+1,0,99);
renderDemo();
showToast("Кнопка нажата · счётчик "+count);
});
resetSandbox.addEventListener("click",()=>{
labelInput.value="Записаться";count=3;variantSelect.value="primary";
sizeRange.value=16;radiusRange.value=12;padRange.value=14;
badgeToggle.checked=true;disabledToggle.checked=false;glowToggle.checked=true;iconToggle.checked=true;
renderDemo();showToast("Настройки сброшены");
});
randomSandbox.addEventListener("click",()=>{
const words=["Купить","Подписаться","Отправить","Скачать","Начать","Записаться"];
labelInput.value=words[Math.floor(Math.random()*words.length)];
count=Math.floor(Math.random()*10);
const keys=Object.keys(variants);
variantSelect.value=keys[Math.floor(Math.random()*keys.length)];
sizeRange.value=12+Math.floor(Math.random()*13);
radiusRange.value=Math.floor(Math.random()*29);
padRange.value=8+Math.floor(Math.random()*17);
badgeToggle.checked=Math.random()>.3;
disabledToggle.checked=Math.random()>.85;
glowToggle.checked=Math.random()>.4;
iconToggle.checked=Math.random()>.4;
renderDemo();showToast("Случайная конфигурация");
});
function sandboxConfig(){
return {label:labelInput.value,count,variant:variantSelect.value,
fontSize:Number(sizeRange.value),radius:Number(radiusRange.value),
padding:Number(padRange.value),badge:badgeToggle.checked,
disabled:disabledToggle.checked,glow:glowToggle.checked,icon:iconToggle.checked};
}
exportSandbox.addEventListener("click",async()=>{
try{
await navigator.clipboard.writeText(JSON.stringify(sandboxConfig(),null,2));
showToast("Настройки скопированы");
}catch(e){showToast("Не удалось скопировать");}
});
copyCode.addEventListener("click",async()=>{
try{
await navigator.clipboard.writeText(frameworks[activeFw].code);
showToast("Код скопирован");
}catch(e){showToast("Не удалось скопировать");}
});
renderDemo();

/* ---------- Путь запроса ---------- */
const flowData=[
{title:"Клик",sub:"Событие в UI",detail:"Пользователь нажимает кнопку. Фронтенд ловит событие и готовит данные формы.",code:`form.addEventListener("submit", e => {
  e.preventDefault();
  sendData({ email: input.value });
});`},
{title:"Запрос",sub:"fetch / HTTP",detail:"Фронтенд отправляет HTTP-запрос: метод, заголовки, тело и обработка статусов.",code:`const res = await fetch("/api/subscribe", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload)
});`},
{title:"Сервер",sub:"Логика и валидация",detail:"Бэкенд проверяет данные, применяет бизнес-правила и обращается к базе данных.",code:`app.post("/api/subscribe", async (req, res) => {
  const user = await db.users.create(req.body);
  res.status(201).json(user);
});`},
{title:"База",sub:"Хранение данных",detail:"Данные сохраняются в базе. Схема, индексы и транзакции — зона ответственности бэкенда.",code:`INSERT INTO users (email)
VALUES ($1) RETURNING id;`},
{title:"Ответ",sub:"JSON → UI",detail:"Сервер возвращает JSON, фронтенд обновляет интерфейс и показывает результат пользователю.",code:`if (!res.ok) throw new Error("Ошибка");
const data = await res.json();
showSuccess(data);`}
];
const flowSteps=$("#flowSteps"),flowDetail=$("#flowDetail");
let activeFlow=0;
function renderFlow(){
flowSteps.innerHTML=flowData.map((f,i)=>`
<button class="flow-step${i===activeFlow?" active":""}" role="tab" aria-selected="${i===activeFlow}" data-i="${i}" type="button">
<span class="flow-num">${i+1}</span><b>${f.title}</b><small>${f.sub}</small>
</button>`).join("");
const f=flowData[activeFlow];
flowDetail.innerHTML=`
<div class="card">
<h3>${f.title} · <span class="grad-text">${f.sub}</span></h3>
<p>${f.detail}</p>
<div class="flow-code">${f.code.replace(/</g,"&lt;")}</div>
</div>`;
}
renderFlow();
flowSteps.addEventListener("click",e=>{
const btn=e.target.closest(".flow-step");
if(!btn)return;
activeFlow=Number(btn.dataset.i);
renderFlow();
});

/* ---------- Карьера ---------- */
const careers=[
{title:"Junior",sub:"0–2 года",salary:"от 60 000 ₽",pos:8,
points:["Выполняет задачи по чёткому описанию","Знает базу HTML, CSS, JS","Пишет простые компоненты","Учится читать чужой код","Задаёт вопросы и просит ревью"],
focus:"Научиться доводить задачи до конца и не бояться чужого кода."},
{title:"Middle",sub:"2–4 года",salary:"от 150 000 ₽",pos:36,
points:["Самостоятельно решает типовые задачи","Владеет фреймворком и инструментами","Понимает API и состояния загрузки","Пишет поддерживаемый код","Участвует в code review"],
focus:"Самостоятельность и качество: меньше подсказок, больше ответственности."},
{title:"Senior",sub:"4–6 лет",salary:"от 280 000 ₽",pos:66,
points:["Проектирует архитектуру фронтенда","Принимает технические решения","Менторит коллег","Видит продукт и риски","Оптимизирует производительность"],
focus:"Влияние на команду и продукт, а не только на свой код."},
{title:"Lead / Staff",sub:"6+ лет",salary:"от 400 000 ₽",pos:92,
points:["Отвечает за направление целиком","Строит процессы и команду","Согласует решения со стейкхолдерами","Развивает инженерную культуру","Балансирует сроки и качество"],
focus:"Стратегия, люди и процессы. Код — одна из многих зон влияния."}
];
const ladder=$("#ladder"),careerCard=$("#careerCard"),salaryMarker=$("#salaryMarker"),salaryValue=$("#salaryValue");
let activeCareer=0;
function renderCareer(){
ladder.innerHTML=careers.map((c,i)=>`
<button class="rung${i===activeCareer?" active":""}" role="tab" aria-selected="${i===activeCareer}" data-i="${i}" type="button">
<span class="lvl">${c.sub}</span><b>${c.title}</b><small>${c.salary}</small>
</button>`).join("");
const c=careers[activeCareer];
careerCard.innerHTML=`
<span class="badge amber">${c.title}</span>
<h3 style="margin:12px 0 8px">Ожидания уровня</h3>
<p style="color:var(--muted);font-size:.9rem">${c.focus}</p>
<ul>${c.points.map(p=>`<li>${p}</li>`).join("")}</ul>`;
salaryMarker.style.left=c.pos+"%";
salaryValue.textContent=c.salary;
}
renderCareer();
ladder.addEventListener("click",e=>{
const btn=e.target.closest(".rung");
if(!btn)return;
activeCareer=Number(btn.dataset.i);
renderCareer();
});

/* ---------- Портфолио ---------- */
const ideas=[
{title:"Дашборд привычек с фильтрами",desc:"Отметки прогресса, фильтры по неделям и статистика. Данные в localStorage, пустое состояние и подтверждение удаления.",stack:["React","Storage","Chart"]},
{title:"Поиск фильмов через API",desc:"Поиск по открытому API, дебаунс ввода, состояния загрузки/ошибки/пустого результата, пагинация и карточки с деталями.",stack:["fetch","Debounce","Router"]},
{title:"Канбан-доска с drag & drop",desc:"Колонки задач, перетаскивание, сохранение порядка, фильтры по приоритету и тёмная тема.",stack:["JS","Drag&Drop","Storage"]},
{title:"Форма заказа с валидацией",desc:"Многошаговая форма, валидация полей, маска телефона, сохранение черновика и экран успеха.",stack:["Forms","A11y","Validation"]},
{title:"Погодное приложение",desc:"Геолокация, запрос к API, переключение городов, кэширование и адаптивная вёрстка.",stack:["API","Geolocation","CSS Grid"]},
{title:"Мини-магазин с корзиной",desc:"Каталог, фильтры, корзина, подсчёт суммы, оформление заказа и сохранение состояния.",stack:["React","Context","Router"]},
{title:"Трекер расходов",desc:"Добавление трат по категориям, графики, фильтры по месяцу и экспорт в CSV.",stack:["Chart","CSV","Storage"]}
];
const ideaTitle=$("#ideaTitle"),ideaDesc=$("#ideaDesc"),ideaStack=$("#ideaStack"),newIdea=$("#newIdea");
let ideaIndex=0;
function renderIdea(){
const it=ideas[ideaIndex];
ideaTitle.textContent=it.title;
ideaDesc.textContent=it.desc;
ideaStack.innerHTML=it.stack.map(s=>`<span class="tag">${s}</span>`).join("");
}
newIdea.addEventListener("click",()=>{
let next;
do{next=Math.floor(Math.random()*ideas.length);}while(next===ideaIndex&&ideas.length>1);
ideaIndex=next;renderIdea();showToast("Новая идея проекта");
});
renderIdea();

const checksData=[
["Живое демо по ссылке","Проект открывается и работает без инструкций."],
["Понятный README","Что это, зачем, стек, как запустить, скриншоты."],
["Адаптивность","Проверено на мобильном, планшете и десктопе."],
["Доступность","Семантика, alt, фокус, контраст, клавиатура."],
["Состояния загрузки и ошибок","Пользователь видит, что происходит."],
["Чистая структура кода","Понятные имена, компоненты, без дублей."],
["История в Git","Осмысленные коммиты, а не один «init»."]
];
const portfolioChecklist=$("#portfolioChecklist");
portfolioChecklist.innerHTML=checksData.map((c,i)=>`
<label class="check" data-i="${i}">
<input type="checkbox" data-check="${i}">
<span><b>${c[0]}</b><small>${c[1]}</small></span>
</label>`).join("");
portfolioChecklist.addEventListener("change",e=>{
const box=e.target.closest("input[type=checkbox]");
if(!box)return;
box.closest(".check").classList.toggle("done",box.checked);
});

/* ---------- Тест (переписан) ---------- */
const quiz=[
{q:"Какая роль во фронтенде отвечает за точную вёрстку, адаптивность и доступность интерфейса?",
options:["SPA-разработчик","Верстальщик / UI Engineer","Performance-инженер","Fullstack-разработчик"],a:1,
ex:"Верстальщик (UI Engineer) отвечает за семантику, адаптивность, кросс-браузерность и доступность вёрстки."},
{q:"Что фреймворк даёт поверх «чистого» JavaScript?",
options:["Ускоряет сервер","Организует код: компоненты, состояние, переиспользование","Заменяет HTML","Отменяет необходимость знать JS"],a:1,
ex:"Фреймворк не заменяет JS, а структурирует приложение: компоненты, управление состоянием, повторное использование."},
{q:"Какой HTTP-метод обычно используют для создания нового ресурса на сервере?",
options:["GET","POST","HEAD","TRACE"],a:1,
ex:"POST отправляет данные для создания ресурса; GET — для получения данных."},
{q:"Зачем нужен debounce в поле поиска?",
options:["Чтобы ускорить сервер","Чтобы не отправлять запрос на каждое нажатие клавиши","Чтобы отсортировать результаты","Чтобы закэшировать ответ"],a:1,
ex:"Debounce откладывает вызов, пока пользователь не перестанет печатать, снижая количество запросов."},
{q:"Что означает аббревиатура a11y?",
options:["Скорость загрузки","Доступность интерфейса для людей с ограничениями","Тип хостинга","Способ минификации"],a:1,
ex:"a11y (accessibility) — доступность: семантика, alt, фокус, контраст, работа с клавиатуры и скринридерами."},
{q:"Что из перечисленного относится к Core Web Vitals?",
options:["LCP","DNS","HTTP/2","npm"],a:0,
ex:"LCP (Largest Contentful Paint) — ключевая метрика производительности наряду с INP и CLS."},
{q:"Что такое состояние загрузки (loading state) в интерфейсе?",
options:["CSS-анимация кнопки","Индикация, что данные ещё не пришли","Тип базы данных","Серверная ошибка"],a:1,
ex:"Loading state сообщает пользователю, что запрос выполняется, и предотвращает ощущение зависания интерфейса."},
{q:"Чем уровень Middle отличается от Junior?",
options:["Только зарплатой","Самостоятельностью и качеством решений","Знанием одного фреймворка","Стажем ровно 5 лет"],a:1,
ex:"Middle решает типовые задачи самостоятельно и пишет поддерживаемый код, а не просто выполняет инструкции."},
{q:"Что важнее всего показать в портфолио?",
options:["Количество проектов","Как вы думаете и принимаете решения","Красивый фон страницы","Список всех изученных курсов"],a:1,
ex:"Работодателю важен ход мыслей: структура кода, доступность, состояния загрузки и ошибок, живое демо и README."},
{q:"Зачем фронтендеру понимать путь запроса к серверу?",
options:["Чтобы писать бэкенд вместо сервера","Чтобы корректно обрабатывать ответы, ошибки и состояния","Чтобы не использовать API","Чтобы отказаться от fetch"],a:1,
ex:"Понимание пути запроса помогает правильно обрабатывать статусы, ошибки, загрузку и строить надёжный интерфейс."}
];
const quizCard=$("#quizCard"),quizCount=$("#quizCount"),quizScore=$("#quizScore"),
quizBar=$("#quizBar"),quizNext=$("#quizNext"),quizRestart=$("#quizRestart");
let qi=0,qScore=0,answered=false;

function renderQuiz(){
answered=false;
quizNext.disabled=true;
quizNext.textContent="Следующий →";
quizCount.textContent="Вопрос "+(qi+1)+" / "+quiz.length;
quizScore.textContent="Верно: "+qScore;
quizBar.style.width=(qi/quiz.length*100)+"%";
const item=quiz[qi];
quizCard.innerHTML=`
<p class="quiz-q">${item.q}</p>
<div class="quiz-options">
${item.options.map((o,i)=>`
<button class="quiz-opt" data-i="${i}" type="button">
<span class="key">${String.fromCharCode(65+i)}</span><span>${o}</span>
</button>`).join("")}
</div>
<div class="quiz-explain" id="quizExplain">${item.ex}</div>`;
}
function selectAnswer(i){
if(answered)return;
answered=true;
const opts=quizCard.querySelectorAll(".quiz-opt");
const item=quiz[qi];
opts.forEach((btn,idx)=>{
btn.disabled=true;
if(idx===item.a)btn.classList.add("correct");
if(idx===i&&i!==item.a)btn.classList.add("wrong");
});
if(i===item.a)qScore++;
quizScore.textContent="Верно: "+qScore;
$("#quizExplain").classList.add("show");
quizNext.disabled=false;
quizNext.textContent=(qi===quiz.length-1)?"Показать результат →":"Следующий →";
}
quizCard.addEventListener("click",e=>{
const btn=e.target.closest(".quiz-opt");
if(!btn)return;
selectAnswer(Number(btn.dataset.i));
});
quizNext.addEventListener("click",()=>{
if(!answered)return;
if(qi<quiz.length-1){qi++;renderQuiz();}
else{
quizBar.style.width="100%";
const pct=Math.round(qScore/quiz.length*100);
let msg,sub;
if(pct>=90){msg="Отлично! Материал усвоен.";sub="Вы уверенно владеете темой. Пора применять на практике.";}
else if(pct>=70){msg="Хороший результат.";sub="Основы есть. Повторите темы, где были ошибки, и закрепите практикой.";}
else if(pct>=50){msg="Есть над чем поработать.";sub="Перечитайте разделы о фреймворках, API и карьере, затем пройдите тест снова.";}
else{msg="Пока сложно.";sub="Не страшно: вернитесь к началу лекции и пройдите её ещё раз, выполняя примеры.";}
quizCard.innerHTML=`
<div class="quiz-result">
<div class="result-score">${qScore}/${quiz.length}</div>
<p class="result-msg">${msg}</p>
<p class="result-sub">${sub}</p>
<button class="btn btn-primary" id="quizAgain" type="button">Пройти ещё раз</button>
</div>`;
$("#quizAgain").addEventListener("click",startQuiz);
}
});
function startQuiz(){qi=0;qScore=0;renderQuiz();}
quizRestart.addEventListener("click",startQuiz);
renderQuiz();

/* ---------- План 90 дней ---------- */
const plan=[
{phase:"Фаза 1 · База",weeks:"Дни 1–30",tasks:[
"Повторить HTML: семантика, формы, доступность",
"CSS: Flexbox, Grid, адаптивность, переменные",
"JavaScript: DOM, события, массивы и объекты",
"Git и GitHub: коммиты, ветки, pull request",
"Сверстать 2 лендинга по макетам"]},
{phase:"Фаза 2 · Инструменты",weeks:"Дни 31–60",tasks:[
"Освоить сборку: Vite, модули, npm",
"Изучить первый фреймворк (React или Vue)",
"Компоненты, пропсы, состояние, роутинг",
"Работа с API: fetch, статусы, ошибки",
"Собрать SPA-проект с запросами к API"]},
{phase:"Фаза 3 · Портфолио",weeks:"Дни 61–90",tasks:[
"Довести 2–3 проекта до живого демо",
"Написать README и скриншоты",
"Проверить доступность и производительность",
"Оформить резюме и профиль GitHub",
"Отправить отклики и подготовиться к собеседованиям"]}
];
const planGrid=$("#planGrid"),planDone=$("#planDone"),planTotal=$("#planTotal"),
planBar=$("#planBar"),planPct=$("#planPct"),planReset=$("#planReset"),planExport=$("#planExport");
const PLAN_KEY="lecture08-plan";
let planState={};
try{planState=JSON.parse(localStorage.getItem(PLAN_KEY)||"{}");}catch(e){planState={};}
function renderPlan(){
let done=0,total=0;
planGrid.innerHTML=plan.map((p,pi)=>`
<div class="phase card">
<div class="phase-head">
<span class="phase-num">${pi+1}</span>
<span><b>${p.phase}</b><small>${p.weeks}</small></span>
</div>
${p.tasks.map((t,ti)=>{
const key=pi+"-"+ti;total++;
const checked=!!planState[key];
if(checked)done++;
return `<label class="task${checked?" done":""}">
<input type="checkbox" data-key="${key}" ${checked?"checked":""}>
<label>${t}</label>
</label>`;
}).join("")}
</div>`).join("");
planDone.textContent=done;
planTotal.textContent=total;
const pct=total?Math.round(done/total*100):0;
planBar.style.width=pct+"%";
planPct.textContent=pct+"%";
}
planGrid.addEventListener("change",e=>{
const box=e.target.closest("input[type=checkbox]");
if(!box)return;
planState[box.dataset.key]=box.checked;
try{localStorage.setItem(PLAN_KEY,JSON.stringify(planState));}catch(err){}
renderPlan();
});
planReset.addEventListener("click",()=>{
planState={};
try{localStorage.removeItem(PLAN_KEY);}catch(e){}
renderPlan();
showToast("Прогресс плана сброшен");
});
planExport.addEventListener("click",()=>{
let text="План развития на 90 дней\n\n";
plan.forEach((p,pi)=>{
text+=p.phase+" ("+p.weeks+")\n";
p.tasks.forEach((t,ti)=>{
text+=(planState[pi+"-"+ti]?"[x] ":"[ ] ")+t+"\n";
});
text+="\n";
});
const blob=new Blob([text],{type:"text/plain;charset=utf-8"});
const url=URL.createObjectURL(blob);
const a=document.createElement("a");
a.href=url;a.download="frontend-plan-90-days.txt";
document.body.appendChild(a);a.click();a.remove();
setTimeout(()=>URL.revokeObjectURL(url),1000);
showToast("План скачан");
});
renderPlan();

})();