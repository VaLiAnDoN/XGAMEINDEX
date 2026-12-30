let enObserver;
const cinemaGenrePool=["Action", "Adventure", "Animation", "Biography", "Comedy", "Crime", "Drama", "Family", "Fantasy", "Horror", "Musical", "Mystery", "Romance", "Sci-Fi", "Thriller", "TV Series"];
const cinemaThemes=["Dystopia", "Heist", "Family Relationships", "Friendship", "Gangster", "Space", "Time Travel", "Artificial Intelligence", "Revenge", "Survival", "Coming of Age", "Superheroes", "Psychological", "War", "Politics", "Post-Apocalyptic", "Doomsday", "Detective", "Crime Investigation", "Cyberpunk", "Historical", "Documentary", "Western", "Sport", "Disaster", "Spy", "Based on a True Story", "Kids", "Satire", "Racing", "Multiverse", "Loss", "Trauma"];
const themeRU={"Doomsday":"Судный день","Satire":"Сатира","Racing":"Гонки","Multiverse":"Мультивселенная","Loss":"Утрата","Trauma":"Травма","Dystopia": "Антиутопия", "Heist": "Ограбление", "Family Relationships": "Семейные отношения", "Friendship": "Дружба", "Gangster": "Гангстеры", "Space": "Космос", "Time Travel": "Путешествия во времени", "Artificial Intelligence": "Искусственный интеллект", "Revenge": "Месть", "Survival": "Выживание", "Coming of Age": "Взросление", "Superheroes": "Супергерои", "Psychological": "Психология", "War": "Война", "Politics": "Политика", "Post-Apocalyptic": "Постапокалипсис", "Detective": "Детектив", "Crime Investigation": "Расследование преступлений", "Cyberpunk": "Киберпанк", "Historical": "История", "Documentary": "Документальное кино", "Western": "Вестерн", "Sport": "Спорт", "Disaster": "Катастрофа", "Spy": "Шпионаж", "Based on a True Story": "На реальных событиях", "Reality": "Реалити-шоу", "Talk": "Ток-шоу", "News": "Новости", "Soap": "Мыльная опера", "Kids": "Для детей", "TV Movie": "Телефильм"};
const themeLookup=new Map(Object.entries(themeRU).flatMap(([key,label])=>[key,label].map(v=>[v.toLowerCase().replace(/ё/g,'е'),key])));
function themeCanonical(v){const text=String(v).trim();return themeLookup.get(text.toLowerCase().replace(/ё/g,'е'))||text}
function themeDisplay(v){const k=themeCanonical(v);return siteLanguage==='en'?k:themeRU[k]||k;}
function themeParts(v){return [...new Set(parts(v).map(themeCanonical))];}

const filmGenreEnglish={'Научная фантастика':'Science Fiction','Фантастика':'Science Fiction','Фэнтези':'Fantasy','Фентези':'Fantasy','Боевик':'Action','Боевики':'Action','Приключения':'Adventure','Военный':'War','Политика':'Politics','Война':'War','НФ и фэнтези':'Sci-Fi & Fantasy','НФ и фентези':'Sci-Fi & Fantasy','Драма':'Drama','Комедия':'Comedy','Триллер':'Thriller','Детектив':'Mystery','Криминал':'Crime','Мелодрама':'Romance','Мультфильм':'Animation','Документальный':'Documentary','Семейный':'Family','История':'History','Вестерн':'Western','Ужасы':'Horror','Музыка':'Music','Реалити-шоу':'Reality','Новости':'News','Ток-шоу':'Talk','Мыльная опера':'Soap','Детский':'Kids','Телевизионный фильм':'TV Movie'};
const genreRussian={"Action": "Боевик", "Adventure": "Приключения", "Animation": "Анимация", "Comedy": "Комедия", "Crime": "Криминал", "Documentary": "Документальный", "Drama": "Драма", "Family": "Семейный", "Fantasy": "Фэнтези", "History": "История", "Horror": "Ужасы", "Music": "Музыка", "Mystery": "Детектив", "Romance": "Мелодрама", "Science Fiction": "Научная фантастика", "TV Movie": "Телевизионный фильм", "Thriller": "Триллер", "War": "Военный", "Western": "Вестерн", "Kids": "Детский", "News": "Новости", "Reality": "Реалити-шоу", "Soap": "Мыльная опера", "Talk": "Ток-шоу", "Politics": "Политика", "Biography": "Биография", "Sport": "Спорт", "Disaster": "Катастрофа", "Spy": "Шпионский", "Superhero": "Супергерои", "Space": "Космос", "Based on a True Story": "На реальных событиях", "RPG": "Ролевые игры", "Shooter": "Шутер", "Strategy": "Стратегия", "Simulation": "Симулятор", "Racing": "Гонки", "Sports": "Спортивные игры", "Puzzle": "Головоломка", "Platformer": "Платформер", "Fighting": "Файтинг", "Survival": "Выживание", "Stealth": "Стелс", "Rhythm": "Ритм-игра", "Visual Novel": "Визуальная новелла", "Arcade": "Аркада", "Sandbox": "Песочница", "Action RPG": "Ролевой экшен", "Turn-Based RPG": "Пошаговая ролевая игра", "Party-Based RPG": "Групповая ролевая игра", "Tactical RPG": "Тактическая ролевая игра", "Action-Adventure": "Приключенческий экшен", "Tactical Shooter": "Тактический шутер", "Extraction Shooter": "Эвакуационный шутер", "Battle Royale": "Королевская битва", "Hero Shooter": "Геройский шутер", "Looter Shooter": "Лутер-шутер", "Turn-Based Strategy": "Пошаговая стратегия", "Grand Strategy": "Глобальная стратегия", "Tower Defense": "Защита башен", "City Builder": "Градостроение", "Management": "Управление", "Life Simulation": "Симулятор жизни", "Immersive Sim": "Иммерсивный симулятор", "Survival Horror": "Ужасы с выживанием", "Psychological Horror": "Психологические ужасы", "Roguelike": "Рогалик", "Roguelite": "Рогалайт", "Soulslike": "Соулслайк", "Metroidvania": "Метроидвания", "Walking Simulator": "Симулятор ходьбы", "Point-and-Click": "Квест", "Interactive Movie": "Интерактивное кино", "Kart Racing": "Картинг", "Sim Racing": "Автосимулятор", "Hack and Slash": "Руби и режь", "Beat em up": "Уличные драки", "Deckbuilder": "Построение колоды", "Auto Battler": "Автобатлер", "Story Rich": "Богатый сюжет", "Open World": "Открытый мир", "Linear": "Линейность", "Nonlinear": "Нелинейность", "Choices Matter": "Важность выбора", "Multiple Endings": "Несколько концовок", "Singleplayer": "Одиночная игра", "Multiplayer": "Многопользовательская игра", "Co-op": "Кооператив", "Online Co-op": "Сетевой кооператив", "Local Co-op": "Локальный кооператив", "Competitive": "Соревновательная игра", "First Person": "От первого лица", "Third Person": "От третьего лица", "Isometric": "Изометрия", "Dark Fantasy": "Тёмное фэнтези", "Sci-Fi": "Научная фантастика", "Historical": "Исторический", "Post-Apocalyptic": "Постапокалипсис", "Atmospheric": "Атмосферность", "Exploration": "Исследование", "Crafting": "Создание предметов", "Base Building": "Строительство базы", "Character Customization": "Настройка персонажа", "Party-Based": "Групповая игра", "Turn-Based Combat": "Пошаговый бой", "Real-Time Combat": "Бой в реальном времени", "Parry": "Парирование", "Difficult": "Высокая сложность", "Procedural Generation": "Процедурная генерация", "Replayability": "Реиграбельность", "Pixel Art": "Пиксельная графика", "Stylized": "Стилизованная графика", "Realistic": "Реализм", "Narrative": "Повествование", "Detective": "Расследование", "Psychological": "Психологический"};
Object.assign(genreRussian,{"JRPG":"Японская ролевая игра (JRPG)","CRPG":"Компьютерная ролевая игра (CRPG)","FPS":"Шутер от первого лица (FPS)","TPS":"Шутер от третьего лица (TPS)","RTS":"Стратегия в реальном времени (RTS)","4X":"Стратегия 4X","MMORPG":"Массовая ролевая онлайн-игра (MMORPG)","MOBA":"Командная онлайн-арена (MOBA)","PvP":"Игрок против игрока (PvP)","PvE":"Игрок против окружения (PvE)","DLC":"Дополнение (DLC)","Indie":"Инди","Cyberpunk":"Киберпанк","Modern Day":"Современность","Medieval":"Средневековье","Split Screen":"Разделённый экран","Top Down":"Вид сверху","Side View":"Вид сбоку","Musical":"Мюзикл","TV Series":"Сериал"});
Object.assign(filmGenreEnglish,{"Боевик": "Action", "Приключения": "Adventure", "Анимация": "Animation", "Комедия": "Comedy", "Криминал": "Crime", "Документальный": "Documentary", "Драма": "Drama", "Семейный": "Family", "Фэнтези": "Fantasy", "История": "History", "Ужасы": "Horror", "Музыка": "Music", "Детектив": "Mystery", "Мелодрама": "Romance", "Научная фантастика": "Science Fiction", "Телевизионный фильм": "TV Movie", "Триллер": "Thriller", "Военный": "War", "Вестерн": "Western", "Детский": "Kids", "Новости": "News", "Реалити-шоу": "Reality", "Мыльная опера": "Soap", "Ток-шоу": "Talk", "Политика": "Politics", "Биография": "Biography", "Спорт": "Sport", "Катастрофа": "Disaster", "Шпионский": "Spy", "Супергерои": "Superhero", "Космос": "Space", "На реальных событиях": "Based on a True Story"});
const genreExactIndex=new Map(Object.keys(genreRussian).map(k=>[k.toLowerCase(),k]));
const genreTranslatedIndex=new Map(),genreLegacyIndex=new Map();
for(const [k,v] of Object.entries(genreRussian)){const n=v.toLowerCase().replace(/ё/g,'е');if(!genreTranslatedIndex.has(n))genreTranslatedIndex.set(n,k);}
for(const [k,v] of Object.entries(filmGenreEnglish)){const n=k.toLowerCase().replace(/ё/g,'е');if(!genreLegacyIndex.has(n))genreLegacyIndex.set(n,v);}
function genreCanonicalOriginal(v){const n=String(v).trim().toLowerCase().replace(/ё/g,'е');return genreExactIndex.get(n)||genreTranslatedIndex.get(n)||genreLegacyIndex.get(n)||v;}
const genreMerge={"Sci-Fi":"Science Fiction","Sci Fi":"Science Fiction","Science fiction":"Science Fiction","Narrative":"Story Rich","Detective":"Mystery","Role-playing":"RPG","Role-Playing Games":"RPG","Action Adventure":"Action-Adventure","Point and Click":"Point-and-Click","Souls-like":"Soulslike","Beat 'em up":"Beat em up","Massively Multiplayer Online":"MMORPG","Sports Games":"Sports","Platformers":"Platformer","Shooter Games":"Shooter"};
const genreMergeIndex=new Map(Object.entries(genreMerge).map(([k,v])=>[k.toLowerCase(),v]));
function genreCanonical(v){const k=genreCanonicalOriginal(v);return genreMergeIndex.get(String(k).toLowerCase())??k;}
function genreParts(v){return [...new Set(parts(v).map(genreCanonical))];}
function normalizeGameGenres(g){if(parts(g.genre).some(x=>x.toLowerCase()==='indie')){g.genre=parts(g.genre).filter(x=>x.toLowerCase()!=='indie').join(', ');g.features=[...new Set([...parts(g.features),'Indie'])].join(', ');}for(const k of ['genre','features']){if(g[k]!=null)g[k]=genreParts(g[k]).join(', ');if(g.english?.[k]!=null)g.english[k]=genreParts(g.english[k]).join(', ');}return g;}
function genreLabel(v){const k=genreCanonical(v);return siteLanguage==="ru"?(genreRussian[k]||v):k;}
function upsertInPlace(list,entry){const i=list.findIndex(x=>x.id===entry.id);stampEntry(entry,list[i]);if(i<0)return [...list,entry];const next=list.slice();next[i]=entry;return next;}
function titleMarkup(g){return `<span data-custom-title>${esc(displayTitle(g))}</span>`;}
function displayTitle(g){return String(g.customTitle||"").trim()||(siteLanguage==="en"?g.english?.name:null)||g.name||"";}
function loginLanguage(){return localStorage.getItem('xgame-login-language')||(/^ru/i.test(navigator.language)?'ru':'en')}
let siteLanguage=loginLanguage();
let peerLibraries=[],peerFetchPending=null,peerSessionEpoch=0,peerOwnName='';let crossMethod='linear';let crossPeer=null,crossMode='mine',crossSort='gap',crossQuery='';
let reportUser=''; let ratingChoice=null,ratingReady=false; let films=[], cinema=false, maxMode=false; 
let groupFilter=null;const $=id=>document.getElementById(id), esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));let games=[],page='Библиотека',cards=true,editing=null,cover='',steamId=null,rawgId=null;const cats=['gameplay','audio','visual','story','endgame','impression'],labels=['Геймплей','Аудио','Визуал','Сюжет','Эндгейм','Впечатление'];const tierOptions={endgame:[[1,'C'],[1.1,'B'],[1.2,'A'],[1.3,'S'],[1.4,'👑']],impression:[[1,'E'],[1.1,'D'],[1.2,'C'],[1.3,'B'],[1.4,'A'],[1.5,'S'],[1.6,'👑']]};
const tierDescriptions={endgame:['Линейная игра без эндгейма','Нелинейность и дополнительные активности','Качественный открытый мир или мультиплеер','Игра, в которую хочется регулярно возвращаться','Эталонный эндгейм'],impression:['Не оставила впечатлений','Скорее разочаровала','Ничего особенного','Приятная игра','Отличная, запоминающаяся игра','Одна из любимых игр','Личный абсолютный фаворит']};
const tierIndex=(k,v)=>{let i=tierOptions[k].findIndex(([n])=>Math.abs(n-v)<0.001);return i>=0?i:k==='impression'?(v<1.2?0:v<1.4?1:2):0};const tier=(k,v)=>!+v?'—':tierOptions[k][tierIndex(k,v)][1];
const descriptions={story:['Полное отсутствие сюжета и лора','Намёки на лор, практически отсутствующий сюжет','Ужасный сюжет или крайне слабое раскрытие лора','Слабый, невыразительный сюжет','Посредственный сюжет','Добротный сюжет, но особо не цепляет','Хороший, крепкий сюжет','Отличный сюжет с глубиной и смыслом','Великолепный сюжет, почти личный идеал','Безупречный сюжет','Лучший сюжет среди всех игр'],gameplay:['Практически неиграбельный','Крайне примитивный игровой процесс','Серьёзные недостатки','Слабый и однообразный','Обычный игровой процесс','Добротный, но не особенно увлекательный','Хороший и интересный','Отличный и проработанный','Великолепный, почти идеальный','Безупречный игровой процесс','Лучший геймплей среди всех игр'],visual:['Отталкивающее визуальное исполнение','Крайне слабый визуал','Серьёзные визуальные недостатки','Невыразительный визуальный стиль','Обычный визуал','Приятное визуальное исполнение','Хороший визуал с узнаваемым стилем','Отличная художественная проработка','Визуал, которым хочется любоваться','Безупречное визуальное исполнение','Эталон визуального искусства'],audio:['Отталкивающее звучание','Крайне слабое аудио','Плохой саундтрек или аудиодизайн','Невыразительное звуковое сопровождение','Обычное аудио','Приятное и качественное звучание','Хороший аудиодизайн и музыка','Отличное аудио, усиливающее погружение','Великолепное звучание и саундтрек','Выдающийся аудиодизайн или музыка для личного плейлиста','Аудиоэталон среди всех игр']};
function ratingField(k,g){const name=labels[cats.indexOf(k)],v=+g[k]||0;if(descriptions[k])return `<div class="score wide"><div class="scorehead"><label for="score-${k}">${name}</label><output id="value-${k}"></output></div><input id="score-${k}" name="${k}" type="range" min="0" max="11" step="1" value="${v}" oninput="paintScore('${k}')"><div class="ticks">${Array.from({length:12},(_,i)=>`<span>${i===11?'♛':i}</span>`).join('')}</div><div class="scoredesc" id="desc-${k}"></div></div>`;return `<div class="score wide"><div class="scorehead">${name}</div><input type="hidden" name="${k}" value="${v}"><div class="tierbuttons">${tierOptions[k].map(([n,t],i)=>`<button type="button" data-tier="${k}" data-index="${i}" onclick="chooseTier('${k}',${i})">${t}</button>`).join('')}</div><div class="scoredesc" id="desc-${k}"></div></div>`}
function paintScore(k){const el=$('score-'+k),v=+el.value;el.style.setProperty('--fill',(v/11*100)+'%');$('value-'+k).textContent=v===11?'10 / 10 👑':v+' / 10';$('value-'+k).classList.toggle('gold',v===11);$('desc-'+k).textContent=v===0?'Не оценено':descriptions[k][v-1];}
function paintTier(k){const v=+$('editor').elements[k].value,i=tierIndex(k,v);document.querySelectorAll(`[data-tier="${k}"]`).forEach(b=>{const active=v>0&&+b.dataset.index===i;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',active)});$('desc-'+k).textContent=v===0?'Не оценено':tierDescriptions[k][i]}
function chooseTier(k,i){$('editor').elements[k].value=tierOptions[k][i][0];paintTier(k);updateCompare()}
const fmt=x=>Number(x).toFixed(maxMode||cinema?1:0);const rankFmt=x=>Number(x).toFixed(2);function calc(g){if(g._scoreView&&!cats.slice(0,4).some(k=>+g[k]>0))return g;const values=cats.slice(0,4).map(k=>Math.min(10,+g[k]||0)).filter(v=>v>0);// Keep the original ranking key (including replay bonus); only the visible score is corrected.
const base=values.length?Math.min(100,values.reduce((a,b)=>a+b,0)*4/values.length*Math.min(1.3,+g.endgame||1)*Math.min(1.5,+g.impression||1)/78*100):0;g.rating=100*Math.sqrt(Math.max(0,base)/100);g.adjusted=values.length?base+(+g.runs||0)/300*525/78:0;return g;}function recalcClassic(list){for(const g of list)if(g.kind!=="film"&&g.kind!=="maxgame")calc(g);return list;}let revision=0, busy=false, isAdmin=false, coverRunning=false, coverStop=false;
let confirmedLibrary=null,libraryLoadSequence=0;
const storageText=(ru,en)=>siteLanguage==='en'?en:ru;
function writeAllowed(){return !!reportUser&&ratingReady&&!peerActive;}
function rememberLibrary(list){confirmedLibrary=structuredClone(list.map(nativeGame));window.XHub?.saved();}
function restoreConfirmed(){const a=structuredClone(confirmedLibrary||[]);games=a.filter(x=>x.kind!=='film').map(g=>viewGame(g,ratingChoice));films=a.filter(x=>x.kind==='film');}
async function writeLibrary(args){
  if(!writeAllowed())return {error:Error(storageText('Сначала обновите библиотеку из облака.','Reload your cloud library first.'))};
  try{args={...args,library:args.library.map(nativeGame)};const result=await db.rpc('save_xgame_library',args);if(result.error)throw result.error;
    if(!Number.isSafeInteger(Number(result.data))||Number(result.data)<=Number(args.expected_revision))throw Error(storageText('Сервер не подтвердил новую ревизию.','Server did not confirm a new revision.'));
    rememberLibrary(args.library);return result;
  }catch(e){ratingReady=false;restoreConfirmed();return {error:Error((e?.message||String(e))+' · '+storageText('Обновите библиотеку из облака перед повтором.','Reload the cloud library before retrying.'))};}
}
async function save(){if(peerActive||busy)return false;if(!writeAllowed()){restoreConfirmed();render();notice(storageText('Сохранение заблокировано. Обновите библиотеку из облака.','Save blocked. Reload your cloud library.'));return false;}if(!maxMode)recalcClassic(games);busy=true;setBusy(true);try{const {data,error}=await writeLibrary({expected_revision:revision,library:[...games,...films.map(limitFilmCast)]});if(error)throw error;revision=data;render();notice('');return true;}catch(e){const message=uiError(e);await loadLibrary(true).catch(()=>{});notice(storageText('Не подтверждено сохранение: ','Save not confirmed: ')+message);return false;}finally{busy=false;setBusy(false)}}
const gameTiers=[{key:'S',min:85,color:'#4ec9b0',ru:'Шедевры',en:'Masterpieces'},{key:'A',min:75,color:'#82ce70',ru:'Отличные',en:'Excellent'},{key:'B',min:65,color:'#b6d879',ru:'Хорошие',en:'Good'},{key:'C',min:55,color:'#d9bc62',ru:'Средние',en:'Average'},{key:'D',min:45,color:'#df925b',ru:'Плохие',en:'Bad'},{key:'E',min:0,color:'#df6969',ru:'Ужасные',en:'Terrible'},{key:'U',min:0,color:'#8793a5',ru:'Не оценено',en:'Unrated'}];
const filmTiers=gameTiers.map(t=>t.key==='C'?{...t,min:50}:t.key==='D'?{...t,min:35}:t);
let tierFilter='',tierView=false;
const pages=['Библиотека','Абсолютные лидеры','Студии','Издатели','Жанры','Особенности','Годы','Статистика','Настройки'];$('nav').innerHTML=pages.map(p=>`<button data-page="${p}">${p}</button>`).join('');$('nav').onclick=e=>{const b=e.target.closest('button[data-page]');if(b&&!busy){if(peerActive&&b.dataset.page==='AI Insights'){selectPeer(-1,true);if(peerActive)return;setSection(cinema,true)}groupFilter=null;page=b.dataset.page;render()}};for(const id of ['genre','sort'])$(id).oninput=render;function toggleView(){tierView=false;cards=!cards;render()}// Catalog navigation and presentation (read-only aggregation of the existing library).
const catalogViews=new Map(), catalogNavOpen=new Map();
function catalogKey(p){return ({'Актёры':'actorId','Режиссёры':'director','Студии':'studio','Издатели':'publisher','Жанры':'genre','Особенности':'features','Темы':'themes','Годы':'year'})[p]||null;}
function catalogNav(){
 const nav=$('nav'), mode=cinema?'cinema':'games';let d=nav.querySelector('.catalog-nav');
 if(!d){const children=[...nav.querySelectorAll('button[data-page]')].filter(b=>catalogKey(b.dataset.page));if(!children.length)return;d=document.createElement('details');d.className='catalog-nav';d.innerHTML='<summary data-localized-label></summary><div class="catalog-nav-items"></div>';children[0].before(d);for(const b of children)d.lastElementChild.append(b);d.open=catalogNavOpen.get(mode)||!!catalogKey(page);d.addEventListener('toggle',()=>catalogNavOpen.set(mode,d.open));}
 const summary=d.querySelector('summary'),label=storageText('Каталоги','Catalogs');if(summary.textContent!==label)summary.textContent=label;
 const inside=!!catalogKey(page);d.classList.toggle('has-active',inside);if(inside&&d.dataset.lastPage!==page)d.open=true;d.dataset.lastPage=page;
 summary.setAttribute('aria-label',label);
}
function catalogValues(g,k){if(k==='actorId')return [...new Set((g.cast||[]).filter(a=>a?.name).map(actorKey))];if(k==='cast')return [...new Set((g.cast||[]).map(a=>a.name).filter(Boolean))];if(cinema)return parts(k==='director'?g.director||g.english?.director:g[k]);return groupValues(g,k);}
function catalogEntries(list,k){
 const groups=new Map(), movie=cinema,max=maxMode,scale=movie?(filmViewDetailed()?100:10):max?10:100;
 for(const g of list){const rating=converterRating(g,movie,max).normal*scale/100;for(const value of catalogValues(g,k)){
  let r=groups.get(value);if(!r){r={value,name:value,aliases:new Set([value]),photo:'',count:0,rated:0,sum:0,best:null};groups.set(value,r);}
  if(k==='publisher')for(const alias of publisherAliases(value))r.aliases.add(alias);
  r.count++;if(Number.isFinite(rating)&&rating>0){r.rated++;r.sum+=rating;if(!r.best||rating>r.best.score)r.best={g,score:rating};}
  if(k==='actorId'){const a=(g.cast||[]).find(x=>actorKey(x)===value),e=(g.english?.cast||[]).find(x=>actorKey(x)===value);if(a){r.aliases.add(a.name);if(a.english)r.aliases.add(a.english);if(e?.name)r.aliases.add(e.name);r.name=castLabel(a,g);if(!r.photo)r.photo=a.photo||e?.photo||'';}}
  else if(k==='director'){
   const orig=parts(g.director||g.english?.director),i=orig.indexOf(value);
   const translated=parts(latinText(g.english?.director)||latinText(enRead(g)?.director));
   if(!r.source||needsEnglish(r.source,false)&&!needsEnglish(g,false))r.source=g;
   if(siteLanguage==='en'&&!r.translated)r.name=romanName(value);
   if(i>=0&&orig.length===translated.length&&translated[i]){
    r.aliases.add(translated[i]);
    if(siteLanguage==='en'&&!r.translated){r.name=translated[i];r.translated=true}
   }
  }
  else if(k==='genre'||k==='features'){r.name=genreLabel(value);r.aliases.add(genreCanonical(value));}else if(k==='themes'){r.name=themeDisplay(value);r.aliases.add(themeCanonical(value));}else if(value==='Не указано')r.name=storageText('Не указано','Not specified');
 }}return {scale,rows:[...groups.values()].map(r=>({...r,avg:r.rated?r.sum/r.rated:null}))};
}
function renderCatalog(){
 const c=$('content'),k=catalogKey(page),list=ratedLibrary(cinema?films:games,cinema),t=storageText,person=k==='actorId'||k==='director',owner=reportUser+':'+(peerActive?'peer:'+ownView?.peer:'own')+':'+cinema+':'+page;
 const st=catalogViews.get(owner)||{q:'',sort:person?'count':k==='year'?'year':'rating',min:'1',view:k==='actorId'?'cards':'list',limit:48};catalogViews.set(owner,st);
 const {scale,rows}=catalogEntries(list,k),fmt=n=>n==null?'—':Number(n).toFixed(scale===100?0:1),label=t('Произведения','Titles'),ranked=rows.filter(r=>r.rated>=3&&r.value!=='Не указано').sort((a,b)=>b.avg-a.avg||b.rated-a.rated),most=[...rows].filter(r=>r.value!=='Не указано').sort((a,b)=>b.count-a.count)[0];
 $('heading').textContent=page;$('stats').hidden=true;$('tools').hidden=true;$('tools').style.display='none';$('covertools').hidden=true;c.onclick=null;document.querySelectorAll('nav button[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
 const explain=person?t('Люди из выбранной библиотеки. Открой карточку, чтобы увидеть все их произведения.','People in the selected library. Open an entry to see all their titles.'):t('Изучи библиотеку по категориям и открой подходящую подборку.','Explore this library by category and open a matching collection.');
 const stat=(l,v,sub='')=>`<div class="catalog-stat"><small>${esc(l)}</small><strong data-localized-label>${esc(v)}</strong>${sub?`<span data-localized-label>${esc(sub)}</span>`:''}</div>`;
 c.innerHTML=`<section class="catalog-page" data-localized-label><p class="catalog-intro">${esc(explain)}</p><div class="catalog-summary">${stat(t('Всего в каталоге','Catalog entries'),rows.length,t('Уникальные записи','Unique entries'))}${stat(t('Больше всего произведений','Most titles'),most?.name||'—',most?`${t('В библиотеке','In library')}: ${most.count}`:'')}${stat(t('Лучшая средняя оценка','Highest average rating'),ranked[0]?.name||'—',ranked[0]?`${fmt(ranked[0].avg)} / ${scale} · ${ranked[0].rated} ${t('оценено','rated')}`:t('От 3 оценённых произведений','At least 3 rated titles'))}</div><div class="catalog-toolbar"><label class="catalog-search"><span>${t('Поиск','Search')}</span><input autocomplete="off" data-cat-search type="search" placeholder="${t('Найти в каталоге…','Search catalog…')}" value="${esc(st.q)}"></label><label><span>${t('Сортировка','Sort by')}</span><select data-cat-sort><option value="count">${t('По количеству','By count')}</option><option value="rating">${t('По средней оценке','By average rating')}</option><option value="name">${t('По названию','By name')}</option>${k==='year'?`<option value="year">${t('Сначала новые','Newest first')}</option>`:''}</select></label><label><span>${t('Произведений','Titles')}</span><select data-cat-min><option value="1">${t('Все','All')}</option><option value="3">3+</option><option value="5">5+</option><option value="10">10+</option></select></label><div class="catalog-views" role="group" aria-label="${t('Вид каталога','Catalog view')}"><button type="button" data-cat-view="cards">${t('Карточки','Cards')}</button><button type="button" data-cat-view="list">${t('Список','List')}</button></div></div><div class="catalog-results-head"><span data-cat-count></span><small>${t('Средняя оценка — только по оценённым','Average rating uses rated titles only')}</small></div><div data-cat-results></div><div class="catalog-more"><button type="button" data-cat-more>${t('Показать ещё','Show more')}</button></div></section>`;
 const root=c.querySelector('.catalog-page'),$r=s=>root.querySelector(s), results=$r('[data-cat-results]');results.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.remove();},true);$r('[data-cat-sort]').value=st.sort;$r('[data-cat-min]').value=st.min;
 const initials=s=>s.trim().split(/\s+/).slice(0,2).map(w=>Array.from(w)[0]||'').join('').toUpperCase();
 const collator=new Intl.Collator(siteLanguage==='en'?'en':'ru',{numeric:true});
 const catalogText=r=>[r.name,...r.aliases].map(personNorm).join('\0');
 for(const r of rows)r.searchText=catalogText(r);
 let order=null,ordered;
 function draw(){
  if(order!==st.sort){
   order=st.sort;
   ordered=rows.slice().sort((a,b)=>{
    let diff=0;
    if(order==='year')diff=(Number(b.value)||0)-(Number(a.value)||0);
    else if(order==='rating')diff=(b.avg??-1)-(a.avg??-1)||b.rated-a.rated;
    else if(order!=='name')diff=b.count-a.count||(b.avg??-1)-(a.avg??-1);
    return diff||collator.compare(a.name,b.name);
   });
  }
  const needle=personNorm(st.q),minimum=Number(st.min);
  const filtered=ordered.filter(r=>r.count>=minimum&&r.searchText.includes(needle));
  $r('[data-cat-count]').textContent=`${t('Найдено','Found')}: ${filtered.length} / ${rows.length}`;for(const b of root.querySelectorAll('[data-cat-view]')){b.classList.toggle('active',b.dataset.catView===st.view);b.setAttribute('aria-pressed',String(b.dataset.catView===st.view));}
  results.className=`catalog-results ${st.view==='cards'?'catalog-grid':'catalog-list'}${k==='actorId'?' catalog-actors':''}`;const maxCount=Math.max(1,...rows.map(r=>r.count));
  if(!filtered.length)results.innerHTML=`<div class="catalog-empty">${t('Ничего не найдено. Попробуй изменить фильтры.','No matches. Try changing the filters.')}</div>`;
  else results.innerHTML=filtered.slice(0,st.limit).map(r=>{const color=r.avg==null?'var(--x-muted)':gameTier(r.avg/scale*100).color;const showPhoto=person;const image=showPhoto?`<span class="catalog-avatar"><span>${esc(initials(r.name))}</span>${r.photo?`<img src="${esc(r.photo)}" alt="" loading="lazy" decoding="async">`:''}</span>`:'';return `<button type="button" class="catalog-entry${person?' catalog-person':''}" data-cat-value="${esc(r.value)}" style="--catalog-score:${color}"><span class="catalog-identity">${image}<span class="catalog-name"><strong>${esc(r.name)}</strong><small>${t('В библиотеке','In library')}: ${r.count} · ${t('Оценено','Rated')}: ${r.rated}</small></span></span><span class="catalog-volume" aria-hidden="true"><i style="width:${r.count/maxCount*100}%"></i></span><span class="catalog-best"><small>${t('Лучшее произведение','Top title')}</small><span>${r.best?esc(displayTitle(r.best.g)):'—'}</span></span><span class="catalog-rating"><strong>${fmt(r.avg)}</strong><small>${t('Средняя','Average')}</small></span><span class="catalog-arrow" aria-hidden="true">›</span></button>`;}).join('');
  if(k==='director'&&siteLanguage==='en'){
   const stats=root.querySelectorAll('.catalog-stat strong');
   const visible=new Set([...filtered.slice(0,st.limit),most,ranked[0]]);
   for(const row of visible){
    if(!row?.source||row.translated||row.loading||!needsEnglish(row.source,false))continue;
    row.loading=true;
    loadEnglish(row.source).then(()=>{
     row.loading=false;
     if(!root.isConnected||siteLanguage!=='en')return;
     const orig=parts(row.source.director),translated=parts(enRead(row.source)?.director);
     const name=translated[orig.indexOf(row.value)];
     if(orig.length!==translated.length||!name)return;
     row.name=name;row.translated=true;row.aliases.add(name);row.searchText=catalogText(row);order=null;
     if(row===most)stats[1].textContent=name;
     if(row===ranked[0])stats[2].textContent=name;
     for(const item of results.querySelectorAll('[data-cat-value]'))if(item.dataset.catValue===row.value)item.querySelector('.catalog-name strong').textContent=name;
    })
   }
  }
  $r('[data-cat-more]').hidden=filtered.length<=st.limit;
 }
 $r('[data-cat-search]').oninput=e=>{st.q=e.target.value;st.limit=48;draw();};$r('[data-cat-sort]').onchange=e=>{st.sort=e.target.value;st.limit=48;draw();};$r('[data-cat-min]').onchange=e=>{st.min=e.target.value;st.limit=48;draw();};$r('[data-cat-more]').onclick=()=>{st.limit+=48;draw();};root.onclick=e=>{const b=e.target.closest('[data-cat-view]');if(b){st.view=b.dataset.catView;draw();return;}const item=e.target.closest('[data-cat-value]');if(!item||busy)return;const r=rows.find(x=>x.value===item.dataset.catValue);if(!r)return;groupFilter={key:k,value:r.value,label:r.name};$('search').value='';$('genre').value='';tierFilter='';tierView=false;page='Библиотека';render();};draw();
 if(k==='actorId'&&!peerActive){mountSingleRoleRemoval(c);const action=c.querySelector('.single-role-remove')?.parentElement;if(action){action.classList.add('catalog-maintenance');root.append(action);}}
}
let peerActive=false;
// Index only the currently rendered library. Rebuild after a save, account,
// language, sort or filter change. Typing never rebuilds cards or tables.
const personNorm=v=>String(v||'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/ё/g,'е').trim();
const genreNorm=v=>String(v||'').toLowerCase().replace(/ё/g,'е').trim();
function librarySearchKey(g,classic){
 const cast=g.cast||[];
 const text=([displayTitle(g),window.XHub?.aliases?.(g),g.name,g.english?.name,g.original_title,g.original_name,g.sourceTitle].filter(Boolean).join(' ')+' '+(g.kind!=='film'?
  (g.studio||'')+' '+(g.publisher||'')+' '+companyParts(g.studio).join(' ')+' '+publisherParts(g.publisher).flatMap(publisherAliases).join(' '):
  (g.director||'')+' '+cast.map(x=>x.name).join(' '))).toLowerCase();
 const people=[g.director,g.english?.director,...cast.flatMap(x=>[x.name,x.english]),...(g.english?.cast||[]).map(x=>x.name)].map(personNorm).join('\0');
 const tags=[...parts(g.genre),...parts(g.english?.genre),...parts(g.features),...parts(g.themes)];
 return {text,plain:plainSearch(text),people,director:personNorm(directorName(g)),genres:tags.flatMap(genreAliases).join('\0'),
 themes:tags.map(v=>themeDisplay(v).toLowerCase().replace(/ё/g,'е')).join('\0')};
}
let librarySearch=null;
// Keep the full searchable list, mounting cards in batches as the reader scrolls.
const cardBatch=60;
function cardList(items,template,grouped){
 const lazy=items.length>cardBatch*2&&!grouped;
 return {template,lazy,html:lazy?'':items.map(template).join('')};
}
function prepareCardBatches(root,items,classic,plan){
 const grid=root.querySelector('.cards');
 const more=document.createElement('button');
 more.type='button';more.className='library-more';more.dataset.localizedLabel='';
 const empty=document.createElement('div');
 empty.className='stat';empty.dataset.localizedLabel='';
 empty.textContent=storageText('Нет совпадений по фильтрам','No matches for these filters');
 grid.after(more,empty);
 const total=root.querySelector('[data-search-count]');
 const state=librarySearch={rows:items.map(g=>({g})),limit:0};
 let matches=[],query=null,observer;
 const detailed=!classic&&cinema&&filmViewDetailed();
 function append(n=cardBatch){
  if(state!==librarySearch||!grid.isConnected)return;
  const next=matches.slice(state.limit,state.limit+n);
  observer?.unobserve(more);
  if(next.length){
   const tpl=document.createElement('template');
   tpl.innerHTML=next.map(row=>plan.template(row.g)).join('');
   const nodes=Array.from(tpl.content.children);
   nodes.forEach((el,i)=>{
    const row=next[i];row.el=el;
    if(detailed)paintFilmTier(el,row.g);
   });
   grid.append(tpl.content);
   state.limit+=next.length;
   if(cinema&&siteLanguage==='en'){
    if(enObserver)nodes.forEach(el=>enObserver.observe(el));
    else watchCredits(grid,items);
   }
  }
  more.hidden=state.limit>=matches.length;
  if(!more.hidden){
   more.textContent=storageText('Показать ещё','Show more')+' · '+state.limit+' / '+matches.length;
   observer?.observe(more);
  }
 }
 if(typeof IntersectionObserver==='function'){
  observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)&&!more.hidden)append();
  },{rootMargin:'700px 0px'});
 }
 more.onclick=()=>append();
 state.dispose=()=>observer?.disconnect();
 state.extend=n=>{if(n>state.limit)append(n-state.limit)};
 state.filter=()=>{
  const q=$('search').value.trim().toLowerCase();
  if(query===q)return;
  query=q;
  const test=libraryPredicate(q);
  const previous=matches;
  matches=q?state.rows.filter(r=>test(r.key??=librarySearchKey(r.g,classic))):state.rows;
  if(total)total.textContent=matches.length;
  empty.hidden=!!matches.length;
  if(previous.length&&previous.length===matches.length&&previous.every((r,i)=>matches[i]===r))return;
  enObserver?.disconnect();enObserver=null;
  for(const row of state.rows)row.el=null;
  grid.replaceChildren();state.limit=0;
  append();
 };
 state.filter();
 // Build text keys during idle time. An earlier keystroke fills any missing keys synchronously.
 let pos=0,job;
 function warm(){
  if(librarySearch!==state)return;
  const start=performance.now();
  while(pos<state.rows.length&&performance.now()-start<4){
   const row=state.rows[pos++];
   row.key??=librarySearchKey(row.g,classic);
  }
  if(pos<state.rows.length)job=setTimeout(warm,8);
 }
 job=setTimeout(warm,24);
 const stop=state.dispose;
 state.dispose=()=>{clearTimeout(job);stop()};
}

function prepareSearch(root,items,classic,plan){
 if(plan?.lazy)return prepareCardBatches(root,items,classic,plan);
 if(!items.length)return;
 const byID=new Map(items.map(g=>[String(g.id),g]));
 const sections=new Map();
 const rows=[];
 for(const el of root.querySelectorAll('article.game[data-id],tr[data-id]')){
  const g=byID.get(el.dataset.id);
  if(!g)continue;
  const section=el.closest('.tier-section');
  if(section&&!sections.has(section)){
   const title=section.querySelector('h2');
   title.dataset.localizedLabel='';
   sections.set(section,{title,label:title.textContent.replace(/ · \d+$/,''),count:0});
  }
  rows.push({el,key:librarySearchKey(g,classic),tier:sections.get(section)});
 }
 const empty=document.createElement('div');
 empty.className='stat';empty.dataset.localizedLabel='';empty.hidden=true;
 empty.textContent=storageText('Нет совпадений по фильтрам','No matches for these filters');
 root.append(empty);
 const total=root.querySelector('[data-search-count]');
 const wrap=root.querySelector('.tablewrap');
 librarySearch={rows,sections,empty,total,wrap};
 filterLibrary();
}
function plainSearch(s){return personNorm(s).replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
function libraryPredicate(q){
 const person=personNorm(q),genre=genreNorm(q),theme=q.replace(/ё/g,'е');
 const plain=plainSearch(q);
 return key=>!person||key.text.includes(q)||(plain&&key.plain.includes(plain))||key.people.includes(person)||key.director.includes(person)||key.genres.includes(genre)||key.themes.includes(theme);
}
function filterLibrary(){
 if(!librarySearch)return;
 if(librarySearch.filter)return librarySearch.filter();
 const {rows,sections,empty,total,wrap}=librarySearch;
 const test=libraryPredicate($('search').value.trim().toLowerCase());
 let count=0;
 for(const group of sections.values())group.count=0;
 for(const {el,key,tier} of rows){
  const match=test(key);
  if(el.hidden===match)el.hidden=!match;
  if(match){count++;if(tier)tier.count++}
 }
 for(const [section,group] of sections){
  section.hidden=!group.count;
  const text=group.label+' · '+group.count;
  if(group.title.textContent!==text)group.title.textContent=text;
 }
 if(total&&total.textContent!==String(count))total.textContent=count;
 if(wrap)wrap.hidden=!count;
 empty.hidden=!!count;
}
$('search').oninput=filterLibrary;


function render(){const result=renderPage();window.xgiNav?.visit();return result}
function renderPage(){
 librarySearch?.dispose?.();librarySearch=null;enObserver?.disconnect();enObserver=null;
 $('added-note')?.remove();
 if($('sort').value==='addedAt:desc')tierView=false;
 document.documentElement.dataset.xgiMedia=cinema?'cinema':'games';document.documentElement.dataset.xgiView=page;const eyebrow=document.querySelector('.page-eyebrow');if(eyebrow)eyebrow.textContent=cinema?(siteLanguage==='en'?'CINEMA':'КИНО'):(siteLanguage==='en'?'GAMES':'ИГРЫ');
  // Persistent controls must survive replacement of the page content.
  const coverTools=$('covertools');
  $('content').before(coverTools);
  coverTools.hidden=true;
  $('tools').hidden=false;
  syncSectionDesign();catalogNav();if(window.XHub?.route())return;if(catalogKey(page)){if(!cinema)games.forEach(normalizeGameGenres);return renderCatalog();}if(page==='Статистика')return renderAnalytics();if(page==='AI Insights')return renderInsights();if(page==='Сравнение')return renderCross();games.forEach(normalizeGameGenres);if(cinema)return renderCinema();if(maxMode)return renderMax(); recalcClassic(games); $('content').onclick=null; $('stats').hidden=page!=='Статистика'; $('heading').textContent=page;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));let sorted=ratedLibrary(games,false).slice().sort((a,b)=>b.adjusted-a.adjusted);let ranks=new Map(sorted.map((g,i)=>[g.id,i+1]));$('stats').innerHTML=[['Игры',sorted.length],['Прохождения',sorted.reduce((s,g)=>s+(+g.runs||0),0)],['Средний индекс',fmt(sorted.reduce((s,g)=>s+g.rating,0)/(sorted.length||1))],['Студии',new Set(sorted.map(g=>g.studio).filter(Boolean)).size]].map(([n,v])=>`<div class="stat"><small>${n}</small><b>${v}</b></div>`).join('');$('tools').hidden=page!=='Библиотека';$('tools').style.display=page==='Библиотека'?'flex':'none';let old=$('genre').value;$('genre').innerHTML='<option value="">Все жанры</option>'+[...new Set(sorted.flatMap(g=>parts(g.genre)))].sort().map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('');$('genre').value=old;let c=$('content');if(page==='Пользователи'&&isAdmin){renderAdmin(c);return}if(page==='Статистика'){renderStats(c);return}if(page==='Настройки'){c.innerHTML=`<div class="stat"><p>Оценки сохраняются в Supabase. RAWG подключён через серверную функцию.</p><p>Источник метаданных: <a href="https://rawg.io/" target="_blank" rel="noopener">RAWG</a>.</p><button onclick="loadLibrary().catch(e=>notice(uiError(e)))">Обновить из облака</button><h3>Метаданные RAWG</h3><div class="meta-actions">${[["year","Обновить годы"],["genre","Обновить жанры, поджанры и особенности"],["studio","Обновить студии"],["publisher","Обновить издателей"],["all","Обновить всё"]].map(([k,n])=>`<button onclick="refreshMeta('${k}')">${n}</button>`).join('')}</div><p class="muted">Обновляются только уверенно сопоставленные игры. Оценки не меняются.</p></div>`;c.querySelector('.meta-actions').prepend($('covertools'));$('covertools').hidden=false;renderRawgReport(c);mountEnglishSync();return}if(page==='Абсолютные лидеры'){c.innerHTML='<div class="cards">'+cats.map((k,i)=>{let max=i<4?11:i===4?1.4:1.6;return `<div class="stat"><small>${labels[i]}</small><h3 class="gold">👑 ${sorted.filter(g=>+g[k]===max).map(g=>esc(g.name)).join(', ')||'Не назначен'}</h3></div>`}).join('')+'</div>';return}if(page!=='Библиотека'){let key=({'Студии':'studio','Издатели':'publisher','Жанры':'genre','Особенности':'features','Годы':'year'})[page], groups=Object.create(null);for(let g of sorted){for(const k of groupValues(g,key))(groups[k]??=[]).push(g)}let rows=Object.entries(groups).map(([n,a])=>[n,a.length,a.reduce((s,g)=>s+g.rating,0)/a.length]).sort((a,b)=>b[2]-a[2]);c.innerHTML='<table><tr><th>Название</th><th>Игры</th><th>Средний индекс</th></tr>'+rows.map(([n,l,r])=>`<tr><td><button class="group-link" data-group="${esc(n)}">${esc(n)}</button></td><td>${l}</td><td data-sort-value="${r}" class="rating" style="${indexStyle(r)}">${fmt(r)}</td></tr>`).join('')+'</table>';c.onclick=e=>{const b=e.target.closest('[data-group]');if(b){groupFilter={key,value:b.dataset.group};page='Библиотека';$('search').value='';$('genre').value='';render()}};return}let genre=$('genre').value,sort=$('sort').value;let a=sorted.filter(g=>genreFilter(g,genre)&&(!groupFilter||groupValues(g,groupFilter.key).includes(groupFilter.value)));if(sort==='addedAt:desc')orderByDate(a);else if(sort==='name')a.sort((a,b)=>a.name.localeCompare(b.name));else if(sort!=='adjusted')a.sort((a,b)=>(b[sort]||0)-(a[sort]||0));a=a.filter(g=>!tierFilter||gameTier(g.rating).key===tierFilter);$('view').textContent=cards?'☷ Таблица':'▦ Карточки';const plan=cards?cardList(a,g=>`<article class="game tier-framed" style="--tier-color:${gameTier(g.rating).color}" data-id="${esc(g.id)}"><div class="cover">${g.cover?`<img loading="lazy" src="${esc(g.cover)}">`:'◈'}</div><div class="info"><small>#${ranks.get(g.id)} · ${esc(g.year)}</small>${addedLabel(g,sort)}<h3>${titleMarkup(g)}</h3><div class="muted">${genreMarkup(g.genre)}</div><p class="rating" style="${indexStyle(g.rating)}">${tierBadge(g.rating)}</p></div></article>`,tierView):null;c.innerHTML=cards?'<div class="cards">'+plan.html+'</div>':'<div class="tablewrap"><table class="library-table"><thead><tr><th>#</th><th>Игра</th><th>Год</th><th>Геймплей</th><th>Аудио</th><th>Визуал</th><th>Сюжет</th><th>Эндгейм</th><th>Впечатление</th><th>×</th><th>Индекс</th></tr></thead><tbody>'+a.map(g=>`<tr class="tier-framed-row" style="--tier-color:${gameTier(g.rating).color}" data-id="${esc(g.id)}"><td>${ranks.get(g.id)}</td><td><b>${titleMarkup(g)}</b>${addedLabel(g,sort)}<div class="muted">${genreMarkup(g.genre)} · ${esc(g.studio)}</div></td><td>${esc(g.year)}</td>${cats.map(k=>tableScore(k,g[k])).join('')}<td>${esc(g.runs??'—')}</td><td data-sort-value="${g.adjusted}" class="rating" style="${indexStyle(g.rating)}">${tierBadge(g.rating)}</td></tr>`).join('')+'</tbody></table></div>';if(!a.length)c.innerHTML=games.length?'<div class="stat">Нет совпадений по фильтрам</div>':`<div class="stat"><h2>Библиотека пока пуста</h2><p>${isAdmin?'Для восстановления 172 игр выбери личный файл XGAMEINDEX-library.json.':'Добавь первую игру или импортируй свою библиотеку.'}</p><button class="primary" onclick="document.getElementById('import').click()">Импортировать библиотеку JSON</button></div>`;if(groupFilter)c.insertAdjacentHTML('afterbegin',`<p class="filterbanner">${esc(groupFilter.label||groupFilter.value)} · <span data-search-count data-localized-label>${a.length}</span> игр <button onclick="groupFilter=null;render()">Сбросить</button></p>`);if(tierView&&cards&&a.length)groupTierCards(c,a);prepareSearch(c,a,true,plan);c.onclick=e=>{if(e.target.closest('.tier-score')){e.target.closest('.tier-score').focus();return}let el=e.target.closest('[data-id]');if(el)edit(el.dataset.id)}}
function edit(id,seed=null){if(cinema&&!peerActive&&!filmChosen&&!films.length&&!id){chooseFilm();return}if(!cinema&&!peerActive&&!id&&!ratingChoice){chooseRatingSystem();return;}if(peerActive&&!id)return;if(cinema||maxMode)return editMedia(id,seed);if(busy)return;editing=id||null;let g=games.find(g=>g.id===id)||{name:'',year:'',genre:'',studio:'',publisher:'',runs:0,gameplay:0,audio:0,visual:0,story:0,endgame:0,impression:0,...seed};cover=g.cover||'';steamId=g.steam_id;rawgId=g.rawg_id||null;$('editTitle').textContent=id?'Редактирование':'Новая игра';$('editor').dataset.recordId=id||'';$('fields').innerHTML='<div class="fields"><label class="wide">Название<input autocomplete="off" name="name" required value="'+esc(g.name)+'"></label><div class="wide"><button type="button" id="game-find">Найти</button><div id="results" class="results"></div></div>'+[['year','Год','number'],['genre','Жанры','text'],['studio','Студия','text'],['publisher','Издатель','text'],['runs','Прохождения','number']].map(([k,n,t])=>`<label>${n}<input autocomplete="off" name="${k}" type="${t}" ${t==='number'?'min="0"':''} value="${esc(g[k])}"></label>`).join('')+['story','gameplay','visual','audio','endgame','impression'].map(k=>ratingField(k,g)).join('')+`<label class="wide">URL обложки<input autocomplete="off" name="cover" type="url" value="${esc(cover)}"></label></div>`;$('remove').hidden=!id;$('modal').showModal();window.xgiNav?.card($('modal'),id);for(const k of cats)descriptions[k]?paintScore(k):paintTier(k);if(g._scoreView)$('editor').querySelector('.score')?.insertAdjacentHTML('beforebegin','<small class="wide">'+storageText('Сохранена прежняя оценка. Заполните критерии для переоценки.','Previous rating retained until you score the criteria.')+'</small>');mountTaxonomy($('editor'),g);if(!peerActive)setupLookup();$('editor').elements.runs.closest('label').insertAdjacentHTML('afterend',`<label>${siteLanguage==='en'?'Last played':'Последнее прохождение'}<input name="last" type="date" value="${esc(filmDateInput(g.last))}"></label>`);mountCountWheel($('editor'));mountCardAI($('editor'),()=>({...g,rawg_id:rawgId}),false);setupCompare();showPeerScores($('modal'),id?g:null,false);if(peerActive)lockPeerDialog($('modal'));xaRegisterEditor($('modal'),$('editor'),()=>({...g,steam_id:steamId,rawg_id:rawgId}),false,false,false)}
$('editor').onsubmit=async e=>{e.preventDefault();if(busy||!writeAllowed())return;let f=Object.fromEntries(new FormData(e.target)),g={...games.find(g=>g.id===editing),...f,id:editing||crypto.randomUUID(),steam_id:steamId,rawg_id:rawgId};g.genre=genreParts(f.genre).join(', ');g.features=genreParts(f.features).join(', ');g.genre_manual=!!games.find(x=>x.id===editing)?.genre_manual||e.target.dataset.taxChanged==='true';for(let k of [...cats,'year','runs'])g[k]=f[k]===''?null:Number(f[k]);if(g._scoreView&&cats.some(k=>+g[k]>0))delete g._scoreView;let changes=[];cats.forEach((k,i)=>{let max=i<4?11:i===4?1.4:1.6;if(g[k]===max)games.filter(x=>x.id!==g.id&&x[k]===max).forEach(x=>changes.push([x,k,i<4?10:i===4?1.3:1.5]))});if(changes.length&&!confirm(storageText('Передать лидерство? ','Transfer the crown? ')+changes.map(([x,k])=>x.name+' — '+storageText(labels[cats.indexOf(k)],uiEnglish[labels[cats.indexOf(k)]])).join('; ')))return;for(let [x,k,v] of changes){x[k]=v;calc(x)}calc(g);games=upsertInPlace(games,g);$('modal').close();if(await save()){const row=[...document.querySelectorAll('[data-id]')].find(x=>x.dataset.id===g.id);if(row){row.classList.add('highlight-game');row.scrollIntoView({block:'center',behavior:'smooth'})}}};$('remove').onclick=()=>{if(busy||!writeAllowed())return;if(confirm(storageText('Удалить игру?','Delete this game?'))){games=games.filter(g=>g.id!==editing);$('modal').close();save()}};const rawgCache=new Map(),rawgPending=new Map();let lookupSeq=0,lookupTimer;
async function rawg(body){const key=JSON.stringify(body);if(rawgCache.has(key))return rawgCache.get(key);if(rawgPending.has(key))return rawgPending.get(key);const task=(async()=>{const {data,error}=await db.functions.invoke('rawg-proxy',{body});if(error){let msg=error.message;try{msg=(await error.context.json()).error||msg}catch{}throw Error(msg)}if(data.error)throw Error(data.error);if(rawgCache.size>=100)rawgCache.delete(rawgCache.keys().next().value);rawgCache.set(key,data);return data})();rawgPending.set(key,task);try{return await task}finally{rawgPending.delete(key)}}
function setupLookup(){clearTimeout(lookupTimer);lookupSeq++;const input=$('editor').elements.name;$('game-find').onclick=lookup;input.oninput=()=>{clearTimeout(lookupTimer);lookupSeq++;$('results').replaceChildren();if(input.value.trim().length>=3)lookupTimer=setTimeout(lookup,300)}}
const activeMatter={steam_id:2887580,name:'Active Matter',released:'2026-09-15',developers:[{name:'Matter Team'}],publishers:[{name:'Gaijin Network Ltd'}],genres:[{name:'Action'},{name:'Shooter'}],background_image:'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2887580/ffeee86b2364baad0261f63f612002d671dc653a/header.jpg'};
const gameTerm=v=>String(v||'').toLowerCase().replace(/[™®©]/g,'').normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'');
async function steamLookup(body){
 const {data,error}=await db.functions.invoke('steam-proxy',{body});
 if(error||!Array.isArray(data?.results))throw Error('Steam unavailable');
 return data.results
}
const storeJobs=new Map();
function bounded(task,ms=5200){
 let timer;return Promise.race([task,new Promise((_,reject)=>timer=setTimeout(()=>reject(Error('Timeout')),ms))]).finally(()=>clearTimeout(timer))
}
function storeRequest(body){
 const key=JSON.stringify(body),old=storeJobs.get(key);
 if(old&&old.until>Date.now())return old.job;
 const job=bounded(steamLookup(body),body.review?18000:5100).catch(e=>{storeJobs.delete(key);throw e});
 if(storeJobs.size>=300)storeJobs.delete(storeJobs.keys().next().value);
 storeJobs.set(key,{job,until:Date.now()+3600000});return job
}
const releaseYear=x=>Number(String(x.released||'').slice(0,4))||0;
function combineGames(query,raw,steam){
 const key=gameTerm(query),out=[],seen=new Set();
 for(const x of steam){
  if(!x.steam_id||seen.has(x.steam_id))continue;
  seen.add(x.steam_id);out.push({...x})
 }
 for(const x of raw){
  if(!x.id||out.some(y=>y.id===x.id))continue;
  const same=y=>gameTerm(y.name)===gameTerm(x.name);
  const hits=out.filter(y=>y.steam_id&&!y.id&&same(y)&&(!releaseYear(x)||!releaseYear(y)||releaseYear(x)===releaseYear(y)));
  if(hits.length===1&&raw.filter(y=>same(y)&&(!releaseYear(hits[0])||releaseYear(y)===releaseYear(hits[0]))).length===1){
   const y=hits[0];Object.assign(y,x,{steam_id:y.steam_id,name:y.name,released:y.released||x.released,background_image:x.background_image||y.background_image})
  }else out.push(x)
 }
 const rank=x=>{const n=gameTerm(x.name);return n===key?0:n.startsWith(key)?1:n.includes(key)?2:3};
 return out.sort((a,b)=>rank(a)-rank(b)||Number(!!b.steam_id)-Number(!!a.steam_id))
}
async function findGames(input,preview){
 const query=input.trim().replace(/\s+/g,' ').replace(/\s*\(\d{4}\)$/,'').trim(),key=gameTerm(query);
 if(!key)return {results:[]};
 const known=key.length>=5&&gameTerm(activeMatter.name).includes(key)?[activeMatter]:[];
 const tasks=[bounded(rawg({action:'search',query})),query.length>=2?storeRequest({query}):Promise.resolve([])];
 let early,finished=false;
 if(preview){
  const first=Promise.any(tasks.map((job,i)=>job.then(data=>{
   const results=combineGames(query,i?[]:data?.results||[],i?data||[]:known);
   if(!results.length)throw Error('No preview');
   return {results};
  })));
  first.then(data=>{if(!finished)early=setTimeout(()=>preview(data),100)},()=>{});
 }
 const [a,b]=await Promise.allSettled(tasks);
 finished=true;clearTimeout(early);
 if(a.status==='rejected'&&b.status==='rejected'&&!known.length)throw Error('RAWG / Steam unavailable');
 const raw=a.value?.results||[],steam=[...known,...(b.value||[])];
 return {results:combineGames(query,raw,steam)}
}
async function gameDetails(x){
 if(!x.steam_id)return rawg({action:'details',id:x.id});
 const [s,r]=await Promise.allSettled([x.steam_id===activeMatter.steam_id?activeMatter:storeRequest({id:x.steam_id}).then(a=>a[0]),x.id?bounded(rawg({action:'details',id:x.id})):null]);
 const v=s.value,w=r.value;
 if(!v)return w?{...w,steam_id:x.steam_id}:x;
 if(!w)return {...x,...v,id:x.id};
 if(releaseYear(v)&&releaseYear(w)&&releaseYear(v)!==releaseYear(w))return v;
 return {...w,...v,id:w.id||x.id,genres:v.genres?.length?v.genres:w.genres,background_image:v.background_image||w.background_image}
}
const storeURL=(id,name)=>Number.isSafeInteger(+id)&&+id>0?'https://store.steampowered.com/app/'+Number(id)+'/':'https://store.steampowered.com/search/?term='+encodeURIComponent(name);
const reviewQueue=[];let reviewRunning=0;
function drainReviews(){
 while(reviewRunning<3&&reviewQueue.length){
  const {el,g}=reviewQueue.shift();if(!el.isConnected)continue;
  reviewRunning++;
  const state=msg=>{if(!el.isConnected)return;el.querySelector('b').textContent=msg;el.title=msg;el.setAttribute('aria-label','Steam · '+msg);el.classList.add('xr-missing')};
  const missing=storageText('Нет данных','No data');
  reviewFor(g).then(v=>{
   if(!el.isConnected)return;
   if(!v||!Number.isInteger(v.positive)||!(v.total>0)||v.positive<0||v.positive>v.total)return state(v?.absent?storageText('Не найдено в Steam','Not found on Steam'):missing);
   el.querySelector('b').textContent=Math.floor(100*v.positive/v.total)+'%';
   el.title=storageText('Положительные отзывы Steam','Positive Steam reviews')+' · '+v.positive+' / '+v.total;
   el.setAttribute('aria-label',el.title);
   if(v.steam_id)g.steam_id=v.steam_id;
  }).catch(()=>state(storageText("Недоступно","Unavailable"))).finally(()=>{reviewRunning--;drainReviews()})
 }
}
const reviewTargets=new WeakMap();
const reviewObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){reviewObserver.unobserve(e.target);reviewQueue.push({el:e.target,g:reviewTargets.get(e.target)})}
 drainReviews()
}):null;
function watchReviews(parent,g){
 const el=parent.querySelector('.steam-badge');if(!el)return;
 if(reviewObserver){reviewTargets.set(el,g);reviewObserver.observe(el)}
 else setTimeout(()=>{reviewQueue.push({el,g});drainReviews()},0)
}
async function lookup(){clearTimeout(lookupTimer);const out=$('results'),query=$('editor').elements.name.value.trim(),seq=++lookupSeq;if(!query){out.textContent='Введите название игры';return}out.textContent='Поиск…';const current=()=>seq===lookupSeq&&$('modal').open&&$('results')===out;try{const show=d=>{if(!current())return;out.replaceChildren();const results=d.results||[];for(const g of results){const b=document.createElement('button');b.type='button';b.innerHTML=`${g.background_image?`<img loading="lazy" src="${esc(g.background_image)}">`:''}${esc(g.name)} · ${esc(g.released||'')+(g.steam_id?' · Steam':'')}`;b.onclick=async()=>{const pick=++lookupSeq;out.textContent='Загрузка данных…';try{const x=await gameDetails(g);if(pick!==lookupSeq||!$('modal').open||$('results')!==out)return;const f=$('editor').elements;steamId=x.steam_id;rawgId=x.id||null;if(!editing){f.name.value=x.name;f.year.value=(x.released||'').slice(0,4);f.genre.value=rawgGenres(x);f.features.value=rawgFeatures(x);f.genre.dispatchEvent(new Event('change'));f.features.dispatchEvent(new Event('change'));f.studio.value=(x.developers||[]).map(v=>v.name).join(', ');f.publisher.value=(x.publishers||[]).map(v=>v.name).join(', ')}f.cover.value=x.background_image||'';updateCompare();out.textContent='Данные заполнены. Проверь и сохрани.'}catch(err){if(pick===lookupSeq)out.textContent='Ошибка загрузки: '+err.message}};out.append(b)}if(!results.length)out.textContent='Ничего не найдено'};show(await findGames(query,show))}catch(err){if(current())out.textContent=storageText('Ошибка поиска: ','Search failed: ')+uiError(err)}}
function downloadLibrary(list,filename='game-index-backup.json'){const a=document.createElement('a');const url=URL.createObjectURL(new Blob([JSON.stringify(list.map(nativeGame),null,2)],{type:'application/json'}));a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);}
function exportData(){downloadLibrary([...games,...films]);}
function libraryRecordShape(g){
 if(!g||typeof g!=='object'||Array.isArray(g)||typeof g.id!=='string'||!g.id.trim()||typeof g.name!=='string'||!g.name.trim()||![undefined,'game','maxgame','film'].includes(g.kind))return false;
 const record=v=>v==null||(typeof v==='object'&&!Array.isArray(v));
 const cast=v=>v==null||Array.isArray(v)&&v.every(a=>a&&typeof a==='object'&&!Array.isArray(a)&&typeof a.name==='string');
 return record(g.english)&&cast(g.cast)&&cast(g.english?.cast)&&(g.castExcluded==null||Array.isArray(g.castExcluded))&&(g.filmCrowns==null||Array.isArray(g.filmCrowns));
}
function validLibraryShape(a){if(!Array.isArray(a))return false;const seen=new Set();return a.every(g=>{if(!libraryRecordShape(g)||seen.has(g.id))return false;seen.add(g.id);return true;});}
function parseLibraryImport(a){
 const invalid=()=>Error(storageText('Неверный формат библиотеки или повторяющиеся ID.','Invalid library format or duplicate IDs.'));
 if(!validLibraryShape(a)||!a.length)throw invalid();const ids=new Set();
 const num=(v,min,max)=>v==null||v===''||(typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max);
 for(const g of a){if(!g||typeof g!=='object'||Array.isArray(g)||typeof g.id!=='string'||!g.id.trim()||ids.has(g.id)||typeof g.name!=='string'||!g.name.trim()||![undefined,'game','maxgame','film'].includes(g.kind))throw invalid();ids.add(g.id);
 if(!num(g.runs,0,Number.MAX_SAFE_INTEGER)||!num(g.adjusted,0,Number.MAX_SAFE_INTEGER)||!num(g.year,0,9999))throw invalid();
 if(g.kind==='film'){if(!num(g.rating,0,10)||!filmKeys.every(k=>num(g[k],0,11))||!num(g.filmImpression,0,2)||!['simple','detailed',undefined].includes(g.filmSystem))throw invalid();}
 else if(g.kind==='maxgame'){if(!maxKeys.every(k=>num(g[k],0,10))||!num(g.rating,0,10))throw invalid();}
 else if(!cats.slice(0,4).every(k=>num(g[k],0,11))||!num(g.endgame,0,1.4)||!num(g.impression,0,1.6))throw invalid();
 }
 const nextGames=a.filter(x=>x.kind!=='film'),nextFilms=a.filter(x=>x.kind==='film');
 if(a.some(x=>Object.hasOwn(x,'_scoreView')))throw invalid();
 if(nextGames.some(x=>films.some(y=>y.id===x.id))&&!nextFilms.length||nextFilms.some(x=>games.some(y=>y.id===x.id))&&!nextGames.length)throw invalid();
 return {games:nextGames.map(g=>viewGame(g,ratingChoice)),films:nextFilms};
}
$('import').onchange=async e=>{const file=e.target.files[0];const owner=reportUser;try{if(!file||busy||!writeAllowed())return;const a=parseLibraryImport(JSON.parse(await file.text()));if(owner!==reportUser||busy||!writeAllowed())return;const description=[a.games.length?storageText(`Игры: ${games.length} → ${a.games.length}`,`Games: ${games.length} → ${a.games.length}`):storageText('Игры: без изменений','Games: unchanged'),a.films.length?storageText(`Кино: ${films.length} → ${a.films.length}`,`Cinema: ${films.length} → ${a.films.length}`):storageText('Кино: без изменений','Cinema: unchanged')].join('\n');if(!confirm(storageText('Заменить указанные разделы? Перед заменой будет скачана копия.\n','Replace the listed sections? A backup will be downloaded first.\n')+description))return;downloadLibrary([...games,...films],'xgame-before-import.json');if(a.games.length)games=a.games;if(a.films.length)films=a.films;await save();}catch(err){alert(err instanceof SyntaxError?storageText('Не удалось прочитать JSON. Проверьте файл.','Could not parse JSON. Check your file.'):uiError(err))}finally{e.target.value=''}};render();

const db=supabase.createClient('https://vcpntnfqfxrfcbpfpovh.supabase.co','sb_publishable_4S9Gd1MdrFLlS6GmVLiusA_2o4eL0nV');
function uiError(err){
 const msg=String(err?.message||err||'');
 const t=storageText;
 if(/invalid.*code|wrong.*code|неверный код|код не найден/i.test(msg))return t('Неверный код доступа.','Invalid access code.');
 if(/timeout|timed out/i.test(msg))return t('Время ожидания истекло. Попробуйте ещё раз.','The request timed out. Try again.');
 if(/network|failed to fetch|failed to send|load failed/i.test(msg))return t('Не удалось связаться с сервером. Проверьте подключение.','Could not reach the server. Check your connection.');
 if(/session changed|no active session|sign in required|jwt expired/i.test(msg))return t('Войдите в аккаунт ещё раз.','Sign in again.');
 if(/not authorized|forbidden|permission denied/i.test(msg))return t('Недостаточно прав.','Permission denied.');
 if(/duplicate|already exists|уже существует/i.test(msg))return t('Такая запись уже существует.','This entry already exists.');
 if(/нет уверенного совпадения/i.test(msg))return t('Нет уверенного совпадения.','No reliable match found.');
 if(/Invalid cloud library/i.test(msg))return t('Не удалось прочитать библиотеку из облака.','Could not read the cloud library.');
 if(msg&&!/undefined|TypeError|stack trace/i.test(msg)&&(siteLanguage==='en'?/[a-z]/i.test(msg)&&!/[а-яё]/i.test(msg):/[а-яё]/i.test(msg)))return msg;
 console.warn('XGI',msg);
 return t('Не удалось выполнить запрос. Попробуйте ещё раз.','Request failed. Please try again.');
}
function notice(t){$('notice').textContent=t}
let busyControls=null;
function setBusy(v){
  if(v){if(busyControls)return;busyControls=new Map();for(const b of document.querySelectorAll('main button,aside button,dialog[open] button')){busyControls.set(b,b.disabled);b.disabled=true;}}
  else if(busyControls){for(const [b,wasDisabled] of busyControls)if(b.isConnected)b.disabled=wasDisabled;busyControls=null;}
}
async function loadLibrary(recovery=false){if(peerActive||(busy&&!recovery))return;ratingReady=false;const owner=reportUser,seq=++libraryLoadSequence;const {data,error}=await db.from('xgame_libraries').select('library,revision').maybeSingle();if(error)throw error;if(owner!==reportUser||peerActive||seq!==libraryLoadSequence)return;if(data&&(!validLibraryShape(data.library)||!Number.isSafeInteger(Number(data.revision))||Number(data.revision)<0))throw Error('Invalid cloud library');games=(data?.library||[]).filter(x=>x.kind!=='film');films=(data?.library||[]).filter(x=>x.kind==='film').map(limitFilmCast);revision=data?.revision||0;if(films.length)filmChosen=true;if(cinema)queueMicrotask(chooseFilm);let pref;
try{
 const session=await db.auth.getSession();let u=session.data?.session?.user;
 if(db.auth.getUser){try{const latest=await db.auth.getUser();if(latest.data?.user?.id===owner)u=latest.data.user}catch{}}
 if(u?.id===owner)pref=u.user_metadata;
}catch{}
if(owner!==reportUser||peerActive||seq!==libraryLoadSequence)return;
const valid=v=>['mine','max','simple'].includes(v);
if(valid(pref?.game_rating_view))ratingChoice=pref.game_rating_view;
else if(games.length)ratingChoice=games.some(isSimpleGame)?'simple':games.some(g=>g.kind==='maxgame')?'max':'mine';
else if(valid(pref?.game_rating_system))ratingChoice=pref.game_rating_system;
if(ratingChoice)applyGameScale(ratingChoice);
ratingReady=true;if(!ratingChoice&&!games.length&&!cinema)queueMicrotask(()=>chooseRatingSystem());games=games.map(g=>({...g,studio:cleanStudios(g.name,g.studio)}));if(!maxMode)recalcClassic(games);rememberLibrary([...games,...films]);
 // A loaded library can use a different scale from the initial session metadata.
 if(!cinema){
   if(maxMode&&page==='Абсолютные лидеры')page='Библиотека';
   renderSectionNav(false);
 }
 render();fetchPeers().then(()=>{mountPeerTabs();if(page==='Сравнение')renderCross()}).catch(e=>{peerError=e.message;mountPeerTabs()});notice(games.length||films.length?'':storageText('Библиотека пуста — импортируй личный JSON','Library is empty — import your JSON backup'));}
async function enter(session){for(const state of accountLists.values())state.refresh=null;window.xgiNav?.reset();window.XHub?.reset();ratingReady=false;libraryLoadSequence++;confirmedLibrary=null;games=[];films=[];revision=0;$('login').hidden=!!session;$('workspace').hidden=!session;isAdmin=false;groupFilter=null;page='Библиотека';reportUser=session?.user.id||'';const enteringOwner=reportUser,enteringEpoch=++peerSessionEpoch;catalogViews.clear();comparisonStates.clear();peerFetchPending=null;peerOwnName=String(session?.user.user_metadata?.username||'');crossMethod=localStorage.getItem('xgame-convert-method:'+reportUser);if(!['linear','percentile','criteria'].includes(crossMethod))crossMethod='linear';crossPeer=null;peerLibraries=[]; filmChosen=!!session?.user.user_metadata?.film_rating_system;filmChoice=session?.user.user_metadata?.film_rating_system||'simple'; siteLanguage=session?.user.user_metadata?.site_language||localStorage.getItem('xgame-language:'+reportUser)||(session?'en':loginLanguage());if(session)localStorage.setItem('xgame-login-language',siteLanguage); ownView=null; peerActive=false;peerError='';document.body.classList.remove('peer-readonly');mountPeerTabs(); document.documentElement.lang=siteLanguage;cinema=false;ratingChoice=session?.user.user_metadata?.game_rating_system||null;maxMode=ratingChoice?['max','simple'].includes(ratingChoice):/^(максим|maxim|max)$/i.test(session?.user.user_metadata?.username||'');setSection(false);if(session){const {data}=await db.from('xgame_admins').select('user_id').eq('user_id',session.user.id).maybeSingle();if(enteringOwner!==reportUser||enteringEpoch!==peerSessionEpoch)return;isAdmin=!!data;}setSection(false);if(!session){games=[];films=[];revision=0;render();localizePage();return;}try{await loadLibrary();if(reportUser===enteringOwner)for(const movie of [true,false]){const state=accountList(enteringOwner,movie);if(state.items.length||state.edits.length)syncList(enteringOwner,movie)}}catch(e){notice(storageText('Ошибка базы: ','Database error: ')+uiError(e))}}
$('login-lang').onclick=()=>{
 siteLanguage=siteLanguage==='ru'?'en':'ru';
 localStorage.setItem('xgame-login-language',siteLanguage);
 document.documentElement.lang=siteLanguage;
 $('loginerror').textContent='';localizePage();
};
$('loginform').onsubmit=async e=>{e.preventDefault();const code=$('password').value.trim();if(!/^\d{12}$/.test(code)){$('loginerror').textContent='Введи 12 цифр';return}const button=e.target.querySelector('button');button.disabled=true;$('loginerror').textContent='Вход…';try{const d=await adminCall({action:'login',code});const {data,error}=await db.auth.setSession({access_token:d.access_token,refresh_token:d.refresh_token});if(error)throw error;$('password').value='';$('loginerror').textContent='';await enter(data.session)}catch(e){$('loginerror').textContent=uiError(e)}finally{button.disabled=false}};
$('logout').onclick=async()=>{if(busy)return;await db.auth.signOut();await enter(null)};
db.auth.getSession().then(({data})=>enter(data.session)).catch(e=>$('loginerror').textContent=uiError(e));

async function adminCall(body){const {data,error}=await db.functions.invoke('xgame-code',{body});if(error){let msg=error.message;try{msg=(await error.context.json()).error||msg}catch{}throw Error(msg)}if(data.error)throw Error(data.error);return data}
async function renderAdmin(c){c.innerHTML='<div class="stat"><h2>Пользователи</h2><form id="newaccount"><label>Имя<input id="newname" required maxlength="40"></label><label>Код (12 цифр)<input id="newcode" required pattern="[0-9]{12}" inputmode="numeric" autocomplete="off"></label><button class="primary">Создать аккаунт</button></form><p id="adminstatus" role="status"></p><div id="accountlist"></div></div>';const status=$('adminstatus'),list=$('accountlist');async function refresh(){try{const d=await adminCall({action:'list'});list.replaceChildren();for(const u of d.users){const row=document.createElement('p');row.textContent=u.name+' ';const b=document.createElement('button');b.textContent='Новый код';b.onclick=async()=>{const code=prompt(storageText('Новый код (12 цифр)','New code (12 digits)'));if(!code)return;try{await adminCall({action:'reset',id:u.id,code});status.textContent='Код изменён'}catch(e){status.textContent=uiError(e)}};const rename=document.createElement('button');rename.textContent=siteLanguage==='en'?'Rename':'Переименовать';rename.onclick=async()=>{const name=prompt(siteLanguage==='en'?'Display name':'Отображаемое имя',u.name)?.trim();if(!name||name===u.name)return;if(name.length>40){status.textContent='Maximum 40 characters';return;}try{await adminCall({action:'rename',id:u.id,name});status.textContent=siteLanguage==='en'?'Name updated':'Имя изменено';await refresh();await fetchPeers();mountPeerTabs();}catch(e){status.textContent=uiError(e)}};row.append(b,rename);list.append(row)}}catch(e){status.textContent=uiError(e)}}$('newaccount').onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector('button');b.disabled=true;try{await adminCall({action:'create',name:$('newname').value,code:$('newcode').value});status.textContent='Аккаунт создан';e.target.reset();await refresh()}catch(e){status.textContent=uiError(e)}finally{b.disabled=false}};await refresh()}

const coverAliases={'GTA V':'Grand Theft Auto V','Baldurs Gate 3':"Baldur’s Gate 3",'Kingdom Come: Deliverance 2':'Kingdom Come: Deliverance II','Indiana Jones':'Indiana Jones and the Great Circle','The Last of Us Part 1':'The Last of Us','The Last of Us Part 2':'The Last of Us Part II','Gothic 1 Remake':'Gothic Remake','Atomic Heart: Enchantment Under':'Atomic Heart: Enchantment Under the Sea','Atomic Heart: Blood On Crystal':'Atomic Heart: Blood on Crystal'};
function coverNorm(s){return String(s||'').normalize('NFKD').toLowerCase().replace(/[’'`]/g,'').replace(/\b(ii|iii|iv|v|vi|vii|viii|ix|x)\b/g,x=>({ii:2,iii:3,iv:4,v:5,vi:6,vii:7,viii:8,ix:9,x:10})[x]).replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
function coverMatch(g,results){const name=coverAliases[g.name]||g.name;const target=coverNorm(name.replace(/\s*\(\d{4}\)\s*$/,''));const exact=results.filter(x=>x.background_image&&coverNorm(x.name.replace(/\s*\(\d{4}\)\s*$/,''))===target);const year=exact.filter(x=>Number((x.released||'').slice(0,4))===Number(g.year));return year.length===1?year[0]:!g.year&&exact.length===1?exact[0]:null}
async function fillCovers(){if(busy||coverRunning||$('modal').open)return;const targets=games.filter(g=>!g.cover);if(!targets.length)return;coverRunning=true;coverStop=false;busy=true;setBusy(true);$('stopcovers').hidden=false;$('stopcovers').disabled=false;let done=0,found=0,failed=0,unmatched=0,streak=0;const status=$('coverstatus');const update=()=>status.textContent=`${done}/${targets.length} · Найдено: ${found} · Не совпало: ${unmatched} · Ошибки: ${failed}`;update();try{for(let i=0;i<targets.length&&!coverStop;i+=3){const batch=targets.slice(i,i+3);const results=await Promise.all(batch.map(async g=>{try{const query=(coverAliases[g.name]||g.name).replace(/\s*\(\d{4}\)\s*$/,'');const d=await rawg({action:'search',query});return {g,x:coverMatch(g,d.results||[])}}catch(e){return {g,error:e.message}}}));const updates=new Map();for(const r of results){done++;if(r.error){failed++;streak++;reportIssue(r.g,'cover',r.error)}else{streak=0;if(r.x){updates.set(r.g.id,r.x);clearIssue(r.g.id,'cover')}else{unmatched++;reportIssue(r.g,'cover','Нет уверенного совпадения или изображения')}}}if(updates.size){const next=games.map(g=>updates.has(g.id)?{...g,cover:updates.get(g.id).background_image,rawg_id:updates.get(g.id).id}:g);const {data,error}=await writeLibrary({expected_revision:revision,library:[...next,...films]});if(error)throw error;games=next;revision=data;found+=updates.size;render();setBusy(true);$('stopcovers').disabled=false;}update();if(streak>=6)throw Error(storageText('RAWG временно недоступен. Повтори позже.','RAWG is temporarily unavailable. Try again later.'));if(!coverStop)await new Promise(r=>setTimeout(r,350));}notice('Обложки сохранены в облаке');update();status.textContent+=(coverStop?' · Остановлено':' · Готово');}catch(e){notice(storageText('Загрузка остановлена: ','Download stopped: ')+uiError(e));status.textContent+=' · '+uiError(e);}finally{busy=false;coverRunning=false;$('stopcovers').hidden=true;setBusy(false);render();}}

function parts(v){return [...new Set((Array.isArray(v)?v:String(v||'').split(',')).map(x=>String(x).trim()).filter(Boolean))]}
function companyName(v){const n=v.trim(), k=n.toLowerCase().replace(/[.]/g,'').replace(/\s+/g,' ');if(/^ubisoft(?:$| (?:montreal|montréal|shanghai|quebec|québec|kiev|kyiv|bucharest|singapore|montpellier|toronto|paris|annecy|bordeaux|massive|chengdu|sofia|barcelona|milan|pune|halifax|san francisco|reflections|blue byte)$)/.test(k))return 'Ubisoft';if(/^cd projekt(?: red)?$/.test(k))return 'CD Projekt';if(/^rockstar (?:games|north|san diego|leeds|london|toronto|new england|lincoln|india|dundee|vienna)$/.test(k))return 'Rockstar Games';if(/^bethesda game studios(?: (?:austin|montreal|dallas))?$/.test(k))return 'Bethesda Game Studios';if(/^machine ?games$/.test(k))return 'MachineGames';return n.replace(/,?\s+(?:Inc\.?|LLC|Ltd\.?|Limited|GmbH)$/i,'').trim()||n}
function companyParts(v){const m=new Map();for(const n of parts(v)){const c=companyName(n);if(!m.has(c.toLowerCase()))m.set(c.toLowerCase(),c)}return [...m.values()]}
function rawgGenres(x){const a=(x.genres||[]).map(v=>v.name||v);const tags={'first-person shooter':'Shooter','fps':'Shooter','third-person shooter':'Shooter','role-playing':'RPG','rpg':'RPG','action rpg':'RPG','turn-based strategy':'Strategy','real-time strategy':'Strategy','platformer':'Platformer','racing':'Racing','simulation':'Simulation','puzzle':'Puzzle','action-adventure':'Action-Adventure','survival':'Survival','horror':'Horror','stealth':'Stealth','roguelike':'Roguelike','roguelite':'Roguelite','metroidvania':'Metroidvania','souls-like':'Soulslike','soulslike':'Soulslike','visual novel':'Visual Novel','fighting':'Fighting'};for(const t of x.tags||[]){const tag=String(t.name||t).toLowerCase();const n=tags[tag];if(n)a.push(n);const sub=taxonomyPools.genre['Поджанры'].find(v=>v.toLowerCase()===tag);if(sub)a.push(sub)}return [...new Map(a.filter(Boolean).map(n=>[String(n).toLowerCase(),n])).values()].join(', ')}
// Publisher reporting groups. Studio credits and persisted records stay unchanged.
function publisherKey(name){
 return companyName(String(name)).normalize('NFKC').toLowerCase().replace(/[.®™]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/ (?:incorporated|inc|llc|ltd|limited|gmbh|corp|corporation|co ltd)$/,'');
}
const publisherFamilies=[
 ['Sony Interactive Entertainment','Sony Computer Entertainment','PlayStation','PlayStation Studios','PlayStation Publishing','PlayStation Mobile','PlayStation PC','SIE','SCE','SCEA','SCEE','SCEI','SIEA','SIEE','SIE Japan Studio','Sony Computer Entertainment America','Sony Computer Entertainment Europe','Sony Computer Entertainment Japan','Sony Interactive Entertainment America','Sony Interactive Entertainment Europe','Sony Interactive Entertainment Japan','Sony Interactive Entertainment Worldwide Studios','Sony Computer Entertainment Worldwide Studios'],
 ['Xbox Game Studios','Microsoft Studios','Microsoft Game Studios','Microsoft Games','Microsoft','Microsoft Corporation','Xbox Game Studios Publishing','Xbox Publishing','Xbox Games Studios','Microsoft Game Studios Publishing'],
 ['Electronic Arts','EA','EA Games','EA Sports','EA Originals','EA Play','Electronic Arts Sports','Electronic Arts Games','Electronic Arts Canada','Electronic Arts Studios'],
 ['Bandai Namco Entertainment','Namco','Namco Bandai','Bandai Namco','Namco Bandai Games','Bandai Namco Games','Bandai Namco Entertainment America','Bandai Namco Entertainment Europe','Namco Bandai Games America','Namco Bandai Games Europe','Bandai Namco Entertainment Asia'],
 ['Warner Bros. Games','Warner Bros','Warner Bros Interactive Entertainment','Warner Bros Interactive','Warner Brothers Games','WB Games','WB Interactive Entertainment','WBIE'],
 ['NetEase Games','NetEase','NetEase Interactive Entertainment'],
 ['2K Games','2K','2K Sports','2K Play'],
 ['Focus Entertainment','Focus Home Interactive','Focus Entertainment Publishing'],
 ['Ubisoft','Ubisoft Entertainment','Ubi Soft','Ubi Soft Entertainment'],
 ['Square Enix','Square Enix Europe','Square Enix America','Square Enix Collective'],
 ['SEGA','Sega Europe','Sega of America','Sega Corporation'],
 ['Capcom','Capcom USA','Capcom Europe'],
 ['Konami','Konami Digital Entertainment','Konami Digital Entertainment America'],
 ['Bethesda Softworks','Bethesda Softworks Europe','Bethesda Publishing'],
 ['Rockstar Games','Rockstar Games Publishing'],
 ['CD Projekt','CD Projekt RED','CD Projekt SA']
];
const publisherIndex=new Map(publisherFamilies.flatMap(group=>group.map(alias=>[publisherKey(alias),group])));
function publisherParts(raw){
 const unique=new Map();
 for(const part of parts(raw)){
  if(/^(?:inc|llc|ltd|limited|gmbh|corp|co|corporation)\.?$/i.test(part))continue;
  const name=publisherIndex.get(publisherKey(part))?.[0]||companyName(part);
  unique.set(name.toLowerCase(),name);
 }
 return [...unique.values()];
}
function publisherAliases(name){return publisherIndex.get(publisherKey(name))||[name]}

function groupValues(g,k){if(k==='publisher'){const names=publisherParts(g.publisher);return names.length?names:['Не указано']}if(k==='studio')return companyParts(cleanStudios(g.name,g.studio)).length?companyParts(cleanStudios(g.name,g.studio)):['Не указано'];const a=k==='year'?(g.year?[String(g.year)]:[]):(['studio','publisher'].includes(k)?companyParts(g[k]):parts(g[k]));return a.length?a:['Не указано']}
function navIcon(p){return ({'Библиотека':'▦','Абсолютные лидеры':'♛','Студии':'◇','Издатели':'▤','Жанры':'◈','Годы':'◷','Статистика':'▥','Настройки':'⚙','Пользователи':'♙'})[p]||'•'}
function setupCompare(){for(const k of cats){$('desc-'+k).insertAdjacentHTML('afterend',`<div class="compare" id="compare-${k}"></div>`)}$('fields').insertAdjacentHTML('afterbegin','<div class="live-total"><div class="rank-side" id="rank-lower"></div><div class="rank-center"><small>ТЕКУЩИЙ ИНДЕКС</small><strong id="live-index"></strong><span id="live-rank"></span></div><div class="rank-side" id="rank-higher"></div></div>');$('editor').oninput=e=>{if(cats.includes(e.target.name)||e.target.name==='runs'||e.target.name==='genre')updateCompare()};$('editor').onchange=e=>{if(e.target.type==='range'){clearTimeout(compareTimer);updateCompare(true)}};updateCompare(true)}
let compareTimer;
function updateCompare(immediate=false){if(!$('live-index')||!$('modal').open)return;const f=$('editor').elements,g={};for(const k of [...cats,'runs'])g[k]=Number(f[k].value);const src=games.find(x=>x.id===editing);if(src?._scoreView&&!cats.some(k=>g[k]>0))Object.assign(g,{_scoreView:src._scoreView,rating:src.rating,adjusted:src.adjusted});calc(g);const genres=parts(f.genre.value),others=games.filter(x=>x.id!==editing).map(x=>{const y={...x};cats.forEach((k,i)=>{const max=i<4?11:i===4?1.4:1.6;if(g[k]===max&&+y[k]===max)y[k]=i<4?10:i===4?1.3:1.5});if(cats.some(k=>y[k]!==x[k]))calc(y);return y});const overlap=x=>parts(x.genre).filter(v=>genres.includes(v)).length;$('live-index').textContent=fmt(g.rating);$('live-index').style.color=indexPaint(g.rating,indexScale());$('live-rank').textContent='Прогноз #'+(1+others.filter(x=>x.adjusted>g.adjusted).length)+' / '+(others.length+1);if(!g.adjusted)$('live-rank').textContent='Не оценено';const equalCount=others.filter(x=>x.adjusted===g.adjusted).length;$('live-rank').textContent+=(g.adjusted&&equalCount?' · равных: '+equalCount:'');clearTimeout(compareTimer);const refresh=()=>{if(!$('modal').open||$('live-index')!==indexNode)return;for(const k of cats){const a=others.filter(x=>g[k]>0&&Math.abs(+x[k]-g[k])<.001).sort((a,b)=>overlap(b)-overlap(a)||b.adjusted-a.adjusted);compareTiles('compare-'+k,a,k,false,overlap)}const lower=others.filter(x=>g.adjusted&&x.adjusted>0&&x.adjusted<g.adjusted).sort((a,b)=>b.adjusted-a.adjusted),higher=others.filter(x=>g.adjusted&&x.adjusted>g.adjusted).sort((a,b)=>a.adjusted-b.adjusted),equal=others.filter(x=>x.adjusted===g.adjusted);rankSide('rank-lower',lower,'Ниже',overlap);rankSide('rank-higher',higher,'Выше',overlap);};const indexNode=$('live-index');if(immediate===true)refresh();else compareTimer=setTimeout(refresh,160)}
function rankSide(id,a,label,overlap,root=document,format=fmt){const en=siteLanguage==="en";if(en)label=id==="rank-lower"?"Lower":"Higher";const el=root.querySelector("#"+id),key=a.map(x=>x.id+':'+(x.kind==='film'?filmDisplay(x):format(maxMode?x.adjusted:x.rating))+':'+overlap(x)).join('|');if(el.dataset.key===key)return;el.dataset.key=key;el.classList.toggle('rank-empty',!a.length);el.innerHTML=`<small>${label} · ${a.length}</small><div class="rank-track"><div class="compare-strip" tabindex="0" aria-label="${en?label+" ratings":label+" рейтинга"}">${a.map(x=>`<div class="compare-tile${x.kind==='film'?' cinema-neighbor':''}${overlap(x)>0?' genre-match':''}">${x.cover?`<img draggable="false" loading="lazy" src="${esc(x.cover)}" alt="">`:''}<span>${titleMarkup(x)}</span><b style="${indexStyle(x.kind==='film'?visibleMediaScore(x):maxMode?x.adjusted:x.rating,x.kind==='film'?(filmDetailed(x)?100:10):indexScale())}">${(x.kind==='film'?filmDisplay(x):format(maxMode?x.adjusted:x.rating))}</b></div>`).join('')||(en?'<span class="muted">No entries</span>':'<span class="muted">Нет записей</span>')}</div></div>`;const strip=el.querySelector('.compare-strip');strip.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)&&strip.scrollWidth>strip.clientWidth){e.preventDefault();strip.scrollBy({left:e.deltaY*(id==='rank-lower'?-1:1),behavior:'smooth'})}},{passive:false});let start=null,pos=0;strip.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;start=e.clientX;pos=strip.scrollLeft;strip.setPointerCapture(e.pointerId)});strip.addEventListener('pointermove',e=>{if(start!==null)strip.scrollLeft=pos+start-e.clientX});for(const event of ['pointerup','pointercancel','lostpointercapture'])strip.addEventListener(event,()=>{start=null});}
function moveStrip(btn,dir){const strip=btn.parentElement.querySelector('.compare-strip');const tile=strip.querySelector('.compare-tile');strip.scrollBy({left:dir*((tile?.getBoundingClientRect().width||115)+8),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}

// Shared index palette, normalized to each scoring scale.
function indexPaint(value,max){const n=Number(value);if(max===100)return gameTier(n).color;if(!Number.isFinite(n)||n<=0)return '#8793a5';const stops=[[0,[239,68,68]],[.5,[234,204,53]],[1,[34,197,94]]];const t=Math.max(0,Math.min(1,n/max));let i=1;while(i<stops.length-1&&t>stops[i][0])i++;const [a,c]=stops[i-1],[b,d]=stops[i],f=(t-a)/(b-a);return 'rgb('+c.map((v,j)=>Math.round(v+(d[j]-v)*f)).join(',')+')';}
function indexScale(){return cinema?(filmViewDetailed()?100:10):maxMode?10:100;}
function indexStyle(v,max=indexScale()){return 'color:'+indexPaint(v,max);}
function compareTiles(id,a,k,total,overlap,root=document,format=fmt,numeric=false,caption="Игры"){const en=siteLanguage==="en";const el=root.querySelector("#"+id);if(!el)return;const key=a.map(x=>x.id+':'+x[k]+':'+overlap(x)).join('|');if(el.dataset.key===key)return;el.dataset.key=key;const pos=el.querySelector('.compare-strip')?.scrollLeft||0;el.innerHTML=`<small>${en?(total?'Closest ratings':(caption==='Игры'?'Games':'Movies and TV series')+' with the same rating'):total?'Ближайшие по индексу':caption+' с такой же оценкой'} · ${a.length}</small><div class="compare-row"><button type="button" aria-label="${en?'Previous':'Назад'}" onclick="moveStrip(this,-1)">‹</button><div class="compare-strip">${a.map(x=>`<div class="compare-tile${overlap(x)>0?' genre-match':''}">${x.cover?`<img loading="lazy" src="${esc(x.cover)}">`:''}<span>${titleMarkup(x)}</span><b style="${total?indexStyle(maxMode?x.adjusted:x.rating):''}">${total?format(maxMode?x.adjusted:x.rating):!numeric&&tierOptions[k]?tier(k,x[k]):!numeric&&+x[k]===11?'♛':numeric?format(x[k]):esc(x[k])}</b></div>`).join('')||(en?'<span class="muted">No matches</span>':'<span class="muted">Нет совпадений</span>')}</div><button type="button" aria-label="${en?'Next':'Вперёд'}" onclick="moveStrip(this,1)">›</button></div>`;el.querySelector('.compare-strip').scrollLeft=pos}
function renderStats(c){queueMicrotask(()=>{if(page==='Статистика'&&!cinema&&!maxMode)appendExtraStats(c,games)});const avg=k=>games.length?games.reduce((s,g)=>s+Math.min(10,+g[k]||0),0)/games.length:0;const top=[...games].sort((a,b)=>b.adjusted-a.adjusted)[0];const runs=[...games].sort((a,b)=>b.runs-a.runs)[0];const genres=new Map();for(const g of games)for(const k of parts(g.genre))genres.set(k,(genres.get(k)||0)+1);const list=[...genres].sort((a,b)=>b[1]-a[1]);const bands=gameTiers.slice(0,6).map((t,i)=>({...t,max:i===0?100:gameTiers[i-1].min-1}));c.innerHTML=`<div class="stats-extra"><div class="stat"><small>Лидер рейтинга</small><h3>${esc(top?.name||'—')}</h3><span class="rating">${top?fmt(top.rating):'—'}</span></div><div class="stat"><small>Самая перепроходимая</small><h3>${esc(runs?.name||'—')}</h3>${runs?.runs||0} прохождений</div><div class="stat"><small>Жанры / издатели</small><b>${genres.size} / ${new Set(games.flatMap(g=>publisherParts(g.publisher))).size}</b></div><div class="stat"><small>Повторные прохождения</small><b>${games.reduce((s,g)=>s+Math.max(0,(+g.runs||0)-1),0)}</b></div><div class="stat"><h3>Средние оценки</h3>${cats.slice(0,4).map((k,i)=>`<p>${labels[i]} · ${rankFmt(avg(k))}</p><div class="bar"><i style="width:${avg(k)/10*100}%"></i></div>`).join('')}</div><div class="stat"><h3>Распределение индекса</h3>${bands.map(t=>{const n=games.filter(g=>gameTier(g.rating).key===t.key).length;return `<p class="tier-stat-line"><span style="color:${t.color}">${siteLanguage==='en'?t.en:t.ru} · ${t.min}–${t.max}</span><b>${n}</b></p><div class="bar"><i style="width:${n/(games.length||1)*100}%;background:${t.color}"></i></div>`}).join('')}</div><div class="stat"><h3>Популярные жанры</h3>${list.slice(0,12).map(([n,v])=>`<p>${esc(n)} · ${v}</p><div class="bar"><i style="width:${v/(games.length||1)*100}%"></i></div>`).join('')}<small>Игра может входить в несколько жанров</small></div></div>`}
async function refreshMeta(key){if(busy||!games.length||!confirm(storageText('Обновить выбранные метаданные из RAWG? Оценки сохранятся.','Refresh selected metadata from RAWG? Your ratings will be kept.')))return;const forceTax=(key==='genre'||key==='all')&&games.some(g=>g.genre_manual)&&confirm(storageText('Обновить также классификацию, ранее сохранённую вручную? Отмена — сохранить ручные категории.','Replace manually selected categories too? Choose Cancel to keep them.'));busy=true;coverRunning=true;coverStop=false;setBusy(true);$('stopcovers').hidden=false;$('stopcovers').disabled=false;let done=0,found=0,skipped=0,errors=0;const targets=[...games];try{for(let i=0;i<targets.length&&!coverStop;i+=3){const batch=await Promise.all(targets.slice(i,i+3).map(async g=>{try{let id=g.rawg_id;if(!id){const query=(coverAliases[g.name]||g.name).replace(/\s*\(\d{4}\)\s*$/,'');const d=await rawg({action:'search',query});const exact=(d.results||[]).filter(x=>coverNorm(x.name)===coverNorm(query));const same=exact.filter(x=>+String(x.released||'').slice(0,4)===+g.year);id=(same.length===1?same[0]:exact.length===1?exact[0]:null)?.id}if(!id)return {id:g.id,missing:true};const x=await rawg({action:'details',id});const values={year:Number((x.released||'').slice(0,4)),genre:rawgGenres(x),features:rawgFeatures(x),studio:(x.developers||[]).map(v=>v.name).join(', '),publisher:(x.publishers||[]).map(v=>v.name).join(', ')};const patch={rawg_id:id};for(const k of Object.keys(values))if((key==='all'||key===k||(key==='genre'&&k==='features'))&&values[k]&&(!['genre','features'].includes(k)||!g.genre_manual||forceTax))patch[k]=values[k];if((key==='all'||key==='genre')&&(!g.genre_manual||forceTax)&&rawgFeatures(x))patch.features=rawgFeatures(x);return {id:g.id,patch,missingFields:Object.keys(values).filter(k=>(key==='all'||key===k||(key==='genre'&&k==='features'))&&!values[k])}}catch(e){return {id:g.id,error:e.message}}}));const updates=new Map();for(const x of batch){done++;if(x.missing){skipped++;reportIssue(games.find(g=>g.id===x.id),key,'Нет уверенного совпадения')}else if(x.error){errors++;reportIssue(games.find(g=>g.id===x.id),key,x.error)}else{updates.set(x.id,x.patch);clearIssue(x.id,key);if(key==='genre')clearIssue(x.id,'features');if(key==='all')for(const k of ['year','genre','features','studio','publisher'])clearIssue(x.id,k);for(const k of x.missingFields)reportIssue(games.find(g=>g.id===x.id),k,'RAWG не предоставил данные')}}if(updates.size){const next=games.map(g=>updates.has(g.id)?{...g,...updates.get(g.id)}:g);const {data,error}=await writeLibrary({expected_revision:revision,library:[...next,...films]});if(error)throw error;games=next;revision=data;found+=updates.size}$('coverstatus').textContent=`${done}/${targets.length} · Обновлено: ${found} · Пропущено: ${skipped} · Ошибки: ${errors}`;if(errors>=6&&found===0)break;await new Promise(r=>setTimeout(r,350))}notice('Обновление метаданных завершено'+(coverStop?' (остановлено)':''))}catch(e){notice(storageText('Ошибка сохранения: ','Save failed: ')+uiError(e))}finally{busy=false;coverRunning=false;$('stopcovers').hidden=true;setBusy(false);render()}}

function reportRead(){try{return JSON.parse(localStorage.getItem('xgame-rawg-report:'+reportUser)||'{}')}catch{return {}}}
function reportWrite(a){try{localStorage.setItem('xgame-rawg-report:'+reportUser,JSON.stringify(a))}catch{notice(storageText('Не удалось сохранить локальный отчёт RAWG','Could not save the RAWG report locally'))}}
function reportIssue(g,k,msg){if(!g)return;const a=reportRead();(a[g.id]??={})[k]=String(msg);reportWrite(a)}
function clearIssue(id,k){const a=reportRead();if(a[id]){delete a[id][k];if(!Object.keys(a[id]).length)delete a[id];reportWrite(a)}}
function renderRawgReport(c){const a=reportRead(),names={cover:'Обложка',year:'Год',genre:'Жанры и поджанры',features:'Особенности',studio:'Студии',publisher:'Издатели',all:'Метаданные'};const rows=games.map(g=>{const issues={...a[g.id]};for(const k of ['cover','year','genre','studio','publisher'])if(!g[k]&&!issues[k])issues[k]='Не заполнено';return {g,issues}}).filter(r=>Object.keys(r.issues).length);const section=document.createElement('section');section.className='stat rawg-report';section.innerHTML=`<h2>Отчёт RAWG · ${rows.length}</h2><p class="muted">Ошибки синхронизации сохраняются в этом браузере. Пустые поля проверяются по облачной библиотеке.</p><input autocomplete="off" placeholder="Поиск в отчёте" aria-label="Поиск в отчёте"><div class="report-list"></div>`;const list=section.querySelector('.report-list');const draw=()=>{list.replaceChildren();const q=section.querySelector('input').value.toLowerCase();for(const {g,issues} of rows.filter(r=>r.g.name.toLowerCase().includes(q))){const row=document.createElement('div');row.className='report-row';row.innerHTML=`<div>${g.cover?`<img loading="lazy" src="${esc(g.cover)}">`:''}<b>${titleMarkup(g)}</b><small>${esc(g.year||'')}</small></div><div>${Object.entries(issues).map(([k,v])=>`<p><b>${esc(names[k]||k)}</b> · ${esc(v)}</p>`).join('')}</div>`;const b=document.createElement('button');b.textContent='Исправить';b.onclick=()=>repairRawg(g.id);const rename=document.createElement('button');rename.textContent=siteLanguage==='en'?'Rename':'Переименовать';rename.onclick=async()=>{const name=prompt(siteLanguage==='en'?'Display name':'Отображаемое имя',u.name)?.trim();if(!name||name===u.name)return;if(name.length>40){status.textContent='Maximum 40 characters';return;}try{await adminCall({action:'rename',id:u.id,name});status.textContent=siteLanguage==='en'?'Name updated':'Имя изменено';await refresh();await fetchPeers();mountPeerTabs();}catch(e){status.textContent=uiError(e)}};row.append(b,rename);list.append(row)}if(!list.children.length)list.textContent='Нет игр по этому фильтру'};section.querySelector('input').oninput=draw;c.append(section);draw()}
function repairRawg(id){if(busy)return;const g=games.find(x=>x.id===id);if(!g)return;const d=document.createElement('dialog');d.innerHTML=`<form class="repair-form" autocomplete="off"><div class="modalhead"><h2>${esc(g.name)}</h2><button type="button" data-close>✕</button></div><label>Поиск RAWG / Steam<input autocomplete="off" name="query" value="${esc(g.name)}"></label><button type="button" data-search>Найти</button><div class="results" data-results></div>${[['year','Год'],['genre','Жанры'],['studio','Студии'],['publisher','Издатели'],['cover','URL обложки']].map(([k,n])=>`<label>${n}<input autocomplete="off" name="${k}" ${k==='year'?'type="number" min="0"':k==='cover'?'type="url"':''} value="${esc(g[k]||'')}"></label>`).join('')}<button class="primary">Сохранить метаданные</button></form>`;document.body.append(d);const f=d.querySelector('form'),out=d.querySelector('[data-results]');let steamRaw=g.steam_id,idRaw=g.rawg_id,seq=0;d.onclose=()=>{seq++;d.remove()};d.querySelector('[data-close]').onclick=()=>d.close();d.querySelector('[data-search]').onclick=async()=>{const n=++seq;out.textContent='Поиск…';try{const data=await findGames(f.elements.query.value.trim());if(n!==seq)return;out.replaceChildren();for(const x of data.results||[]){const b=document.createElement('button');b.type='button';b.innerHTML=`${x.background_image?`<img src="${esc(x.background_image)}">`:''}${esc(x.name)} · ${esc(x.released||'')+(x.steam_id?' · Steam':'')}`;b.onclick=async()=>{const m=++seq;out.textContent='Загрузка…';try{const v=await gameDetails(x);if(m!==seq)return;steamRaw=v.steam_id;idRaw=v.id||x.id;const patch={year:(v.released||'').slice(0,4),genre:rawgGenres(v),studio:(v.developers||[]).map(z=>z.name).join(', '),publisher:(v.publishers||[]).map(z=>z.name).join(', '),cover:v.background_image};for(const [k,val] of Object.entries(patch))if(val&&!(k==='genre'&&g.genre_manual))f.elements[k].value=val;f.elements.genre.dispatchEvent(new Event('change'));if(!g.genre_manual){f.elements.features.value=rawgFeatures(v);f.elements.features.dispatchEvent(new Event('change'))}out.textContent='Проверь данные и сохрани'}catch(e){if(m===seq)out.textContent=uiError(e)}};out.append(b)}if(!out.children.length)out.textContent='Ничего не найдено'}catch(e){if(n===seq)out.textContent=uiError(e)}};f.onsubmit=async e=>{e.preventDefault();if(busy)return;const patch={steam_id:steamRaw,rawg_id:idRaw,features:parts(f.elements.features.value).join(', '),genre_manual:true};for(const k of ['year','genre','studio','publisher','cover'])patch[k]=k==='year'?Number(f.elements[k].value)||null:f.elements[k].value.trim();games=games.map(x=>x.id===id?{...x,...patch}:x);d.close();if(await save()){for(const k of ['year','genre','studio','publisher','cover'])if(patch[k])clearIssue(id,k);if(idRaw)clearIssue(id,'all');render()}};mountTaxonomy(f,g);d.showModal()}

const featureGroups={ 'Механики':['Exploration','Crafting','Base Building','Character Customization','Party-Based','Turn-Based Combat','Real-Time Combat','Parry','Procedural Generation','Choices Matter','Multiple Endings'], 'Сеттинги':['Fantasy','Dark Fantasy','Sci-Fi','Historical','Post-Apocalyptic','Cyberpunk','Space','Modern Day','Medieval','Western'], 'Режимы':['Singleplayer','Multiplayer','Co-op','Online Co-op','Local Co-op','PvP','PvE','Competitive','Split Screen'], 'Перспектива':['First Person','Third Person','Isometric','Top Down','Side View']};
function featureGroup(v){return Object.keys(featureGroups).find(k=>featureGroups[k].some(tag=>genreCanonical(tag)===genreCanonical(v)))||'Особенности'}
const taxonomyPools={genre:{'Основные жанры':['Action','Adventure','RPG','Shooter','Strategy','Simulation','Racing','Sports','Puzzle','Platformer','Fighting','Horror','Survival','Stealth','Rhythm','Visual Novel','Arcade','Sandbox','Action-Adventure'],'Поджанры':['JRPG','Turn-Based RPG','Action RPG','CRPG','Party-Based RPG','Tactical RPG','FPS','TPS','Tactical Shooter','Extraction Shooter','Battle Royale','Hero Shooter','Looter Shooter','RTS','Turn-Based Strategy','Grand Strategy','4X','Tower Defense','City Builder','Management','Life Simulation','Immersive Sim','Survival Horror','Psychological Horror','Roguelike','Roguelite','Soulslike','Metroidvania','Walking Simulator','Point-and-Click','Interactive Movie','Kart Racing','Sim Racing','MMORPG','MOBA','Hack and Slash','Beat em up','Deckbuilder','Auto Battler']},features:{'Особенности':['Story Rich','Open World','Linear','Nonlinear','Choices Matter','Multiple Endings','Singleplayer','Multiplayer','Co-op','Online Co-op','Local Co-op','PvP','PvE','Competitive','First Person','Third Person','Isometric','Fantasy','Dark Fantasy','Sci-Fi','Historical','Post-Apocalyptic','Atmospheric','Exploration','Crafting','Base Building','Character Customization','Party-Based','Turn-Based Combat','Real-Time Combat','Parry','Difficult','Procedural Generation','Replayability','Pixel Art','Stylized','Realistic','Narrative','Detective','Mystery','Comedy','Psychological','DLC','Indie']}};
function rawgFeatures(x){const tags=new Set((x.tags||[]).map(t=>String(t.name||t).toLowerCase()));return taxonomyPools.features['Особенности'].filter(t=>tags.has(t.toLowerCase())).join(', ')}
function mountTaxonomy(form,g){
 form.dataset.taxChanged='false'; const original=form.elements.genre.closest('label');
 const wrapper=document.createElement('div');wrapper.className='taxonomy-stack wide';original.after(wrapper);
 const inputs={genre:form.elements.genre,features:form.elements.features};
 if(!inputs.features){inputs.features=document.createElement('input');inputs.features.name='features';inputs.features.value=parts(g.features).join(', ')}
 for(const input of Object.values(inputs)){input.type='hidden';wrapper.append(input)} original.remove();
 const outer=document.createElement('details');outer.className='taxonomy-overview';const summary=document.createElement('summary');const titleNode=document.createElement('strong');titleNode.textContent='Жанры и характеристики';const preview=document.createElement('div');preview.className='taxonomy-preview';summary.append(titleNode,preview);const inner=document.createElement('div');inner.className='taxonomy-inner';const more=document.createElement('button');more.type='button';more.className='tax-more';let showEmpty=false;const sections=[];function refreshOverview(){const tags=[...new Set(Object.values(inputs).flatMap(x=>genreParts(x.value)))];preview.replaceChildren(...tags.map(v=>{const b=document.createElement('span');b.className='tax-chip selected';b.dataset.localizedLabel='';b.textContent=genreLabel(v);return b}));more.textContent=showEmpty?'Скрыть пустые категории':'Показать остальные категории';}more.onclick=()=>{showEmpty=!showEmpty;sections.forEach(fn=>fn());refreshOverview()};outer.append(summary,inner,more);wrapper.append(outer);const sub=new Set(taxonomyPools.genre['Поджанры'].map(genreCanonical));
 for(const [key,title,pool,accept] of [['genre','Основные жанры',taxonomyPools.genre['Основные жанры'],v=>!sub.has(v)],['genre','Поджанры',taxonomyPools.genre['Поджанры'],v=>sub.has(v)],...Object.entries(featureGroups).map(([title,pool])=>['features',title,pool,v=>featureGroup(v)===title]),['features','Особенности',taxonomyPools.features['Особенности'].filter(v=>featureGroup(v)==='Особенности'),v=>featureGroup(v)==='Особенности']]){
 const input=inputs[key],panel=document.createElement('section');panel.className='taxonomy tax-section';
 const toggle=document.createElement('button');toggle.type='button';toggle.className='tax-toggle';toggle.setAttribute('aria-expanded','false');
 const selected=document.createElement('div');selected.className='tax-selected';
 const body=document.createElement('div');body.className='tax-body';body.hidden=true;
 const search=document.createElement('input');search.autocomplete='off';search.type='search';search.placeholder=siteLanguage==='en'?'Search '+(extraEnglish[title]||uiEnglish[title]||title).toLowerCase()+'…':'Поиск: '+title.toLowerCase()+'…';
 const choices=document.createElement('div');choices.className='tax-choices';body.append(search,choices);panel.append(toggle,selected,body);inner.append(panel);
 toggle.onclick=()=>{body.hidden=!body.hidden;toggle.setAttribute('aria-expanded',String(!body.hidden));draw();if(!body.hidden)search.focus()};
 function draw(){const vals=genreParts(input.value),own=vals.filter(accept);panel.hidden=!own.length&&!showEmpty;toggle.dataset.localizedLabel='';toggle.textContent=(siteLanguage==='en'?extraEnglish[title]||uiEnglish[title]||title:title)+' · '+own.length+' '+(body.hidden?'▾':'▴');selected.replaceChildren();choices.replaceChildren();
 const chip=(name,active)=>{const b=document.createElement('button');b.type='button';b.className='tax-chip'+(active?' selected':'');b.dataset.genreHint=name;b.dataset.localizedLabel='';b.textContent=genreLabel(name)+(active?' ×':' +');b.onclick=()=>{form.dataset.taxChanged='true';const current=genreParts(input.value);input.value=(active?current.filter(v=>v!==name):[...new Set([...current,name])]).join(', ');input.dispatchEvent(new Event('change'));if(form===$('editor'))updateCompare()};return b};
 for(const v of own)selected.append(chip(v,true));if(!own.length){const empty=document.createElement('span');empty.className='muted';empty.textContent='Не выбрано';selected.append(empty)}
 if(!body.hidden){const extras=games.flatMap(x=>parts(x[key])).filter(accept);for(const v of [...new Set([...pool,...extras].map(genreCanonical))].filter(v=>!vals.includes(v)&&genreMatches(v,search.value)))choices.append(chip(v,false));if(!choices.children.length)choices.textContent='Нет доступных совпадений'} }
 search.oninput=draw;input.addEventListener('change',draw);sections.push(draw);draw();
 }
 for(const input of Object.values(inputs))input.addEventListener('change',refreshOverview);refreshOverview();
}

function tableScore(k,value){const n=Number(value);let label='—',tone='unset';if(n>0){if(tierOptions[k]){label=tierOptions[k].find(([v])=>Math.abs(v-n)<0.00001)?.[1]||'—';tone=({E:'low',D:'low',C:'orange',B:'mid',A:'green',S:'high','👑':'crown'})[label]||'unset'}else{label=n===11?'👑':maxMode?mediaFmt(n):String(n);tone=n===11?'crown':n===10?'high':n===9?'green':n===8?'blue':n>=6?'mid':n>=4?'orange':'low'}}return `<td data-sort-value="${Number(value)||0}" class="table-score tone-${tone}">${esc(label)}</td>`}
function setSection(v,restoring=false){if(busy)return;if(v&&!restoring)queueMicrotask(chooseFilm);if(!restoring&&!v&&!peerActive&&reportUser&&!ratingChoice&&!games.length&&ratingReady)queueMicrotask(()=>chooseRatingSystem());cinema=v;page='Библиотека';groupFilter=null;$('search').value='';$('genre').value='';$('addmedia').textContent=v?'＋ Добавить фильм':'＋ Добавить игру';$('search').placeholder=v?'Поиск фильма, актёра, режиссёра…':'Поиск игры, студии…';renderSectionNav(v);if(!restoring)render()}
function renderSectionNav(v){let ps=v?['Библиотека','Фильмы','Сериалы','Актёры','Режиссёры','Жанры','Темы','Годы','Статистика','Настройки']:(maxMode||(!peerActive&&!ratingReady))?['Библиотека','Студии','Издатели','Жанры','Особенности','Годы','Статистика','Настройки']:pages;$('nav').innerHTML=[ps[0],'AI Insights',...(!peerActive?['Сравнение']:[]),'Статистика',...ps.slice(1).filter(n=>!['Статистика','Настройки'].includes(n)),'Настройки',...(isAdmin?['Пользователи']:[])].filter(n=>!peerActive||!['Настройки','Пользователи','Сравнение'].includes(n)).map(n=>`<button data-page="${n}"${['AI Insights','Сравнение'].includes(n)?' data-localized-label':''}>${n==='AI Insights'?(siteLanguage==='en'?'Recommendations':'Рекомендации'):n==='Сравнение'?(siteLanguage==='en'?'Comparison':'Сравнение'):esc(n)}</button>`).join('')}
const maxKeys=['gameplay','music','style','plot','endgame','subjective'];const maxLabels=['Геймплей','Музыка','Стиль','Сюжет','Эндгейм','Субъективная оценка'];function isSimpleGame(g){return g?.kind==='maxgame'&&g.type==='simple'}
function simpleGames(){return maxMode&&(peerActive?games.some(isSimpleGame):ratingChoice==='simple')}
function simpleScore(g){return Math.max(0,Math.min(10,Math.round((Number(g.rating)||0)*10)/10))}
function maxValues(g){if(isSimpleGame(g))return maxKeys.map(()=>0);return maxKeys.map((k,i)=>Math.max(0,Math.min(10,Number(g[k]??g.historical?.[i])||0)))}function maxBase(g){if(g._scoreView&&!maxValues(g).some(Boolean))return simpleScore(g);if(isSimpleGame(g))return simpleScore(g);let a=maxValues(g);return Math.min(10,(a.slice(0,5).reduce((x,y)=>x+y,0)/5+a[5])*0.55)}function mediaFmt(x){return Number(x).toFixed(cinema&&filmViewDetailed()?0:1)}function filmDateSerial(value){if(value==null||value==='')return 0;if(typeof value==='number'||/^\d{5}(?:\.\d+)?$/.test(String(value)))return Math.max(0,Math.floor(Number(value))||0);let text=String(value).trim();let m=text.match(/^(\d{2})[./](\d{2})[./](\d{4})$/);if(m)text=`${m[3]}-${m[2]}-${m[1]}`;let iso=text.match(/^(\d{4}-\d{2}-\d{2})(?:$|[T ])/);if(!iso)return 0;let ms=Date.parse(iso[1]+'T00:00:00Z');return Number.isFinite(ms)&&new Date(ms).toISOString().slice(0,10)===iso[1]?ms/86400000+25569:0}
function filmIndex(g){return filmBase(g)/(filmDetailed(g)?10:1)}
function filmRankPrimary(g){return filmDetailed(g)?Math.round(filmBase(g)):Math.round(filmBase(g)*10)}
function compareMediaRank(a,b){if(a.kind==='film'&&b.kind==='film'){const ar=filmRankPrimary(a),br=filmRankPrimary(b);return br-ar||(ar>0?(Math.max(0,Number(b.runs)||0)-Math.max(0,Number(a.runs)||0)||filmDateSerial(b.last)-filmDateSerial(a.last)):0);}return mediaScore(b)-mediaScore(a)}
function filmDateInput(value){const serial=filmDateSerial(value);return serial?new Date((serial-25569)*86400000).toISOString().slice(0,10):''}
function visibleMediaScore(g){return g.kind==='film'?filmBase(g):mediaScore(g)}
function mediaScore(g){if(g.kind==='maxgame'||(maxMode&&g.kind!=='film'))return Math.min(10,maxBase(g)+(maxValues(g).some(Boolean)?(+g.runs||0)/100:0));return filmIndex(g)}
function awaitingScore(g,movie){return !(insightScore(g,movie,maxMode)>0)}
function ratedLibrary(list,movie){return !list.length||peerActive?list:list.filter(g=>!awaitingScore(g,movie))}
function mediaPageList(list,movie){return ['Библиотека','Фильмы','Сериалы'].includes(page)?ratedLibrary(list,movie):list}
function renderCinema(){renderMedia(mediaPageList(films,true))}function renderMax(){renderMedia(mediaPageList(games,false))}
function paintFilmTier(el,g){const n=filmTierScore(g),t=gameTier(n),name=siteLanguage==='en'?t.en:t.ru;el.classList.add(el.tagName==='TR'?'tier-framed-row':'tier-framed');el.style.setProperty('--tier-color',t.color);const rating=el.querySelector('.rating');if(rating){rating.style.color=t.color;rating.innerHTML=`<span class="tier-score" tabindex="0" data-tip="${esc(name)}">${Math.round(n)}</span>`;}}
function renderMedia(list){let c=$('content');c.onclick=null;$('heading').textContent=page;$('covertools').hidden=true;$('stats').hidden=true;$('tools').hidden=!['Библиотека','Фильмы','Сериалы','Актёры','Режиссёры'].includes(page);$('tools').style.display=$('tools').hidden?'none':'flex';document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));if(page==='Пользователи'&&isAdmin)return renderAdmin(c);if(page==='Настройки'){c.innerHTML='<div class="stat"><button onclick="loadLibrary().catch(e=>notice(uiError(e)))">Обновить из облака</button><p>Метаданные кино: <a href="https://www.themoviedb.org/">TMDB</a>. '+storageText('Сайт использует API TMDB. TMDB не подтверждает и не сертифицирует этот продукт.','This product uses the TMDB API but is not endorsed or certified by TMDB.')+'</p></div>';renderMediaMeta(c);mountEnglishSync();return}let sorted=[...list].sort(compareMediaRank);const mediaRanks=new Map(sorted.map((g,i)=>[g,i]));if(page==='Статистика'&&!cinema){renderWeightedStats(c,list);return}if(page==='Статистика'){c.innerHTML=`<div class="cards"><div class="stat">Записей <h2>${list.length}</h2></div><div class="stat">Просмотров / прохождений <h2>${list.reduce((s,g)=>s+(+g.runs||0),0)}</h2></div><div class="stat">Средний рейтинг <h2>${mediaFmt(list.reduce((s,g)=>s+filmAggregateScore(g),0)/(list.filter(g=>filmBase(g)>0).length||1))}</h2></div></div>`;appendExtraStats(c,list);return}let key=({'Актёры':'cast','Режиссёры':'director','Жанры':'genre','Темы':'themes','Годы':'year','Студии':'studio','Издатели':'publisher','Особенности':'features'})[page];let vals=(g,k)=>catalogValues(g,k);if(key){let m=new Map();for(let g of list)for(let n of vals(g,key)){if(!m.has(n))m.set(n,[]);m.get(n).push(g)}c.innerHTML='<table><tr><th>Название</th><th>Количество</th><th>Средний индекс</th></tr>'+[...m].filter(([n,a])=>!['cast','director'].includes(key)||!$('search').value.trim()||personMatches([n,...a.flatMap(g=>key==='cast'?(g.cast||[]).filter(x=>x.name===n).flatMap(x=>[x.english,...(g.english?.cast||[]).filter(y=>actorKey(y)===actorKey(x)).map(y=>y.name)]):parts(g.english?.director))],$('search').value)).sort((a,b)=>b[1].length-a[1].length).map(([n,a])=>`<tr><td><button data-group="${esc(n)}" class="${key==='cast'?'actor-list-link':''}">${key==='cast'?actorListPhoto(a,n):''}<span${key==='themes'?' data-localized-label':''}>${esc(key==='themes'?themeDisplay(n):n)}</span></button></td><td>${a.length}</td><td data-sort-value="${a.reduce((s,g)=>s+filmAggregateScore(g),0)/(cinema?a.filter(g=>filmBase(g)>0).length||1:a.length)}">${mediaFmt(a.reduce((s,g)=>s+filmAggregateScore(g),0)/(cinema?a.filter(g=>filmBase(g)>0).length||1:a.length))}</td></tr>`).join('')+'</table>';if(key==='cast'&&!peerActive)mountSingleRoleRemoval(c);c.onclick=e=>{let b=e.target.closest('[data-group]');if(b){groupFilter={key,value:b.dataset.group};$('search').value='';page='Библиотека';render()}};return}let old=$('genre').value;$('genre').innerHTML='<option value="">Все жанры</option>'+[...new Set(list.flatMap(g=>parts(g.genre)))].sort().map(n=>`<option value="${esc(n)}">${esc(n)}</option>`).join('');$('genre').value=old;let a=sorted.filter(g=>genreFilter(g,$('genre').value)&&(!groupFilter||vals(g,groupFilter.key).includes(groupFilter.value))&&(page!=='Фильмы'||g.type==='movie')&&(page!=='Сериалы'||g.type==='tv'));if(cinema&&filmViewDetailed()&&tierFilter)a=a.filter(g=>gameTier(filmTierScore(g)).key===tierFilter);let sort=$('sort').value;if(sort==='addedAt:desc')orderByDate(a);else if(sort==='name')a.sort((x,y)=>displayTitle(x).localeCompare(displayTitle(y)));else if(sort!=='adjusted')a.sort((x,y)=>(+y[sort]||0)-(+x[sort]||0));$('view').textContent=cards?'☷ Таблица':'▦ Карточки';const plan=cards?cardList(a,g=>`<article class="game ${!cinema?'tier-framed':''}" style="--tier-color:${indexPaint(visibleMediaScore(g),10)}" data-id="${esc(g.id)}"><div class="cover ${cinema?'poster':''}">${g.cover?`<img loading="lazy" src="${esc(g.cover)}">`:'◈'}</div><div class="info"><small>#${mediaRanks.get(g)+1} · ${esc(g.year)}</small>${addedLabel(g,sort)}<h3>${titleMarkup(g)}</h3>
${cinema&&directorName(g)?`<div class="film-credit" data-localized-label title="${esc(directorName(g))}"><svg aria-hidden="true" viewBox="0 0 24 24" width="15" height="15" stroke="currentColor" fill="none" stroke-width="1.8"><path d="M3 10h18v10H3zM3 10 2 6l18-4 1 4zM7 5l3 3m4-5 3 3"/></svg><span data-director-name>${esc(directorName(g))}</span></div>`:''}<p class="card-genres">${genreMarkup(g.genre)}</p><p class="rating" style="${indexStyle(visibleMediaScore(g),g.kind==='film'&&filmDetailed(g)?100:10)}">${filmDisplay(g)}</p></div></article>`,tierView):null;c.innerHTML=(groupFilter?`<p>${groupFilter.key==='themes'?`<span data-localized-label>${esc(themeDisplay(groupFilter.value))}</span>`:esc(groupFilter.label||groupFilter.value)} <button onclick="groupFilter=null;render()">Сбросить</button></p>`:'')+(cards?'<div class="cards">'+plan.html+'</div>':'<div class="tablewrap"><table class="library-table"><thead><tr><th>#</th><th>Название</th><th>Год</th>'+(cinema?(filmViewDetailed()?filmKeys.map((k,i)=>'<th>'+ (siteLanguage==='en'?['Story','Audio','Visuals']:['Сюжет','Аудио','Визуал'])[i]+'</th>').join('')+'<th>'+(siteLanguage==='en'?'Impression':'Впечатление')+'</th>':''):simpleGames()?'':maxLabels.map(k=>'<th>'+k+'</th>').join(''))+(cinema?'<th>Просмотры</th>':'<th>Прохождения</th>')+'<th>Последний просмотр / запуск</th><th>Индекс</th></tr></thead><tbody>'+a.map(g=>`<tr class="tier-framed-row" style="--tier-color:${indexPaint(visibleMediaScore(g),10)}" data-id="${esc(g.id)}"><td>${mediaRanks.get(g)+1}</td><td><b>${titleMarkup(g)}</b>${addedLabel(g,sort)}<div class="muted"><span data-director-name data-localized-label>${esc(directorName(g))}</span> · ${genreMarkup(g.genre)}</div></td><td>${esc(g.year)}</td>${cinema?(filmViewDetailed()?filmKeys.map(k=>'<td>'+ ((Number(g[k])===11||(g.filmCrowns||[]).includes(k))?'👑':Number(g[k])||'—')+'</td>').join('')+'<td>'+ (Number(g.filmImpression)||'—')+((g.filmCrowns||[]).includes('filmImpression')?' 👑':'')+'</td>':''):simpleGames()?'':maxValues(g).map(v=>tableScore('gameplay',v)).join('')}<td>${esc(g.runs)}</td><td data-sort-value="${filmDateSerial(g.last)||''}">${esc(displayDate(g.last))}</td><td data-sort-value="${cinema?-mediaRanks.get(g):mediaScore(g)}" class="rating" style="${indexStyle(visibleMediaScore(g),g.kind==='film'&&filmDetailed(g)?100:10)}">${filmDisplay(g)}</td></tr>`).join('')+'</tbody></table></div>');if(cinema&&filmViewDetailed()){const byId=new Map(a.map(g=>[String(g.id),g]));for(const el of c.querySelectorAll('[data-id]')){const g=byId.get(el.dataset.id);if(!g)continue;paintFilmTier(el,g)}if(tierView&&cards)groupTierCards(c,a.filter(g=>!g.notWatched),filmTierScore);}if(!a.length)c.insertAdjacentHTML('beforeend','<p>Нет записей. Добавь название или импортируй JSON.</p>');c.onclick=e=>{if(e.target.closest('.tier-score')){e.target.closest('.tier-score').focus();return}let b=e.target.closest('[data-id]');if(b)editMedia(b.dataset.id)};prepareSearch(c,a,false,plan);if(cinema&&!plan?.lazy)watchCredits(c,a)}
const tmdbCache=new Map(),tmdbPending=new Map();
async function tmdb(body){const key=JSON.stringify(body),now=Date.now(),hit=tmdbCache.get(key);if(hit&&now-hit.at<120000)return structuredClone(hit.data);if(tmdbPending.has(key))return structuredClone(await tmdbPending.get(key));const task=(async()=>{const {data,error}=await db.functions.invoke('tmdb-proxy',{body});if(error||!data||data.error)throw Error(error?.message||data?.error||'Invalid TMDB response');if(tmdbCache.size>=80)tmdbCache.delete(tmdbCache.keys().next().value);tmdbCache.set(key,{at:Date.now(),data});return data;})();tmdbPending.set(key,task);try{return structuredClone(await task)}finally{tmdbPending.delete(key)}}
function editMedia(id,seed=null){for(const stale of document.querySelectorAll("dialog[data-media-editor]:not([open])"))stale.remove();if(peerActive&&!id)return;if(busy)return;let list=cinema?films:games,original=list.find(x=>x.id===id),g={...(original||{kind:cinema?'film':'maxgame',type:cinema?'movie':undefined,rating:0,runs:0,...seed})};if(cinema)g=limitFilmCast(g);const detailed=cinema&&(peerActive?filmDetailed(g):filmChoice==='detailed');if(cinema){const previousDetailed=filmDetailed(g);const previousScore=filmBase(g)/(previousDetailed?10:1);if(detailed){if(!previousDetailed){for(const k of filmKeys)g[k]=0;g.filmImpression=0;g.filmCrowns=[];g.rating=previousScore;}g.filmSystem='detailed';}else{g.rating=previousScore;g.filmSystem='simple';}}const simple=!cinema&&(original?isSimpleGame(original):simpleGames());if(simple){g.kind='maxgame';g.type='simple'}const keys=cinema?(detailed?filmKeys:['rating']):simple?['rating']:maxKeys;let d=document.createElement('dialog');d.dataset.mediaEditor='';d.innerHTML=`<form class="repair-form" autocomplete="off"><div class="modalhead"><h2>${id?'Редактирование':'Новая запись'}</h2><button type="button" data-close>✕</button></div><div class="live-total"><div class="rank-side" id="rank-lower"></div><div class="rank-center"><small>ТЕКУЩИЙ ИНДЕКС</small><strong id="live-index"></strong><span id="live-rank"></span></div><div class="rank-side" id="rank-higher"></div></div><div class="fields"><label class="wide">Название<input autocomplete="off" name="name" required value="${esc(g.name)}"></label>${cinema?`<label class="wide">${siteLanguage==='en'?'Custom title (optional)':'Кастомное название (необязательно)'}<input autocomplete="off" name="customTitle" value="${esc(g.customTitle||'')}" maxlength="250"></label>`:''}<div class="wide"><button type="button" data-find>Найти</button><div class="results" data-results></div></div><label>Год<input name="year" type="number" value="${esc(g.year)}"></label><label>Жанры<input autocomplete="off" name="genre" value="${esc(g.genre)}"></label>${cinema?`<label>Тип<select name="type"><option value="movie">Фильм</option><option value="tv" ${g.type==='tv'?'selected':''}>Сериал</option></select></label><label>Режиссёр / создатель<input autocomplete="off" name="director" value="${esc(directorName(g))}"></label>`:''}${cinema?(detailed?filmEditor(g):mediaSlider('rating',storageText('Общая оценка','Overall rating'),g.rating,0.01)):simple?mediaSlider('rating',storageText('Общая оценка','Overall rating'),g.rating,0.1):maxKeys.map((k,i)=>mediaSlider(k,maxLabels[i],maxValues(g)[i],1)).join('')}<label>Количество<input name="runs" type="number" min="0" step="1" required value="${g.runs??0}"></label><label>Последний просмотр / запуск<input name="last" type="date" value="${esc(filmDateInput(g.last))}"></label><div data-preview class="wide"></div></div><div class="actions"><button type="button" data-delete ${id?'':'hidden'}>Удалить</button><button class="primary">Сохранить</button></div></form>`;document.body.append(d);let f=d.querySelector('form'),e=f.elements;f.dataset.recordId=id||'';if(!cinema){if(g._scoreView&&!simple)f.querySelector('.score')?.insertAdjacentHTML('beforebegin','<small class="wide">'+storageText('Сохранена прежняя оценка. Заполните критерии для переоценки.','Previous rating retained until you score the criteria.')+'</small>');mountTaxonomy(f,g)}else{mountCinemaTags(f,list);mountThemes(f,g)}mountCountWheel(f);mountCardAI(f,()=>g,cinema);let timer;let preview=()=>{const target=d.querySelector('[data-preview]');if(target._poolOwner!==g){target.querySelector('.actor-pool')?.remove();d.querySelector('[data-director-search]')?.remove();target._poolOwner=g;}const pool=target.querySelector('.actor-pool'),overview=cinema?(filmOverview(g)||(siteLanguage==='en'&&(g.tmdb_id||g.overview)?(needsEnglish(g,true)?'Loading synopsis…':'English synopsis unavailable.') :siteLanguage==='ru'&&(g.tmdb_id||g.overview)?(needsRussian(g)?'Загружаем описание…':'Описание на русском недоступно.'):'')):'',cast=limitCast(g.cast);const markup=(cinema&&(g.cover||overview||g.runtime)?`<div class="editor-film-overview">${g.cover?`<img class="mini-poster" src="${esc(g.cover)}" alt="">`:''}<div>${g.runtime?`<small>${esc(g.runtime)} ${storageText('мин','min')}</small>`:''}${overview?`<p data-localized-label>${esc(overview)}</p>`:''}</div></div>`:'')+(cinema?`<div class="editor-cast-heading" data-localized-label>${storageText('Актёрский состав','Cast')} <small>${cast.length}/15</small></div>`:'')+`<div class="cast-strip">${limitCast(g.cast).map((x,i)=>`<div class="actor-card"><div class="actor-portrait">${x.photo?`<img src="${esc(x.photo)}" alt="" loading="lazy">`:'<span class="actor-placeholder" aria-hidden="true">◉</span>'}${peerActive?'':`<button type="button" class="actor-remove" data-actor-remove="${i}" aria-label="${siteLanguage==='en'?'Remove actor':'Удалить актёра'}">×</button>`}</div><button type="button" class="actor-name-link" data-actor-link="${i}" data-localized-label title="${esc(castLabel(x,g))}">${esc(castLabel(x,g))}</button></div>`).join('')}</div>`;if(target._previewMarkup!==markup){target._previewMarkup=markup;const content=document.createElement('div');content.className='editor-preview-content';content.innerHTML=markup;target.querySelector('.editor-preview-content')?.remove();target.prepend(content);}if(pool){const toggle=pool.firstElementChild;toggle.textContent=storageText('Добавить актёра','Add actor')+' · '+cast.length+'/15';toggle.disabled=cast.length>=15;}if(cinema&&!peerActive){if(!pool)mountActorPool(d,g,preview);mountDirectorSearch(d,g);}let draft={...g,...Object.fromEntries(new FormData(f))};if(cinema){draft.notWatched=false;if(detailed){draft.filmImpression=filmImpressionMultiplier(+e.filmImpressionLevel.value);updateFilmImpressionButtons(f);}for(const k of [...keys,'filmImpressionLevel','runs','last'])if(e[k])e[k].disabled=draft.notWatched||peerActive;}let score=mediaScore(draft),others=list.filter(x=>x.id!==id).sort(compareMediaRank);const format=x=>Number(x).toFixed(detailed?0:1),genres=parts(draft.genre),overlap=x=>parts(x.genre).filter(v=>genres.includes(v)).length;d.querySelector('#live-index').textContent=filmDisplay(draft);d.querySelector('#live-index').style.color=indexPaint(visibleMediaScore(draft),detailed?100:10);d.querySelector('#live-rank').textContent=score?'Прогноз #'+(1+others.filter(x=>compareMediaRank(x,draft)<0||(cinema&&compareMediaRank(x,draft)===0&&id&&list.indexOf(x)<list.findIndex(y=>y.id===id))).length)+' / '+(others.length+1):'Не оценено';for(const k of keys){const v=+e[k].value,el=e[k];el.style.setProperty('--fill',v/Number(el.max)*100+'%');d.querySelector('#value-'+k).textContent=v===11?'10 / 10 👑':mediaFmt(v)+' / 10';d.querySelector('#value-'+k).classList.toggle('gold',v===11);const descKey=({music:'audio',style:'visual',plot:'story'})[k]||k;d.querySelector('#desc-'+k).textContent=v===0?'Не оценено':(descriptions[descKey]?.[Math.max(0,Math.min(9,Math.ceil(v)-1))]||['Очень слабо','Слабо','Серьёзные недостатки','Посредственно','Средне','Неплохо','Хорошо','Отлично','Великолепно','Выдающееся'][Math.max(0,Math.min(9,Math.ceil(v)-1))]);}clearTimeout(timer);const refresh=()=>{if(!d.isConnected)return;const peers=others.map(x=>({...x,...(!cinema?Object.fromEntries(maxKeys.map((k,i)=>[k,maxValues(x)[i]])):{}),...(cinema&&detailed?Object.fromEntries(filmKeys.map(k=>[k,(x.filmCrowns||[]).includes(k)?11:x[k]])):{}),adjusted:mediaScore(x)}));for(const k of keys){const v=+e[k].value;const same=peers.filter(x=>v>0&&(cinema&&k==='rating'&&!detailed?filmBase(x)>0&&Number((filmBase(x)/(filmDetailed(x)?10:1)).toFixed(1))===Number(v.toFixed(1)):Math.abs(+x[k]-v)<.0001)).map(x=>cinema&&k==='rating'&&!detailed?{...x,rating:Number((filmBase(x)/(filmDetailed(x)?10:1)).toFixed(1))}:x).sort((a,b)=>overlap(b)-overlap(a)||b.adjusted-a.adjusted);compareTiles('compare-'+k,same,k,false,overlap,d,format,true,cinema?'Фильмы и сериалы':'Игры')}rankSide('rank-lower',peers.filter(x=>score&&x.adjusted>0&&(cinema?compareMediaRank(x,draft)>0:+format(x.adjusted)<+format(score))).sort(compareMediaRank),'Ниже',overlap,d,format);rankSide('rank-higher',peers.filter(x=>score&&(cinema?compareMediaRank(x,draft)<0:+format(x.adjusted)>+format(score))).sort((a,b)=>compareMediaRank(b,a)),'Выше',overlap,d,format)};timer=setTimeout(refresh,160)};d.addEventListener("click",ev=>{const b=ev.target.closest("[data-actor-remove]");if(!b||peerActive)return;const i=+b.dataset.actorRemove;const a=g.cast[i];g.castExcluded=[...new Set([...(g.castExcluded||[]),actorKey(a)])];g.cast=g.cast.filter((_,j)=>j!==i);g.castManual=true;preview()});d.addEventListener('click',ev=>{const b=ev.target.closest('[data-actor-link]');if(!b||!cinema)return;const a=limitCast(g.cast)[+b.dataset.actorLink];if(!a)return;openActorFilmography(a,g);});const actorDraft=()=>JSON.stringify([g,Object.fromEntries(new FormData(f))]);f.oninput=preview;f.onchange=preview;preview();const initialActorDraft=actorDraft();d.querySelector('[data-close]').onclick=()=>d.close();let searchTimer,searchSeq=0;d.onclose=()=>{clearTimeout(timer);clearTimeout(searchTimer);searchSeq++;d.remove()};if(cinema){const lookup=async()=>{const seq=++searchSeq;const current=()=>d.open&&seq===searchSeq;let out=d.querySelector('[data-results]');out.textContent='Поиск…';try{let r=await tmdb({action:'search',language:'en-US',query:e.name.value.replace(/\s+S\d+$/i,'')});if(!current())return;out.replaceChildren();if(!r.results.length)out.textContent='Ничего не найдено';for(let x of r.results.slice(0,10)){let b=document.createElement('button');b.type='button';b.innerHTML=(x.poster_path?`<img loading="lazy" src="https://image.tmdb.org/t/p/w185${esc(x.poster_path)}">`:'')+esc(x.title||x.name)+' · '+esc((x.release_date||x.first_air_date||'').slice(0,4));out.append(b);b.onclick=async()=>{const pick=++searchSeq;out.textContent='Загрузка данных…';try{let t=await tmdb({action:'details',id:x.id,type:x.media_type});let en=await tmdb({action:'details',id:x.id,type:x.media_type,language:'en-US'}).catch(()=>null);if(!d.open||pick!==searchSeq)return;let img=(p,size)=>p?'https://image.tmdb.org/t/p/'+size+p:'';g={...g,...cinemaCredits(t,x.media_type),tmdb_id:t.id,english:en?{...englishFilm(en,x.media_type)}:undefined,cover:(await preferredPoster(t.id,x.media_type,en)).url||g.cover||'',backdrop:img(t.backdrop_path,'w780'),overview:t.overview,runtime:t.runtime||t.episode_run_time?.[0],cast:g.castManual?limitCast(g.cast):(t.credits?.cast||[]).filter(y=>!(g.castExcluded||[]).includes(actorKey(y))).map(y=>({id:y.id,name:y.name,photo:img(y.profile_path,'w185'),character:y.character})).slice(0,15)};if(!id)e.name.value=t.title||t.name;e.year.value=(t.release_date||t.first_air_date||'').slice(0,4);e.genre.value=normalizeFilmGenres(t.genres.map(y=>y.name));e.genre.dispatchEvent(new Event('change'));e.type.value=x.media_type;g.director=(x.media_type==='tv'?t.created_by||[]:(t.credits?.crew||[]).filter(y=>y.job==='Director')).map(y=>y.name).join(', ');delete e.director.dataset.changed;e.director.value=directorName(g);out.textContent='Метаданные получены';preview()}catch(err){if(d.open&&pick===searchSeq)out.textContent=uiError(err)}}}}catch(err){if(current())out.textContent=uiError(err)}};d.querySelector('[data-find]').onclick=()=>{clearTimeout(searchTimer);lookup()};e.name.addEventListener('input',()=>{clearTimeout(searchTimer);searchSeq++;d.querySelector('[data-results]').replaceChildren();if(e.name.value.trim().length>=3)searchTimer=setTimeout(lookup,300)})}else if(!peerActive){const lookupGame=async()=>{clearTimeout(searchTimer);const seq=++searchSeq,out=d.querySelector('[data-results]'),query=e.name.value.trim();if(!query){out.textContent='Введите название игры';return}out.textContent='Поиск…';try{const show=r=>{if(!d.open||seq!==searchSeq)return;out.replaceChildren();for(const x of (r.results||[]).slice(0,10)){const b=document.createElement('button');b.type='button';b.innerHTML=(x.background_image?`<img loading="lazy" src="${esc(x.background_image)}">`:'')+esc(x.name)+' · '+esc(x.released||'')+(x.steam_id?' · Steam':'');out.append(b);b.onclick=async()=>{const pick=++searchSeq;out.textContent='Загрузка данных…';try{const t=await gameDetails(x);if(!d.open||pick!==searchSeq)return;g={...g,steam_id:t.steam_id,rawg_id:t.id,cover:t.background_image||g.cover,studio:(t.developers||[]).map(v=>v.name).join(', '),publisher:(t.publishers||[]).map(v=>v.name).join(', ')};if(!id){e.name.value=t.name;e.year.value=(t.released||'').slice(0,4);e.genre.value=rawgGenres(t);e.genre.dispatchEvent(new Event('change'));if(e.features){e.features.value=rawgFeatures(t);e.features.dispatchEvent(new Event('change'))}}out.textContent='Метаданные получены';preview()}catch(err){if(d.open&&pick===searchSeq)out.textContent=uiError(err)}}}if(!r.results?.length)out.textContent='Ничего не найдено'};show(await findGames(query,show))}catch(err){if(d.open&&seq===searchSeq)out.textContent=uiError(err)}};d.querySelector('[data-find]').onclick=lookupGame;e.name.addEventListener('input',()=>{clearTimeout(searchTimer);searchSeq++;d.querySelector('[data-results]').replaceChildren();if(e.name.value.trim().length>=3)searchTimer=setTimeout(lookupGame,300)})}d.querySelector('[data-delete]').onclick=async()=>{if(!confirm(storageText('Удалить запись?','Delete this entry?')))return;if(cinema)films=films.filter(x=>x.id!==id);else games=games.filter(x=>x.id!==id);d.close();await save()};f.onsubmit=async ev=>{ev.preventDefault();if(busy)return;const fields=Object.fromEntries(new FormData(f));if(cinema){fields.notWatched=!!(original&&(original.notWatched===true||original.notWatched==='true')&&!keys.some(k=>+fields[k]>0)&&!(+fields.runs>0)&&!fields.last&&!(+fields.filmImpressionLevel>0));if(detailed){fields.filmImpression=filmImpressionMultiplier(+e.filmImpressionLevel.value);fields.crown_filmImpression=+e.filmImpressionLevel.value===7;delete fields.filmImpressionLevel;}if(fields.notWatched){for(const k of keys)fields[k]=0;fields.runs=0;fields.last='';fields.filmImpression=0;delete fields.crown_filmImpression;}}if(cinema&&siteLanguage==='en'){
 const auto=enRead(g);
 if(auto){
  const english={...g.english};
  if(!latinText(english.overview)&&auto.overview)english.overview=auto.overview;
  if(!latinText(english.director)&&auto.director&&!e.director.dataset.changed)english.director=auto.director;
  g.english=english;
 }
 if(e.director.dataset.changed==='1')g.english={...g.english,director:fields.director};
 fields.director=g.director||'';
}else if(cinema&&fields.director!==g.director&&g.english){g.english={...g.english,director:''};}g={...g,...fields,id:id||crypto.randomUUID()};for(let k of ['year','runs',...keys])g[k]=+g[k];if(cinema){if(g.notWatched){g.rating=0;g.runs=0;g.last='';g.filmCrowns=[];for(const k of filmKeys)g[k]=0;g.filmImpression=0;}if(detailed){g.filmSystem='detailed';g.filmImpression=Number(fields.filmImpression)||0;g.filmCrowns=filmKeys.filter(k=>Number(g[k])===11);if(fields.crown_filmImpression)g.filmCrowns.push('filmImpression');delete g.crown_filmImpression;if(filmHasCriteria(g)){g.legacyRating=g.legacyRating??g.rating;g.rating=filmBase(g)/10;}for(const k of g.filmCrowns)for(const x of films)if(x.id!==g.id){if(filmKeys.includes(k)&&Number(x[k])===11)x[k]=10;x.filmCrowns=(x.filmCrowns||[]).filter(y=>y!==k);}}else{g.filmSystem='simple';if(original&&filmDetailed(original)&&!g.notWatched&&Math.abs(g.rating-Number((filmBase(original)/10).toFixed(2)))<1e-9){g.filmSystem='detailed';g.rating=original.rating;}}}else{g.kind='maxgame';if(g._scoreView&&(simple?simpleScore(g)!==simpleScore(original):maxValues(g).some(Boolean)))delete g._scoreView;if(simple){g.type='simple';g.rating=simpleScore(g);delete g.historical;for(const k of maxKeys)delete g[k]}else{g.historical=maxValues(g);g.rating=maxBase(g)}}if(f.dataset.taxChanged==='true')g.genre_manual=true;g.adjusted=mediaScore(g);if(cinema)films=upsertInPlace(films,g);else games=upsertInPlace(games,g);d.close();await save()};d.showModal();window.xgiNav?.card(d,id);
 if(cinema&&needsRussian(g)){
  const target=g,owner=reportUser;
  loadRussianSummary(g).then(()=>{
   if(!d.open||target!==g||owner!==reportUser||siteLanguage!=='ru')return;
   const summary=d.querySelector('.editor-film-overview p');
   if(summary)summary.textContent=filmOverview(g)||'Описание на русском недоступно.';
  })
 }
 if(cinema&&needsEnglish(g,true)){
  const target=g,owner=reportUser;
  loadEnglish(g,true).then(()=>{
   if(!d.open||g!==target||owner!==reportUser||siteLanguage!=='en')return;
   if(!e.director.dataset.changed){
    e.director.value=directorName(g);
    d.querySelector('[data-director-search]')?.remove()
   }
   preview();
  })
 }
 showPeerScores(d,original,cinema);if(peerActive)lockPeerDialog(d);xaRegisterEditor(d,f,()=>g,cinema,maxMode,detailed)}

function renderMediaMeta(c){const movie=cinema, fields=movie?{studio:'Студии',cover:'Постеры',year:'Годы',genre:'Жанры',director:'Режиссёры',cast:'Актёры',overview:'Описания',runtime:'Продолжительность',backdrop:'Фоны'}:{cover:'Обложки',year:'Годы',genre:'Жанры',features:'Особенности',studio:'Студии',publisher:'Издатели'};const section=document.createElement('section');section.className='stat';section.innerHTML=`<h2>Метаданные ${movie?'TMDB':'RAWG'}</h2><div class="meta-actions">${Object.entries(fields).map(([k,n])=>`<button data-meta="${k}">${k==='cover'?'Заполнить недостающие ': 'Обновить '}${n.toLowerCase()}</button>`).join('')}<button data-meta="all">Обновить всё</button><button data-stop hidden>Остановить</button></div><p data-status></p><div data-report></div>`;c.append(section);const list=()=>movie?films:games, report=section.querySelector('[data-report]'), status=section.querySelector('[data-status]'),stop=section.querySelector('[data-stop]');let cancelled=false;const key='xgame-meta:'+reportUser+':'+movie;let issues={};try{issues=JSON.parse(localStorage.getItem(key)||'{}')}catch{}const present=v=>Array.isArray(v)?v.length>0:!!v;function draw(){report.replaceChildren();const h=document.createElement('h3');h.textContent='Отчёт о незаполненных данных';report.append(h);for(const g of list()){const missing=Object.keys(fields).filter(k=>!present(g[k]));if(!missing.length&&!issues[g.id])continue;const row=document.createElement('div');row.className='report-row';row.innerHTML=`<b>${titleMarkup(g)}</b><span>${esc(missing.map(k=>fields[k]).join(', '))} ${esc(issues[g.id]||'')}</span>`;const b=document.createElement('button');b.textContent='Исправить';b.onclick=()=>movie?editMedia(g.id):repairRawg(g.id);row.append(b);report.append(row)}}draw();stop.onclick=()=>{cancelled=true;stop.disabled=true};section.querySelectorAll('[data-meta]').forEach(b=>b.onclick=async()=>{if(busy)return;const field=b.dataset.meta;if(!confirm(storageText('Загрузить метаданные? Оценки и история сохранятся.','Load metadata? Your ratings and history will be kept.')))return;const force=list().some(g=>g.genre_manual)&&['all','genre','features'].includes(field)&&confirm(storageText('Перезаписать ручные жанры?','Replace manually selected genres?'));const targets=list().filter(g=>field!=='cover'||!g.cover);busy=true;cancelled=false;setBusy(true);stop.hidden=false;stop.disabled=false;let done=0,ok=0,fail=0;try{for(const g of targets){if(cancelled)break;try{const patch=await mediaMetaPatch(g,movie);const selected={};if(movie&&['overview','director','all'].includes(field)){const en=await tmdb({action:'details',id:patch.tmdb_id,type:g.type==='tv'?'tv':'movie',language:'en-US'});const lang=englishFilm(en,g.type);
 selected.english={...g.english,...(latinText(lang.overview)?{overview:lang.overview}:{}),...(lang.director?{director:romanName(lang.director)}:{})};}for(const k of Object.keys(fields))if((field==='all'||field===k||(field==='genre'&&k==='features'))&&present(patch[k])&&(!['genre','features'].includes(k)||!g.genre_manual||force)&&!(k==='year'&&movie&&/\sS\d+$/i.test(g.name)&&g.year))selected[k]=patch[k];if(movie&&['all','studio','director'].includes(field)){for(const k of ['directorIds','collectionId','original_title','original_name'])if(patch[k]!=null)selected[k]=patch[k]}for(const k of ['rawg_id','tmdb_id','seasons','episodes'])if(patch[k]!=null&&(field==='all'||k.endsWith('_id')))selected[k]=patch[k];const next=list().map(x=>x.id===g.id?{...x,...selected}:x);const {data,error}=await writeLibrary({expected_revision:revision,library:movie?[...games,...next]:[...next,...films]});if(error)throw Object.assign(Error(error.message),{saveFailure:true});revision=data;if(movie)films=next;else games=next;delete issues[g.id];ok++}catch(e){issues[g.id]=e.message;fail++;if(e.saveFailure)throw e}finally{done++;status.textContent=`${done}/${targets.length} · Обновлено: ${ok} · Ошибки: ${fail}`;try{localStorage.setItem(key,JSON.stringify(issues))}catch{}}if(fail>=6&&!ok)break;await new Promise(r=>setTimeout(r,300))}status.textContent+=cancelled?' · Остановлено':' · Завершено'}catch(e){status.textContent+=' · '+uiError(e)}finally{busy=false;setBusy(false);stop.hidden=true;draw()}})}
async function mediaMetaPatch(g,movie){if(!movie&&g.steam_id){const x=await gameDetails({id:g.rawg_id,steam_id:g.steam_id,name:g.name,background_image:g.cover});return {steam_id:g.steam_id,studio:x.developers?.map(v=>v.name).join(', '),publisher:x.publishers?.map(v=>v.name).join(', '),cover:x.background_image,year:+(x.released||'').slice(0,4),genre:rawgGenres(x)||g.genre}}const query=(movie?g.name:(coverAliases[g.name]||g.name)).replace(/\s+S\d+$/i,'').replace(/\s*\(\d{4}\)\s*$/,'').trim();const api=movie?tmdb:rawg;let id=movie?g.tmdb_id:g.rawg_id;const type=g.type==='tv'?'tv':'movie';if(!id){const d=await api({action:'search',query});const norm=x=>String(x||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');const exact=(d.results||[]).filter(x=>(!movie||x.media_type===type)&&[x.name,x.title,x.original_title,x.original_name].some(n=>norm(n)===norm(query)));const same=exact.filter(x=>+(x.release_date||x.first_air_date||x.released||'').slice(0,4)===+g.year);const match=same.length===1?same[0]:exact.length===1?exact[0]:null;if(!match)throw Error('Нет уверенного совпадения');id=match.id}const x=await api({action:'details',id,...(movie?{type}: {})});const poster=movie?await preferredPoster(id,type):null;if(!movie)return {rawg_id:id,cover:x.background_image,year:+(x.released||'').slice(0,4),genre:rawgGenres(x),features:rawgFeatures(x),studio:cleanStudios(g.name,(x.developers||[]).map(y=>y.name)),publisher:(x.publishers||[]).map(y=>y.name).join(', ')};const img=(p,size)=>p?'https://image.tmdb.org/t/p/'+size+p:'';return {...cinemaCredits(x,type),tmdb_id:id,cover:poster?.url||'',backdrop:img(x.backdrop_path,'w780'),year:+(x.release_date||x.first_air_date||'').slice(0,4),genre:normalizeFilmGenres((x.genres||[]).map(y=>y.name)),director:(type==='tv'?x.created_by||[]:(x.credits?.crew||[]).filter(y=>y.job==='Director')).map(y=>y.name).join(', '),cast:g.castManual?limitCast(g.cast):(x.credits?.cast||[]).filter(y=>!(g.castExcluded||[]).includes(actorKey(y))).map(y=>({id:y.id,name:y.name,photo:img(y.profile_path,'w185'),character:y.character})).slice(0,15),overview:x.overview,runtime:x.runtime||x.episode_run_time?.[0],seasons:x.number_of_seasons,episodes:x.number_of_episodes}}

// Read-only comparison; explicitly shared game scores, never cloud writes.

function crossKey(g){return String(g.customTitle?.trim()||g.name||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')+'|'+(g.year||'')}
function crossRows(list,max){return list.filter(g=>g.kind!=='film').map(g=>({name:String(g.name||''),year:g.year||'',rawg_id:g.rawg_id||null,score:max?Math.min(10,maxBase(g)+(maxValues(g).some(Boolean)?(+g.runs||0)/100:0)):calc({...g}).rating})).filter(g=>g.name&&Number.isFinite(g.score)&&g.score>0)}
function crossPercent(a,x){let lo=a.filter(v=>v<x).length,eq=a.filter(v=>v===x).length;return a.length<=1?50:100*Math.max(0,Math.min(1,(lo+(eq-1)/2)/(a.length-1)))}
function crossQuant(a,p){let i=Math.max(0,Math.min(a.length-1,p/100*(a.length-1))),j=Math.floor(i);return a[j]+(a[Math.min(j+1,a.length-1)]-a[j])*(i-j)}
function crossExport(){const data={format:'xgame-comparison-2',scale:maxMode?'max':'mine',games:crossRows(games,maxMode)};let u=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='XGAMEINDEX-comparison-'+data.scale+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
async function crossImport(file){if(!file)return;try{let d=JSON.parse(await file.text());if(d.format!=='xgame-comparison-2'||!['mine','max'].includes(d.scale)||!Array.isArray(d.games)||d.games.length>10000||d.scale===(maxMode?'max':'mine'))throw Error('Нужен экспорт сравнения другого пользователя');d.games=d.games.filter(g=>typeof g.name==='string'&&Number.isFinite(g.score)&&g.score>0);if(!d.games.length)throw Error('Нет оценённых игр');crossPeer=d;localStorage.setItem('xgame-peer:'+reportUser,JSON.stringify(d));renderCross()}catch(e){notice(uiError(e))}}
function renderCrossLegacy(){if(!crossPeer){try{crossPeer=JSON.parse(localStorage.getItem('xgame-peer:'+reportUser)||'null')}catch{}}let c=$('content');c.onclick=null;$('heading').textContent='Сравнение';$('tools').style.display='none';$('stats').hidden=true;$('covertools').hidden=true;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));c.innerHTML=`<div class="stat"><h2>Сравнение игровых вкусов</h2><p>Экспортируй оценки из одного аккаунта и загрузи в другом. Файл содержит только названия, годы, идентификаторы RAWG и итоговые баллы игр.</p><button onclick="crossExport()">Экспорт для сравнения</button> <button onclick="document.getElementById('crossfile').click()">Загрузить оценки другого игрока</button><input hidden type="file" accept=".json" id="crossfile" onchange="crossImport(this.files[0])"><p class="muted">Конвертация по процентилям личных библиотек, не предсказание конкретных оценок критериев. Оригиналы не изменяются.</p></div>`;if(!crossPeer||crossPeer.scale===(maxMode?'max':'mine'))return;let own=crossRows(games,maxMode),a=maxMode?crossPeer.games:own,b=maxMode?own:crossPeer.games;if(a.length<2||b.length<2){c.insertAdjacentHTML('beforeend','<p>Для конвертации нужно минимум две оценённые игры в каждой библиотеке.</p>');return}let av=a.map(g=>g.score).sort((x,y)=>x-y),bv=b.map(g=>g.score).sort((x,y)=>x-y),rows=[];for(let g of a){let matches=b.filter(h=>g.rawg_id&&h.rawg_id?String(g.rawg_id)===String(h.rawg_id):crossKey(g)===crossKey(h));if(!matches.length)matches=b.filter(h=>crossKey({...g,year:''})===crossKey({...h,year:''}));if(matches.length!==1)continue;let h=matches[0],p=crossPercent(av,g.score),q=crossPercent(bv,h.score);rows.push({g,h,p,q,gap:Math.abs(p-q)})}let agreement=rows.length?100-rows.reduce((s,r)=>s+r.gap,0)/rows.length:0;c.insertAdjacentHTML('beforeend',`<div class="stat"><h3>Общие игры: ${rows.length} · Совпадение позиций: ${rows.length?fmt(agreement)+'%':'—'}</h3><p class="muted">100% минус средняя абсолютная разница процентилей. Не психологическая оценка вкусов.</p><label>Метод <select id="crossmethod"><option value="percentile">По рейтинговым позициям</option><option value="linear">По баллам</option></select></label><label>Шкала <select id="crossmode"><option value="mine">Владислав</option><option value="max">Максим</option><option value="common">Общая 0–100</option><option value="original">Оригиналы</option></select></label><label>Сортировка <select id="crosssort"><option value="gap">Наибольшие расхождения</option><option value="agree">Наибольшее совпадение</option><option value="name">Название</option></select></label><label>Поиск <input autocomplete="off" id="crossquery" value="${esc(crossQuery)}"></label><div id="crossresults"></div></div>`);let draw=()=>{let mode=crossMode,filtered=rows.filter(r=>r.g.name.toLowerCase().includes(crossQuery.toLowerCase())).sort((x,y)=>crossSort==='name'?x.g.name.localeCompare(y.g.name):crossSort==='agree'?x.gap-y.gap:y.gap-x.gap);$('crossresults').innerHTML='<div class="tablewrap"><table class="library-table"><thead><tr><th>Игра</th><th>Владислав</th><th>Максим</th><th>Разница позиций</th></tr></thead><tbody>'+filtered.map(r=>{let linear=crossMethod==='linear',cap=100,px=linear?Math.min(100,r.g.score/cap*100):r.p,py=linear?r.h.score*10:r.q;let x=mode==='common'?px:mode==='max'?(linear?px/10:crossQuant(bv,r.p)):r.g.score,y=mode==='common'?py:mode==='mine'?(linear?py*cap/100:crossQuant(av,r.q)):r.h.score;return `<tr><td>${esc(r.g.name)} <small>${esc(r.g.year)}</small></td><td data-sort-value="${x}" class="rating" style="${indexStyle(x,mode==='common'?100:mode==='max'?10:100)}">${Number(x).toFixed(mode==='max'||mode==='common'?1:2)}${mode==='max'?' ≈':''}</td><td data-sort-value="${y}" class="rating" style="${indexStyle(y,mode==='common'?100:mode==='mine'?100:10)}">${Number(y).toFixed(mode==='mine'?2:1)}${mode==='mine'?' ≈':''}</td><td data-sort-value="${r.gap}">${fmt(r.gap)} п.п.</td></tr>`}).join('')+'</tbody></table></div>'};$('crossmethod').value=crossMethod;$('crossmethod').onchange=e=>{crossMethod=e.target.value;draw()};$('crossmode').value=crossMode;$('crosssort').value=crossSort;$('crossmode').onchange=e=>{crossMode=e.target.value;draw()};$('crosssort').onchange=e=>{crossSort=e.target.value;draw()};$('crossquery').oninput=e=>{crossQuery=e.target.value;draw()};draw()}

function mediaSlider(k,label,v,step){const crown=filmKeys.includes(k),max=crown?11:10;return `<div class="score wide"><div class="scorehead"><label for="score-${k}">${label}</label><output id="value-${k}"></output></div><input id="score-${k}" name="${k}" type="range" min="0" max="${max}" step="${step}" value="${Number(v)||0}"><div class="ticks">${Array.from({length:max+1},(_,i)=>`<span>${i===11?'♛':i}</span>`).join('')}</div><div class="scoredesc" id="desc-${k}"></div><div class="compare" id="compare-${k}"></div></div>`}function filmGenreName(x){const k=genreCanonical(x);return ({'Science Fiction':'Sci-Fi','Music':'Musical'})[k]||k;}
function mountCinemaTags(f,list){f.dataset.legacyGenres=f.elements.genre.value;const input=f.elements.genre,original=input.closest('label'),box=document.createElement('div');box.className='wide taxonomy-stack';original.after(box);input.type='hidden';box.append(input);original.remove();const panel=document.createElement('section');panel.className='taxonomy tax-section';const toggle=document.createElement('button');toggle.type='button';toggle.className='tax-toggle';toggle.setAttribute('aria-expanded','false');const selected=document.createElement('div');selected.className='tax-selected';const body=document.createElement('div');body.className='tax-body';body.hidden=true;const search=document.createElement('input');search.autocomplete='off';search.type='search';search.placeholder='Поиск: жанры…';const choices=document.createElement('div');choices.className='tax-choices';body.append(search,choices);panel.append(toggle,selected,body);box.append(panel);const draw=()=>{const vals=parts(input.value).map(x=>filmGenreName(x)).filter(x=>cinemaGenrePool.includes(x));input.value=[...new Set(vals)].join(', ');toggle.textContent='Жанры · '+vals.length+' '+(body.hidden?'▾':'▴');selected.replaceChildren();choices.replaceChildren();const chip=(tag,active)=>{let b=document.createElement('button');b.type='button';b.className='tax-chip'+(active?' selected':'');b.dataset.genreHint=tag;b.dataset.localizedLabel='';b.textContent=genreLabel(tag)+(active?' ×':' +');b.onclick=()=>{input.value=(active?vals.filter(x=>x!==tag):[...vals,tag]).join(', ');f.dataset.taxChanged='true';input.dispatchEvent(new Event('change',{bubbles:true}))};return b};for(const tag of vals)selected.append(chip(tag,true));if(!vals.length){const empty=document.createElement('span');empty.className='muted';empty.textContent='Не выбрано';selected.append(empty)}if(!body.hidden){for(const tag of cinemaGenrePool)if(!vals.includes(tag)&&genreMatches(tag,search.value))choices.append(chip(tag,false));if(!choices.children.length)choices.textContent='Нет доступных совпадений'}};toggle.onclick=()=>{body.hidden=!body.hidden;toggle.setAttribute('aria-expanded',String(!body.hidden));draw();if(!body.hidden)search.focus()};search.oninput=draw;input.addEventListener('change',draw);draw()}


// Shared table sorting: independent per account, section and page; no library mutation.
const tableSortState=new Map();
function sortContext(table){return JSON.stringify([reportUser,cinema,maxMode,page,[...table.querySelectorAll('th')].map(h=>h.dataset.sortLabel||h.textContent.trim())]);}
function sortCell(cell){if(!cell)return '';if(cell.dataset.sortValue!==undefined)return cell.dataset.sortValue;return (cell.querySelector('b,button')?.textContent||cell.textContent).trim();}
function compareCells(a,b){const empty=x=>!x||x==='—'||x==='Не указано';if(empty(a)||empty(b))return empty(a)===empty(b)?0:empty(a)?1:-1;const num=x=>/^-?\d+(?:[.,]\d+)?$/.test(x)?Number(x.replace(',','.')):NaN;let x=num(a),y=num(b);if(Number.isFinite(x)&&Number.isFinite(y))return x-y;const date=v=>{let m=v.match(/^(\d{2})[./](\d{2})[./](\d{4})$/);return m?`${m[3]}-${m[2]}-${m[1]}`:v};return date(a).localeCompare(date(b),'ru',{numeric:true,sensitivity:'base'});}
function applyTableSort(table){const state=tableSortState.get(sortContext(table));const headers=[...table.querySelectorAll('th')];for(const [i,h] of headers.entries()){h.setAttribute('aria-sort',state?.col===i?(state.dir===1?'ascending':'descending'):'none');h.querySelector('.sort-indicator').textContent=state?.col===i?(state.dir===1?'▲':'▼'):'↕';}if(!state)return;const rows=[...table.rows].filter(r=>!r.querySelector('th'));const empty=x=>!x||x==='—'||x==='Не указано';rows.sort((a,b)=>{let x=sortCell(a.cells[state.col]),y=sortCell(b.cells[state.col]);if(empty(x)!==empty(y))return empty(x)?1:-1;return state.dir*compareCells(x,y)});for(const r of rows)r.parentElement.append(r);}
function mountTableSort(){for(const table of $('content').querySelectorAll('table')){if(table.dataset.sortReady)continue;const headers=[...table.querySelectorAll('th')];if(!headers.length)continue;table.dataset.sortReady='1';if($('sort').value==='addedAt:desc'&&table.querySelector('tr[data-id]'))tableSortState.delete(sortContext(table));headers.forEach((h,i)=>{h.dataset.sortLabel=h.textContent.trim();const b=document.createElement('button');b.type='button';b.className='sort-header';b.textContent=h.dataset.sortLabel;const arrow=document.createElement('span');arrow.className='sort-indicator';arrow.setAttribute('aria-hidden','true');b.append(arrow);h.replaceChildren(b);b.onclick=e=>{e.stopPropagation();if($('sort').value==='addedAt:desc'&&table.querySelector('tr[data-id]')){$('sort').value='adjusted';$('added-note')?.remove();table.querySelectorAll('.xgi-added').forEach(el=>el.remove())}const key=sortContext(table),old=tableSortState.get(key);const first=/^(Название|Игра|Имя|#|Год)$/.test(h.dataset.sortLabel)?1:-1;tableSortState.set(key,{col:i,dir:old?.col===i?-old.dir:first});applyTableSort(table)};});applyTableSort(table);}}
new MutationObserver(mountTableSort).observe($('content'),{childList:true,subtree:true});
$('sort').addEventListener('input',()=>{for(const table of $('content').querySelectorAll('table'))tableSortState.delete(sortContext(table));});
mountTableSort();

// Presentation-only localization; canonical names and filter keys remain unchanged.

const uiEnglish=Object.fromEntries(`Библиотека|Library
Абсолютные лидеры|Absolute leaders
Студии|Studios
Издатели|Publishers
Жанры|Genres
Особенности|Features
Годы|Years
Статистика|Statistics
Настройки|Settings
Сравнение|Comparison
Пользователи|Users
Фильмы|Movies
Сериалы|TV series
Актёры|Actors
Режиссёры|Directors
Игры|Games
Кино|Cinema
ЛИЧНАЯ БИБЛИОТЕКА|PERSONAL LIBRARY
Выйти из аккаунта|Sign out
Экспорт JSON|Export JSON
Импорт JSON|Import JSON
Добавить игру|Add game
Добавить фильм|Add movie
Поиск игры, студии…|Search games, studios…
Поиск фильма, актёра, режиссёра…|Search movies, actors, directors…
По рейтингу|By rating
По названию|By name
По году|By year
Недавно добавлено|Recently added
По прохождениям|By completions
Карточки|Cards
Таблица|Table
Название|Title
Год|Year
Количество|Count
Средний индекс|Average index
Средний рейтинг|Average rating
Индекс|Index
Геймплей|Gameplay
Аудио|Audio
Музыка|Music
Визуал|Visuals
Стиль|Style
Сюжет|Story
Эндгейм|Endgame
Впечатление|Impression
Общее впечатление|Overall impression
Субъективная оценка|Subjective rating
Последний просмотр / запуск|Last watched / played
Редактирование|Edit entry
Новая запись|New entry
Тип|Type
Фильм|Movie
Сериал|TV series
Режиссёр / создатель|Director / creator
Удалить|Delete
Сохранить|Save
Не оценено|Not rated
Не указано|Not specified
Все жанры|All genres
Сбросить|Reset
ТЕКУЩИЙ ИНДЕКС|CURRENT INDEX
Прогноз|Projected rank
Ниже|Lower
Выше|Higher
Облачная библиотека|Cloud library
Обновить из облака|Refresh from cloud
Обновить всё|Refresh all
Остановить|Stop
Исправить|Fix
Постеры|Posters
Обложки|Covers
Описания|Descriptions
Продолжительность|Runtime
Фоны|Backdrops
Записей|Entries
Просмотров / прохождений|Views / completions
Поиск…|Searching…
Ничего не найдено|No results
Загрузка данных…|Loading data…
Метаданные получены|Metadata loaded
Сохранено в облаке|Saved to cloud
Экшен|Action
Приключения|Adventure
Драма|Drama
Комедия|Comedy
Триллер|Thriller
Ужасы|Horror
Фантастика|Science Fiction
Фэнтези|Fantasy
Мелодрама|Romance
Криминал|Crime
Детектив|Mystery
Анимация|Animation
Документальный|Documentary
Семейный|Family
История|History
Военный|War
Вестерн|Western
Очень слабо|Very poor
Слабо|Poor
Серьёзные недостатки|Major flaws
Посредственно|Mediocre
Средне|Average
Неплохо|Decent
Хорошо|Good
Отлично|Excellent
Великолепно|Superb
Выдающееся|Outstanding`.split('\n').map(x=>x.split('|')));
function englishFilm(t,type){return {name:t.title||t.name,genre:(t.genres||[]).map(x=>x.name).join(', '),director:(type==='tv'?t.created_by||[]:(t.credits?.crew||[]).filter(x=>x.job==='Director')).map(x=>x.name).join(', '),cast:(t.credits?.cast||[]).map(x=>({id:x.id,name:x.name})),overview:t.overview,cover:t.poster_path?'https://image.tmdb.org/t/p/w500'+t.poster_path:''};}
async function switchLanguage(value){if(busy||peerActive)return;siteLanguage=value==='en'?'en':'ru';localStorage.setItem('xgame-language:'+reportUser,siteLanguage);localStorage.setItem('xgame-login-language',siteLanguage);document.documentElement.lang=siteLanguage;renderSectionNav(cinema);render();mountPeerTabs();syncSectionDesign();localizePage();const {error}=await db.auth.updateUser({data:{site_language:siteLanguage}});if(error)notice(storageText('Язык сохранён только на этом устройстве.','Language saved on this device only.'));}
const originalText=new WeakMap();const originalAttrs=new WeakMap();
function localizeGenreText(v,el){if(!el||!el.closest('.tax-chip, #genre option, [data-group], .genre, .tag, .chip, td, .stat, .tax-selected'))return v;const t=v.trim(), suffix=t.match(/\s+[×+]$/)?.[0]||'', core=suffix?t.slice(0,-suffix.length):t;const a=core.split(', ');if(!a.every(x=>Object.hasOwn(genreRussian,genreCanonical(x))))return v;return v.replace(t,a.map(x=>genreRussian[genreCanonical(x)]).join(', ')+suffix);}
function localizePage(){
 const langButton=$('login-lang');
 if(langButton){
   const label=storageText('English','Русский');
   if(langButton.textContent!==label)langButton.textContent=label;
 }
 const catalogSummary=document.querySelector(".catalog-nav summary");if(catalogSummary&&catalogSummary.textContent!==storageText("Каталоги","Catalogs"))catalogSummary.textContent=storageText("Каталоги","Catalogs");const dict={__proto__:null,...Object.fromEntries(Object.entries(genreRussian).map(([k,v])=>[v,k])),...uiEnglish,...extraEnglish,...filmGenreEnglish,'Индекс':'Rating','Средний индекс':'Average rating','Текущий индекс':'Current rating','Просмотры':'Views','Прохождения':'Playthroughs'};if(siteLanguage==='en')for(const g of [...games,...films]){const en=g.english;if(!en)continue;for(const k of ['genre','director']){const a=parts(g[k]),b=parts(en[k]);if(k==='director'&&a.length===b.length)a.forEach((v,i)=>dict[v]=b[i]);}for(const k of ['name','genre','director','overview'])if(g[k]&&en[k]&&k!=='genre')dict[g[k]]=en[k];if(g.name&&en.name&&/\sS\d+$/i.test(g.name))dict[g.name]=en.name+g.name.match(/\sS\d+$/i)[0];for(const a of g.cast||[]){const b=en.cast?.find(x=>a.id!=null&&String(x.id)===String(a.id));if(b&&a.name)dict[a.name]=latinText(b.name)||romanName(a.name);} }const phraseKeys=siteLanguage!=="en"?[]:Object.keys(dict).filter(k=>/^[А-Яа-яЁё ]+$/.test(k)).sort((a,b)=>b.length-a.length);const phrasePattern=new RegExp('(^| )('+phraseKeys.join('|')+')(?= |$)','g');const translate=v=>{let t=v.trim();if(dict[t])return v.replace(t,dict[t]);const composite=t.match(/^(.+?)(\s*·\s*.*)$/);if(composite&&dict[composite[1]])return v.replace(t,dict[composite[1]]+composite[2]);const chip=t.match(/^(.*?)(\s+[×+])$/);if(chip&&dict[chip[1]])return v.replace(t,dict[chip[1]]+chip[2]);if(t.includes(', ')){const a=t.split(', ');if(a.some(x=>dict[x]))return v.replace(t,a.map(x=>dict[x]||x).join(', '));}return v.replace(/[А-Яа-яЁё]+(?:[ \t]+[А-Яа-яЁё]+)*/g, phrase=>{if(dict[phrase])return dict[phrase];return phrase.replace(phrasePattern,(_,space,key)=>space+dict[key]);});};const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){if(n.parentElement?.closest('script,style,textarea,[data-custom-title],[data-localized-label]'))continue;let old=originalText.get(n);if(!old||n.data!==old.last)old={source:n.data,last:n.data};let next=siteLanguage==='en'?translate(old.source):old.source.trim()==='AI Insights'?old.source.replace('AI Insights','ИИ-анализ'):localizeGenreText(old.source,n.parentElement);if(n.data!==next)n.data=next;old.last=next;originalText.set(n,old);}for(const b of document.querySelectorAll('nav [data-page="Сравнение"]')){const label=siteLanguage==='en'?'Comparison':'Сравнение';if(b.textContent!==label)b.textContent=label;}for(const b of document.querySelectorAll('nav [data-page="AI Insights"]')){b.dataset.localizedLabel='';const label=siteLanguage==='en'?'Recommendations':'Рекомендации';if(b.textContent!==label)b.textContent=label;}for(const el of document.querySelectorAll('[placeholder],option,[title],[aria-label]')){if(el.tagName==='OPTION'&&!el.hasAttribute('value'))el.setAttribute('value',originalText.get(el.firstChild)?.source||el.textContent);if(el.closest('[data-localized-label]'))continue;const states=originalAttrs.get(el)||new Map();for(const attr of ['placeholder','title','aria-label']){if(!el.hasAttribute(attr))continue;let old=states.get(attr),v=el.getAttribute(attr);if(!old||v!==old.last)old={source:v,last:v};let next=siteLanguage==='en'?translate(old.source):old.source;if(v!==next)el.setAttribute(attr,next);old.last=next;states.set(attr,old);}originalAttrs.set(el,states);} }
let localizationQueued=false;new MutationObserver(records=>{if(records.every(r=>{const el=r.target.nodeType===Node.ELEMENT_NODE?r.target:r.target.parentElement;if(el?.closest('[data-localized-label]'))return true;if(r.type==='characterData')return originalText.get(r.target)?.last===r.target.data;return false;}))return;if(!localizationQueued){localizationQueued=true;requestAnimationFrame(()=>{localizationQueued=false;localizePage();mountEnglishSync();mountAIClassification();organizeSettings();mountTopicStats();});}}).observe(document.body,{subtree:true,childList:true,characterData:true});
function mountEnglishSync(){mountLanguageSettings();mountRatingSwitch();mountFilmRatingSwitch();if(peerActive||page!=='Настройки'||!reportUser)return;const root=$('content');if(!root)return;let panel=root.querySelector('#english-tools');if(!panel){panel=document.createElement('section');panel.id='english-tools';panel.className='stat';panel.innerHTML='<h3>Язык метаданных и обложки</h3><div class="meta-actions"></div>';root.prepend(panel);}const actions=panel.querySelector('.meta-actions');for(const [id,label,fn] of [['english-sync','Загрузить английские названия и обложки',syncEnglish],['cover-refresh','Обновить обложки на английские',refreshEnglishCovers],...(cinema?[['people-sync','Обновить английские имена актёров и режиссёров',syncEnglishPeople]]:[])]){if(!actions.querySelector('#'+id)){const b=document.createElement('button');b.type='button';b.id=id;b.textContent=label;b.onclick=fn;b.disabled=busy;actions.append(b);}}}

async function syncEnglish(){if(busy)return;const movie=cinema, list=movie?films:games;busy=true;setBusy(true);let ok=0,fail=0;try{for(const g of list){try{let id=movie?g.tmdb_id:g.rawg_id;if(!id){const patch=await mediaMetaPatch(g,movie);id=movie?patch.tmdb_id:patch.rawg_id;}const x=movie?await tmdb({action:'details',id,type:g.type==='tv'?'tv':'movie',language:'en-US'}):await rawg({action:'details',id});const en=movie?englishFilm(x,g.type):{name:x.name,cover:x.background_image};if(movie&&!en.overview&&g.english?.overview)en.overview=g.english.overview;if(movie)en.cover=(await preferredPoster(id,g.type==='tv'?'tv':'movie',x)).url;const updated={...g,english:en,...(movie?{tmdb_id:id}:{rawg_id:id}),cover:en.cover||g.cover};const next=(movie?films:games).map(y=>y.id===g.id?updated:y);const {data,error}=await writeLibrary({expected_revision:revision,library:movie?[...games,...next]:[...next,...films]});if(error)throw Object.assign(Error(error.message),{fatal:true});revision=data;if(movie)films=next;else games=next;ok++;}catch(e){fail++;if(e.fatal)throw e;}notice(`${storageText("Метаданные на английском","English metadata")}: ${ok} / ${list.length} · ${storageText("Ошибки","Errors")}: ${fail}`);await new Promise(r=>setTimeout(r,300));}}catch(e){notice(uiError(e));}finally{busy=false;setBusy(false);render();if(ratingReady)notice(`${storageText("Метаданные на английском","English metadata")}: ${ok} / ${list.length} · ${storageText("Ошибки","Errors")}: ${fail}`);}}

function actorKey(a){return a?.id!=null?'id:'+a.id:'name:'+String(a?.name||'').toLowerCase()}
function cleanStudios(name,value){if(/clair obscur.*expedition 33/i.test(name||''))return 'Sandfall Interactive';return companyParts(value).join(', ')}
const extraEnglish={'Имя':'Name','Код (12 цифр)':'Code (12 digits)','Язык':'Language','Меню':'Menu','Уровень оценки':'Rating tier','Поиск':'Search','Поиск: особенности…':'Search features…','Нет записей. Добавь название или импортируй JSON.':'No entries. Add a title or import a JSON file.','Введи 12 цифр':'Enter 12 digits','Вход…':'Signing in…','ЛИЧНАЯ ИГРОВАЯ ВСЕЛЕННАЯ':'PERSONAL GAME UNIVERSE','ТВОЯ ИГРОВАЯ ВСЕЛЕННАЯ':'YOUR GAME UNIVERSE','ТВОЯ КИНОВСЕЛЕННАЯ':'YOUR CINEMATIC UNIVERSE','ТЕКУЩИЙ ИНДЕКС':'CURRENT RATING','Изменения сохранены':'Changes saved','Код изменён':'Code updated','Выдающееся':'Outstanding','Механики':'Mechanics','Сеттинги':'Settings','Режимы':'Modes','Перспектива':'Perspective','Жанры и характеристики':'Genres & specifications','Показать остальные категории':'Show remaining categories','Скрыть пустые категории':'Hide empty categories','Нет доступных совпадений':'No matching tags','Поиск: механики…':'Search mechanics…','Поиск: сеттинги…':'Search settings…','Поиск: режимы…':'Search modes…','Поиск: перспектива…':'Search perspectives…','Найти':'Find','Ниже':'Lower','Выше':'Higher','Не оценено':'Not rated','Не выбрано':'None selected','Общее впечатление':'Overall impression','Очень слабо':'Very poor','Слабо':'Poor','Серьёзные недостатки':'Major flaws','Посредственно':'Mediocre','Средне':'Average','Неплохо':'Decent','Хорошо':'Good','Отлично':'Great','Великолепно':'Excellent','Выдающееся':'Outstanding','Драма':'Drama','Комедия':'Comedy','боевик':'Action','Боевик':'Action','Приключения':'Adventure','Фантастика':'Science Fiction','Ужасы':'Horror','Триллер':'Thriller','Мелодрама':'Romance','Детектив':'Mystery','Криминал':'Crime','Мультфильм':'Animation','Семейный':'Family','Фэнтези':'Fantasy','История':'History','Военный':'War','Документальный':'Documentary','Музыка':'Music','Вестерн':'Western','Чужие библиотеки':'Other libraries','Обновить':'Refresh','Лучшие жанры':'Top genres','Лучшие студии':'Top studios','Лучшие режиссёры':'Top directors','Лучшие актёры':'Top actors','Лучшие годы':'Top years','Средний балл по десятилетиям':'Average by decade','Повторные просмотры / прохождения':'Repeat views / playthroughs','Оценки других пользователей':'Other users’ ratings'};

function peerScore(g,max){return g.kind==='film'?mediaScore(g):max?Math.min(10,maxBase(g)+(maxValues(g).some(Boolean)?(+g.runs||0)/100:0)):calc({...g}).rating||0}
function appendExtraStats(c,list){if(c.querySelector('[data-extra-stats]'))return;const rated=list.filter(g=>peerScore(g,maxMode)>0),score=g=>peerScore(g,maxMode),fmtScore=x=>Number(x).toFixed(cinema||maxMode?1:0);const groups=(fn,min=3)=>{let m=new Map();for(const g of rated)for(const k of new Set(fn(g).filter(Boolean))){let a=m.get(k)||[];a.push(score(g));m.set(k,a)}return [...m].filter(([,a])=>a.length>=min).map(([k,a])=>[k,a.length,a.reduce((s,x)=>s+x,0)/a.length]).sort((a,b)=>b[2]-a[2]).slice(0,8)};let blocks=[['Лучшие жанры',groups(g=>parts(g.genre))],['Лучшие годы',groups(g=>[g.year])],['Средний балл по десятилетиям',groups(g=>g.year?[Math.floor(g.year/10)*10+'s']:[],1)],...(cinema?[['Лучшие режиссёры',groups(g=>parts(directorName(g)))],['Лучшие актёры',groups(g=>(g.cast||[]).map(a=>a.name))]]:[['Лучшие студии',groups(g=>companyParts(cleanStudios(g.name,g.studio)))]] )];c.insertAdjacentHTML('beforeend',`<div data-extra-stats class="stats-extra">${blocks.map(([n,rows])=>`<div class="stat"><h3>${n}</h3>${rows.map(([k,count,v])=>`<p class="stat-line"><span>${esc(k)}</span><span class="stat-count">${count}</span><b>${fmtScore(v)}</b></p>`).join('')||'—'}</div>`).join('')}<div class="stat"><h3>Повторные просмотры / прохождения</h3><b>${list.reduce((s,g)=>s+Math.max(0,(+g.runs||0)-1),0)}</b></div></div>`)}
async function fetchPeers(){const owner=reportUser,epoch=peerSessionEpoch;if(!owner)throw Error('No active session');if(peerFetchPending?.epoch===epoch)return peerFetchPending.promise;const task=(async()=>{const {data,error}=await db.rpc('xgame_shared_libraries');if(error)throw error;if(owner!==reportUser||epoch!==peerSessionEpoch)throw Error('Session changed');if(!Array.isArray(data)||data.some(p=>!p||typeof p.name!=='string'||!validLibraryShape(p.library)))throw Error('Invalid shared libraries');if(!peerActive){peerLibraries=data;mountPeerTabs();window.XHub?.peers();}return data;})();peerFetchPending={epoch,promise:task};try{return await task}finally{if(peerFetchPending?.promise===task)peerFetchPending=null}}
function showPeerScoresLegacy(d,g,movie){if(!g)return;let target=d.querySelector('[data-peer-scores]');if(!target){target=document.createElement('div');target.dataset.peerScores='';target.className='stat';d.querySelector('.live-total')?.after(target)}const rows=peerLibraries.flatMap(p=>{const max=peerMax(p);const a=(p.library||[]).filter(x=>(x.kind==='film')===movie&&(movie?g.tmdb_id&&x.tmdb_id?g.tmdb_id===x.tmdb_id&&crossKey(g)===crossKey(x):crossKey(g)===crossKey(x):g.rawg_id&&x.rawg_id?g.rawg_id===x.rawg_id:crossKey(g)===crossKey(x)));return a.length===1?[`${esc(p.name)}: ${(movie?filmDisplay(a[0]):peerScore(a[0],max).toFixed(max?1:0))}`]:[]});target.innerHTML=rows.length?'<small>Оценки других пользователей</small><p>'+rows.join(' · ')+'</p>':'';target.hidden=!rows.length}
async function openPeerLibrary(){try{await fetchPeers();const d=document.createElement('dialog');d.innerHTML='<div class="modalhead"><h2>Чужие библиотеки</h2><button type="button" data-close>×</button></div><label>Аккаунт<select data-peer></select></label><label>Раздел<select data-kind><option value="game">Игры</option><option value="film">Кино</option></select></label><input autocomplete="off" data-query placeholder="Поиск"><div data-table></div>';document.body.append(d);const sel=d.querySelector('[data-peer]');peerLibraries.forEach((p,i)=>sel.add(new Option(p.name,i)));const draw=()=>{const p=peerLibraries[+sel.value],movie=d.querySelector('[data-kind]').value==='film',q=d.querySelector('[data-query]').value.toLowerCase(),max=/^(максим|maxim|max)$/i.test(p?.name||'');const rows=(p?.library||[]).filter(g=>(g.kind==='film')===movie&&String(g.name).toLowerCase().includes(q)).sort((a,b)=>peerScore(b,max)-peerScore(a,max));d.querySelector('[data-table]').innerHTML='<div class="tablewrap"><table><thead><tr><th>Название</th><th>Год</th><th>Рейтинг</th></tr></thead><tbody>'+rows.map(g=>`<tr><td>${esc(g.name)}</td><td>${esc(g.year)}</td><td>${peerScore(g,max).toFixed(movie||max?1:0)}</td></tr>`).join('')+'</tbody></table></div>';};d.oninput=draw;d.onchange=draw;d.querySelector('[data-close]').onclick=()=>d.close();d.onclose=()=>d.remove();draw();d.showModal()}catch(e){notice(storageText('Чужие библиотеки: ','Shared libraries: ')+uiError(e))}}

let ownView=null,peerError='';
function mountLanguageSettings(){if(page!=='Настройки'||peerActive||!reportUser||$('language-settings'))return;const el=document.createElement('div');el.id='language-settings';el.className='stat';el.innerHTML='<h3>Язык интерфейса</h3><select aria-label="Язык"><option value="ru">Русский</option><option value="en">English</option></select>';const sel=el.querySelector('select');sel.value=siteLanguage;sel.onchange=()=>switchLanguage(sel.value);$('content').prepend(el)}
function mountPeerTabs(){const el=$('peer-tabs');if(!el)return;el.replaceChildren();const add=(name,i,active)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.dataset.localizedLabel='';b.dataset.libraryIndex=i;window.XHub?.decorateTab(b);b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));b.onclick=()=>selectPeer(i);el.append(b)};add(siteLanguage==='en'?'My library':'Моя библиотека',-1,!peerActive);peerLibraries.forEach((p,i)=>add(p.name,i,peerActive&&ownView?.peer===i));if(peerError&&!peerActive){const b=document.createElement('button');b.textContent='↻';b.title=peerError;b.onclick=async()=>{try{await fetchPeers();peerError='';mountPeerTabs()}catch(e){notice(uiError(e))}};el.append(b)}}
function selectPeer(i,restoring=false){if(busy||document.querySelector('dialog[open]'))return;if(i>=0&&!peerLibraries[i])return;if(!peerActive&&i>=0)ownView={games,films,maxMode,isAdmin,cards,peer:i};if(i<0){if(!ownView)return;({games,films,maxMode,isAdmin,cards}=ownView);ownView=null;peerActive=false}else{const p=peerLibraries[i];ownView.peer=i;peerActive=true;const lib=JSON.parse(JSON.stringify(p.library||[]));games=lib.filter(g=>g.kind!=='film');films=lib.filter(g=>g.kind==='film').map(g=>({...g,genre:normalizeFilmGenres(g.genre)}));maxMode=peerMax(p);if(maxMode){const mode=games.some(isSimpleGame)?'simple':'max';games=games.map(g=>viewGame(g,mode))}else recalcClassic(games);isAdmin=false;}document.body.classList.toggle('peer-readonly',peerActive);if(!restoring)setSection(cinema);mountPeerTabs()}
function lockPeerDialog(d){d.classList.add('peer-dialog');d.querySelectorAll('input,select,textarea').forEach(x=>{x.disabled=true});d.querySelectorAll('button').forEach(b=>{if(b.matches('[data-close],[data-open-converter],[data-peer-action]')||b.closest('.modalhead')&&b.textContent.trim()==='✕')return;b.disabled=true;});d.addEventListener('submit',blockPeerSubmit,true);d.addEventListener('click',blockPeerClick,true);const h=d.querySelector('.modalhead h2');if(h)h.textContent=siteLanguage==='en'?'Read only':'Только просмотр';}
function blockPeerSubmit(e){if(peerActive){e.preventDefault();e.stopImmediatePropagation()}}
function blockPeerClick(e){if(!peerActive||e.target.closest('#xgi-assistant'))return;const b=e.target.closest('button');if(b&&!b.matches('[data-close],[data-open-converter],[data-peer-action]')&&!(b.closest('.modalhead')&&b.textContent.trim()==='✕')){e.preventDefault();e.stopImmediatePropagation()}}
$('modal').addEventListener('close',()=>{$('modal').classList.remove('peer-dialog');$('modal').removeEventListener('submit',blockPeerSubmit,true);$('modal').removeEventListener('click',blockPeerClick,true);$('modal').querySelectorAll('button,input,select,textarea').forEach(x=>x.disabled=false)});
extraEnglish['Язык интерфейса']='Interface language';extraEnglish['Моя библиотека']='My library';extraEnglish['Только просмотр']='Read only';
Object.assign(extraEnglish,{"Вход в личную библиотеку": "Sign in to your personal library", "Персональный код доступа": "Personal access code", "12 цифр": "12 digits", "Войти": "Sign in", "Нет кода? Обратитесь к администратору.": "No code? Contact the administrator.", "Игра": "Game", "Вход": "Sign in", "Закрыть": "Close", "Отмена": "Cancel", "Кастомное название": "Custom title", "необязательно": "optional", "Добавить актёра": "Add actor", "Поиск актёра": "Search actors", "Нет подходящих актёров": "No matching actors", "Нет произведений": "No titles", "Произведений в библиотеке": "Titles in library", "Реалити": "Reality", "Ошибка базы": "Database error", "Загрузить недостающие обложки": "Load missing covers", "Аудиоэталон среди всех игр": "Audio benchmark among all games", "Безупречное визуальное исполнение": "Flawless visuals", "Безупречный игровой процесс": "Flawless gameplay", "Безупречный сюжет": "Flawless story", "Великолепное звучание и саундтрек": "Superb sound and soundtrack", "Великолепный сюжет": "Superb story", "Выдающийся аудиодизайн или музыка для личного плейлиста": "Outstanding audio design or playlist-worthy music", "Добротный сюжет": "Solid story", "Игра может входить в несколько жанров": "A game may belong to multiple genres", "Качественный открытый мир или мультиплеер": "High-quality open world or multiplayer", "Крайне примитивный игровой процесс": "Extremely basic gameplay", "Крайне слабое аудио": "Extremely poor audio", "Крайне слабый визуал": "Extremely poor visuals", "Линейная игра без эндгейма": "Linear game without endgame", "Личный абсолютный фаворит": "Absolute personal favorite", "Лучший геймплей среди всех игр": "Best gameplay among all games", "Лучший сюжет среди всех игр": "Best story among all games", "Намёки на лор": "Hints of lore", "Не оставила впечатлений": "Left no impression", "Невыразительное звуковое сопровождение": "Unremarkable audio", "Невыразительный визуальный стиль": "Unremarkable visual style", "Нелинейность и дополнительные активности": "Nonlinear play and additional activities", "Ничего особенного": "Nothing special", "Обычное аудио": "Average audio", "Обычный визуал": "Average visuals", "Обычный игровой процесс": "Average gameplay", "Одна из любимых игр": "One of my favorite games", "Отличная художественная проработка": "Excellent art direction", "Отличное аудио": "Excellent audio", "Отличный и проработанный": "Excellent and well-developed", "Отличный сюжет с глубиной и смыслом": "Excellent story with depth and meaning", "Отталкивающее визуальное исполнение": "Unappealing visuals", "Отталкивающее звучание": "Unappealing sound", "Плохой саундтрек или аудиодизайн": "Poor soundtrack or audio design", "Полное отсутствие сюжета и лора": "No story or lore", "Посредственный сюжет": "Mediocre story", "Практически неиграбельный": "Nearly unplayable", "Приятная игра": "Enjoyable game", "Приятное визуальное исполнение": "Pleasant visuals", "Приятное и качественное звучание": "Pleasant, high-quality sound", "Серьёзные визуальные недостатки": "Major visual flaws", "Скорее разочаровала": "Rather disappointing", "Слабый и однообразный": "Weak and repetitive", "Ужасный сюжет или крайне слабое раскрытие лора": "Terrible story or extremely weak lore", "Хороший аудиодизайн и музыка": "Good audio design and music", "Хороший визуал с узнаваемым стилем": "Good visuals with a distinctive style", "Хороший и интересный": "Good and engaging", "Эталон визуального искусства": "Visual art benchmark", "Эталонный эндгейм": "Benchmark endgame", "в которую хочется регулярно возвращаться": "worth returning to regularly", "запоминающаяся игра": "memorable game", "которым хочется любоваться": "worth admiring", "крепкий сюжет": "solid story", "невыразительный сюжет": "unremarkable story", "но не особенно увлекательный": "but not particularly engaging", "но особо не цепляет": "but not especially compelling", "почти идеальный": "nearly perfect", "почти личный идеал": "nearly a personal ideal", "практически отсутствующий сюжет": "virtually no story", "усиливающее погружение": "enhancing immersion", "Отличная": "Excellent", "Обновить выбранные метаданные из": "Refresh selected metadata from", "Оценки сохранятся": "Ratings will be preserved", "Фильмы и оценки сохранятся": "Movies and ratings will be preserved", "Заменить текущую библиотеку импортированной": "Replace current library with imported library", "Файл содержит только названия": "File contains titles only", "временно недоступен": "temporarily unavailable", "недоступен": "unavailable", "Для восстановления": "For recovery", "Не удалось сохранить локальный отчёт": "Could not save local report", "Ошибки синхронизации сохраняются в этом браузере": "Sync errors are stored in this browser", "Обновляются только уверенно сопоставленные игры": "Only confidently matched games are updated", "сохранить ручные категории": "preserve manual categories", "ранее сохранённую вручную": "previously saved manually", "Пустые поля проверяются по облачной библиотеке": "Empty fields are checked against the cloud library", "Экспортируй оценки из одного аккаунта и загрузи в другом": "Export ratings from one account and import them into the other", "минус средняя абсолютная разница процентилей": "minus the mean absolute percentile difference", "встречающихся только в одной записи библиотеки": "appearing in only one library entry", "актёров": "actors", "цифр": "digits", "Политика": "Politics"});
localizePage();

extraEnglish['Обновить обложки на английские']='Refresh English covers';
Object.assign(extraEnglish,{'Обновить особенности':'Refresh features','Метаданные RAWG':'RAWG metadata','Метаданные TMDB':'TMDB metadata','Отчёт о незаполненных данных':'Missing metadata report','Поиск: основные жанры…':'Search main genres…','Поиск: поджанры…':'Search subgenres…','Обновлено':'Updated','Из кеша':'Cache hits','Постеры':'Posters','Фоны':'Backdrops','Описания':'Descriptions','Темы':'Themes','Список тем':'Theme suggestions','Язык':'Language','Выбрать дату':'Choose date','Месяц и год':'Month and year','Сеттинги':'Settings'});
async function preferredPoster(id,type,en){
  try{const d=await tmdb({action:'images',id,type,language:'en-US'});const posters=d.posters||[];for(const lang of ['en',null]){const p=posters.filter(x=>x.iso_639_1===lang&&x.file_path).sort((a,b)=>(b.vote_average||0)-(a.vote_average||0)||(b.vote_count||0)-(a.vote_count||0))[0];if(p)return {url:'https://image.tmdb.org/t/p/w500'+p.file_path,verified:true};}return {url:'',verified:true};}catch(e){const d=en||await tmdb({action:'details',id,type,language:'en-US'});return {url:d.poster_path?'https://image.tmdb.org/t/p/w500'+d.poster_path:'',verified:false};}
}
async function refreshEnglishCovers(){if(busy||peerActive)return;const movie=cinema, list=[...(movie?films:games)];if(!confirm(siteLanguage==='en'?'Refresh all covers? Ratings will not change.':'Обновить все обложки? Оценки не изменятся.'))return;busy=true;setBusy(true);let ok=0,fail=0,unverified=0;try{for(const g of list){try{let id=movie?g.tmdb_id:g.rawg_id;if(!id){const p=await mediaMetaPatch(g,movie);id=movie?p.tmdb_id:p.rawg_id;}let result=movie?await preferredPoster(id,g.type==='tv'?'tv':'movie'):{url:(await rawg({action:'details',id})).background_image,verified:false};if(!result.url)throw Error('No suitable cover');const next=(movie?films:games).map(x=>x.id===g.id?{...x,cover:result.url,english:{...x.english,cover:result.url},...(movie?{tmdb_id:id}:{rawg_id:id})}:x);const {data,error}=await writeLibrary({expected_revision:revision,library:movie?[...games,...next]:[...next,...films]});if(error)throw Object.assign(Error(error.message),{fatal:true});revision=data;if(movie)films=next;else games=next;ok++;if(!result.verified)unverified++;}catch(e){fail++;if(e.fatal)throw e;}notice(`${storageText("Обложки","Covers")}: ${ok+fail}/${list.length} · ${storageText("Успешно","OK")}: ${ok} · ${storageText("Ошибки","Errors")}: ${fail} · ${storageText("Язык не подтверждён","Language unverified")}: ${unverified}`);await new Promise(r=>setTimeout(r,250));}}catch(e){notice(uiError(e));}finally{busy=false;setBusy(false);render();if(ratingReady)notice(`${storageText("Обложки","Covers")}: ${ok}/${list.length} · ${storageText("Ошибки","Errors")}: ${fail} · ${storageText("Язык не подтверждён","Language unverified")}: ${unverified}`);}}

// English metadata-only refresh: never replace the saved cast or ratings.
async function syncEnglishPeople(){if(busy||peerActive||!cinema)return;busy=true;setBusy(true);let ok=0,fail=0;const list=[...films];try{for(const g of list){try{let id=g.tmdb_id;if(!id)id=(await mediaMetaPatch(g,true)).tmdb_id;const type=g.type==='tv'?'tv':'movie';const x=await tmdb({action:'details',id,type,language:'en-US'});const en=englishFilm(x,type);const next=films.map(y=>y.id===g.id?{...y,tmdb_id:id,english:{...y.english,cast:en.cast,director:romanName(en.director)||y.english?.director,...(latinText(en.overview)?{overview:en.overview}:{})}}:y);const {data,error}=await writeLibrary({expected_revision:revision,library:[...games,...next]});if(error)throw Object.assign(Error(error.message),{fatal:true});revision=data;films=next;ok++;}catch(e){fail++;if(e.fatal)throw e;}notice(`${storageText("Английские имена","English names")}: ${ok+fail}/${list.length} · ${storageText("Успешно","OK")}: ${ok} · ${storageText("Ошибки","Errors")}: ${fail}`);await new Promise(r=>setTimeout(r,250));}}catch(e){notice(uiError(e));}finally{busy=false;setBusy(false);render();if(ratingReady)notice(`${storageText("Английские имена","English names")}: ${ok}/${list.length} · ${storageText("Ошибки","Errors")}: ${fail}`);}}
Object.assign(extraEnglish,Object.fromEntries(`Язык метаданных и обложки|Metadata language and covers
Загрузить английские названия и обложки|Sync English titles and covers
Обновить английские имена актёров и режиссёров|Refresh English actor and director names
Основные жанры|Main genres
Поджанры|Subgenres
Поиск: жанры…|Search genres…
Нет доступных совпадений|No matching tags
Ближайшие по индексу|Closest by index
Игры с такой же оценкой|Games with the same rating
Фильмы с такой же оценкой|Movies with the same rating
Прохождения|Completions
Просмотры|Views
Рейтинг|Rating
Новая игра|New game
Поиск|Search
Не назначен|Not assigned
Лидер рейтинга|Top rated
Самая перепроходимая|Most replayed
мультфильм|Animation
боевик|Action
драма|Drama
комедия|Comedy
триллер|Thriller
ужасы|Horror
фантастика|Science Fiction
приключения|Adventure
мелодрама|Romance
детектив|Mystery
криминал|Crime
семейный|Family
фэнтези|Fantasy
история|History
военный|War
документальный|Documentary
музыка|Music
вестерн|Western
Телевизионный фильм|TV Movie
Реалити-шоу|Reality
Новости|News
Ток-шоу|Talk
Мыльная опера|Soap
Детский|Kids
Политика и война|War & Politics
Обновить годы|Refresh years
Обновить жанры, поджанры и особенности|Refresh genres, subgenres and features
Обновить студии|Refresh studios
Обновить издателей|Refresh publishers
Заполнить недостающие постеры|Fill missing posters
Заполнить недостающие обложки|Fill missing covers
Обновить жанры|Refresh genres
Обновить режиссёры|Refresh directors
Обновить актёры|Refresh actors
Обновить описания|Refresh descriptions
Обновить продолжительность|Refresh runtime
Обновить фоны|Refresh backdrops
Метаданные TMDB|TMDB metadata
Метаданные RAWG|RAWG metadata
Обновляются только уверенно сопоставленные игры. Оценки не меняются.|Only confidently matched games are updated. Ratings remain unchanged.`.split('\n').map(x=>x.split('|'))));
const englishDescriptions={story:['No story or lore','Hints of lore, virtually no story','Terrible story or extremely weak lore','Weak, unremarkable story','Mediocre story','Solid story, but not particularly engaging','Good, solid story','Excellent story with depth and meaning','Superb story, nearly a personal ideal','Flawless story','Best story of all games'],gameplay:['Virtually unplayable','Extremely primitive gameplay','Major flaws','Weak and repetitive','Ordinary gameplay','Solid but not especially engaging','Good and engaging','Excellent and refined','Superb, nearly perfect','Flawless gameplay','Best gameplay of all games'],visual:['Unappealing visuals','Extremely weak visuals','Major visual flaws','Unremarkable visual style','Ordinary visuals','Pleasant visuals','Good visuals with a distinctive style','Excellent art direction','Visuals worth admiring','Flawless visuals','Benchmark for visual art'],audio:['Unappealing sound','Extremely weak audio','Poor soundtrack or sound design','Unremarkable audio','Ordinary audio','Pleasant, high-quality sound','Good sound design and music','Excellent, immersive audio','Superb sound and soundtrack','Outstanding sound design or playlist-worthy music','Benchmark for game audio'],endgame:['Linear game with no endgame','Nonlinearity and extra activities','Quality open world or multiplayer','A game worth returning to regularly','Benchmark for endgame'],impression:['Left no impression','Rather disappointing','Nothing special','Enjoyable game','Excellent, memorable game','One of my favourite games','Personal all-time favourite']};
for(const [k,a] of Object.entries(englishDescriptions)){(descriptions[k]||tierDescriptions[k]).forEach((v,i)=>extraEnglish[v]=a[i]);}

Object.assign(extraEnglish,{"Аккаунт": "Account", "Аккаунт создан": "Account created", "Библиотека пока пуста": "Library is empty", "Библиотека пуста": "Library is empty", "Боевик": "Action", "Мультфильм": "Animation", "Вперёд": "Next", "Назад": "Back", "Вход в личную библиотеку": "Sign in to your library", "Персональный код доступа": "Personal access code", "12 цифр": "12 digits", "Войти": "Sign in", "Нет кода? Обратитесь к администратору.": "No code? Contact the administrator.", "Готово": "Done", "Данные заполнены": "Metadata filled", "Завершено": "Completed", "Загрузить": "Load", "Загрузить метаданные": "Load metadata", "Загрузить оценки другого игрока": "Load another player's ratings", "Загрузка": "Loading", "Загрузка данных": "Loading data", "Загрузка остановлена": "Loading stopped", "Заполнить недостающие": "Fill missing", "Игра": "Game", "Издатель": "Publisher", "Импорт": "Import", "Импортировать библиотеку": "Import library", "Источник метаданных": "Metadata source", "Код изменён": "Code changed", "Лучшие актёры": "Top actors", "Лучшие годы": "Top years", "Лучшие жанры": "Top genres", "Лучшие режиссёры": "Top directors", "Лучшие студии": "Top studios", "Метаданные": "Metadata", "Метаданные кино": "Cinema metadata", "Метод": "Method", "Наибольшее совпадение": "Closest match", "Наибольшие расхождения": "Largest differences", "Найдено": "Found", "Не заполнено": "Missing", "Не совпало": "Unmatched", "Не сохранено": "Not saved", "Неверный формат": "Invalid format", "Нет записей": "No entries", "Нет игр по этому фильтру": "No games match this filter", "Нет оценённых игр": "No rated games", "Нет совпадений": "No matches", "Нет совпадений по фильтрам": "No matching entries", "Нет уверенного совпадения": "No confident match", "Новый код": "New code", "Обложка": "Cover", "Обложки сохранены в облаке": "Covers saved to cloud", "Обновить": "Refresh", "Обновить все обложки": "Refresh all covers", "Обновить также классификацию": "Refresh classification too", "Обновление метаданных завершено": "Metadata refresh complete", "Обновлено": "Updated", "Общая": "Common", "Общие игры": "Shared games", "Оригиналы": "Original ratings", "Остановлено": "Stopped", "Отчёт": "Report", "Отчёт о незаполненных данных": "Missing metadata report", "Оценки других пользователей": "Other users' ratings", "Оценки не изменятся": "Ratings will not change", "Оценки не меняются": "Ratings remain unchanged", "Ошибка базы": "Database error", "Ошибка загрузки": "Loading error", "Ошибка поиска": "Search error", "Ошибка сохранения": "Save error", "Ошибки": "Errors", "Передать лидерство": "Transfer crown", "Перезаписать ручные жанры": "Overwrite manual genres", "По баллам": "By score", "По рейтинговым позициям": "By ranking position", "Повторные просмотры": "Repeat views", "Повторные прохождения": "Repeat completions", "Поиск в отчёте": "Search report", "Поиск игры": "Search game", "Поиск фильма": "Search movie", "Популярные жанры": "Popular genres", "Последний просмотр": "Last watched", "Пропущено": "Skipped", "Просмотров": "Views", "Раздел": "Section", "Разница позиций": "Rank difference", "Распределение индекса": "Index distribution", "Режиссёр": "Director", "Русский": "Russian", "Совпадение позиций": "Rank similarity", "Создать аккаунт": "Create account", "Сортировка": "Sort", "Сохранено": "Saved", "Сохранить метаданные": "Save metadata", "Сравнение игровых вкусов": "Gaming taste comparison", "Средние оценки": "Average ratings", "Средний балл по десятилетиям": "Average score by decade", "Студия": "Studio", "Удалить актёра": "Remove actor", "Удалить запись": "Delete entry", "Удалить игру": "Delete game", "Фильмы и сериалы": "Movies and TV series", "Чужие библиотеки": "Other libraries", "Шкала": "Scale", "Экспорт": "Export", "Экспорт для сравнения": "Export for comparison", "Жанры и поджанры": "Genres and subgenres", "место": "rank", "прохождений": "completions", "прохождения": "completions", "рейтинга": "ranking", "равных": "ties", "с такой же оценкой": "with the same rating", "мин": "min", "годы": "years", "жанры": "genres", "студии": "studios", "издатели": "publishers", "обложки": "covers", "поджанры и особенности": "subgenres and features", "актёра": "actor", "режиссёра": "director", "создатель": "creator", "остановлено": "stopped", "Повтори позже": "Try again later", "Введи": "Enter", "Введите название игры": "Enter game title", "Добавь первую игру или импортируй свою библиотеку": "Add your first game or import your library", "Для конвертации нужно минимум две оценённые игры в каждой библиотеке": "Conversion requires at least two rated games in each library", "Нужен экспорт сравнения другого пользователя": "Another user's comparison export is required", "Нет уверенного совпадения или изображения": "No confident match or image", "Проверь данные и сохрани": "Check the data and save", "Проверь и сохрани": "Check and save", "Оценки и история сохранятся": "Ratings and history will be preserved", "Оригиналы не изменяются": "Original ratings remain unchanged", "Не психологическая оценка вкусов": "Not a psychological assessment of taste", "Конвертация по процентилям личных библиотек": "Conversion by personal library percentiles", "не предсказание конкретных оценок критериев": "not a prediction of individual criterion scores", "Добротный": "Solid", "Слабый": "Poor", "Хороший": "Good", "Великолепный": "Superb", "Отличный": "Excellent"});

function limitCast(a){const seen=new Set();return (Array.isArray(a)?a:[]).filter(x=>x&&x.name&&!seen.has(actorKey(x))&&seen.add(actorKey(x))).slice(0,15)}
function limitFilmCast(g){const all=parts(normalizeFilmGenres(g.genre)).map(filmGenreName);return {...g,genre:[...new Set(all.filter(x=>cinemaGenrePool.includes(x)))].join(', '),themes:[...new Set([...themeParts(g.themes),...all.filter(x=>!cinemaGenrePool.includes(x))])].join(', '),cast:limitCast(g.cast)}}
function mountActorPool(d,g,preview){const target=d.querySelector('[data-preview]');if(!target)return;const en=siteLanguage==='en', label=(ru,eng)=>en?eng:ru;const wrap=document.createElement('div');wrap.className='actor-pool';const toggle=document.createElement('button');toggle.type='button';toggle.textContent=label('Добавить актёра','Add actor')+' · '+limitCast(g.cast).length+'/15';toggle.disabled=limitCast(g.cast).length>=15;wrap.append(toggle);const panel=document.createElement('div');panel.hidden=true;const search=document.createElement('input');search.autocomplete='off';search.placeholder=label('Поиск актёра…','Search actors…');const results=document.createElement('div');results.className='actor-pool-results';panel.append(search,results);wrap.append(panel);target.append(wrap);const pool=new Map();for(const film of [...films,...peerLibraries.flatMap(p=>(p.library||[]).filter(x=>x.kind==='film'))])for(const a of film.cast||[]){if(!a?.name)continue;const key=actorKey(a);const english=film.english?.cast?.find(x=>actorKey(x)===key)?.name;const old=pool.get(key);pool.set(key,{...old,...a,english:english||old?.english||a.english});}let remote=[],seq=0,timer,status="";const draw=()=>{results.replaceChildren();const q=search.value.trim().toLowerCase(), selected=new Set(limitCast(g.cast).map(actorKey));const matches=[...new Map([...pool.values(),...remote].map(a=>[actorKey(a),a])).values()].filter(a=>!selected.has(actorKey(a))&&(a.remote||personMatches([a.name,a.english],q))).sort((a,b)=>a.name.localeCompare(b.name)).slice(0,60);for(const a of matches){const b=document.createElement('button');b.type='button';b.className='actor-pool-item';if(a.photo){const img=document.createElement('img');img.src=a.photo;img.alt='';b.append(img)}const span=document.createElement('span');span.textContent=castLabel(a);b.append(span);b.onclick=async()=>{if(peerActive||limitCast(g.cast).length>=15)return;const person=a.remote?await bilingualPerson(a):a;if(!d.open||peerActive||limitCast(g.cast).length>=15)return;Object.assign(a,person);const key=actorKey(a);g.cast=limitCast([...(g.cast||[]),a]);g.castExcluded=(g.castExcluded||[]).filter(x=>x!==key);g.castManual=true;if(a.english){g.english={...g.english,cast:[...(g.english?.cast||[]).filter(x=>actorKey(x)!==key),{id:a.id,name:a.english}]}}preview()};results.append(b)}if(status){const msg=document.createElement("small");msg.textContent=status;results.append(msg)}else if(!matches.length)results.textContent=label('Нет подходящих актёров','No matching actors')};toggle.onclick=()=>{panel.hidden=!panel.hidden;if(!panel.hidden){draw();search.focus()}};search.addEventListener('input',e=>{e.stopPropagation();clearTimeout(timer);const n=++seq;remote=[];status="";draw();const q=search.value.trim();if(q.length<2)return;timer=setTimeout(async()=>{try{const data=await searchPeople(q,en);if(n!==seq||!search.isConnected)return;remote=(data.results||[]).map(personResult);draw()}catch{if(n===seq&&search.isConnected){status=label("TMDB недоступен — проверь прокси","TMDB unavailable — check proxy");draw()}}},350)});search.addEventListener('change',e=>e.stopPropagation());search.addEventListener('keydown',e=>{if(e.key==='Enter')e.preventDefault()});}


function personResult(x){return {id:x.id,name:x.name,english:x.original_name||'',photo:x.profile_path?'https://image.tmdb.org/t/p/w185'+x.profile_path:'',known:(x.known_for||[]).map(y=>y.title||y.name).filter(Boolean).slice(0,3).join(' · '),remote:true}}
async function bilingualPerson(a){try{const [ru,en]=await Promise.all(['ru-RU','en-US'].map(language=>tmdb({action:'person_details',id:a.id,language})));return {...a,name:ru.name||a.name,english:en.name||a.english||a.name,remote:false}}catch{return {...a,remote:false}}}
function mountDirectorSearch(d,g){
 const field=d.querySelector('[name="director"]');if(!field||d.querySelector('[data-director-search]'))return;
 const en=siteLanguage==='en',wrap=document.createElement('div'),out=document.createElement('div');
 wrap.dataset.directorSearch='1';wrap.className='wide';wrap.hidden=true;out.className='actor-pool-results';out.setAttribute('aria-live','polite');wrap.append(out);
 const label=field.closest('label');label.classList.add('wide');label.after(wrap);
 field.autocomplete='off';field.placeholder=en?'Enter a name to search TMDB':'Введите имя для поиска в TMDB';
 const ru=parts(g.director),eng=parts(en?directorName(g):g.english?.director),names=new Map();
 ru.forEach((name,i)=>{const english=eng.length===ru.length?eng[i]:name;names.set(en?english:name,{name,english,id:ru.length===1?g.director_id:null})});
 let seq=0,timer;
 const clear=()=>{clearTimeout(timer);seq++;wrap.hidden=true;out.replaceChildren()};
 const valid=(n,v)=>n===seq&&d.open&&wrap.isConnected&&!peerActive&&field.value===v;
 function sync(){
  const people=parts(field.value).map(v=>names.get(v)||{name:v,english:v});
  g.director=people.map(p=>p.name).join(', ');
  g.english={...g.english,director:people.map(p=>p.english||p.name).join(', ')};
  if(people.length===1&&people[0].id)g.director_id=people[0].id;else delete g.director_id;
 }
 field.oninput=e=>{
  field.dataset.changed='1';clear();if(!wrap.isConnected||peerActive)return;
  sync();const v=field.value,n=seq,pos=field.selectionStart??v.length,start=v.lastIndexOf(',',pos-1)+1,end=v.indexOf(',',pos),query=v.slice(start,end<0?v.length:end).trim();
  if(query.length<2||e.isComposing)return;
  timer=setTimeout(async()=>{
   if(!valid(n,v))return;
   try{
    const data=await searchPeople(query,en);if(!valid(n,v))return;
    for(const x of (data.results||[]).filter(x=>x.name).sort((a,b)=>Number(b.known_for_department==='Directing')-Number(a.known_for_department==='Directing')).slice(0,10)){
     const a=personResult(x),b=document.createElement('button');b.type='button';b.className='actor-pool-item';
     if(a.photo){const im=document.createElement('img');im.alt='';im.src=a.photo;b.append(im)}
     const span=document.createElement('span');span.textContent=castLabel(a);b.append(span);
     b.onclick=async()=>{
      if(!valid(n,v))return;
      clear();const ticket=seq,p=await bilingualPerson(a);if(!valid(ticket,v))return;
      const display=en?(p.english||p.name):p.name;names.set(display,p);
      field.value=parts(v.slice(0,start)+display+(end<0?'':v.slice(end))).join(', ');
      field.dataset.changed='1';sync();field.dispatchEvent(new Event('change',{bubbles:true}));field.focus();
     };out.append(b);
    }
    wrap.hidden=!out.childElementCount;
   }catch{if(valid(n,v)){out.textContent=en?'TMDB unavailable':'TMDB недоступен';wrap.hidden=false}}
  },350);
 };
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();clear()}};
 d.addEventListener('keydown',e=>{if(e.key==='Escape'&&!wrap.hidden){e.preventDefault();e.stopPropagation();clear()}});
 d.addEventListener('focusin',e=>{if(!wrap.hidden&&e.target!==field&&!wrap.contains(e.target))clear()});
 d.addEventListener('pointerdown',e=>{if(e.target!==field&&!wrap.contains(e.target))clear()});
 d.addEventListener('close',clear,{once:true});
}


// Genre translations are static. Build both directions just once.
const genreAliases=(()=>{
 const dict={...uiEnglish,...extraEnglish,...filmGenreEnglish,'Экшен':'Action','Боевик':'Action','Приключения':'Adventure','Ролевые':'RPG','Ролевая игра':'RPG','Стратегия':'Strategy','Шутер':'Shooter','Гонки':'Racing','Симулятор':'Simulation','Ужасы':'Horror','Фантастика':'Science Fiction','Научная фантастика':'Science Fiction','Фэнтези':'Fantasy','Драма':'Drama','Комедия':'Comedy','Триллер':'Thriller','Детектив':'Mystery','Криминал':'Crime','Мелодрама':'Romance','Мультфильм':'Animation','Документальный':'Documentary','Семейный':'Family','Военный':'War','История':'History','Вестерн':'Western'};
 const forward=new Map(),reverse=new Map(),cache=new Map();
 for(const [ru,en] of Object.entries(dict)){
   const key=genreNorm(ru),value=genreNorm(en);
   if(!forward.has(key))forward.set(key,value);
   if(!reverse.has(value))reverse.set(value,[]);
   reverse.get(value).push(key);
 }
 return v=>{
   if(cache.has(v))return cache.get(v);
   const n=genreNorm(v),canonical=forward.get(n)||n,genre=genreCanonical(v);
   const aliases=[...new Set([n,canonical,genreNorm(genre),genreNorm(genreRussian[genre]||v),...(reverse.get(canonical)||[])])];
   if(cache.size>=2048)cache.clear();
   cache.set(v,aliases);
   return aliases;
 };
})();
function genreMatches(v,q){const n=String(q||'').toLowerCase().replace(/ё/g,'е').trim();return !n||genreAliases(v).some(x=>x.includes(n));}
function genreFilter(g,q){return !q||parts(g.genre).some(v=>genreAliases(v).some(x=>genreAliases(q).includes(x)))||parts(g.english?.genre).some(v=>genreAliases(v).some(x=>genreAliases(q).includes(x)));}
// Keep remote translations separate from user-entered metadata.
const enJobs=new Map(),enCache=new Map(),enQueue=[];
let enRunning=0;
const latinText=s=>typeof s==='string'&&!/[\u0400-\u052f]/.test(s)?s.trim():'';
function romanName(s){
 const keys='абвгдеёжзийклмнопрстуфхцчшщъыьэюяіїєґ';
 const vals=['a','b','v','g','d','e','yo','zh','z','i','y','k','l','m','n','o','p','r','s','t','u','f','kh','ts','ch','sh','shch','','y','','e','yu','ya','i','yi','ye','g'];
 return String(s||'').replace(/[а-яёіїєґ]/gi,c=>{const v=vals[keys.indexOf(c.toLowerCase())]||'';return c===c.toUpperCase()?v.charAt(0).toUpperCase()+v.slice(1):v})
}
function enKey(g){
 const type=g.type==='tv'?'tv':'movie';
 return 'xgi-en243:'+type+':'+(Number(g.tmdb_id)||JSON.stringify([g.name,g.year]))
}
function enRead(g){
 const key=enKey(g),v=enCache.get(key);
 if(v&&v.until>Date.now())return v.data;
 if(!v&&g.tmdb_id)try{
  const hit=JSON.parse(localStorage.getItem(key));
  if(hit?.until>Date.now()){enCache.set(key,hit);return hit.data}
 }catch{}
 return null
}
function directorName(g){
 if(siteLanguage!=='en')return g.director||'';
 return latinText(g.english?.director)||latinText(enRead(g)?.director)||romanName(g.director)
}
const ruSummaries=new Map();
function russianSummary(text){return typeof text==='string'&&/[а-яё]/i.test(text)?text.trim():''}
function needsRussian(g){
 return siteLanguage==='ru'&&Number(g.tmdb_id)>0&&!russianSummary(g.overview)&&!ruSummaries.has(enKey(g))
}
async function loadRussianSummary(g){
 const key=enKey(g),id=Number(g.tmdb_id);
 try{
  const data=await tmdb({action:'details',id,type:g.type==='tv'?'tv':'movie',language:'ru-RU'});
  if(+data.id===id)ruSummaries.set(key,russianSummary(data.overview))
 }catch{}
}
function castLabel(a,g){
 if(siteLanguage!=='en')return a.name;
 const translated=g?.english?.cast?.find(x=>actorKey(x)===actorKey(a))?.name;
 return latinText(translated)||latinText(a.english)||romanName(a.name)
}
function filmOverview(g){
 if(siteLanguage!=='en')return russianSummary(g.overview)||ruSummaries.get(enKey(g))||'';
 return latinText(g.english?.overview)||latinText(enRead(g)?.overview)||latinText(g.overview)||''
}
function needsEnglish(g,overview){
 return siteLanguage==='en'&&!!(g.tmdb_id||g.name)&&!enRead(g)&&
 ((overview&&!filmOverview(g))||(!latinText(g.english?.director)&&!latinText(g.director)&&(overview||!!g.director)))
}
async function resolveEnglish(g){
 const type=g.type==='tv'?'tv':'movie';
 let id=Number(g.tmdb_id);
 if(!id){
  const query=String(g.name).replace(/\s+S\d+$/i,'').replace(/\s*\(\d{4}\)\s*$/,'').trim();
  const data=await tmdb({action:'search',query,language:latinText(query)?'en-US':'ru-RU'});
  const hits=(data.results||[]).filter(x=>x.media_type===type&&[x.title,x.name,x.original_title,x.original_name].some(n=>n&&converterNorm(n)===converterNorm(query)));
  const matches=hits.filter(x=>+(x.release_date||x.first_air_date||'').slice(0,4)===+g.year);
  id=Number((matches.length===1?matches[0]:hits.length===1&&!g.year?hits[0]:null)?.id);
  if(!id)return {}
 }
 const data=await tmdb({action:'details',id,type,language:'en-US'});
 if(+data.id!==id)throw Error('TMDB title mismatch');
 const en=englishFilm(data,type);
 return {director:romanName(en.director),overview:latinText(en.overview)}
}
function pumpEnglish(){
 while(enRunning<3&&enQueue.length){
  const {key,g,finish}=enQueue.shift();enRunning++;
  resolveEnglish(g).then(data=>{
   const at=Date.now(),entry={at,until:at+7*86400000,data};
   enCache.set(key,entry);
   if(g.tmdb_id)putDisposableCache(key,JSON.stringify(entry),'xgi-en243:',7*86400000,1200,1400000)
  }).catch(()=>enCache.set(key,{until:Date.now()+30000,data:{}})).finally(()=>{
   enRunning--;enJobs.delete(key);finish();pumpEnglish()
  })
 }
}
function loadEnglish(g,priority=false){
 const key=enKey(g);
 if(enRead(g))return Promise.resolve();
 if(enJobs.has(key)){
  const i=enQueue.findIndex(q=>q.key===key);
  if(priority&&i>0)enQueue.unshift(...enQueue.splice(i,1));
  return enJobs.get(key)
 }
 const job=new Promise(finish=>{enQueue[priority?'unshift':'push']({key,g:{...g},finish})});
 enJobs.set(key,job);pumpEnglish();return job
}
function watchCredits(root,items){
 if(siteLanguage!=='en')return;
 const byId=new Map(items.map(g=>[String(g.id),g]));
 const update=el=>{
  const g=byId.get(el.dataset.id);if(!g||!needsEnglish(g,false))return;
  loadEnglish(g).then(()=>{
   if(!el.isConnected||siteLanguage!=='en')return;
   const credit=el.querySelector('.film-credit'),span=el.querySelector('[data-director-name]');
   if(span)span.textContent=directorName(g);
   const row=librarySearch?.rows.find(r=>r.el===el);
   if(row)row.key=librarySearchKey(g,false);
   if(credit)credit.title=directorName(g)
  })
 };
 const rows=root.querySelectorAll('article.game[data-id],tr[data-id]');
 if(typeof IntersectionObserver==='undefined'){rows.forEach(update);return}
 const obs=new IntersectionObserver(entries=>{for(const x of entries)if(x.isIntersecting){obs.unobserve(x.target);update(x.target)}},{rootMargin:'250px'});
 enObserver=obs;rows.forEach(el=>obs.observe(el))
}


function singleRoleActorKeys(list){const counts=new Map();for(const film of list){for(const key of new Set((film.cast||[]).filter(a=>a&&a.name).map(actorKey)))counts.set(key,(counts.get(key)||0)+1);}return new Set([...counts].filter(([,n])=>n===1).map(([key])=>key));}
function singleActorRows(list){const keys=singleRoleActorKeys(list), rows=[];for(const g of list){const seen=new Set();for(const [i,a] of (g.cast||[]).entries()){const key=actorKey(a);if(!a?.name||!keys.has(key)||seen.has(key))continue;seen.add(key);const en=g.english?.cast?.find(x=>actorKey(x)===key)?.name||a.english||'';rows.push({key,filmId:g.id,film:displayTitle(g),name:siteLanguage==='en'?(latinText(en)||romanName(a.name)):a.name,aliases:[a.name,en],photo:a.photo||'',character:a.character||'',id:Number(a.id)||0,position:i,manual:!!g.castManual,pop:null});}}return rows;}
function actorCleanupCache(){try{const v=JSON.parse(localStorage.getItem('xgi-person-popularity-v1')||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}}
function actorCleanupSuggestion(rows){if(rows.some(r=>r.id&&r.pop==null))return [];const known=rows.filter(r=>r.pop!=null).sort((a,b)=>a.pop-b.pop);if(known.length<8)return [];const low=known[Math.floor((known.length-1)*.25)].pop;return known.filter(r=>r.pop<=low&&r.position>=7&&!r.manual).map(r=>r.key);}
function mountSingleRoleRemoval(c){const count=singleRoleActorKeys(films).size,t=storageText;const bar=document.createElement('div');bar.className='meta-actions';const b=document.createElement('button');b.type='button';b.className='single-role-remove';b.textContent=t('Умная очистка актёров','Smart actor cleanup')+' · '+count;b.disabled=!count;b.onclick=openActorCleanup;bar.append(b);c.prepend(bar);}
function openActorCleanup(){if(peerActive||busy||!cinema||page!=='Актёры'||!writeAllowed()||document.querySelector('.actor-cleanup-dialog[open]'))return;const t=storageText,owner=reportUser,rows=singleActorRows(films),selected=new Set(),cache=actorCleanupCache(),ttl=7*86400000;let loading=false,stop=false,closed=false,failed=0,processed=0,limit=60,applying=false;const attempted=new Set();for(const r of rows){const v=cache[r.id];if(r.id&&v&&Date.now()-v.at<ttl&&Number.isFinite(v.pop)&&v.pop>=0){r.pop=v.pop;r.photo=r.photo||v.photo||'';}}
 const d=document.createElement('dialog');d.className='actor-cleanup-dialog';d.innerHTML=`<div class="cleanup-head"><div><small>TMDB / ${t('КАТАЛОГ','CATALOG')}</small><h2>${t('Умная очистка актёров','Smart actor cleanup')}</h2><p>${t('Все актёры, встречающиеся в одной записи библиотеки. Популярность помогает с выбором, но не определяет талант или будущую известность.','All actors appearing in one library entry. Popularity helps you choose, but does not measure talent or future fame.')}</p></div><button type="button" data-close aria-label="${t('Закрыть','Close')}">×</button></div><div class="cleanup-summary"><div><small>${t('Кандидатов','Candidates')}</small><strong>${rows.length}</strong></div><div><small>${t('Популярность известна','Popularity known')}</small><strong data-known>0</strong></div><div><small>${t('Выбрано','Selected')}</small><strong data-selected>0</strong></div></div><div class="cleanup-tools"><input autocomplete="off" data-query placeholder="${t('Имя, фильм, роль…','Name, title, role…')}"><select data-sort aria-label="${t('Сортировка','Sort')}"><option value="popular">${t('Сначала популярные','Most popular first')}</option><option value="rare">${t('Сначала менее популярные','Least popular first')}</option><option value="name">${t('По имени','By name')}</option></select><select data-filter aria-label="${t('Фильтр','Filter')}"><option value="all">${t('Все актёры','All actors')}</option><option value="selected">${t('Выбранные','Selected')}</option><option value="unknown">${t('Нет данных','No data')}</option><option value="suggested">${t('Кандидаты на очистку','Cleanup suggestions')}</option></select></div><div class="cleanup-progress"><div><span data-status></span><button type="button" data-fetch>${t('Загрузить популярность','Load popularity')}</button></div><progress data-progress max="${Math.max(1,rows.length)}" value="0"></progress></div><div class="cleanup-select"><button type="button" data-suggest>${t('Отметить кандидатов','Select suggestions')}</button><button type="button" data-select-all>${t('Выбрать всех','Select all')} · ${rows.length}</button><button type="button" data-clear>${t('Снять все галочки','Clear all')}</button><small>${t('Подбор: нижняя четверть по популярности и не первые 7 позиций в исходном списке ролей. Актёров без данных и из вручную изменённых составов не отмечаем.','Suggestions: bottom popularity quartile and outside the first 7 cast positions. Missing data and manually edited casts are not auto-selected.')}</small></div><div class="cleanup-list" data-list></div><button type="button" data-more>${t('Показать ещё','Show more')}</button><div class="cleanup-footer"><small>${t('Фильмы, оценки и история сохранятся. Выбранные актёры будут исключены из повторной загрузки состава.','Titles, ratings and history stay intact. Selected actors will be excluded from future cast refreshes.')}</small><button type="button" data-delete>${t('Удалить выбранных','Remove selected')}</button></div>`;
 const q=s=>d.querySelector(s),status=q('[data-status]'),list=q('[data-list]'),fetchBtn=q('[data-fetch]'),deleteBtn=q('[data-delete]');document.body.append(d);
 function counts(){q('[data-known]').textContent=rows.filter(r=>r.pop!=null).length;q('[data-selected]').textContent=selected.size;deleteBtn.disabled=!selected.size||applying;deleteBtn.textContent=t('Удалить выбранных','Remove selected')+' · '+selected.size;q('[data-clear]').disabled=!selected.size||applying;q('[data-select-all]').disabled=selected.size===rows.length||applying;q('[data-suggest]').disabled=loading||applying||!actorCleanupSuggestion(rows).length;}
 function draw(){const suggestions=new Set(actorCleanupSuggestion(rows)),f=q('[data-filter]').value,sort=q('[data-sort]').value,query=q('[data-query]').value.trim();const filtered=rows.filter(r=>personMatches([r.name,...r.aliases,r.film,r.character],query)&&(f==='all'||f==='selected'&&selected.has(r.key)||f==='unknown'&&r.pop==null||f==='suggested'&&suggestions.has(r.key)));filtered.sort((a,b)=>{const name=a.name.localeCompare(b.name,siteLanguage==='en'?'en':'ru');if(sort==='name')return name;if(a.pop==null||b.pop==null)return (a.pop==null?1:0)-(b.pop==null?1:0)||name;return (sort==='rare'?a.pop-b.pop:b.pop-a.pop)||name;});list.innerHTML=filtered.slice(0,limit).map(r=>`<label class="cleanup-person${selected.has(r.key)?' is-selected':''}"><input type="checkbox" data-key="${esc(r.key)}" ${selected.has(r.key)?'checked':''} ${applying?'disabled':''}><span class="cleanup-photo"><span>${esc(r.name.split(/\s+/).slice(0,2).map(x=>x[0]).join(''))}</span>${r.photo?`<img src="${esc(r.photo)}" alt="" loading="lazy" decoding="async">`:''}</span><span class="cleanup-info"><strong>${esc(r.name)}</strong><small>${esc(r.film)}</small>${r.character?`<small>${esc(r.character)}</small>`:''}${suggestions.has(r.key)?`<small class="cleanup-candidate">${t('Кандидат','Suggestion')}</small>`:''}</span><span class="cleanup-pop"><small>${t('Популярность','Popularity')}</small><strong>${r.pop==null?'—':r.pop.toFixed(2)}</strong></span></label>`).join('')||`<p class="cleanup-empty">${t('Нет совпадений','No matches')}</p>`;for(const img of list.querySelectorAll('img'))img.onerror=()=>img.remove();q('[data-more]').hidden=filtered.length<=limit;counts();}
 function updateProgress(){const known=rows.filter(r=>r.pop!=null).length;q('[data-progress]').value=known;fetchBtn.textContent=loading?t('Приостановить','Pause'):t('Загрузить / продолжить','Load / resume');fetchBtn.disabled=applying||(!loading&&!rows.some(r=>r.id&&r.pop==null));status.textContent=loading?`${t('Загрузка TMDB','Loading TMDB')} · ${processed} / ${rows.filter(r=>r.id).length} · ${t('Ошибки','Errors')}: ${failed}`:`${t('Данные TMDB','TMDB data')}: ${known} / ${rows.length}${failed?' · '+t('Ошибки','Errors')+': '+failed:''} · ${t('Без AI-запросов','No AI requests')}`;counts();}
 async function load(){if(loading){stop=true;fetchBtn.disabled=true;return;}if(applying||closed)return;loading=true;stop=false;failed=0;processed=rows.filter(r=>r.pop!=null).length;let streak=0;attempted.clear();updateProgress();const todo=rows.filter(r=>r.id&&r.pop==null);try{for(let i=0;i<todo.length&&!stop&&!closed&&owner===reportUser;i+=3){const batch=todo.slice(i,i+3);const results=await Promise.all(batch.map(async r=>{try{const v=await tmdb({action:'person_details',id:r.id,language:'en-US'});if(Number(v.id)!==r.id||typeof v.popularity!=='number'||!Number.isFinite(v.popularity)||v.popularity<0)throw Error('Invalid TMDB response');const photo=typeof v.profile_path==='string'&&v.profile_path.startsWith('/')?'https://image.tmdb.org/t/p/w185'+v.profile_path:'';cache[r.id]={pop:v.popularity,at:Date.now(),photo};r.pop=v.popularity;r.photo=r.photo||photo;return true;}catch{return false;}}));processed+=batch.length;failed+=results.filter(x=>!x).length;streak=results.every(x=>!x)?streak+1:0;try{localStorage.setItem('xgi-person-popularity-v1',JSON.stringify(cache));}catch{}if(closed)break;updateProgress();if(streak>=2){stop=true;break;}if(i+3<todo.length&&!stop)await new Promise(r=>setTimeout(r,550));}}finally{loading=false;if(!closed){draw();updateProgress();if(streak>=2)status.textContent+=' · '+t('TMDB не отвечает. Продолжи позже.','TMDB unavailable. Resume later.');}}}
 q('[data-close]').onclick=()=>{if(!applying)d.close()};d.addEventListener('cancel',e=>{if(applying)e.preventDefault()});d.addEventListener('close',()=>{closed=true;stop=true;d.remove()});for(const s of ['[data-query]','[data-sort]','[data-filter]'])q(s).addEventListener(s==='[data-query]'?'input':'change',()=>{limit=60;draw()});q('[data-more]').onclick=()=>{limit+=60;draw()};list.onchange=e=>{const b=e.target.closest('[data-key]');if(!b||applying)return;if(b.checked)selected.add(b.dataset.key);else selected.delete(b.dataset.key);b.closest('label').classList.toggle('is-selected',b.checked);if(q('[data-filter]').value==='selected')draw();else counts()};q('[data-clear]').onclick=()=>{selected.clear();draw()};q('[data-select-all]').onclick=()=>{if(applying)return;for(const r of rows)selected.add(r.key);draw()};q('[data-suggest]').onclick=()=>{for(const k of actorCleanupSuggestion(rows))selected.add(k);draw()};fetchBtn.onclick=load;
 deleteBtn.onclick=async()=>{if(applying||busy||peerActive||owner!==reportUser||!writeAllowed()||!cinema||page!=='Актёры')return;const current=singleRoleActorKeys(films),valid=new Set(rows.filter(r=>selected.has(r.key)&&current.has(r.key)&&films.some(g=>g.id===r.filmId&&(g.cast||[]).some(a=>actorKey(a)===r.key))).map(r=>r.key));if(!valid.size||valid.size!==selected.size){status.textContent=t('Библиотека изменилась. Открой окно заново.','Library changed. Reopen this dialog.');return;}if(!confirm(t(`Удалить выбранных актёров (${valid.size})? Фильмы и оценки останутся.`,`Remove ${valid.size} selected actors? Titles and ratings remain.`)))return;applying=true;stop=true;counts();films=films.map(g=>{const excluded=new Set((g.cast||[]).filter(a=>valid.has(actorKey(a))).map(actorKey));if(!excluded.size)return g;return {...g,cast:(g.cast||[]).filter(a=>!excluded.has(actorKey(a))),castManual:true,castExcluded:[...new Set([...(g.castExcluded||[]),...excluded])],...(g.english?{english:{...g.english,cast:(g.english.cast||[]).filter(a=>!excluded.has(actorKey(a)))}}:{})};});const ok=await save();applying=false;if(d.open){if(ok)d.close();else{status.textContent=t('Не сохранено. Проверь библиотеку и открой окно заново.','Not saved. Check your library and reopen this dialog.');deleteBtn.disabled=true;}}};
 draw();updateProgress();d.showModal();if(rows.some(r=>r.id&&r.pop==null))load();}

function personMatches(names,q){const needle=personNorm(q);return !needle||names.some(n=>personNorm(n).includes(needle));}
async function searchPeople(query,en){const languages=en?['en-US','ru-RU']:['ru-RU','en-US'];const results=await Promise.allSettled(languages.map(language=>tmdb({action:'person_search',query,language})));const ok=results.filter(x=>x.status==='fulfilled');if(!ok.length)throw results[0].reason;const map=new Map();for(const r of ok)for(const x of r.value.results||[]){if(!map.has(x.id))map.set(x.id,x);}return {results:[...map.values()]};}

function actorListPhoto(list,name){const a=list.flatMap(g=>g.cast||[]).find(x=>x.name===name&&x.photo);return a?`<img src="${esc(a.photo)}" alt="" loading="lazy">`:'<span class="actor-list-placeholder">◉</span>';}

function normalizeFilmGenres(v){const groups=[[/^(нф|научная фантастика|фантастика) и ф[эе]нтези$|^sci-fi & fantasy$/i,['Научная фантастика','Фэнтези']],[/^(боевик|боевики|экшен) и приключения$|^action & adventure$/i,['Боевик','Приключения']],[/^(война|военный) и политика$|^war & politics$/i,['Военный','Политика']]];return [...new Set(parts(v).flatMap(x=>groups.find(([r])=>r.test(x))?.[1]||[x]).map(genreCanonical))].join(', ')}


function openActorFilmography(actor,draft){
 const en=siteLanguage==='en', key=actorKey(actor), rows=films.filter(g=>(g.cast||[]).some(a=>actorKey(a)===key));
 const name=castLabel(actor,draft);
 const d=document.createElement('dialog');d.className='actor-filmography';
 const rated=rows.filter(g=>mediaScore(g)>0);const avg=rated.length?mediaFmt(rated.reduce((n,g)=>n+filmAggregateScore(g),0)/rated.length):'—';
 d.innerHTML=`<div class="modalhead"><h2>${esc(name)}</h2><button type="button" data-dismiss aria-label="${en?'Close':'Закрыть'}">✕</button></div><div class="actor-filmography-summary">${actor.photo?`<img src="${esc(actor.photo)}" alt="">`:''}<div><p>${en?'Titles in library':'Произведений в библиотеке'}: ${rows.length}</p><p>${en?'Average rating':'Средний индекс'}: ${avg}</p></div></div><div class="tablewrap"><table class="library-table"><thead><tr><th><button data-order="name">${en?'Title':'Название'}</button></th><th><button data-order="year">${en?'Year':'Год'}</button></th><th><button data-order="score">${en?'Rating':'Индекс'}</button></th></tr></thead><tbody></tbody></table></div>`;
 let order='score', dir=-1;const draw=()=>{const val=g=>order==='name'?displayTitle(g):order==='year'?Number(g.year)||0:mediaScore(g);d.querySelector('tbody').innerHTML=[...rows].sort((a,b)=>dir*(order==='name'?String(val(a)).localeCompare(String(val(b))):order==='score'?-compareMediaRank(a,b):val(a)-val(b))).map(g=>`<tr><td>${esc(displayTitle(g))}</td><td>${esc(g.year)}</td><td class="rating" style="${indexStyle(visibleMediaScore(g),g.kind==='film'&&filmDetailed(g)?100:10)}">${filmDisplay(g)}</td></tr>`).join('')||`<tr><td colspan="3">${en?'No titles':'Нет произведений'}</td></tr>`;};
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-dismiss'))d.close();else if(b.dataset.order){if(order===b.dataset.order)dir=-dir;else{order=b.dataset.order;dir=order==='name'?1:-1;}draw();}else if(b.dataset.film){editMedia(b.dataset.film);}};
 d.addEventListener('close',()=>d.remove(),{once:true});document.body.append(d);draw();d.showModal();
}

function peerMax(p){const rows=(p.library||[]).filter(g=>g.kind!=='film');return rows.length?rows.some(g=>g.kind==='maxgame'):/^(максим|maxim|max)$/i.test(p.name);}
function chooseRatingSystem(change=false){if(peerActive||busy||(!change&&ratingChoice)||!ratingReady||(!change&&cinema)||document.querySelector('[data-rating-choice]'))return;const en=siteLanguage==='en';const d=document.createElement('dialog');d.dataset.ratingChoice='';d.innerHTML=`<div class="modalhead"><h2>${en?'Choose your game rating system':'Выберите систему оценки игр'}</h2><button data-close>×</button></div><div class="rating-options"><section class="stat"><h2>${en?'Overall rating':'Общая оценка'}</h2><p>${en?'One slider from 0 to 10 in steps of 0.1. Replays do not affect the score. Zero means unrated.':'Один ползунок от 0 до 10 с шагом 0,1. Прохождения не влияют на балл. Ноль означает, что оценки пока нет.'}</p><strong>8.7 / 10</strong><button class="primary" data-system="simple">${en?'Choose overall rating':'Выбрать общую оценку'}</button></section><section class="stat"><h2>${en?'100-point rating':'100-балльный рейтинг'}</h2><p>${en?'Gameplay, audio, visuals, story: 1–10, unique honorary crowns. Endgame ×1–1.3, impression ×1–1.5. Square-root correction (0.50). Replays affect rank only.':'Геймплей, звук, визуал, сюжет: 1–10, уникальные почётные короны. Эндгейм ×1–1,3, впечатление ×1–1,5. Степенная коррекция 0,50. Прохождения влияют только на место.'}</p><p>8 + 8 + 8 + 8 → 100 × √(32 × 1.2 × 1.3 / 78)</p><strong>80</strong><p>${en?'Whole numbers; 0–100 scale.':'Целые баллы; шкала 0–100.'}</p><button class="primary" data-system="mine">${en?'Choose 100-point':'Выбрать 100-балльную'}</button></section><section class="stat"><h2>${en?'Weighted 10-point index':'Взвешенная шкала до 10'}</h2><p>${en?'Gameplay, music, style, plot, endgame and subjective impression: 0–10. Subjective score carries half the weight. Replays add 0.01; total capped at 10.':'Геймплей, музыка, стиль, сюжет, эндгейм и субъективная оценка: 0–10. Субъективная оценка имеет половину веса. Прохождения +0,01; потолок 10.'}</p><p>(8 + 9) × 0.55 + 0.01</p><strong>9.4</strong><p>${en?'One decimal place; no crowns.':'Один знак после запятой; без корон.'}</p><button class="primary" data-system="max">${en?'Choose weighted':'Выбрать взвешенную'}</button></section></div><p data-status role="status"></p>`;document.body.append(d);d.querySelector('[data-close]').onclick=()=>d.close();d.addEventListener('close',()=>d.remove());d.querySelectorAll('[data-system]').forEach(b=>b.onclick=async()=>{d.querySelectorAll('button').forEach(x=>x.disabled=true);const choice=b.dataset.system;await switchGameRating(choice,d,change);});d.showModal();}

function displayDate(value){const iso=filmDateInput(value);if(!iso)return value?String(value):'—';const [y,m,d]=iso.split('-');const months=siteLanguage==='en'?['January','February','March','April','May','June','July','August','September','October','November','December']:['Января','Февраля','Марта','Апреля','Мая','Июня','Июля','Августа','Сентября','Октября','Ноября','Декабря'];return `${d} ${months[+m-1]} ${y}`;}
const mobileToggle=$('mobile-toggle');function mobileMenu(open){$('workspace').classList.toggle('mobile-open',open);mobileToggle.setAttribute('aria-expanded',String(open));}mobileToggle.onclick=()=>mobileMenu(!$('workspace').classList.contains('mobile-open'));$('sidebar').addEventListener('click',e=>{if(e.target.closest('nav button,.section-switch button,.peer-tabs button'))mobileMenu(false);});
function mountMobileTransfer(){if(page!=='Настройки'||peerActive||!reportUser||$('mobile-transfer'))return;const panel=document.createElement('section');panel.id='mobile-transfer';panel.className='stat';panel.innerHTML='<h3>JSON</h3><div class="meta-actions"><button onclick="exportData()">↓ Экспорт JSON</button><button onclick="document.getElementById(\'import\').click()">↑ Импорт JSON</button></div>';$('content').append(panel);}
new MutationObserver(()=>mountMobileTransfer()).observe($('content'),{childList:true});

function renderWeightedStats(c,list){const en=siteLanguage==='en',t=(r,e)=>en?e:r,rated=list.filter(g=>peerScore(g,true)>0),avg=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:0,top=[...rated].sort((a,b)=>peerScore(b,true)-peerScore(a,true))[0],most=[...list].sort((a,b)=>(+b.runs||0)-(+a.runs||0))[0];c.innerHTML=`<div class="stats-extra">${[[t('Игры','Games'),list.length],[t('Оценено','Rated'),rated.length],[t('Средний рейтинг','Average rating'),avg(rated.map(g=>peerScore(g,true))).toFixed(1)],[t('Прохождения','Playthroughs'),list.reduce((s,g)=>s+(+g.runs||0),0)],[t('Лидер рейтинга','Top rated'),top?esc(top.name)+' · '+peerScore(top,true).toFixed(1):'—'],[t('Самая перепроходимая','Most replayed'),most?esc(most.name)+' · '+(+most.runs||0):'—']].map(([n,v])=>`<div class="stat"><small>${n}</small><h3>${v}</h3></div>`).join('')}<div class="stat"><h3>${t('Средние оценки','Average criteria')}</h3>${maxKeys.map((k,i)=>{let v=avg(rated.map(g=>maxValues(g)[i]).filter(Boolean));return `<p>${en?['Gameplay','Music','Style','Plot','Endgame','Subjective'][i]:maxLabels[i]} · ${v.toFixed(1)}</p><div class="bar"><i style="width:${v*10}%"></i></div>`}).join('')}</div><div class="stat"><h3>${t('Распределение рейтинга','Rating distribution')}</h3>${[0,2,4,6,8].map(n=>{let count=rated.filter(g=>{let v=peerScore(g,true);return v>=n&&(n===8?v<=10:v<n+2)}).length;return `<p>${n}–${n+2} · ${count}</p><div class="bar"><i style="width:${count/(rated.length||1)*100}%"></i></div>`}).join('')}</div></div>`;appendExtraStats(c,list)}


// Tier display is independent of the underlying rating and rank.
function gameTier(n,movie=cinema){const tiers=movie?filmTiers:gameTiers;return !Number.isFinite(n)||n<=0?tiers[6]:tiers.slice(0,6).find(t=>Math.round(n)>=t.min)||tiers[5]}
function tierBadge(n){const t=gameTier(n),name=siteLanguage==='en'?t.en:t.ru;return `<span class="tier-score" tabindex="0" aria-label="${esc(fmt(n)+' — '+name)}" data-tip="${esc(name)}" style="--tier-color:${t.color}">${fmt(n)}</span>`}
function groupTierCards(c,a,score=g=>g.rating){const grid=c.querySelector('.cards');if(!grid)return;const byId=new Map(a.map(g=>[String(g.id),g]));const sections=new Map();for(const el of [...grid.children]){const g=byId.get(el.dataset.id);if(!g)continue;const t=gameTier(score(g));if(!sections.has(t.key))sections.set(t.key,[]);sections.get(t.key).push(el)}const wrap=document.createElement('div');wrap.className='tier-list';for(const t of gameTiers){const items=sections.get(t.key);if(!items?.length)continue;const section=document.createElement('section');section.className='tier-section';section.style.setProperty('--tier-color',t.color);const h=document.createElement('h2');h.textContent=(siteLanguage==='en'?t.en:t.ru)+' · '+items.length;const row=document.createElement('div');row.className='cards';row.append(...items);section.append(h,row);wrap.append(section)}grid.replaceWith(wrap)}
function mountTierTools(){const visible=cinema?filmViewDetailed()&&['Библиотека','Фильмы','Сериалы'].includes(page):!maxMode&&page==='Библиотека';const filter=$('tier-filter'),button=$('tier-view');filter.hidden=button.hidden=!visible;if(!visible)return;const en=siteLanguage==='en';const labels=[['',en?'All tiers':'Все ранги'],...gameTiers.map(t=>[t.key,(en?t.en:t.ru)])];const signature=JSON.stringify(labels);if(filter.dataset.labels!==signature){filter.replaceChildren(...labels.map(([v,n])=>new Option(n,v)));filter.dataset.labels=signature;}filter.value=tierFilter;button.setAttribute('aria-pressed',String(tierView));const text=en?'Tier List':'По рангам';if(button.textContent!==text)button.textContent=text;}
$('tier-filter').onchange=e=>{tierFilter=e.target.value;render()};$('tier-view').onclick=()=>{if($('sort').value==='addedAt:desc')$('sort').value='adjusted';tierView=!tierView;cards=true;render()};new MutationObserver(mountTierTools).observe($('content'),{childList:true});mountTierTools();

function mountRatingSwitch(){if(page!=='Настройки'||peerActive||!reportUser||!ratingReady||$('rating-switch'))return;const en=siteLanguage==='en',p=document.createElement('section');p.id='rating-switch';p.className='stat';p.innerHTML=`<h3>${en?'Game rating system':'Система оценивания игр'}</h3><p>${simpleGames()?(en?'Overall rating · 10 points':'Общая оценка · 10 баллов'):maxMode?(en?'Weighted 10-point rating':'Взвешенная шкала до 10'):(en?'100-point rating · square-root correction (0.50)':'100-балльный рейтинг · коррекция 0,50')}</p><p>${en?'Existing scores are shown on your chosen scale. Original criteria are retained until you rerate a game.':'Старые оценки показываются в выбранной шкале. Исходные критерии сохраняются до переоценки игры.'}</p><div class="meta-actions"><button data-backup>${en?'Download backup':'Скачать резервную копию'}</button><button data-switch>${en?'Change rating system':'Сменить систему оценивания'}</button></div>`;p.querySelector('[data-backup]').onclick=exportData;p.querySelector('[data-switch]').onclick=()=>chooseRatingSystem(true);$('content').prepend(p);}
// Project an existing score onto the selected scale without writing a conversion
// to the shared library. Only an explicit rerating replaces the native criteria.
function gameScaleOf(g){return isSimpleGame(g)?'simple':g.kind==='maxgame'?'max':'mine'}
function gameScoreFields(){return [...new Set([...cats,...maxKeys,'kind','type','rating','adjusted','historical'])]}
function nativeGame(g){
 if(!g._scoreView||g.kind==='film')return g;
 const original={...g};
 for(const key of gameScoreFields())delete original[key];
 delete original._scoreView;
 for(const key of gameScoreFields())if(Object.hasOwn(g._scoreView,key))original[key]=g._scoreView[key];
 return original;
}
function viewGame(record,scale){
 const g=nativeGame(record);
 if(!scale||gameScaleOf(g)===scale)return g;
 const score=converterRating(g,false,g.kind==='maxgame').normal, v={...g,_scoreView:{}};
 for(const k of gameScoreFields())if(Object.hasOwn(g,k)){v._scoreView[k]=g[k];delete v[k]}
 v.kind=scale==='mine'?'game':'maxgame';
 if(scale==='simple')v.type='simple';
 v.rating=scale==='mine'?score:Math.round(score)/10;
 v.adjusted=scale==='mine'?score*score/100:v.rating;
 return v;
}
function applyGameScale(choice){
 games=games.map(g=>viewGame(g,choice));
 ratingChoice=choice;maxMode=choice!=='mine';
 if(!maxMode)recalcClassic(games);
 crossPeer=null;comparisonStates.clear();catalogViews.clear();
}
function gameScaleName(k){return k==='simple'?storageText('Общая оценка · 10 баллов','Overall rating · 10 points'):k==='max'?storageText('Взвешенная шкала до 10','Weighted 10-point rating'):storageText('100-балльный рейтинг','100-point rating')}
async function switchGameRating(choice,d,change){
 const t=storageText,status=d.querySelector('[data-status]'),owner=reportUser,epoch=peerSessionEpoch;
 const enable=()=>d.querySelectorAll('button').forEach(x=>x.disabled=false);
 if(busy||!writeAllowed()){status.textContent=t('Обновите библиотеку и повторите попытку.','Reload your library and try again.');enable();return}
 if(choice===ratingChoice){d.close();return}
 const prevent=e=>e.preventDefault();
 d.addEventListener('cancel',prevent);
 busy=true;setBusy(true);
 status.textContent=t('Сохраняем…','Saving…');
 try{
   const result=await db.auth.updateUser({data:{game_rating_system:choice,game_rating_view:choice}});
   if(result.error)throw result.error;
   if(owner!==reportUser||epoch!==peerSessionEpoch){d.close();return}
   const user=result.data?.user;
   if(user?.id!==owner||user.user_metadata?.game_rating_view!==choice||user.user_metadata?.game_rating_system!==choice)
     throw Error(t('Сервер не подтвердил выбор.','Server did not confirm your choice.'));
   applyGameScale(choice);d.close();
   renderSectionNav(cinema);render();
   if(change){
     organizeAfterSwitch();
     notice(t('Сохранено — ','Saved — ')+gameScaleName(choice));
   }
 }catch(e){
   status.textContent=t('Не удалось сменить шкалу. ','Could not change rating system. ')+(e.message||String(e));
   status.scrollIntoView({block:'nearest'});
 }finally{
   busy=false;setBusy(false);enable();d.removeEventListener('cancel',prevent);
 }
}
function organizeAfterSwitch(){
 requestAnimationFrame(()=>{
   if(page!=='Настройки')return;
   mountEnglishSync();mountAIClassification();organizeSettings();
   const section=$('rating-switch')?.closest('details');
   if(section){section.open=true;section.scrollIntoView({block:'nearest'})}
 });
}


let filmChosen=false,filmChoice='simple';
const filmKeys=['filmStory','filmAudio','filmVisual'];
function filmDetailed(g){return g?.filmSystem==='detailed'}
function filmHasCriteria(g){return filmKeys.some(k=>Number(g[k])>0)}
function filmBase(g){if(g.notWatched===true||g.notWatched==='true')return 0;const legacy=Math.max(0,Math.min(10,Number(String(g.rating??0).replace(',','.'))||0));if(!filmDetailed(g))return legacy;const a=filmKeys.map(k=>Math.max(0,Math.min(10,Number(g[k])||0))).filter(Boolean);if(!a.length)return legacy*10;const i=Math.max(1,Math.min(2,Number(g.filmImpression)||2));return a.reduce((x,y)=>x+y,0)/a.length*i*5;}
function filmTierScore(g){return filmBase(g)*(filmDetailed(g)?1:10)}
function filmViewDetailed(){return peerActive?films.some(filmDetailed):filmChoice==='detailed'}
function filmDisplay(g){return visibleMediaScore(g).toFixed(filmDetailed(g)?0:1)}
function filmAggregateScore(g){if(g.kind!=='film')return visibleMediaScore(g);return filmBase(g)/(filmDetailed(g)?10:1)*(filmViewDetailed()?10:1)}
function filmEditor(g){const en=siteLanguage==='en',labels=en?['Story','Audio','Visuals']:['Сюжет','Аудио','Визуал'];const crown=k=>`<label class="film-crown"><input type="checkbox" name="crown_${k}" ${(g.filmCrowns||[]).includes(k)?'checked':''}> 👑 ${en?'Crown (no score bonus)':'Корона (без бонуса)'}</label>`;return `${!filmHasCriteria(g)&&Number(g.rating)>0?`<p class="wide muted">${en?'Previous rating retained until criteria are entered':'Прежняя оценка сохраняется до выставления критериев'}: ${Number(g.rating).toFixed(1)}/10</p>`:''}${filmKeys.map((k,i)=>mediaSlider(k,labels[i],(g.filmCrowns||[]).includes(k)?11:g[k],1)).join('')}${filmImpressionButtons(g)}`}
function filmImpressionMultiplier(level){return level===0?0:1+(Math.min(6,level)-1)/5;}
function filmImpressionButtons(g){const en=siteLanguage==='en',v=(g.filmCrowns||[]).includes('filmImpression')?7:Number(g.filmImpression)?Math.max(1,Math.min(6,Math.round((Number(g.filmImpression)-1)*5)+1)):0;return `<div class="score wide"><div class="scorehead"><label for="film-impression-level">${en?'Overall impression':'Общее впечатление'}</label><output id="film-impression-value"></output></div><input id="film-impression-level" name="filmImpressionLevel" type="hidden" value="${v}"><div class="tierbuttons film-impression-buttons">${['E','D','C','B','A','S','👑'].map((t,i)=>`<button type="button" data-film-level="${i+1}" onclick="chooseFilmImpression(this)">${t}</button>`).join('')}</div><div class="scoredesc" id="film-impression-desc"></div></div>`;}
function updateFilmImpressionButtons(f){const el=f.elements.filmImpressionLevel;if(!el)return;const v=Number(el.value),en=siteLanguage==='en',m=filmImpressionMultiplier(v);for(const b of f.querySelectorAll('[data-film-level]')){const active=+b.dataset.filmLevel===v;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active));b.disabled=!!f.elements.notWatched?.checked||peerActive;}const out=f.querySelector('#film-impression-value');out.textContent=v?`${['','E','D','C','B','A','S','👑'][v]} · ×${m.toFixed(1)}`:'—';out.classList.toggle('gold',v===7);f.querySelector('#film-impression-desc').textContent=(en?['Not rated (neutral)','Off-putting','Disappointing','Neutral','Enjoyable','Excellent','Unforgettable','Unforgettable — crown']:['Не оценено (нейтрально)','Отталкивающее','Разочаровывающее','Нейтральное','Приятное','Великолепное','Незабываемое','Незабываемое — корона'])[v];}

function mountFilmRatingSwitch(){if(page!=='Настройки'||peerActive||!reportUser||!ratingReady||$('film-rating-switch'))return;const en=siteLanguage==='en',p=document.createElement('section');p.id='film-rating-switch';p.className='stat';p.innerHTML=`<h3>${en?'Movie rating system':'Система оценивания кино'}</h3><p>${en?'Choose direct 0–10 or Story, Audio, Visuals × Impression (0–100). Existing movies and ratings are retained.':'Выберите прямую оценку 0–10 или сюжет, аудио, визуал × впечатление (0–100). Фильмы и прежние оценки сохраняются.'}</p><select><option value="simple">${en?'Direct 10-point rating':'Прямая оценка до 10'}</option><option value="detailed">${en?'Detailed 100-point rating':'Подробная оценка до 100'}</option></select><button type="button">${en?'Apply':'Применить'}</button><p role="status"></p>`;const sel=p.querySelector('select');sel.value=filmChoice;p.querySelector('button').onclick=async()=>{if(busy||!writeAllowed()||(filmChosen&&sel.value===filmChoice))return;const choice=sel.value;busy=true;setBusy(true);try{const {error}=await db.auth.updateUser({data:{film_rating_system:choice}});if(error)throw error;filmChosen=true;filmChoice=choice;notice('');render()}catch(e){p.querySelector('[role=status]').textContent=uiError(e)}finally{busy=false;setBusy(false)}};$('content').prepend(p)}

const genreDescriptions = {"Action": ["Динамичные столкновения и реакция", "Fast-paced action and reflexes"], "Adventure": ["Приключения, путешествия и открытия", "Adventures, journeys and discoveries"], "Animation": ["Произведение создано средствами анимации", "Animated storytelling"], "Comedy": ["Юмор и комические ситуации", "Humor and comic situations"], "Crime": ["Преступления и криминальная среда", "Crime and the criminal world"], "Documentary": ["Документальное исследование реальных событий", "Nonfiction exploration of real events"], "Drama": ["Конфликты, переживания и отношения персонажей", "Character conflicts, emotions and relationships"], "Family": ["Произведения для совместного семейного просмотра", "Suitable for family viewing"], "Fantasy": ["Магия и вымышленные миры", "Magic and imaginary worlds"], "History": ["Исторические эпохи и события", "Historical periods and events"], "Horror": ["Страх, тревога и пугающие события", "Fear, dread and frightening events"], "Music": ["Музыка как центральная тема", "Music as a central theme"], "Mystery": ["Тайны, загадки и расследования", "Secrets, puzzles and investigations"], "Romance": ["Любовные отношения в центре сюжета", "Romantic relationships at the center"], "Science Fiction": ["Наука, технологии и возможное будущее", "Science, technology and speculative futures"], "TV Movie": ["Фильм, созданный для телевидения", "Film produced for television"], "Thriller": ["Напряжение, опасность и ожидание развязки", "Suspense, danger and anticipation"], "War": ["Военные конфликты и их последствия", "War and its consequences"], "Western": ["Истории о Диком Западе и пограничных землях", "Stories of the frontier and Old West"], "Kids": ["Контент для детской аудитории", "Content aimed at children"], "News": ["Новостные события и репортажи", "News and reporting"], "Reality": ["Реальные участники в заданных обстоятельствах", "Real participants in structured situations"], "Soap": ["Продолжительные истории о личных отношениях", "Serialized interpersonal melodrama"], "Talk": ["Беседы и интервью", "Conversations and interviews"], "Politics": ["Власть и политические конфликты", "Power and political conflicts"], "Biography": ["Жизнь реального человека", "Life of a real person"], "Sport": ["Спортивные соревнования и спортсмены", "Sports and athletes"], "Disaster": ["Катастрофы и борьба с их последствиями", "Disasters and their aftermath"], "Spy": ["Шпионаж и разведка", "Espionage and intelligence"], "Superhero": ["Герои со сверхспособностями", "Superpowered heroes"], "Space": ["Космос и космические путешествия", "Space and space travel"], "Based on a True Story": ["Сюжет основан на реальных событиях", "Story based on real events"], "RPG": ["Развитие персонажа, навыков и ролей", "Character progression, skills and roles"], "Shooter": ["Стрельба как основная механика", "Shooting as a core mechanic"], "Strategy": ["Планирование и управление ресурсами", "Planning and resource management"], "Simulation": ["Моделирование процессов или деятельности", "Simulation of activities or systems"], "Racing": ["Соревнования на скорость", "Speed-based competition"], "Sports": ["Игровое воспроизведение спорта", "Playable sports competition"], "Puzzle": ["Решение логических задач", "Solving logical puzzles"], "Platformer": ["Прыжки и преодоление препятствий", "Jumping and navigating obstacles"], "Fighting": ["Поединки между бойцами", "Combat between fighters"], "Survival": ["Выживание при ограниченных ресурсах", "Surviving with limited resources"], "Stealth": ["Скрытное прохождение и избегание обнаружения", "Sneaking and avoiding detection"], "Rhythm": ["Действия в ритм музыки", "Actions synchronized to music"], "Visual Novel": ["Интерактивное текстовое повествование", "Interactive text-driven storytelling"], "Arcade": ["Простые правила и динамичные игровые сессии", "Simple rules and fast play sessions"], "Sandbox": ["Свобода действий и самостоятельные цели", "Freedom to act and set goals"], "JRPG": ["Ролевая игра в японской традиции", "Japanese-style role-playing game"], "CRPG": ["Компьютерная ролевая игра с системами характеристик", "Computer RPG with character systems"], "FPS": ["Шутер от первого лица", "First-person shooter"], "TPS": ["Шутер от третьего лица", "Third-person shooter"], "RTS": ["Стратегия в реальном времени", "Real-time strategy"], "4X": ["Исследование, расширение, эксплуатация и завоевание", "Explore, expand, exploit and exterminate"], "MMORPG": ["Массовая многопользовательская ролевая игра", "Massively multiplayer online RPG"], "MOBA": ["Командные сражения героев на арене", "Team-based hero battles in an arena"], "Roguelike": ["Случайные забеги с потерей прогресса при гибели", "Randomized runs with permadeath"], "Roguelite": ["Повторные забеги с постоянным прогрессом между ними", "Repeated runs with persistent progression"], "Soulslike": ["Требовательные бои и изучение атак противников", "Demanding combat and enemy pattern learning"], "Metroidvania": ["Связанный мир с доступом через новые способности", "Interconnected world unlocked by abilities"], "Story Rich": ["Развитый сюжет и персонажи", "Rich narrative and characters"], "Open World": ["Свободное исследование большого мира", "Free exploration of a large world"], "Linear": ["Последовательное прохождение заданного пути", "Progress along a defined path"], "Nonlinear": ["Несколько путей прохождения", "Multiple paths through the game"], "Co-op": ["Совместное прохождение", "Cooperative play"], "Online Co-op": ["Совместная игра через интернет", "Online cooperative play"], "Local Co-op": ["Совместная игра на одном устройстве или локально", "Local cooperative play"], "PvP": ["Сражения между игроками", "Player versus player"], "PvE": ["Сражения с игровым окружением", "Player versus environment"], "DLC": ["Дополнительный загружаемый контент", "Downloadable additional content"], "Turn-Based RPG": ["Ролевые бои по очереди", "Turn-based role-playing combat"], "Action RPG": ["Ролевое развитие и бои в реальном времени", "Role-playing progression and real-time combat"], "Party-Based RPG": ["Управление группой героев", "Control of a party of heroes"], "Tactical RPG": ["Ролевое развитие и тактические сражения", "Role-playing progression and tactical battles"], "Action-Adventure": ["Экшен с исследованием и приключениями", "Action combined with exploration and adventure"], "Tactical Shooter": ["Стрельба с упором на тактику", "Shooting focused on tactics"], "Extraction Shooter": ["Рейды с добычей и эвакуацией", "Loot raids with extraction"], "Battle Royale": ["Сражение до последнего выжившего", "Last-player-standing competition"], "Hero Shooter": ["Шутер с героями и уникальными способностями", "Shooter with distinct hero abilities"], "Looter Shooter": ["Стрельба и сбор экипировки", "Shooting and gear collection"], "Turn-Based Strategy": ["Стратегические действия по очереди", "Strategic actions in turns"], "Grand Strategy": ["Управление государствами и глобальными процессами", "Managing nations and global systems"], "Tower Defense": ["Защита маршрутов от волн врагов", "Defending routes against enemy waves"], "City Builder": ["Строительство и развитие города", "Building and developing cities"], "Management": ["Управление организацией и ресурсами", "Managing organizations and resources"], "Life Simulation": ["Моделирование повседневной жизни", "Simulation of everyday life"], "Immersive Sim": ["Взаимодействующие системы и свобода решений", "Interacting systems and emergent solutions"], "Survival Horror": ["Ужасы с ограниченными ресурсами", "Horror with scarce resources"], "Psychological Horror": ["Страх через психологическое напряжение", "Fear through psychological tension"], "Walking Simulator": ["Исследование и повествование с минимумом боёв", "Exploration and narrative with minimal combat"], "Point-and-Click": ["Квест с выбором объектов и решением загадок", "Adventure using object interaction and puzzles"], "Interactive Movie": ["Кинематографическое повествование с выбором", "Cinematic storytelling with choices"], "Kart Racing": ["Аркадные гонки на картах", "Arcade kart racing"], "Sim Racing": ["Реалистичная симуляция автогонок", "Realistic racing simulation"], "Hack and Slash": ["Динамичные бои с множеством врагов", "Fast melee combat against many enemies"], "Beat em up": ["Рукопашные бои с группами противников", "Brawling against groups of enemies"], "Deckbuilder": ["Сбор и развитие колоды карт", "Building and improving a card deck"], "Auto Battler": ["Автоматические бои выбранных бойцов", "Automatic battles between selected units"], "Choices Matter": ["Решения влияют на события", "Decisions affect events"], "Multiple Endings": ["Несколько вариантов финала", "Multiple possible endings"], "Singleplayer": ["Игра для одного игрока", "Single-player experience"], "Multiplayer": ["Игра для нескольких игроков", "Multiple-player experience"], "Competitive": ["Соревнование между участниками", "Competition between participants"], "First Person": ["Камера от первого лица", "First-person perspective"], "Third Person": ["Камера от третьего лица", "Third-person perspective"], "Isometric": ["Изометрический ракурс", "Isometric perspective"], "Dark Fantasy": ["Мрачное фэнтези", "Dark fantasy setting"], "Historical": ["Исторический сеттинг", "Historical setting"], "Post-Apocalyptic": ["Мир после глобальной катастрофы", "Post-apocalyptic setting"], "Atmospheric": ["Акцент на настроении и атмосфере", "Emphasis on mood and atmosphere"], "Exploration": ["Исследование окружения", "Exploring the environment"], "Crafting": ["Создание предметов из ресурсов", "Creating items from resources"], "Base Building": ["Строительство и улучшение базы", "Building and upgrading a base"], "Character Customization": ["Настройка внешности и параметров героя", "Customizing character appearance and traits"], "Party-Based": ["Управление группой персонажей", "Controlling a group of characters"], "Turn-Based Combat": ["Боевые действия по очереди", "Combat in turns"], "Real-Time Combat": ["Бои без разделения на ходы", "Combat in real time"], "Parry": ["Отражение атак точным действием", "Deflecting attacks with precise timing"], "Difficult": ["Повышенная сложность", "High difficulty"], "Procedural Generation": ["Автоматическое создание игрового контента", "Procedurally generated content"], "Replayability": ["Разнообразие повторных прохождений", "Variety across repeated playthroughs"], "Pixel Art": ["Графика из видимых пикселей", "Pixel-based artwork"], "Stylized": ["Выраженный художественный стиль", "Distinct stylized art direction"], "Realistic": ["Стремление к реалистичному изображению", "Realistic presentation"], "Psychological": ["Психология и внутренние переживания", "Psychology and inner experiences"]};

function genreHint(v){const d=genreDescriptions[genreCanonical(v)];return d?d[siteLanguage==='en'?1:0]:'';}
function genreHintTarget(el){if(!el)return '';if(el.dataset.genreHint)return el.dataset.genreHint;if(el.matches('#genre option'))return el.value;if(el.matches('#genre'))return el.value;if(el.matches('[data-group]')&&['Жанры','Особенности'].includes(page))return el.dataset.group;return '';}
const genreTooltip=document.createElement('div');genreTooltip.className='genre-tooltip';genreTooltip.hidden=true;genreTooltip.setAttribute('role','tooltip');document.body.append(genreTooltip);
function showGenreHint(el){const hint=genreHint(genreHintTarget(el));if(!hint){genreTooltip.hidden=true;return;}genreTooltip.textContent=hint;const host=el.closest('dialog[open]')||document.body;if(genreTooltip.parentElement!==host)host.append(genreTooltip);genreTooltip.hidden=false;const r=el.getBoundingClientRect();genreTooltip.style.left=Math.max(8,Math.min(r.left,innerWidth-genreTooltip.offsetWidth-8))+'px';genreTooltip.style.top=(r.bottom+8+genreTooltip.offsetHeight>innerHeight?Math.max(8,r.top-genreTooltip.offsetHeight-8):r.bottom+8)+'px';}
const genreHintSelector='[data-genre-hint], [data-group], #genre option, #genre';
document.addEventListener('pointerover',e=>{const el=e.target.closest?.(genreHintSelector);if(el)showGenreHint(el);});document.addEventListener('pointerout',e=>{const el=e.target.closest?.(genreHintSelector);if(el&&!el.contains(e.relatedTarget))genreTooltip.hidden=true;});document.addEventListener('focusin',e=>{const el=e.target.closest?.(genreHintSelector);if(el)showGenreHint(el);});document.addEventListener('focusout',()=>genreTooltip.hidden=true);document.addEventListener('scroll',()=>genreTooltip.hidden=true,true);

function chooseFilmImpression(b){const f=b.form;if(!f||b.disabled)return;f.elements.filmImpressionLevel.value=b.dataset.filmLevel;f.elements.filmImpressionLevel.dispatchEvent(new Event("input",{bubbles:true}));}

function genreMarkup(v){return genreParts(v).map(k=>`<span class="genre-hint-label" data-genre-hint="${esc(k)}" data-localized-label tabindex="0">${esc(genreLabel(k))}</span>`).join(", ");}

function mountCountWheel(form){
 const input=form.elements.runs;if(!input||input.dataset.wheel)return;
 input.dataset.wheel='1';input.inputMode='numeric';
 const label=input.closest('label'),box=document.createElement('div');
 label.classList.add('history-field');
 label.firstChild.textContent=cinema?storageText('Просмотры','Views'):storageText('Прохождения','Playthroughs');
 box.className='history-count';label.append(box);
 const buttons=[-1,1].map(delta=>{
   const b=document.createElement('button');b.type='button';b.textContent=delta<0?'−':'+';
   b.setAttribute('aria-label',delta<0?storageText('Уменьшить','Decrease'):storageText('Увеличить','Increase'));
   b.onclick=()=>{if(input.disabled||peerActive)return;input.value=Math.max(0,Math.floor(+input.value||0)+delta);input.dispatchEvent(new Event('input',{bubbles:true}))};
   return b;
 });
 input.setAttribute('aria-label',label.firstChild.textContent);
 box.append(buttons[0],input,buttons[1]);
 const paint=()=>{buttons[0].disabled=peerActive||input.disabled||+input.value<=0;buttons[1].disabled=peerActive||input.disabled};
 input.addEventListener('input',paint);new MutationObserver(paint).observe(input,{attributes:true,attributeFilter:['disabled']});paint();
 mountStyledCalendar(form);
}
function mountStyledCalendar(form){
 const input=form.elements.last;if(!input||input.dataset.calendar)return;input.dataset.calendar='1';input.hidden=true;const en=siteLanguage==='en',locale=en?'en-US':'ru-RU';const wrap=document.createElement('div');wrap.className='styled-date';input.after(wrap);const trigger=document.createElement('button');trigger.type='button';trigger.className='date-trigger';trigger.setAttribute('aria-expanded','false');wrap.append(trigger);input.closest('label').classList.add('history-field');
 const panel=document.createElement('dialog');panel.className='calendar-panel date-dialog';panel.dataset.localizedLabel='';
 panel.setAttribute('aria-label',en?'Choose date':'Выбрать дату');
 panel.onclose=()=>{panel.remove();trigger.setAttribute('aria-expanded','false');if(trigger.isConnected)trigger.focus({preventScroll:true})};
 panel.onclick=e=>{if(e.target===panel){const r=panel.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()}};
 const syncDisabled=()=>trigger.disabled=input.disabled||peerActive;
 new MutationObserver(syncDisabled).observe(input,{attributes:true,attributeFilter:['disabled']});syncDisabled();
 const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;let cursor=new Date();const paint=()=>{trigger.textContent=input.value?new Date(input.value+'T12:00:00').toLocaleDateString(locale,{day:'numeric',month:'long',year:'numeric'}):(en?'Choose date':'Выбрать дату');trigger.append(document.createTextNode('  ▦'))};const close=()=>panel.close();const choose=v=>{if(input.disabled||peerActive)return;input.value=v;input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));paint();close()};function draw(){panel.replaceChildren();const head=document.createElement('div');head.className='calendar-head';const button=(text,fn,parent=head)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.onclick=fn;parent.append(b);return b};button('‹',()=>{cursor=new Date(cursor.getFullYear(),cursor.getMonth()-1,1);draw()});const month=document.createElement('input');month.type='month';month.value=iso(cursor).slice(0,7);month.setAttribute('aria-label',en?'Month and year':'Месяц и год');month.onchange=()=>{if(month.value){cursor=new Date(month.value+'-01T12:00:00');draw()}};head.append(month);button('›',()=>{cursor=new Date(cursor.getFullYear(),cursor.getMonth()+1,1);draw()});panel.append(head);const grid=document.createElement('div');grid.className='calendar-grid';for(const day of (en?['Mo','Tu','We','Th','Fr','Sa','Su']:['Пн','Вт','Ср','Чт','Пт','Сб','Вс'])){const span=document.createElement('span');span.textContent=day;grid.append(span)}const y=cursor.getFullYear(),m=cursor.getMonth(),offset=(new Date(y,m,1).getDay()+6)%7;for(let i=0;i<offset;i++)grid.append(document.createElement('span'));for(let d=1;d<=new Date(y,m+1,0).getDate();d++){const v=iso(new Date(y,m,d));const b=button(d,()=>choose(v),grid);b.classList.toggle('selected',v===input.value);b.classList.toggle('today',v===iso(new Date()))}panel.append(grid);const foot=document.createElement('div');foot.className='calendar-head';button(en?'Today':'Сегодня',()=>choose(iso(new Date())),foot);button(en?'Clear':'Очистить',()=>choose(''),foot);button(en?'Cancel':'Отмена',close,foot);panel.append(foot)}
 trigger.onclick=()=>{if(input.disabled||peerActive||panel.open)return;cursor=input.value?new Date(input.value+'T12:00:00'):new Date();draw();document.body.append(panel);panel.showModal();trigger.setAttribute('aria-expanded','true')};
 input.addEventListener('input',paint);paint();
}

// AI classification: preview only, explicit apply, own admin library.
// Resumable classification queue. Review remains explicit; ratings are never modified.
const aiQueueLocks=new Set();
function aiQueueKey(owner,movie){return 'xgi-ai-queue-v1:'+owner+':'+(movie?'cinema':'games')}
function aiQueueRead(key){try{const q=JSON.parse(localStorage.getItem(key)||'null');return q?.version===1&&Array.isArray(q.items)?q:null}catch{return null}}
function aiQueueSnapshot(g){return {id:g.id,name:g.name,identity:JSON.stringify([g.name,g.year,g.rawg_id,g.tmdb_id,g.type,String(g.overview||g.description||'').slice(0,1500)]),oldGenre:g.genre??null,oldFeatures:g.features??null,oldThemes:g.themes??null}}
function aiQueueSame(item,g){const a=aiQueueSnapshot(g);return ['identity','oldGenre','oldFeatures','oldThemes'].every(k=>a[k]===item[k])}
function mountAIClassification(){
 if(page!=='Настройки'||peerActive||!reportUser||$('ai-classification'))return;
 const movie=cinema,owner=reportUser,key=aiQueueKey(owner,movie),t=storageText;
 const library=()=>movie?films:games, panel=document.createElement('section');panel.id='ai-classification';panel.className='stat ai-queue';panel.dataset.localizedLabel='';
 panel.innerHTML=`<div class="aq-head"><div><small>${t("ИИ / МЕТАДАННЫЕ","AI / METADATA")}</small><h3>${movie?t('Классификация кино','Cinema classification'):t('Классификация игр','Game classification')}</h3><p>${t('Пакеты до 5 произведений. Очередь сохраняется на устройстве; изменения — только после проверки.','Batches of up to 5 titles. Queue saved on this device; changes applied only after review.')}</p></div></div><div class="aq-controls"><select data-ai-game aria-label="${t('Произведение','Title')}"></select><button data-ai-start>${t('Классифицировать','Classify')}</button><button data-ai-all>${t('Вся библиотека','Entire library')}</button><label class="ai-cache-option"><input type="checkbox" data-ai-refresh> ${t('Игнорировать кеш','Ignore cache')}</label></div><div class="aq-progress"><div class="aq-progress-head"><b data-ai-count>0 / 0</b><span data-ai-percent>0%</span></div><progress data-ai-progress max="1" value="0"></progress><div class="aq-metrics" data-ai-metrics></div><p data-ai-status role="status"></p><div class="aq-controls"><button data-ai-stop>${t('Пауза','Pause')}</button><button data-ai-resume>${t('Продолжить','Resume')}</button><button data-ai-retry>${t('Повторить ошибки','Retry errors')}</button><button data-ai-skip>${t('Отложить текущую','Defer current')}</button><button data-ai-clear>${t('Сбросить очередь','Clear queue')}</button></div></div><details class="aq-review"><summary data-ai-review></summary><div data-ai-results></div><div class="aq-controls"><button data-ai-select>${t('Выбрать все безопасные','Select all safe')}</button><button data-ai-none>${t('Снять выбор','Deselect all')}</button><button data-ai-apply class="primary">${t('Применить выбранные','Apply selected')}</button></div></details>`;
 const metadata=$('english-tools');if(metadata)metadata.after(panel);else $('content').prepend(panel);
 const $p=k=>panel.querySelector('[data-ai-'+k+']'),sel=$p('game'),status=$p('status'),out=$p('results');
 for(const g of library()){const o=document.createElement('option');o.value=g.id;o.textContent=displayTitle(g);sel.append(o)}
 let q=aiQueueRead(key),running=false,pause=false,storageFailed=false;const active=()=>panel.isConnected&&reportUser===owner&&cinema===movie&&!peerActive&&page==='Настройки';
 function persist(){try{localStorage.setItem(key,JSON.stringify(q));return true}catch{storageFailed=true;pause=true;return false}}
 function counts(){const items=q?.items||[];return {total:items.length,done:items.filter(x=>x.state==='done'||x.state==='applied').length,failed:items.filter(x=>x.state==='failed').length,pending:items.filter(x=>x.state==='pending').length,hits:items.filter(x=>x.cache==='local'||x.cache==='cloud').length,review:items.filter(x=>x.state==='done').length}}
 function draw(message){if(!active())return;const c=counts(),locked=running||aiQueueLocks.has(key);$p('count').textContent=`${c.done+c.failed} / ${c.total}`;$p('percent').textContent=(c.total?Math.round((c.done+c.failed)/c.total*100):0)+'%';$p('progress').max=c.total||1;$p('progress').value=c.done+c.failed;$p('metrics').innerHTML=[[t('Готово','Completed'),c.done],[t('Осталось','Pending'),c.pending],[t('Ошибки','Errors'),c.failed],[t('Из кеша','Cache hits'),c.hits]].map(([n,v])=>`<div><small>${n}</small><b>${v}</b></div>`).join('');status.textContent=storageFailed?t('Не удалось сохранить очередь. Освободите место в хранилище браузера.','Could not save queue. Free browser storage.'):message??(q?.diagnostic&&q?.reason?q.diagnostic:q?.reason==='quota'?t('Лимит ИИ исчерпан. Продолжите после сброса лимита (00:00 UTC).','AI quota reached. Resume after quota resets (00:00 UTC).'):q?.reason==='auth'?t('Требуется повторный вход.','Sign in again.'):q?.reason==='service'?t('Сервис недоступен. Продолжите позже.','Service unavailable. Resume later.'):c.pending?t('Очередь сохранена. Можно продолжить.','Queue saved. Ready to resume.'):c.total?t('Обработка завершена. Проверьте предложения.','Processing finished. Review suggestions.'):t('Выберите игру или всю библиотеку.','Select a title or the entire library.'));
 for(const k of ['start','all','refresh','game','clear'])$p(k).disabled=locked||busy;$p('stop').disabled=!running||pause;$p('resume').disabled=locked||!c.pending||busy;$p('retry').disabled=locked||!c.failed||busy;$p('skip').disabled=locked||!c.pending||busy||q?.reason!=='service';$p('apply').disabled=locked||!c.review||busy;$p('review').textContent=t('Предложения для проверки','Suggestions for review')+' · '+c.review;
 }
 function review(){if(!active())return;out.replaceChildren();for(const item of q?.items||[]){if(!['done','failed'].includes(item.state))continue;const g=library().find(x=>String(x.id)===String(item.id));const row=document.createElement('label');row.className='ai-proposal';const cb=document.createElement('input');cb.type='checkbox';const safe=g&&aiQueueSame(item,g)&&item.state==='done';cb.disabled=!safe;cb.checked=!!safe&&item.selected!==false;cb.onchange=()=>{item.selected=cb.checked;if(!persist())draw()};const detail=document.createElement('span'),title=document.createElement('strong');title.textContent=g?displayTitle(g):item.name;detail.append(title);const text=document.createElement('span');const tags=(v,theme=false)=>(theme?themeParts(v).map(themeDisplay):genreParts(v).map(genreLabel)).join(', ')||'—';text.textContent=item.state==='failed'?t('Ошибка: ','Error: ')+(item.error||''):`${tags(item.oldGenre)} → ${tags(item.genre)} · ${tags(movie?item.oldThemes:item.oldFeatures,movie)} → ${tags(item.features,movie)}`;detail.append(text);if(item.state==='done'&&!safe){const x=document.createElement('span');x.textContent=t('Запись изменилась; применение заблокировано.','Entry changed; applying is blocked.');detail.append(x)}row.append(cb,detail);out.append(row)} }
 async function run(){if(running||aiQueueLocks.has(key)||busy||!active()||!q||!writeAllowed())return;if(q.resumeAfter>Date.now()){draw(t('Ожидание квоты: ','Quota cooldown: ')+new Date(q.resumeAfter).toLocaleString());return}running=true;pause=false;storageFailed=false;aiQueueLocks.add(key);q.reason='';q.diagnostic='';q.resumeAfter=0;if(!persist()){running=false;aiQueueLocks.delete(key);draw();return}let retries=0;
 try{while(!pause&&active()&&!busy&&writeAllowed()){
 const pending=q.items.filter(x=>x.state==='pending');if(!pending.length)break;
 const group=pending[0].single?[pending[0]]:pending.filter(x=>!x.single).slice(0,5),batch=[];
 for(const item of group){const g=library().find(x=>String(x.id)===String(item.id));if(!g||!aiQueueSame(item,g)){item.state='failed';item.error=t('Запись изменилась или удалена','Entry changed or removed');}else batch.push({item,g});}
 if(!persist())break;if(!batch.length)continue;
 draw(t('Обработка пакета: ','Processing batch: ')+batch.map(x=>displayTitle(x.g)).join(' · '));
 let result;try{result=await cachedAIBatch(batch.map(x=>x.g),!!q.refresh,movie)}catch(e){result={results:[],blocked:e}}
 const completed=new Set();for(const entry of result.results||[]){const pair=batch[entry.index];if(!pair||completed.has(entry.index)||!validateAIClassification(entry.data,movie))continue;const {item,g}=pair,data=entry.data;completed.add(entry.index);item.genre=movie?data.main.join(', '):genreParts([...data.main,...data.sub]).join(', ');item.features=movie?data.features.join(', '):genreParts(data.features).join(', ');item.state='done';item.cache=data.cache;item.selected=!g.genre_manual;}
 if(completed.size)retries=0;
 const missing=batch.filter((_,i)=>!completed.has(i)),error=result.blocked;
 if(error&&missing.length&&error.status!==422&&!(error.code==='context_limit'&&batch.length>1)){q.reason=error.code==='site_quota'?'quota':error.status===429?'provider':[401,403].includes(error.status)?'auth':'service';q.diagnostic=aiErrorMessage(error);q.resumeAfter=error.retryAfter>0?Date.now()+error.retryAfter*1000:0;if(!persist())break;
  const seconds=Math.max(1,Math.ceil(error.retryAfter||0));if(error.code==='provider_limit'&&seconds<=65&&retries<3&&!pause&&active()){retries++;draw(q.diagnostic+' · '+t('Автопродолжение через ','Auto-resume in ')+seconds+t(' сек.',' sec.'));while(Date.now()<q.resumeAfter&&!pause&&active()&&!busy)await new Promise(r=>setTimeout(r,250));if(pause||!active()||busy)break;q.reason='';q.diagnostic='';q.resumeAfter=0;if(!persist())break;continue;}break;
 }
 // Incomplete/invalid batch: preserve good results; retry only missing entries individually.
 for(const {item} of missing){if(batch.length>1&&!item.single){item.single=true;}else{item.state='failed';item.error=t('Не удалось получить корректную классификацию','No valid classification returned');}}
 q.reason='';q.diagnostic='';q.resumeAfter=0;if(!persist())break;draw();
 }}finally{running=false;aiQueueLocks.delete(key);if(active()){review();draw();panel.previousElementSibling?.querySelector('[data-manager-refresh]')?.click()}else if(reportUser===owner&&cinema===movie&&page==='Настройки'&&!peerActive){const current=$('ai-classification');if(current&&current!==panel){current.remove();mountAIClassification()}}}}
 function start(list){if(running||aiQueueLocks.has(key)||busy||!active()||!writeAllowed()||!list.length)return;if(q?.items.some(x=>['pending','done','failed'].includes(x.state))&&!confirm(t('Заменить сохранённую очередь и непроверенные предложения?','Replace saved queue and unreviewed suggestions?')))return;q={version:1,refresh:$p('refresh').checked,reason:'',items:list.map(g=>({...aiQueueSnapshot(g),state:'pending'}))};storageFailed=false;if(persist()){review();run()}else draw()}
 $p('start').onclick=()=>start(library().filter(g=>String(g.id)===sel.value));$p('all').onclick=()=>{if(confirm(t('Классифицировать всю библиотеку?','Classify the entire library?')))start([...library()])};$p('stop').onclick=()=>{pause=true;draw(t('Пауза после текущего запроса…','Pausing after current request…'))};$p('resume').onclick=run;$p('skip').onclick=()=>{if(!q||running||aiQueueLocks.has(key)||busy||q.reason!=='service')return;const item=q.items.find(x=>x.state==='pending');if(!item)return;item.state='failed';item.error=q.diagnostic||t('Отложено после сбоя','Deferred after failure');q.reason='';q.diagnostic='';q.resumeAfter=0;if(persist()){review();draw();run()}else draw()};$p('retry').onclick=()=>{if(!q||running||aiQueueLocks.has(key))return;for(const item of q.items){if(item.state==='failed'){const g=library().find(x=>String(x.id)===String(item.id));if(g)Object.assign(item,aiQueueSnapshot(g),{state:'pending',error:''})}}q.reason='';if(persist())run();else draw()};$p('clear').onclick=()=>{if(running||aiQueueLocks.has(key)||!confirm(t('Удалить сохранённую очередь?','Clear saved queue?')))return;q=null;storageFailed=false;try{localStorage.removeItem(key)}catch{}review();draw()};
 function selectSafe(v){for(const item of q?.items||[]){if(item.state==='done'){const g=library().find(x=>String(x.id)===String(item.id));item.selected=v&&!!g&&aiQueueSame(item,g)&&!g.genre_manual}}persist();review();draw()}
 $p('select').onclick=()=>selectSafe(true);$p('none').onclick=()=>selectSafe(false);
 $p('apply').onclick=async()=>{if(running||aiQueueLocks.has(key)||busy||!active()||!writeAllowed()||!q)return;const chosen=q.items.filter(x=>x.state==='done'&&x.selected!==false).map(p=>({p,g:library().find(x=>String(x.id)===String(p.id))})).filter(({p,g})=>g&&aiQueueSame(p,g));if(!chosen.length||!confirm(t('Скачать резервную копию и применить выбранные жанры?','Download backup and apply selected genres?')))return;exportData();for(const {p,g} of chosen){g.genre=p.genre;g[movie?'themes':'features']=p.features;g.genre_manual=true;if(g.english){g.english.genre=p.genre;g.english[movie?'themes':'features']=p.features}}if(await save()){for(const {p} of chosen)p.state='applied';persist();const current=$('ai-classification');if(current){current.remove();mountAIClassification()}}};
 review();draw();mountAIManager(panel,owner);
}

function syncSectionDesign(){const el=document.getElementById("universe-label");if(el)el.textContent=cinema?storageText('ТВОЯ КИНОВСЕЛЕННАЯ','YOUR CINEMATIC UNIVERSE'):storageText('ТВОЯ ИГРОВАЯ ВСЕЛЕННАЯ','YOUR GAME UNIVERSE');document.querySelectorAll(".section-switch button").forEach((b,i)=>{b.classList.toggle("active",i===Number(cinema));b.setAttribute("aria-pressed",String(i===Number(cinema)))})}

const aiClassificationPending=new Map();
function validateAIClassification(d,movie){
 if(!d?.ok||![d.main,d.sub,d.features].every(Array.isArray)||!d.main.length)return false;
 const main=movie?cinemaGenrePool:taxonomyPools.genre['Основные жанры'],sub=movie?[]:taxonomyPools.genre['Поджанры'],features=movie?cinemaThemes:[...taxonomyPools.features['Особенности'],...Object.values(featureGroups).flat()];
 const allowed=(values,pool,normalize)=>values.every(x=>typeof x==='string'&&pool.some(y=>normalize(y)===normalize(x)));
 return allowed(d.main,main,movie?filmGenreName:genreCanonical)&&allowed(d.sub,sub,genreCanonical)&&allowed(d.features,features,movie?themeCanonical:genreCanonical);
}
function aiDiagnostic(e){const t=storageText;const codes={missing_key:t('нет ключа','key missing'),cooldown:t('ожидание лимита','cooldown'),timeout:t('тайм-аут','timeout'),invalid_output:t('некорректный JSON / теги','invalid JSON / tags'),network:t('сбой соединения','network error')};return (e?.failures||[]).map(f=>`${String(f.model||f.provider||'').slice(0,40)}: ${f.status||codes[f.code]||codes[f.error]||'—'}${f.status&&codes[f.code]?' ('+codes[f.code]+')':''}`).join(' · ')}
function aiErrorMessage(e){if(e?.code==='site_quota')return storageText('Дневной бюджет функции или сайта исчерпан. Сброс: ','Daily task or site budget reached. Resets: ')+(e.retryAfter?new Date(Date.now()+e.retryAfter*1000).toLocaleString():'00:00 UTC');if(e?.code==='context_limit')return storageText('Контекст слишком большой для доступных моделей.','Context exceeds available model budgets.');if(e?.code==='quota_service')return storageText('Сбой проверки лимита в Supabase.','Supabase quota check failed.');if(e?.code==='provider_limit')return storageText('Лимит AI-провайдеров.','AI provider limits reached.')+(e.retryAfter?' '+storageText('Повтор не ранее чем через ','Retry after ')+Math.ceil(e.retryAfter)+' s.':'')+' '+aiDiagnostic(e);if(e?.failures?.length)return storageText('Ответы AI-провайдеров: ','AI provider responses: ')+aiDiagnostic(e); const en=siteLanguage==='en';return e?.status===429?(en?'Daily AI limit reached':'Лимит ИИ на день исчерпан'):e?.status===401||e?.status===403?(en?'Sign in again':'Войдите в аккаунт повторно'):e?.status===503?(en?'AI service temporarily unavailable':'Сервис ИИ временно недоступен'):e?.status===422?(en?'Invalid classification response':'Некорректный ответ классификации'):(en?'AI unavailable or request failed':'ИИ недоступен или запрос не выполнен');}
function putDisposableCache(key,value,prefix,ttl,maxCount,maxChars){
 try{const entries=[];const now=Date.now();const keys=Array.from({length:localStorage.length||0},(_,i)=>localStorage.key(i)).filter(k=>k&&k.startsWith(prefix)&&k!==key);
 for(const k of keys){try{const raw=localStorage.getItem(k)||'',v=JSON.parse(raw),at=Number(v?.time??v?.at);if(!Number.isFinite(at)||now-at>ttl){localStorage.removeItem(k);continue;}entries.push({k,at,size:raw.length});}catch{localStorage.removeItem(k);}}
 entries.sort((a,b)=>a.at-b.at);let total=entries.reduce((n,v)=>n+v.size,0)+value.length;
 while(entries.length&&(entries.length>=maxCount||total>maxChars)){const x=entries.shift();localStorage.removeItem(x.k);total-=x.size;}
 if(value.length<=maxChars)localStorage.setItem(key,value);
 }catch{}
}
function aiClassRequest(g,refresh=false,movie=false){
 const body={action:'classify',refresh:!!refresh,catalogId:movie?g.tmdb_id:g.rawg_id,media:movie?'cinema':'game',type:movie?(g.type==='tv'?'tv':'movie'):undefined,name:movie?(g.english?.name||g.name):g.name,year:g.year,overview:g.overview||g.description||''};
 const id=String(body.catalogId||''),identity=/^[1-9][0-9]{0,14}$/.test(id)?['id',id]:['title',String(body.name||'').trim().normalize('NFKC').toLowerCase(),String(body.year||'').slice(0,10),String(body.overview).slice(0,1500)];
 const key='xgi-ai-cache-v5:'+JSON.stringify([body.media,body.type||'game',identity]);
 return {body,key};
}
async function cachedAIClassification(g,refresh=false,movie=false){
 const {body,key}=aiClassRequest(g,refresh,movie);
 if(!refresh){try{const hit=JSON.parse(localStorage.getItem(key)||'null'),age=Date.now()-hit?.time;if(validateAIClassification(hit?.data,movie)&&age>=0&&age<90*86400000)return {...hit.data,cache:'local'};}catch{}}
 const pendingKey=JSON.stringify([reportUser,key,!!refresh]);if(aiClassificationPending.has(pendingKey))return aiClassificationPending.get(pendingKey);
 const task=(async()=>{const {data,error}=await db.functions.invoke('ai-proxy',{body,...(typeof AbortSignal.timeout==='function'?{signal:AbortSignal.timeout(90000)}:{})});if(error||data?.ok===false||data?.error){let payload=data||{};try{if(error?.context?.json)payload=await error.context.json()}catch{}const e=new Error('AI unavailable');e.status=error?.context?.status||payload.status||error?.status||502;e.code=payload.code||'';e.failures=Array.isArray(payload.failures)?payload.failures.slice(0,6):[];e.retryAfter=Number(payload.retryAfter)||0;throw e;}if(!validateAIClassification(data,movie)){const e=new Error('Invalid classification');e.status=422;throw e;}
 putDisposableCache(key,JSON.stringify({time:Date.now(),data}),'xgi-ai-cache-v5:',90*86400000,500,500000);return data;})();
 aiClassificationPending.set(pendingKey,task);try{return await task;}finally{aiClassificationPending.delete(pendingKey);}
}

function mountThemes(f,g){const input=document.createElement('input');input.name='themes';input.type='hidden';input.value=themeParts([...parts(g.themes),...parts(f.dataset.legacyGenres).map(filmGenreName).filter(x=>!cinemaGenrePool.includes(x))]).join(', ');const label=document.createElement('label');label.className='wide';label.textContent=siteLanguage==='en'?'Themes':'Темы';const display=document.createElement('input');display.autocomplete='off';display.type='text';display.setAttribute('aria-label',label.textContent);label.append(input,display);const pool=document.createElement('div');pool.className='theme-pool';const buttons=[];const sync=()=>{display.value=themeParts(input.value).map(themeDisplay).join(', ');for(const [theme,b] of buttons){const active=themeParts(input.value).includes(theme);b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));}};display.addEventListener('input',()=>{input.value=themeParts(display.value).join(', ');});display.addEventListener('change',()=>{input.dispatchEvent(new Event('change',{bubbles:true}));});input.addEventListener('change',sync);for(const theme of cinemaThemes){const b=document.createElement('button');b.type='button';b.textContent=themeDisplay(theme);b.dataset.localizedLabel='';buttons.push([theme,b]);b.onclick=()=>{const a=themeParts(input.value);input.value=(a.includes(theme)?a.filter(x=>x!==theme):[...a,theme]).join(', ');input.dispatchEvent(new Event('change',{bubbles:true}));};pool.append(b)}const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent=siteLanguage==='en'?'Theme suggestions':'Список тем';details.append(summary,pool);label.append(details);f.querySelector('.taxonomy-stack').after(label);sync();}
function mountCardAI(f,get,movie){if(peerActive)return;const name=f.elements.name;const find=f.querySelector('[data-find],#game-find');if(find){const wrap=document.createElement('div');wrap.className='title-search';name.before(wrap);wrap.append(name,find);}const box=document.createElement('div');box.className='wide card-ai';const b=document.createElement('button');b.type='button';b.textContent=siteLanguage==='en'?'✦ Classify with AI':'✦ Классифицировать с ИИ';const status=document.createElement('span');box.append(b,status);f.querySelector('.taxonomy-stack')?.before(box);b.onclick=async()=>{const title=name.value.trim();if(!title){name.focus();return}const g={...get(),name:title,year:f.elements.year.value,type:f.elements.type?.value};const before=[f.elements.genre.value,f.elements[movie?'themes':'features']?.value];b.disabled=true;status.textContent='…';try{const r=await cachedAIClassification(g,false,movie);if(!f.isConnected||!name.isConnected||!f.closest('dialog')?.open||f.elements.name!==name||name.value.trim()!==title||String(f.elements.year.value)!==String(g.year)||f.elements.type?.value!==g.type||f.elements.genre.value!==before[0]||f.elements[movie?'themes':'features']?.value!==before[1]){status.textContent='';return;}const genre=movie?r.main.join(', '):genreParts([...r.main,...r.sub].join(', ')).join(', ');if(!confirm(`${title}: ${genreParts(genre).map(genreLabel).join(', ')}\n${r.features.map(movie?themeDisplay:genreLabel).join(', ')}\n${siteLanguage==='en'?'Apply?':'Применить?'}`))return;f.elements.genre.value=genre;f.elements.genre.dispatchEvent(new Event('change',{bubbles:true}));const extra=f.elements[movie?'themes':'features'];if(extra){extra.value=r.features.join(', ');extra.dispatchEvent(new Event('change',{bubbles:true}));}f.dataset.taxChanged='true';status.textContent='✓';}catch(e){status.textContent=aiErrorMessage(e);}finally{b.disabled=false;}};}
// v2.2.0: read-only conversion. Canonical score is normalized before statistics.
function converterSystem(g,movie,max){return movie?(filmDetailed(g)?'film100':'film10'):(g.kind==='maxgame'||(g.kind!=='game'&&max)?'game10':'game100')}
function converterScale(system){return system.endsWith('100')?100:10}
function converterRating(g,movie,max){const system=converterSystem(g,movie,max),scale=converterScale(system);let score=movie?filmBase(g):system==='game10'?Math.min(10,maxBase(g)+(maxValues(g).some(Boolean)?(+g.runs||0)/100:0)):calc({...g}).rating;score=Number.isFinite(score)?Math.max(0,Math.min(scale,score)):0;return {system,scale,score,normal:score/scale*100}}
function converterNorm(v){return String(v??'').normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/\s*\((?:19|20)\d{2}\)\s*$/,'').replace(/[^\p{L}\p{N}]/gu,'')}
const converterSeasonPattern=/(?:^|[^\p{L}\p{N}])(?:(?:season|сезон|[sс])\s*[.:#№_-]?\s*(\d{1,3})|(\d{1,3})(?:\s*[-‑]?\s*(?:й|ый|ой|st|nd|rd|th))?\s*(?:сезон|season))(?=$|[^\p{L}\p{N}]|e\d+)/iu;
// Combined season cards are distinct from any single season.
const seasonSpanPattern=/(?:^|[^\p{L}\p{N}])(?:(?:seasons?|сезоны?|[sс])\s*[.:#№_-]?\s*(\d{1,3})\s*[-–—‑−]\s*(?:(?:season|сезон|[sс])\s*)?(\d{1,3})|(\d{1,3})\s*[-–—‑−]\s*(\d{1,3})\s*(?:сезоны?|seasons?))(?=$|[^\p{L}\p{N}])/iu;
function converterScope(g){
 if(g.type!=='tv')return '';
 for(const v of [g.customTitle,g.name,g.sourceTitle,g.english?.name,g.original_name]){
  if(!v)continue;
  const m=String(v).normalize('NFKC').match(seasonSpanPattern);
  if(m){
   const lo=+(m[1]||m[3]),hi=+(m[2]||m[4]);
   if(hi>lo&&lo>0)return lo+'-'+hi;
  }
 }
 return converterSeason(g);
}
function scopeLabel(g){
 if(g.type!=='tv')return '';
 const span=converterScope(g);
 return span?'S'+span.replace('-','–S'):storageText('Сериал','Series');
}
function converterSeason(g){
 if(g.type!=='tv')return '';
 for(const v of [g.season_number,g.seasonNumber,g.season]){
  if(/^\d{1,3}$/.test(String(v)))return String(Number(v));
 }
 for(const v of [g.customTitle,g.name,g.sourceTitle,g.english?.name,g.original_name]){
  if(!v)continue;
  const m=String(v).normalize('NFKC').match(converterSeasonPattern);
  if(m)return String(Number(m[1]||m[2]));
 }
 return '';
}
function converterTitles(g,movie){
 const titles=[g.name,g.english?.name,g.customTitle,g.sourceTitle,g.original_title,g.original_name,g.originalTitle];
 if(!movie&&typeof coverAliases!=='undefined')for(const v of titles.slice())if(v&&coverAliases[v])titles.push(coverAliases[v]);
 const normalized=titles.filter(Boolean).map(v=>converterNorm(movie&&g.type==='tv'?String(v).normalize('NFKC').replace(seasonSpanPattern,' ').replace(converterSeasonPattern,' '):v)).filter(Boolean);
 if(movie&&g.type!=='tv'&&normalized.some(n=>['f1','f1themovie','f1фильм','формула1','формула1фильм'].includes(n)))normalized.push('f1themovie');
 return new Set(normalized);
}
// Compare releases across libraries without changing their catalog or library IDs.
const gameIdentityCache=new WeakMap();
const gameReleaseSuffix=/\s+(?:(?:digital |цифровое )?(?:deluxe|ultimate|premium|special(?= edition)|gold(?= edition)|standard|complete|collectors?|collector s|game of the year|goty|extended|limited|launch|deluxe digital|digital deluxe)(?: edition| version)?|(?:полное|расширенное|стандартное|золотое|подарочное|коллекционное) издание|издание игра года|pc(?: version)?|windows(?: edition)?|steam|epic games(?: store)?|egs|steam version|ps[345]|playstation [345]|xbox (?:one|series x s))$/iu;
const gameTitleAliases=new Map([
 ['детройтстатьчеловеком','detroitbecomehuman'],['detroitстатьчеловеком','detroitbecomehuman'],
 ['детройтbecomehuman','detroitbecomehuman'],
 ['детройтстатилюдиною','detroitbecomehuman'],['detroitстатилюдиною','detroitbecomehuman'],
 ['gtav','grandtheftautov'],['gta5','grandtheftautov'],['grandtheftauto5','grandtheftautov'],
 ['kingdomcomedeliverance2','kingdomcomedeliveranceii'],['thelastofuspart2','thelastofuspartii']
]);
function gameIdentity(g){
 const fields=[g.name,g.sourceTitle,g.english?.name,g.original_title,g.original_name,g.originalTitle,g.customTitle,g.rawg_id,g.steam_id,g.year,g.studio];
 const prev=gameIdentityCache.get(g);
 if(prev&&fields.every((v,i)=>v===prev.fields[i]))return prev;
 const id=v=>/^[1-9]\d*$/.test(String(v??'').trim())?String(v).trim():'';
 const raw=id(g.rawg_id),steam=id(g.steam_id),year=+g.year||0;
 const studios=new Set(String(g.studio||'').split(/[,;|]/).map(converterNorm).filter(x=>x.length>=3&&!['unknown','неуказано','нетданных'].includes(x)));
 const exact=new Set(),titles=new Set(),keys=[];
 if(raw)keys.push('r:'+raw);
 if(steam)keys.push('s:'+steam);
 let variant='',edition=false;
 for(const v of fields.slice(0,7)){
  if(!v||typeof v!=='string')continue;
  const text=v.replace(/[™®©]/g,'').normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/\s*\((?:19|20)\d\d\)\s*$/,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  if(!text)continue;
  const marker=text.match(/(?:^| )(demo|демо|prologue|пролог|dlc|beta|soundtrack|саундтрек|remaster(?:ed)?|ремастер|remake|ремейк|expansion|дополнение|trial|playtest)(?= |$)/u)?.[1]||'';
  if(exact.size&&marker!==variant)continue;
  variant=marker;
  const key=text.replaceAll(' ','');exact.add(key);
  let base=text;
  for(let i=0;i<3;i++)base=base.replace(gameReleaseSuffix,'');
  if(base!==text)edition=true;
  let title=base.replaceAll(' ','');
  if(['detroit','детройт'].includes(title)&&(raw==='29177'||studios.has('quanticdream')||(year>=2018&&year<=2020)))title='detroitbecomehuman';
  if(title)titles.add(gameTitleAliases.get(title)||title);
 }
 for(const title of titles)keys.push('t:'+title);
 const record={fields,raw,steam,year,studios,exact,titles,keys,variant,edition};
 gameIdentityCache.set(g,record);return record;
}
function gameMatchRank(a,b){
 const sameSteam=a.steam&&a.steam===b.steam,sameRaw=a.raw&&a.raw===b.raw;
 if(a.variant!==b.variant)return 0;
 if(sameSteam)return sameRaw?10:9;
 if(sameRaw)return 8;
 let title='';
 for(const key of a.titles)if(b.titles.has(key)&&key.length>title.length)title=key;
 if(!title)return 0;
 const conflict=(a.raw&&b.raw)||(a.steam&&b.steam);
 const both=a.year&&b.year,delta=both?Math.abs(a.year-b.year):0;
 const studio=[...a.studios].some(k=>b.studios.has(k));
 const detroit=title==='detroitbecomehuman'&&[a,b].every(x=>!x.year||(x.year>=2018&&x.year<=2020));
 if(!detroit){
  if(delta>3||delta&&!(studio||a.edition||b.edition))return 0;
  if(conflict&&!studio&&((!both&&!a.edition&&!b.edition&&title.length<12)||title.length<6))return 0;
  if(conflict&&a.studios.size&&b.studios.size&&!studio)return 0;
 }
 const exact=[...a.exact].some(t=>b.exact.has(t));
 return (exact?4:1)+(both&&!delta?1:0)+(studio?0.5:0);
}
// Only compare candidates that share at least one catalog ID or canonical title.
function gameLookup(rows,get=x=>x){
 const index=new Map();
 for(const row of rows){
  const g=get(row);if(g.kind==='film')continue;
  for(const key of gameIdentity(g).keys){
   if(!index.has(key))index.set(key,[]);
   index.get(key).push(row);
  }
 }
 function candidates(g){
  const hits=new Set();
  for(const k of gameIdentity(g).keys)for(const row of index.get(k)||[])hits.add(row);
  return hits;
 }
 function find(g){
  let best=0,match=null;
  for(const row of candidates(g)){
   const rank=gameMatchRank(gameIdentity(g),gameIdentity(get(row)));
   if(rank>best){best=rank;match=row}
   else if(rank===best)match=null;
  }
  return match;
 }
 return {candidates,find,has:g=>[...candidates(g)].some(row=>gameMatchRank(gameIdentity(g),gameIdentity(get(row)))>0)};
}
function converterIdentity(a,b,movie){
 if((a.kind==='film')!==movie||(b.kind==='film')!==movie)return 0;
 if(!movie)return gameMatchRank(gameIdentity(a),gameIdentity(b));
 if(movie&&(a.type==='tv')!==(b.type==='tv'))return 0;
 const key=movie?'tmdb_id':'rawg_id',idA=String(a[key]||'').trim(),idB=String(b[key]||'').trim();
 if(idA&&idB&&idA!==idB)return 0;
 let fallback=false;
 if(movie&&a.type==='tv'){
  const sa=converterScope(a),sb=converterScope(b);
  if(sa!==sb){
   // A series-level rating can match a combined run or a first season.
   // Never silently reuse a combined score for a specific numbered season.
   if(sa&&sb)return 0;
   const span=sa||sb;
   if(span!=='1'&&!span.includes('-'))return 0;
   fallback=span==='1'?0.5:0.25;
  }
 }
 if(idA&&idB)return 3-(fallback||0);
 const ya=Number(a.year)||0,yb=Number(b.year)||0;
 if(ya&&yb&&ya!==yb)return 0;
 const at=converterTitles(a,movie),bt=converterTitles(b,movie);
 if(![...at].some(v=>bt.has(v)))return 0;
 return (ya&&yb?2:1)-(fallback||0);
}
function converterMatch(g,library,movie){const candidates=(library||[]).map(x=>({x,rank:converterIdentity(g,x,movie)})).filter(x=>x.rank>0);if(!candidates.length)return {status:'missing'};const rank=Math.max(...candidates.map(x=>x.rank)),best=candidates.filter(x=>x.rank===rank);if(best.length===1)return {status:'matched',entry:best[0].x};return {status:'ambiguous'}}
function converterDistribution(list,movie,max){return list.filter(g=>(g.kind==='film')===movie).map(g=>converterRating(g,movie,max).normal).filter(x=>x>0).sort((a,b)=>a-b)}
// v2.2.1 — criterion conversion. No changes to the saved library or ranking formulas.
const conversionEndgame=[{label:'C',mult:1,lo:1,hi:3},{label:'B',mult:1.1,lo:4,hi:5},{label:'A',mult:1.2,lo:6,hi:8},{label:'S',mult:1.3,lo:9,hi:10}];
const conversionOV=[{label:'E',mult:1,lo:1,hi:1},{label:'D',mult:1.1,lo:2,hi:3},{label:'C',mult:1.2,lo:4,hi:5},{label:'B',mult:1.3,lo:6,hi:7},{label:'A',mult:1.4,lo:8,hi:9},{label:'S',mult:1.5,lo:10,hi:10}];
function converterNumber(v,max){const n=Number(v);return Number.isFinite(n)&&n>0&&n<=max?n:null}
function converterBucket(v,tiers){return tiers.find((t,i)=>i===tiers.length-1||v<(t.hi+tiers[i+1].lo)/2)}
function converterMultiplier(v,tiers){const n=Number(v);if(!Number.isFinite(n)||n<1)return null;return tiers.find(t=>Math.abs(t.mult-n)<.00001)||(n>tiers.at(-1).mult?tiers.at(-1):null)}
function converterMaxCriteria(g){if(isSimpleGame(g))return maxKeys.map(()=>null);return maxKeys.map((k,i)=>converterNumber(g[k]??g.historical?.[i],10))}
function converterClassicCriteria(g){return ['gameplay','audio','visual','story'].map(k=>{const n=converterNumber(g[k],11);return n===null?null:Math.min(10,n)})}
function converterRepresentative(t,tiers,library,index){const values=(library||[]).filter(g=>g.kind!=='film'&&converterSystem(g,false,true)==='game10').map(converterMaxCriteria).filter(v=>v.every(x=>x!==null)).map(v=>v[index]).filter(v=>converterBucket(v,tiers)===t).sort((a,b)=>a-b);const calibrated=values.length>=5;const middle=(t.lo+t.hi)/2;const value=calibrated?crossQuant(values,50):middle;return {value,calibrated,count:values.length}}
function converterCriteria(entry,sourceSystem,targetSystem,targetLibrary){if(!entry)return null;
 if(sourceSystem==='game10'&&targetSystem==='game100'){const a=converterMaxCriteria(entry);if(a.some(v=>v===null))return null;const e=converterBucket(a[4],conversionEndgame),o=converterBucket(a[5],conversionOV);const value=calc({gameplay:a[0],audio:a[1],visual:a[2],story:a[3],endgame:e.mult,impression:o.mult}).rating;return {value,mode:'criteria',detail:{base:a.slice(0,4),end:[a[4],e.label],ov:[a[5],o.label],calibrated:false}}}
 if(sourceSystem==='game100'&&targetSystem==='game10'){const a=converterClassicCriteria(entry),e=converterMultiplier(entry.endgame,conversionEndgame),o=converterMultiplier(entry.impression,conversionOV);if(a.some(v=>v===null)||!e||!o)return null;const ce=converterRepresentative(e,conversionEndgame,targetLibrary,4),co=converterRepresentative(o,conversionOV,targetLibrary,5);const value=maxBase({gameplay:a[0],music:a[1],style:a[2],plot:a[3],endgame:ce.value,subjective:co.value});return {value,mode:'criteria',detail:{base:a,end:[e.label,ce.value],ov:[o.label,co.value],calibrated:ce.calibrated||co.calibrated,endCalibrated:ce.calibrated,ovCalibrated:co.calibrated}}}
 return null;
}
function converterConvert(r,targetSystem,method,sourceValues,targetValues,own=false,entry=null,targetLibrary=[]){const scale=converterScale(targetSystem);if(r.score<=0)return {value:null,mode:'unrated'};if(r.system===targetSystem)return {value:r.score,mode:'same'};if(method==='criteria'){return converterCriteria(entry,r.system,targetSystem,targetLibrary)||{value:r.normal*scale/100,mode:'criteria-fallback'}}if(!own&&method==='percentile'&&sourceValues.length>=2&&targetValues.length>=2&&sourceValues[0]!==sourceValues.at(-1)&&targetValues[0]!==targetValues.at(-1))return {value:Math.max(0,Math.min(scale,crossQuant(targetValues,crossPercent(sourceValues,r.normal))*scale/100)),mode:'percentile'};return {value:r.normal*scale/100,mode:method==='percentile'&&!own?'fallback':'linear'}}
function converterContext(movie){const ownGames=peerActive&&ownView?ownView.games:games,ownFilms=peerActive&&ownView?ownView.films:films,ownMax=peerActive&&ownView?ownView.maxMode:maxMode;return {own:{name:peerOwnName||storageText('Моя библиотека','My library'),library:movie?ownFilms:ownGames,max:ownMax,own:true},system:movie?(filmChoice==='detailed'?'film100':'film10'):(ownMax?'game10':'game100'),viewed:peerActive&&ownView?peerLibraries[ownView.peer]:null}}
function scoreMatch(g,movie,u,ctx){const match=converterMatch(g,u.library,movie);if(u.own&&!ctx.viewed&&g.id!=null){const exact=u.library.find(x=>x.id===g.id&&(x.kind==='film')===movie);if(exact){match.status='matched';match.entry=exact}}return match}
// Friend views can list the individual ratings behind an aggregate card.
// Never invent an average or present another season as a match.
function friendEntries(g,movie,u,ctx){
 const m=scoreMatch(g,movie,u,ctx);
 if(!movie||g.type!=='tv'||!g.tmdb_id||m.status==='ambiguous')return [m];
 const scope=converterScope(g);
 if(m.entry&&converterScope(m.entry)===scope)return [m];
 const same=u.library.filter(x=>x.kind==='film'&&x.type==='tv'&&String(x.tmdb_id)===String(g.tmdb_id));
 if(!same.length)return [m];
 if(!scope||scope.includes('-')){
  const [lo,hi]=scope?scope.split('-').map(Number):[1,Infinity];
  const seasons=same.filter(x=>{const n=+converterScope(x);return n>=lo&&n<=hi});
  if(seasons.length>1||(!m.entry&&seasons.length)){
   if(new Set(seasons.map(converterScope)).size!==seasons.length)return [{status:'ambiguous'}];
   return seasons.sort((a,b)=>+converterScope(a)- +converterScope(b)).map(entry=>({entry,status:'matched'}));
  }
 }
 return m.entry?[m]:[{status:'related'}];
}
function converterRows(g,movie,ctx,peers,method){const targetValues=converterDistribution(ctx.own.library,movie,ctx.own.max);return [ctx.own,...peers.map(p=>({...p,max:peerMax(p),own:false}))].flatMap(u=>friendEntries(g,movie,u,ctx).map(match=>{if(match.status!=='matched')return {name:u.name,own:u.own,status:match.status};const entry=movie?match.entry:nativeGame(match.entry);const r=converterRating(entry,movie,entry.kind==="maxgame");return {name:u.name,own:u.own,scope:movie?scopeLabel(entry):'',status:r.score>0?'rated':'unrated',rating:r,...converterConvert(r,ctx.system,method,converterDistribution(u.library,movie,u.max),targetValues,u.own,entry,ctx.own.library)}}))}
function converterSystemLabel(system){return ({game100:storageText('Игры · 100 баллов','Games · 100 points'),game10:storageText('Игры · 10 баллов','Games · 10 points'),film100:storageText('Кино · 100 баллов','Cinema · 100 points'),film10:storageText('Кино · 10 баллов','Cinema · 10 points')})[system]}
function converterFormat(n,scale){return Number(n).toFixed(scale===100?0:1)}
function converterDetailMarkup(detail){const t=storageText,fmt=v=>typeof v==='number'?Number(v.toFixed(2)).toString():esc(v),pair=a=>`${fmt(a[0])} → ${fmt(a[1])}`,labels=[t('Геймплей','Gameplay'),t('Аудио','Audio'),t('Визуал','Visual'),t('Сюжет','Story')];return `<details class="converter-detail"><summary>${t('Преобразование критериев','Criterion breakdown')}</summary><div class="converter-detail-grid">${detail.base.map((v,i)=>`<div><span>${labels[i]}</span><b>${fmt(v)} / 10</b></div>`).join('')}<div><span>${t("Эндгейм","Endgame")}</span><b>${pair(detail.end)}</b></div><div><span>${t("Впечатление","OV")}</span><b>${pair(detail.ov)}</b></div></div>${typeof detail.end[0]==='string'?`<small>${t('Эндгейм','Endgame')}: ${detail.endCalibrated?t('медиана вашей шкалы','your median'):t('середина диапазона','range midpoint')} · ${t("Впечатление","OV")}: ${detail.ovCalibrated?t('медиана вашей шкалы','your median'):t('середина диапазона','range midpoint')}</small>`:''}</details>`}
function openRatingConverter(parent,g,movie){if(!parent.open||!g||document.querySelector('.rating-converter[open]'))return;const epoch=peerSessionEpoch,ctx=converterContext(movie),scale=converterScale(ctx.system),t=storageText,ownLabel=t('Вы','You'),d=document.createElement('dialog');d.className='rating-converter';d.setAttribute('aria-labelledby','converter-title');d.dataset.localizedLabel='';let peers=peerLibraries.slice(),loading=true,failed=false,method=movie?(localStorage.getItem('xgame-convert-film-method:'+reportUser)==='percentile'?'percentile':'linear'):crossMethod;const coverUrl=typeof g.cover==='string'&&/^https?:\/\//i.test(g.cover)?g.cover:'';d.innerHTML=`<div class="converter-head"><div><span class="converter-eyebrow">XGAMEINDEX / ${t('ОЦЕНКИ','RATINGS')}</span><h2 id="converter-title">${t('Конвертер оценок','Rating converter')}</h2></div><button type="button" class="converter-close" data-close aria-label="${t('Закрыть','Close')}">×</button></div><div class="converter-titlebar">${coverUrl?`<img src="${esc(coverUrl)}" alt="" loading="lazy">`:''}<div><h3 data-custom-title>${esc(displayTitle(g))}</h3><p>${[g.year,movie?(g.type==='tv'?t('Сериал','TV series'):t('Фильм','Movie')):t('Игра','Game')].filter(Boolean).map(esc).join(' · ')}</p></div></div><div class="converter-scale"><span>${t('В вашей системе','Your rating system')}</span><strong>${converterSystemLabel(ctx.system)}</strong></div><div class="converter-method${movie?'':' converter-method-three'}" role="group" aria-label="${t('Метод конвертации','Conversion method')}"><button type="button" data-method="linear">${t('Пропорция','Proportional')}</button><button type="button" data-method="percentile">${t('Статистика','Statistical')}</button>${movie?'':`<button type="button" data-method="criteria">${t('По критериям','By criteria')}</button>`}</div><p class="converter-explain"></p><div class="converter-status" role="status"></div><div class="converter-rows"></div><footer class="converter-foot"><span>${t('Исходные оценки не изменяются.','Original ratings are never changed.')}</span><button type="button" data-refresh>${t('Обновить','Refresh')}</button></footer>`;
 const draw=()=>{if(!d.open||epoch!==peerSessionEpoch)return;for(const b of d.querySelectorAll('[data-method]')){const active=b.dataset.method===method;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))}d.querySelector('.converter-explain').textContent=method==='criteria'?t('Переносит 4 критерия и преобразует эндгейм и впечатление. Бонус прохождений не переносится.','Transfers 4 criteria and maps Endgame and OV. Replay bonus is not transferred.'):method==='linear'?t('Перевод между шкалами без изменения относительного значения оценки.','Rescales the original rating without changing its relative value.'):t('Сопоставляет положение оценки в личных библиотеках. При недостатке данных — пропорциональный перевод.','Matches rating percentiles across libraries. Uses proportional conversion if data is insufficient.');d.querySelector('.converter-status').textContent=loading?t('Обновляем общие библиотеки…','Refreshing shared libraries…'):failed?t('Не удалось обновить библиотеки. Показаны доступные данные.','Could not refresh libraries. Showing available data.'):peers.length?'':t('Другие общие библиотеки недоступны.','No other shared libraries available.');d.querySelector('[data-refresh]').disabled=loading;const rows=converterRows(g,movie,ctx,peers,method);d.querySelector('.converter-rows').innerHTML=rows.map(row=>{const rated=row.status==='rated',n=rated?row.value/scale*100:0,color=rated?gameTier(n).color:'#858b96',mode=row.mode==='same'?t('Та же система','Same system'):row.mode==='criteria'?t('По критериям','By criteria'):row.mode==='criteria-fallback'?t('Не все критерии доступны · пропорция','Missing criteria · proportional'):row.mode==='fallback'?t('Мало данных · пропорция','Limited data · proportional'):row.mode==='percentile'?t('Статистическая','Statistical'):t('Пропорциональная','Proportional'),desc=rated?`${t('Исходная','Original')}: ${converterFormat(row.rating.score,row.rating.scale)} / ${row.rating.scale} · ${mode}`:row.status==='related'?t('Сериал есть, но оценка за другой сезон или период','Series found, different season or range'):row.status==='ambiguous'?t('Несколько совпадений — требуется уточнение','Multiple matches — needs clarification'):row.status==='unrated'?t('Есть в библиотеке · без оценки','In library · unrated'):t('Нет совпадения в библиотеке','No matching entry in library');return `<article class="converter-row" style="--converter-color:${color}"><div class="converter-row-head"><div class="converter-person">${window.XHub?.mark(row.name,row.own)||''}<strong data-custom-title>${esc(row.name)}</strong>${row.own?`<span class="converter-you">${ownLabel}</span>`:''}</div><div class="converter-value">${rated?converterFormat(row.value,scale):'—'}${rated?`<small> / ${scale}</small>`:''}</div></div><div class="converter-track"><i style="width:${rated?Math.max(0,Math.min(100,n)):0}%"></i></div><p>${row.scope?esc(row.scope)+' · ':''}${desc}</p>${row.detail?converterDetailMarkup(row.detail):''}</article>`}).join('')};
 const refresh=async()=>{loading=true;failed=false;draw();try{const fresh=await fetchPeers();if(!d.open||epoch!==peerSessionEpoch)return;peers=fresh}catch{failed=true}finally{loading=false;draw()}};d.querySelector('[data-close]').onclick=()=>d.close();d.querySelector('[data-refresh]').onclick=refresh;for(const b of d.querySelectorAll('[data-method]'))b.onclick=()=>{method=b.dataset.method;if(!movie)crossMethod=method;try{localStorage.setItem((movie?'xgame-convert-film-method:':'xgame-convert-method:')+reportUser,method)}catch{}draw()};d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});d.onclose=()=>{d.remove();if(parent.open&&epoch===peerSessionEpoch)parent.querySelector('[data-open-converter]')?.focus()};document.body.append(d);d.showModal();draw();refresh()}
// Share catalog metadata only. Never seed another user's assessment or row id.
function peerDraft(g,movie){
 const keys=movie?'name year genre studio themes director cast tmdb_id original_title original_name overview community votes english':'name year genre studio publisher features rawg_id steam_id overview slug';
 const draft=structuredClone(Object.fromEntries(keys.split(' ').filter(k=>g[k]!=null).map(k=>[k,g[k]])));
 draft.cover=discoverySafeUrl(g.cover);
 draft.backdrop=discoverySafeUrl(g.backdrop);
 if(movie)draft.type=g.type==='tv'?'tv':'movie';
 if(movie&&g.type==='tv'){
   const season=converterScope(g);
   if(season&&season!==converterScope(draft))draft.customTitle=draft.name+' S'+season.replace('-','-S');
 }
 return draft;
}
function peerActions(d,g,movie){
 if(!peerActive||!ownView||!reportUser||!g)return;
 const owner=reportUser,epoch=peerSessionEpoch,t=storageText,source=ownView;
 const valid=()=>owner===reportUser&&epoch===peerSessionEpoch&&cinema===movie;
 const current=()=>valid()&&d.open&&peerActive&&source===ownView;
 const draft=peerDraft(g,movie),card={...draft,kind:movie?'film':'game'};
 const same=x=>{
   if(movie&&g.type==='tv'&&converterScope(g)!==converterScope(x))return false;
   return !!converterIdentity(g,x,movie);
 };
 const mine=movie?source.films.find(same):converterMatch(g,source.games,false).entry;
 const row=document.createElement('div');
 row.className='peer-tools';row.dataset.localizedLabel='';
 const button=(key,title)=>{
   const b=document.createElement('button');b.type='button';b.dataset.peerAction=key;b.textContent=title;row.append(b);return b;
 };
 const add=button('add',mine?t('Открыть мою карточку','Open my entry'):t('＋ Добавить к себе','＋ Add to my library'));
 add.className='peer-add';
 d.querySelector('.live-total').append(row);
 d.addEventListener('close',()=>row.remove(),{once:true});
 add.onclick=()=>{
   if(!current()||busy||!ratingReady)return;
   const ready=()=>valid()&&writeAllowed()&&!busy&&!document.querySelector('dialog[open]');
   d.addEventListener('close',()=>{
     if(!valid()||source!==ownView||busy||d.open)return;
     window.xgiNav.takeCard();
     if(!ready())return;
     edit(mine?.id||null,draft);
     const choice=document.querySelector('dialog[data-rating-choice][open]');
     if(choice)choice.addEventListener('close',()=>{
       if(ready()&&(movie?filmChosen:ratingChoice))edit(null,draft);
     },{once:true});
   },{once:true});
   window.xgiNav?.releaseCard(d);
   d.close();
 };
 if(mine)return;
 const cloud=accountSave(card),key=discoveryKey(card);
 const save=button('save',''),status=document.createElement('small');
 status.setAttribute('role','status');row.append(status);
 const found=p=>p.saved.find(x=>tasteKey(x)===tasteKey(card)&&(discoveryKey(x)===key||(!movie&&same(x))));
 const redraw=()=>{
   const saved=!!found(discoveryPrefs(owner));
   save.setAttribute('aria-pressed',String(saved));
   save.textContent=movie?(saved?t('✓ В желаемом','✓ On watchlist'):t('В желаемое','Add to watchlist')):(saved?t('✓ Интересно','✓ Interested'):t('Интересно','Interested'));
   const s=cloud&&accountList(owner,movie);
   status.textContent=!cloud?t('Только на этом устройстве','Only on this device'):s.failed&&s.edits.length?t('Сохранено локально. Синхронизация ожидается.','Saved locally. Sync pending.'):'';
 };
 save.onclick=()=>{
   if(!current())return;
   const prefs=discoveryPrefs(owner),old=found(prefs);
   if(old)prefs.saved=prefs.saved.filter(x=>x!==old);
   else{
     prefs.saved.push(card);
     prefs.hidden=prefs.hidden.filter(k=>k!==key);
     prefs.played=prefs.played?.filter(k=>k!==key)||[];
     if(prefs.rejected)delete prefs.rejected[key];
   }
   if(accountSave(old||card))changeBookmark(owner,old||card,old?null:card);
   const ok=discoveryWrite(owner,prefs);redraw();
   if(!ok&&!cloud)status.textContent=t('Не удалось сохранить','Could not save');
 };
 redraw();
 if(cloud){
   const update=()=>{if(current())redraw()};
   window.addEventListener('xgi-list-changed',update);
   d.addEventListener('close',()=>window.removeEventListener('xgi-list-changed',update),{once:true});
   const s=accountList(owner,movie);
   if(!s.running&&(!s.checked||Date.now()-s.checked>30000))syncList(owner,movie);
 }
}


function showPeerScores(d,g,movie){d.querySelector('[data-peer-scores]')?.remove();d.querySelector('[data-open-converter]')?.remove();if(!g)return;const anchor=d.querySelector('.rank-center')||d.querySelector('.modalhead');if(!anchor)return;const button=document.createElement('button');button.type='button';button.className='converter-trigger';button.dataset.openConverter='';button.dataset.localizedLabel='';button.setAttribute('aria-haspopup','dialog');button.innerHTML=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a7 6 0 0 1 14 0v2M16 4a4 4 0 0 1 0 7m2 3q4 1 4 7"/></svg>${storageText('Оценки друзей','Friends’ ratings')}`;button.onclick=()=>openFriendScores(d,g,movie);anchor.append(button);if(peerActive)peerActions(d,g,movie)}


function mountTopicStats(){if(page!=='Статистика'||document.getElementById('topic-stats')||document.querySelector('.analytics-page'))return;const list=cinema?films:games,groups=cinema?['Темы']:Object.keys(featureGroups);const panel=document.createElement('section');panel.id='topic-stats';panel.className='stat';const en=siteLanguage==='en',names={'Темы':'Themes','Механики':'Mechanics','Сеттинги':'Settings','Режимы':'Modes','Перспектива':'Perspective'};for(const group of groups){const m=new Map();for(const g of list)for(const v of parts(cinema?g.themes:g.features)){if(!cinema&&featureGroup(v)!==group)continue;const a=m.get(v)||[];a.push(g);m.set(v,a)}const h=document.createElement('h3');h.textContent=en?names[group]:group;panel.append(h);const table=document.createElement('table');table.innerHTML='<tr><th>'+ (en?'Category':'Категория')+'</th><th>'+ (en?'Count':'Количество')+'</th><th>'+ (en?'Average':'Средняя оценка')+'</th></tr>';for(const [v,a] of [...m].sort((x,y)=>y[1].length-x[1].length)){const scores=a.map(g=>cinema?filmAggregateScore(g):peerScore(g,maxMode)).filter(x=>x>0);const tr=document.createElement('tr');const td=document.createElement('td');const b=document.createElement('button');b.textContent=cinema?themeDisplay(v):genreLabel(v);b.dataset.localizedLabel='';b.onclick=()=>{groupFilter={key:cinema?'themes':'features',value:v};$('search').value='';$('genre').value='';page='Библиотека';render()};td.append(b);tr.append(td);for(const value of [a.length,scores.length?(scores.reduce((s,x)=>s+x,0)/scores.length).toFixed(1):'—']){const cell=document.createElement('td');cell.textContent=value;tr.append(cell)}table.append(tr)}panel.append(table)}$('content').append(panel);}

// Personal, read-only content-based model. Scores are normalized only for modeling.
function insightTags(g,movie){
 const fields=movie?['genre','themes','director']:['genre','features','studio'];
 return [...new Set(fields.flatMap(k=>{const raw=parts(g[k]);const values=k==='genre'?raw.map(movie?filmGenreName:genreCanonical):k==='themes'?raw.map(themeCanonical):k==='features'?raw.map(genreCanonical):raw.map(v=>v.trim().normalize('NFKC').toLowerCase());return values.filter(Boolean).map(v=>k+':'+v);}))];
}
// Each row is evaluated with its own scoring rules, including imported historical ratings.
function insightScore(g,movie,max){return converterRating(g,movie,max).normal}
// 2.3.5. Cache public catalog fields only. Never persist a personal prediction in this cache.
const profilePrefix='xgi-profile235:',profileTTL=7*86400000,profileJobs=new Map(),profileMemory=new Map();
function profileKey(g,movie){
 const id=Number(movie?g.tmdb_id:g.rawg_id);
 return Number.isSafeInteger(id)&&id>0?profilePrefix+(movie?(g.type==='tv'?'tv':'movie'):'game')+':'+id:'';
}
function readProfile(key){
 if(!key)return;
 try{
  const entry=profileMemory.get(key)||JSON.parse(localStorage.getItem(key));
  if(entry?.data&&Date.now()-entry.at<profileTTL){profileMemory.set(key,entry);return entry.data}
 }catch{}
}
function cinemaCredits(x,type){
 const crew=type==='tv'?x.created_by:(x.credits?.crew||[]).filter(a=>a.job==='Director');
 return {studio:(x.production_companies||[]).map(a=>a.name).join(', '),collectionId:x.belongs_to_collection?.id||0,
 directorIds:(crew||[]).map(a=>a.id).filter(Boolean),original_title:x.original_title,original_name:x.original_name};
}
function requestProfile(g,movie){
 const key=profileKey(g,movie);
 if(!key||readProfile(key))return Promise.resolve(false);
 if(profileJobs.has(key))return profileJobs.get(key);
 const task=(async()=>{
  const type=g.type==='tv'?'tv':'movie';
  const x=movie?await tmdb({action:'details',id:g.tmdb_id,type,language:'en-US'}):await rawg({action:'details',id:g.rawg_id});
  if(!x||+x.id!==Number(movie?g.tmdb_id:g.rawg_id))return false;
  const data=movie?{...cinemaCredits(x,type),cast:(x.credits?.cast||[]).slice(0,15).map(a=>({id:a.id,name:a.name})),
   director:(type==='tv'?x.created_by||[]:(x.credits?.crew||[]).filter(a=>a.job==='Director')).map(a=>a.name).join(', ')}
   :{studio:(x.developers||[]).map(a=>a.name).join(', ')};
  data.votes=Number(movie?x.vote_count:x.ratings_count)||0;
  data.community=Math.min(100,Number(movie?x.vote_average*10:x.rating*20)||0);
  const entry={at:Date.now(),data};
  profileMemory.set(key,entry);
  if(profileMemory.size>300)profileMemory.delete(profileMemory.keys().next().value);
  putDisposableCache(key,JSON.stringify(entry),profilePrefix,profileTTL,200,900000);
  return true;
 })().catch(()=>false).finally(()=>profileJobs.delete(key));
 profileJobs.set(key,task);return task;
}
async function loadProfiles(items,movie,current,refresh){
 let next=0,changed=false;
 async function worker(){while(current()&&next<items.length){if(await requestProfile(items[next++],movie))changed=true}}
 await Promise.all([worker(),worker()]);
 if(changed&&current())refresh();
}
function withProfile(g,movie){
 const p=readProfile(profileKey(g,movie));if(!p)return g;
 const out={...g};
 for(const k of Object.keys(p))if(!out[k]&&!(k==='cast'&&g.castManual))out[k]=p[k];
 return out;
}
function familySignals(g,tags){
 const name=xaNorm(String(g.original_title||g.original_name||g.english?.name||g.name||'').split(/:| — /)[0])
  .replace(/^(the|a|an) /,'').replace(/^(?:gta|гта)(?=\s|\d|[ivx]+$|$)/,'grand theft auto ')
  .replace(/^rdr(?=\s|\d|$)/,'red dead redemption ').replace(/^fh(?=\s|\d|$)/,'forza horizon ').trim();
 const base=name.replace(/\s+(?:(?:part|chapter|season|часть|сезон) )?(?:s\d+|[ivx]+|\d+)$/,'');
 if(base.length>=4){
  tags.add('series:'+base);
  if(base!==name)tags.add('numbered:'+base);
 }
 if(/^grand theft auto /.test(name))tags.add('series:grand theft auto');
 if(g.collectionId)tags.add('collection:'+g.collectionId);
 if(g.type==='tv'&&g.tmdb_id)tags.add('show:'+g.tmdb_id);
}
function forecastCriteria(neighbors,system){
 const values={},rows=neighbors.filter(r=>r.system===system).map(r=>({w:r.w,v:xaCriteria(r.g,system)}));
 if(system==='film10')return {values};
 const keys=xaSystemKeys(system);
 for(const k of keys){
  const cap=system==='game10'?10:({endgame:1.3,impression:1.5,filmImpression:2})[k]||10;
  let total=0,weight=0;
  for(const {w,v} of rows)if(v[k]>0){total+=Math.min(cap,v[k])*w;weight+=w}
  if(weight)values[k]=total/weight;
 }
 if(!keys.every(k=>values[k]>0))return {values};
 const total=system==='game100'?calc({...values}).rating:system==='game10'?maxBase(values)*10:filmBase({...values,filmSystem:'detailed'});
 return {values,total};
}
function forecastReasons(r){
 const t=storageText,series=t('серия','franchise');
 const labels={numbered:series,series,show:t('тот же сериал','same show'),collection:series,actor:t('актёры','cast'),director:r.g.type==='tv'?t('создатели','creators'):t('режиссёр','director'),studio:t('студия','studio'),genre:t('жанр','genre'),features:t('механики','features'),themes:t('темы','themes')};
 return [...new Set(Object.keys(labels).filter(k=>r.shared.some(x=>x.startsWith(k+':'))).map(k=>labels[k]))].join(' · ');
}
function preferenceGenres(g,movie){
 const genres=movie?parts(normalizeFilmGenres(g.genre)).map(filmGenreName):genreParts(g.genre);
 const out=new Set(genres);
 if(!movie)for(const key of genres){
   if(/RPG|role.playing/i.test(key))out.add('RPG');
   if(/shooter|^fps$|^tps$/i.test(key))out.add('Shooter');
   if(/strategy/i.test(key))out.add('Strategy');
   if(/sport/i.test(key))out.add('Sports');
   if(/^sim$/i.test(key))out.add('Simulation');
   if(/action/i.test(key))out.add('Action');
   if(/adventure/i.test(key))out.add('Adventure');
 }
 return [...out]
}
function forecastMetadata(g,movie){
 g=withProfile(g,movie);
 const tags=new Set(insightTags(g,movie).filter(k=>!k.startsWith('studio:')&&!k.startsWith('director:')));
 for(const k of preferenceGenres(g,movie))tags.add('genre:'+k);
 for(const n of companyParts(g.studio||''))if(xaNorm(n))tags.add('studio:'+xaNorm(n));
 if(movie){
  for(const k of parts(g.genre))if(!cinemaGenrePool.includes(filmGenreName(k)))tags.add('themes:'+themeCanonical(k));
  for(const n of [...parts(g.director),...parts(g.english?.director)])if(xaNorm(n))tags.add('director:'+xaNorm(n));
  for(const id of Array.isArray(g.directorIds)?g.directorIds:[])tags.add('director:#'+id);
  for(const a of (Array.isArray(g.cast)?g.cast:[]).slice(0,15)){
   const id=a?.id?'#'+a.id:xaNorm(a?.name||a);if(id)tags.add('actor:'+id);
  }
 }
 familySignals(g,tags);
 return [...tags];
}
function insightModel(list,movie,max,exclude){
 const rows=[],tags=new Map(),frequency=new Map();
 for(const g of list){
  if(g===exclude||exclude?.id&&String(exclude.id)===String(g.id))continue;
  const r=converterRating(g,movie,max);if(!(r.normal>0))continue;
  const row={g,y:r.normal,system:r.system,tags:insightTags(g,movie),signals:forecastMetadata(g,movie)};
  rows.push(row);
  for(const k of row.tags){const a=tags.get(k)||{n:0,sum:0};a.n++;a.sum+=row.y;tags.set(k,a)}
  for(const k of row.signals)frequency.set(k,(frequency.get(k)||0)+1);
 }
 const mean=rows.reduce((s,x)=>s+x.y,0)/(rows.length||1);
 return {rows,mean,tags,frequency,movie,max,system:analyticsSystem(movie,max)};
}
function insightPredict(model,g,movie){
 if(model.rows.length<5)return null;
 g=withProfile(g,movie);
 const signals=forecastMetadata(g,movie),target=new Set(signals),matches=[];
 const strength=k=>{
  const field=k.split(':')[0],n=model.frequency.get(k)||0;
  const base=({series:4,numbered:7,collection:7,show:10,actor:1.35,director:2.6,studio:movie?1.55:2.6,genre:1.4,features:.8,themes:1.3})[field]||1;
  return base*Math.min(1.6,Math.max(.35,Math.log((model.rows.length+3)/(n+1))*.49))
 };
 const weights=new Map(signals.map(k=>[k,strength(k)]));
 for(const r of model.rows){
  const shared=r.signals.filter(k=>target.has(k));if(!shared.length)continue;
  const dy=g.year&&r.g.year?Math.abs(+g.year-r.g.year):null;
  const proximity=dy==null||!Number.isFinite(dy)?1:.55+.85*Math.exp(-dy/6);
  const sameType=!movie||!g.type||!r.g.type||g.type===r.g.type;
  const groups={};
  for(const k of shared){
   const field=k.split(':')[0],v=weights.get(k);
   if(field==='director'){groups.director=Math.max(groups.director||0,v);continue}
   groups[field]=Math.min(({actor:3.6,studio:3.6,director:5.4,genre:4,features:4,themes:4})[field]||20,(groups[field]||0)+v);
  }
  const family=Math.max(groups.show||0,groups.collection||0,(groups.numbered||0)+(groups.series||0));
  const extra=['genre','features','themes','actor','director','studio'].reduce((s,k)=>s+(groups[k]||0),0);
  const evidence=family+extra;
  // A spin-off is weaker evidence than a numbered predecessor.
  const sideStory=groups.series&&!groups.numbered&&!groups.collection&&!groups.show&&signals.some(k=>k.startsWith('numbered:'));
  const sparse=model.system==='game10'&&!r.g.features&&!r.g.studio;
  const affinity=sparse?extra+family*.55:evidence*evidence*(family?1:proximity);
  const size=r.signals.filter(k=>!k.startsWith('actor:')&&!k.startsWith('director:#')).length;
  const w=affinity*(sideStory ? .38 : 1)*(sameType?1:.4)*(model.system===r.system?1:.72)/Math.sqrt(Math.max(1,size));
  matches.push({...r,shared,w});
 }
 if(!matches.length)return null;
 // Use all ties. Library order (often sorted by score) must never break prediction ties.
 matches.sort((a,b)=>b.w-a.w||String(a.g.name).localeCompare(String(b.g.name)));
 const cut=matches[11]?.w||0,neighbors=matches.filter(x=>x.w>=cut);
 const sum=neighbors.reduce((s,x)=>s+x.w,0);
 const breakdown=forecastCriteria(neighbors,model.system);
 const typeRows=movie&&g.type?model.rows.filter(r=>r.g.type===g.type):[];
 const baseline=typeRows.length?(typeRows.reduce((s,r)=>s+r.y,0)+8*model.mean)/(typeRows.length+8):model.mean;
 const prior=model.system==='game10'?22:movie?Math.min(32,Math.max(2,model.rows.length/9)):6,score=(baseline*prior+neighbors.reduce((s,r)=>s+r.y*r.w,0))/(prior+sum);
 const coverage=neighbors.reduce((a,r)=>a+(r.system===model.system?r.w:0),0)/(sum+prior);
 const blended=breakdown.total>0?score+(breakdown.total-score)*.55*coverage:score;
 const effective=sum*sum/neighbors.reduce((s,r)=>s+r.w*r.w,0);
 const paired=!movie&&neighbors.filter(r=>r.shared.length>=2&&r.shared.some(k=>k.startsWith("features:"))).length>=3;
 const confidence=effective>=5&&sum>10&&neighbors[0].shared.some(k=>!k.startsWith('genre:'))&&neighbors[0].shared.length>=2?'high':effective>=2&&(sum>=3||paired)?'medium':'low';
 // A catalog rating helps distinguish otherwise identical sparse descriptions.
 // It never contributes more than six points to the estimate, and is ignored without votes.
 const trust=(g.votes||0)/((g.votes||0)+(movie?240:120));
 const correction=g.community>0?Math.max(-6,Math.min(6,(g.community-(movie?68:72))*.36))*trust:0;
 return {score:Math.min(100,Math.max(0,blended+correction+(movie?0:playAdjustment(model,signals)))),criteria:breakdown.values,neighbors,confidence,system:model.system,prior,correction};
}

function insightBacktest(model,movie,max){
 const list=model.rows.map(r=>r.g);if(list.length<6)return null;
 const sample=list.length<=200?list:Array.from({length:200},(_,i)=>list[Math.floor(i*list.length/200)]);let n=0,modelError=0,baselineError=0;
 for(const g of sample){const training=insightModel(list,movie,max,g),p=insightPredict(training,g,movie);if(!p)continue;const actual=insightScore(g,movie,max);n++;modelError+=Math.abs(actual-p.score);baselineError+=Math.abs(actual-training.mean);}
 return n?{n,total:sample.length,mae:modelError/n,baseline:baselineError/n}:null;
}
function insightDisplay(score,movie,max){return (movie?filmChoice==='detailed':!max)?`${Math.round(score)} / 100`:`${(score/10).toFixed(1)} / 10`;}
function forecastMarkup(p,system){
 const t=storageText,scale=converterScale(system),movie=system.startsWith('film');
 if(!p)return `<p class="forecast-empty">${t('Для прогноза нужно хотя бы пять оценённых работ и совпадение с ними. Проверь жанры и характеристики.','Rate at least five titles and add matching genres or other details to get a prediction.')}</p>`;
 const fmt=y=>converterFormat(y*scale/100,scale);
 const confidence={high:t('Много совпадений','Strong matches'),medium:t('Есть совпадения','Some matches'),low:t('Мало данных','Limited evidence')}[p.confidence];
 const names={impression:t('Впечатление','Impression'),filmImpression:t('Впечатление','Impression')};
 const criteria=system==='film10'?[]:xaSystemKeys(system).map(k=>{
  const mult=system!=='game10'&&['endgame','impression','filmImpression'].includes(k);
  const max=mult?({endgame:1.3,impression:1.5,filmImpression:2})[k]:10;
  let value=p.criteria?.[k];
  let label=value==null?'—':value.toFixed(1)+' / 10';
  if(mult&&value!=null){
   const levels=k==='filmImpression'?['E','D','C','B','A','S'].map((s,i)=>[filmImpressionMultiplier(i+1),s]):tierOptions[k].slice(0,-1);
   const [v,letter]=levels.reduce((a,b)=>Math.abs(b[0]-value)<Math.abs(a[0]-value)?b:a);
   value=v;label=letter+' · ×'+v.toFixed(1)
  }
  return `<div class="forecast-item"><span>${names[k]||xaLabel(k)}</span><b>${label}</b><div><i style="width:${(value||0)/max*100}%"></i></div></div>`
 });
 const examples=p.neighbors.slice(0,5).map(r=>`<li><span>${esc(displayTitle(r.g))}<small style="display:block;color:var(--muted);font-weight:400">${forecastReasons(r)}</small></span><b>${fmt(r.y)} / ${scale}</b></li>`).join('');
 return `<div class="forecast-summary"><strong style="color:${gameTier(p.score).color}">${fmt(p.score)}<small> / ${scale}</small></strong><span>${confidence}<small>${t('Похожих оценок','Similar ratings')} · ${p.neighbors.length}</small></span></div>
 ${criteria.length?`<div class="forecast-grid">${criteria.join('')}</div><p class="forecast-note">${t('Итог учитывает похожие оценки и, когда есть все критерии, твою формулу. Множители показаны по ближайшему уровню. Прочерк означает, что данных нет.','The estimate combines similar ratings with your formula when all criteria are available. Multipliers show the nearest tier. A dash means no data.')}</p>`:`<p class="forecast-note">${t('При прямой оценке кино прогнозируется только общий балл.','Direct movie ratings use a single overall score.')}</p>`}
 ${p.correction?`<p class="forecast-note">${t('Поправка по оценкам зрителей или игроков','Community rating adjustment')} · ${p.correction>0?'+':''}${(p.correction*scale/100).toFixed(scale===10?2:1)} / ${scale}</p>`:''}
 <h3>${t('Похожие работы в библиотеке','Similar titles in your library')}</h3><ul class="forecast-examples">${examples}</ul>`;
}
function mountPrediction(target){
 if(peerActive||!target)return;
 const tools=target.querySelector('.editor-rating-tools');
 if(!tools||tools.querySelector('[data-insight-prediction]'))return;
 const b=document.createElement('button');b.type='button';b.dataset.insightPrediction='';b.dataset.localizedLabel='';
 const t=storageText;b.innerHTML='<svg aria-hidden="true" width="15" height="15" viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="1.7"><path d="M2 15l5-6 4 3 7-8m-6 0h6v6"/></svg> '+t('Прогноз','Predict');b.setAttribute('aria-label',t('Прогноз моей оценки','Predict my rating'));b.setAttribute('aria-haspopup','dialog');tools.append(b);
 b.onclick=()=>{
  const draft=xaDraft();if(!draft||draft.dialog!==target||draft.foreign)return;
  const {g,movie,max,system,form}=draft,list=movie?films:games;
  const existing=list.find(x=>String(x.id)===form.dataset.recordId)||converterMatch(g,list,movie).entry;
  const prediction=insightPredict(insightModel(list,movie,max,existing),g,movie);
  const forecastOwner=reportUser;
  const d=document.createElement('dialog');d.className='forecast-dialog';d.dataset.localizedLabel='';d.setAttribute('aria-labelledby','forecast-title');
  d.innerHTML=`<div class="converter-head"><div><small>${t('Прогноз оценки','Rating prediction')} · ${converterSystemLabel(system)}</small><h2 id="forecast-title">${esc(g.customTitle||g.name||t('Новая запись','New title'))}</h2></div><button type="button" data-close aria-label="${t('Закрыть','Close')}">×</button></div><div data-summary>${forecastMarkup(prediction,system)}</div>`;
  requestProfile(g,movie).then(changed=>{
   if(!d.open||!target.open||peerActive||forecastOwner!==reportUser)return;
   if(!changed){if(existing)analyticsRecordForecast(existing,prediction,list,movie,max,forecastOwner);return}
   const updated=insightPredict(insightModel(list,movie,max,existing),g,movie);
   d.querySelector('[data-summary]').innerHTML=forecastMarkup(updated,system);
   if(existing)analyticsRecordForecast(existing,updated,list,movie,max,reportUser);
  });
  d.querySelector('[data-close]').onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal();
 }
}

// Rating hint is a viewport overlay, not a child of the clipped poster card.
let activeTierHint=null,tierHintNode=null;
function hideTierHint(){if(activeTierHint){activeTierHint.removeAttribute('aria-describedby');activeTierHint=null}if(tierHintNode)tierHintNode.hidden=true}
function positionTierHint(){if(!activeTierHint?.isConnected||!tierHintNode)return hideTierHint();const r=activeTierHint.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)return hideTierHint();const w=tierHintNode.offsetWidth,h=tierHintNode.offsetHeight;const x=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2));let y=r.top-h-8;if(y<8)y=r.bottom+8;tierHintNode.style.left=x+'px';tierHintNode.style.top=Math.max(8,Math.min(innerHeight-h-8,y))+'px'}
function showTierHint(el){if(!el?.dataset.tip||document.querySelector('dialog[open]'))return;hideTierHint();if(!tierHintNode){tierHintNode=document.createElement('div');tierHintNode.id='rating-tier-tooltip';tierHintNode.className='rating-tier-tooltip';tierHintNode.setAttribute('role','tooltip');tierHintNode.dataset.localizedLabel='';document.body.append(tierHintNode)}activeTierHint=el;el.setAttribute('aria-describedby',tierHintNode.id);tierHintNode.textContent=el.dataset.tip;const color=getComputedStyle(el).getPropertyValue('--tier-color').trim()||getComputedStyle(el.closest('.rating')||el).color;tierHintNode.style.setProperty('--hint-color',color);tierHintNode.hidden=false;positionTierHint()}
document.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const el=e.target.closest?.('.tier-score[data-tip]');if(el&&el!==activeTierHint)showTierHint(el)});
document.addEventListener('pointerout',e=>{if(activeTierHint&&activeTierHint.contains(e.target)&&!activeTierHint.contains(e.relatedTarget)&&document.activeElement!==activeTierHint)hideTierHint()});
document.addEventListener('focusin',e=>{const el=e.target.closest?.('.tier-score[data-tip]');if(el)showTierHint(el);else hideTierHint()});
document.addEventListener('focusout',e=>{if(e.target===activeTierHint)hideTierHint()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTierHint()});
document.addEventListener('pointerdown',e=>{if(!activeTierHint?.contains(e.target))hideTierHint()});
window.addEventListener('scroll',hideTierHint,true);window.addEventListener('resize',hideTierHint);
new MutationObserver(()=>{if(activeTierHint&&(!activeTierHint.isConnected||document.querySelector('dialog[open]')))hideTierHint()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});

// Personal discovery: catalog candidates are fetched independently of title search and ranked locally.
const discoveryRawGenres={'Action':'action','Adventure':'adventure','Action-Adventure':'action','RPG':'rpg','Strategy':'strategy','Shooter':'shooter','Casual':'casual','Simulation':'simulation','Puzzle':'puzzle','Arcade':'arcade','Platformer':'platformer','Racing':'racing','Sports':'sports','Fighting':'fighting','Family':'family','Board Games':'board-games','Card Game':'card','MMO':'massively-multiplayer','Indie':'indie'};
const discoveryMovieGenres={28:'Action',12:'Adventure',16:'Animation',35:'Comedy',80:'Crime',99:'Documentary',18:'Drama',10751:'Family',14:'Fantasy',36:'History',27:'Horror',10402:'Music',9648:'Mystery',10749:'Romance',878:'Science Fiction',10770:'TV Movie',53:'Thriller',10752:'War',37:'Western'};
const discoveryTVGenres={10759:'Action & Adventure',16:'Animation',35:'Comedy',80:'Crime',99:'Documentary',18:'Drama',10751:'Family',10762:'Kids',9648:'Mystery',10763:'News',10764:'Reality',10765:'Sci-Fi & Fantasy',10766:'Soap',10767:'Talk',10768:'War & Politics',37:'Western'};
const discoveryPending=new Map(),discoveryState=new Map();
function discoveryText(ru,en){return siteLanguage==='en'?en:ru}
function discoverySafeUrl(v){return typeof v==='string'&&/^https:\/\//i.test(v)?v:''}
function discoveryKey(g){if(g.kind==='film'?!g.tmdb_id:!g.rawg_id&&!g.steam_id)return tasteKey(g)+':local:'+converterNorm(g.name)+':'+(g.year||0);if(g.steam_id&&!g.rawg_id)return 'steam:'+g.steam_id;return g.kind==='film'?`${g.type==='tv'?'tv':'movie'}:${g.tmdb_id}`:`game:${g.rawg_id}`}
function discoveryCandidate(x,type){const movie=type!=='game',name=x.title||x.name;if(!x||!Number.isSafeInteger(+(x.id??x.steam_id))||+(x.id??x.steam_id)<=0||!name||x.adult)return null;const img=p=>typeof p==='string'&&/^\/[\w.-]+$/.test(p)?'https://image.tmdb.org/t/p/w780'+p:'';return {kind:movie?'film':'game',type:movie?type:undefined,name:String(name),original_title:x.original_title,original_name:x.original_name,year:+String(x.release_date||x.first_air_date||x.released||'').slice(0,4)||0,tmdb_id:movie?+x.id:undefined,steam_id:movie?undefined:x.steam_id,rawg_id:movie||!x.id?undefined:+x.id,slug:x.slug,genre:movie?normalizeFilmGenres((x.genre_ids||[]).map(id=>(type==='tv'?discoveryTVGenres:discoveryMovieGenres)[id]).filter(Boolean).join(', ')):rawgGenres(x),features:movie?'':rawgFeatures(x),cover:movie?img(x.poster_path):discoverySafeUrl(x.background_image),backdrop:movie?img(x.backdrop_path):discoverySafeUrl(x.background_image),overview:String(x.overview||''),genreIds:movie?(x.genre_ids||[]).map(String):[],votes:Math.max(0,Number(movie?x.vote_count:x.ratings_count)||0),community:Math.max(0,Math.min(100,Number(movie?x.vote_average*10:x.rating*20)||0)),popularity:Math.max(0,Number(movie?x.vote_count:x.ratings_count||x.added)||0),platforms:(x.parent_platforms||[]).map(x=>+x.platform?.id).filter(Boolean)};}
function discoveryKnown(g,list,movie){if(!movie)return list.some(x=>converterIdentity(g,x,false)>0);const id=movie?'tmdb_id':'rawg_id';return list.some(a=>{if(movie&&(g.type==='tv')!==(a.type==='tv'))return false;if(g[id]&&a[id])return String(g[id])===String(a[id]);if(converterIdentity(g,a,movie))return true; // series with season-only library entries
 if(movie&&g.type==='tv'){const strip=v=>converterNorm(String(v||'').replace(/\s*(?:s(?:eason)?\s*\d+|\d+\s*сезон|сезон\s*\d+)\s*$/i,''));return [a.name,a.customTitle,a.english?.name].some(n=>strip(n)&&[g.name,g.original_name].some(m=>strip(m)===strip(n)));}return false;});}
// Per-account movie and game saves. Local storage holds a cache and unconfirmed operations.
const accountLists=new Map();
const isGameSave=g=>!!g&&g.kind!=='film'&&/^(game|steam):[1-9][0-9]{0,14}$/.test(discoveryKey(g));
const accountSave=g=>isMovieSave(g)||isGameSave(g);
const savedId=(g,movie)=>movie?+g.tmdb_id:discoveryKey(g);
const movieList=owner=>accountList(owner,true);
const isMovieSave=g=>g?.kind==='film'&&g.type!=='tv'&&Number.isSafeInteger(+g.tmdb_id)&&+g.tmdb_id>0;
function accountList(owner,movie){
 const key=(movie?'xgi-bookmarks-v1:':'xgi-game-saves-v1:')+owner;
 if(accountLists.has(key))return accountLists.get(key);
 let cached;
 try{cached=JSON.parse(localStorage.getItem(key))}catch{}
 const state={owner,key,movie,items:cached?.items||readDiscoveryPrefs(owner).saved.filter(movie?isMovieSave:isGameSave),edits:cached?.edits||[],migrated:!!cached?.migrated,failed:false};
 accountLists.set(key,state);return state;
}
function cacheList(s){
 try{localStorage.setItem(s.key,JSON.stringify({items:s.items,edits:s.edits,migrated:s.migrated}))}catch{}
}
function mergeListPrefs(prefs,s){
 prefs.saved=prefs.saved.filter(x=>!(s.movie?isMovieSave:isGameSave)(x)).concat(s.items);
 return prefs;
}
function discoveryPrefs(owner){return mergeListPrefs(mergeListPrefs(readDiscoveryPrefs(owner),movieList(owner)),accountList(owner,false))}
function changeBookmark(owner,g,card){
 const movie=isMovieSave(g),s=accountList(owner,movie),id=savedId(g,movie);
 s.items=s.items.filter(x=>savedId(x,movie)!==id);
 if(card)s.items.push(card);
 s.edits=s.edits.filter(x=>x.id!==id);
 s.edits.push({id,card});
 cacheList(s);
 syncList(owner,movie);
}
async function syncList(owner,movie){
 if(!owner||reportUser!==owner)return;
 const s=accountList(owner,movie);
 if(s.running){s.again=true;return}
 const edits=s.edits.slice();
 s.running=true;s.failed=false;s.refresh?.();
 try{
  const {data,error}=await db.rpc(movie?'xgi_movie_bookmarks':'xgi_game_bookmarks',{account:owner,legacy:s.migrated?[]:s.items,edits});
  if(error||!Array.isArray(data)||!data.every(movie?isMovieSave:isGameSave))throw Error('Movie bookmarks unavailable');
  s.edits=s.edits.filter(e=>!edits.includes(e));
  const merged=new Map(data.map(x=>[savedId(x,movie),x]));
  for(const {id,card} of s.edits)if(card)merged.set(id,card);else merged.delete(id);
  s.items=[...merged.values()];s.migrated=true;s.checked=Date.now();
  cacheList(s);
 }catch{s.failed=true}
 finally{
  s.running=false;
  window.dispatchEvent(new Event("xgi-list-changed"));
  if(s.again&&owner===reportUser){s.again=false;syncList(owner,movie)}
  else s.refresh?.();
 }
}
function refreshMovieList(){
 if(!reportUser||document.hidden)return;
 for(const movie of [true,false])if((cinema===movie&&!peerActive&&page==='AI Insights')||accountList(reportUser,movie).edits.length)syncList(reportUser,movie);
}
window.addEventListener('online',refreshMovieList);
window.addEventListener('focus',refreshMovieList);
document.addEventListener('visibilitychange',refreshMovieList);

function readDiscoveryPrefs(owner){try{const a=JSON.parse(localStorage.getItem('xgame-discovery-prefs:'+owner)||'{}');return {played:Array.isArray(a.played)?a.played:[],rejected:a.rejected||{},genres:a.genres&&typeof a.genres==='object'?a.genres:{},hidden:Array.isArray(a.hidden)?a.hidden:[],saved:Array.isArray(a.saved)?a.saved:[]}}catch{return {hidden:[],saved:[]}}}
function discoveryWrite(owner,prefs){try{const saved=prefs.saved.filter(x=>!accountSave(x)).concat(movieList(owner).items,accountList(owner,false).items);localStorage.setItem('xgame-discovery-prefs:'+owner,JSON.stringify({...prefs,saved}));return true}catch{return false}}
function discoveryGenreOptions(type){if(type==='game')return Object.entries(discoveryRawGenres).filter(([k])=>k!=='Action-Adventure').map(([name,id])=>[id,name]);return Object.entries(type==='tv'?discoveryTVGenres:discoveryMovieGenres);}
function discoveryQueries(model,filters,type,round){const movie=type!=='game',options=discoveryGenreOptions(type);const ranked=options.map(([id,n])=>{const names=movie?parts(normalizeFilmGenres(n)).map(filmGenreName):[genreCanonical(n),...(n==='Action'?['Action-Adventure']:[])];const entries=names.map(n=>model.tags.get('genre:'+n)).filter(Boolean);const count=entries.reduce((s,a)=>s+a.n,0),sum=entries.reduce((s,a)=>s+a.sum,0);return {id,n:count,d:(sum-count*model.mean)/(count+4)};}).filter(x=>x.n>=2).sort((a,b)=>b.d-a.d||b.n-a.n);const base={type,year:filters.year,platform:filters.platform,language:siteLanguage==='en'?'en-US':'ru-RU',page:round%5+1};if(filters.genre)return ['popular','top','recent'].map(mode=>({...base,genre:filters.genre,mode}));const choice=tasteLists(filters.prefs||{},type);
 const favored=[...choice.like.map(id=>({id})),...ranked.filter(x=>(movie||x.d>=0)&&!choice.exclude.includes(String(x.id))&&!choice.like.includes(String(x.id)))].slice(0,Math.max(5,choice.like.length));const first=choice.like.length?choice.like[round%choice.like.length]:favored.length?favored[round%favored.length].id:'';const second=favored.length>1?favored[(round+1)%favored.length].id:'';const seeds=movie?model.rows.filter(r=>(r.g.type==='tv')===(type==='tv')&&Number.isSafeInteger(+r.g.tmdb_id)&&+r.g.tmdb_id>0).sort((a,b)=>b.y-a.y).slice(0,10):[];const seed=seeds.length?+seeds[round%seeds.length].g.tmdb_id:0;return [...new Map([{...base,genre:first,mode:'popular'},{...base,genre:second,mode:'top'},{...base,genre:'',mode:'popular'},{...base,genre:'',mode:'recent',...(seed?{seed}: {})}].map(q=>[JSON.stringify(q),q])).values()];}
async function discoveryFetch(q,owner){const key='xgame-discovery-cache-v1:'+JSON.stringify(q),now=Date.now();try{const hit=JSON.parse(localStorage.getItem(key)||'null');if(hit&&now-hit.at<6*3600000&&Array.isArray(hit.results))return hit.results}catch{}const pendingKey=owner+':'+key;if(discoveryPending.has(pendingKey))return discoveryPending.get(pendingKey);const task=(async()=>{const {data,error}=await db.functions.invoke('catalog-proxy',{body:q});if(error||data?.error||!Array.isArray(data?.results)){let msg=data?.error||error?.message||'Invalid catalog response';try{msg=(await error.context.json()).error||msg}catch{}throw Error(msg)}if(owner===reportUser)try{putDisposableCache(key,JSON.stringify({at:now,results:data.results}),'xgame-discovery-cache-v1:',6*3600000,32,900000)}catch{}return data.results;})();discoveryPending.set(pendingKey,task);try{return await task}finally{discoveryPending.delete(pendingKey)}}
function tasteKey(g){return g.kind==='film'?(g.type==='tv'?'tv':'movie'):'game'}
function tasteLists(prefs,type){
 const obj=prefs.genres?.[type]||{};
 const ids=new Set(discoveryGenreOptions(type).map(([id])=>String(id)));
 const clean=a=>Array.isArray(a)?[...new Set(a.map(String).filter(id=>ids.has(id)))]:[];
 const exclude=clean(obj.exclude);
 return {like:clean(obj.like).filter(id=>!exclude.includes(id)),exclude}
}
function genreIdsFor(g,movie){
 const genres=preferenceGenres(g,movie);
 const ids=discoveryGenreOptions(tasteKey(g)).filter(([id,name])=>movie
  ?parts(normalizeFilmGenres(name)).map(filmGenreName).some(k=>genres.includes(k))
  :genres.includes(genreCanonical(name))).map(([id])=>String(id));
 return new Set([...(g.genreIds||[]).map(String),...ids])
}
function genreFit(g,movie,prefs){
 const ids=genreIdsFor(g,movie),p=tasteLists(prefs,tasteKey(g));
 return {blocked:p.exclude.some(id=>ids.has(id)),favorite:p.like.filter(id=>ids.has(id)).length};
}
// Learn release-era preferences only from rated titles of the same medium.
function discoveryEra(model,type){
 const now=new Date().getFullYear();
 const years=model.rows.filter(r=>tasteKey(r.g)===type&&(type!=='game'||r.y>=Math.max(65,model.mean))).map(r=>Number(r.g.year)).filter(y=>Number.isInteger(y)&&y>=1888&&y<=now+1).sort((a,b)=>a-b);
 const n=years.length;if(!n)return ()=>0;
 const quant=q=>years[Math.floor((n-1)*q)];
 const center=(quant(.5)+years.reduce((a,b)=>a+b,0)/n)/2;
 const spread=Math.max(7,quant(.75)-quant(.25)),weight=Math.min(1,n/10);
 return year=>{
  const y=Number(year);if(!Number.isInteger(y)||y<1888||y>now+5)return 0;
  const delta=center-y,dist=Math.abs(delta);
  const proximity=4*Math.exp(-dist/spread);
  const penalty=Math.min(24,Math.max(0,dist-spread*.65)*.74);
  return weight*(proximity-penalty*(delta>0?1:.38));
 };
}
// Game discovery. Do not mix feedback or peer scores into the user's predicted rating.
function playSignals(signals){
 const tags=signals.filter(k=>/^(genre|features):/.test(k)).sort().slice(0,16);
 const keys=tags.slice();
 for(let i=0;i<tags.length;i++)for(let j=i+1;j<tags.length;j++)keys.push(tags[i]+'|'+tags[j]);
 return keys
}
function playProfile(model){
 const stats=new Map();
 for(const r of model.rows)for(const k of playSignals(r.signals)){
  const v=stats.get(k)||{n:0,sum:0};v.n++;v.sum+=r.y-model.mean;stats.set(k,v)
 }
 return stats
}
function playAdjustment(model,signals){
 const stats=model.playStats??=playProfile(model);
 let sum=0,w=0;
 for(const k of playSignals(signals)){
  const a=stats.get(k);if(!a||a.n<2)continue;
  const weight=k.includes('|')?3:1;
  sum+=weight*a.sum/(a.n+3);w+=weight
 }
 return Math.max(-7,Math.min(7,.55*sum/Math.max(1,w)))
}
function playPeers(model){
 const result=new Map(),ids=g=>[g.rawg_id&&'g'+g.rawg_id,g.steam_id&&'s'+g.steam_id, ...(!g.rawg_id&&!g.steam_id&&g.year?[converterNorm(g.name)+'@'+g.year]:[])].filter(Boolean);
 const mine=gameLookup(model.rows,r=>r.g);
 for(const peer of peerLibraries){
  if(peer.name===reportUser)continue;
  const max=peerMax(peer),x=[],y=[],others=[],seen=new Set();
  for(const g of peer.library){
   if(g.kind==='film')continue;
   const score=insightScore(g,false,max);if(!score)continue;
   const r=mine.find(g);
   if(r){if(!seen.has(r)){seen.add(r);x.push(r.y);y.push(score)}}
   else others.push({g,score})
  }
  const corr=x.length>=5?comparisonCorrelation(x,y):0;
  if(!(corr>=.3))continue;
  for(const {g,score} of others)for(const id of ids(g)){
   const impact=Math.max(-6,Math.min(6,(score-70)*.3))*corr*x.length/(x.length+5);
   const a=result.get(id)||{boost:0,top:0};
   a.boost+=impact;
   if(score>=80&&impact>a.top)Object.assign(a,{top:impact,name:peer.name,score});
   result.set(id,a)
  }
 }
 return g=>ids(g).map(k=>result.get(k)).find(Boolean)
}
function playFeedback(prefs){
 const map=new Map();
 for(const [keys,sign] of [...prefs.saved.filter(g=>tasteKey(g)==='game').map(g=>[insightTags(g,false),1]),...Object.values(prefs.rejected||{}).filter(Array.isArray).map(keys=>[keys,-1])]){
  for(const k of playSignals(keys))map.set(k,(map.get(k)||0)+sign)
 }
 return g=>{
  let n=0;
  for(const k of playSignals(insightTags(g,false)))n+=(map.get(k)||0)*(k.includes('|')?1.5:.45);
  return Math.max(-10,Math.min(7,n))
 }
}
async function playCatalog(q,owner,fresh){
 const jobs=new Map();
 for(let i=0;i<5;i++)for(const item of q){
  const job={...item,page:(item.page+i-1)%5+1};
  jobs.set(JSON.stringify(job),job)
 }
 const queue=[...jobs.values()],results=[];let pos=0;
 async function worker(){
  while(fresh()&&pos<queue.length){
   const i=pos++;
   try{results[i]={status:'fulfilled',value:await bounded(discoveryFetch(queue[i],owner),8000)}}
   catch(reason){results[i]={status:'rejected',reason}}
  }
 }
 await Promise.all([worker(),worker(),worker(),worker()]);
 return results
}
async function playSteam(rows,fresh,refresh){
 let i=0,changed=false;
 async function worker(){
  while(fresh()&&i<rows.length){
   const {g}=rows[i++];
   try{
    const v=await reviewFor(g);
    if(!fresh()||!v||!Number.isInteger(v.positive)||!(v.total>0)||v.positive<0||v.positive>v.total)continue;
    const boost=Math.max(-3,Math.min(3,(100*v.positive/v.total-80)*.15))*v.total/(v.total+150);
    if(g.reviewBoost!==boost){g.reviewBoost=boost;changed=true}
    if(v.steam_id){
     g.steam_id=v.steam_id;
     const [meta]=await storeRequest({id:v.steam_id});
     if(!fresh()||!meta||+meta.steam_id!==+g.steam_id||releaseYear(meta)&&g.year&&releaseYear(meta)!==g.year)continue;
     for(const [key,value] of [['genre',rawgGenres(meta)],['features',rawgFeatures(meta)]]){
      const merged=[...new Set([...parts(g[key]),...parts(value)])].join(', ');
      if(merged!==g[key]){g[key]=merged;changed=true}
     }
    }
   }catch{}
  }
 }
 await Promise.all([worker(),worker()]);
 if(changed&&fresh())refresh()
}

function discoveryRank(model,items,movie,list,prefs,filters){
 const knownGames=movie?null:gameLookup(list);
 const eraScores=new Map(),feedback=movie?null:playFeedback(prefs),peerFor=movie?null:playPeers(model);
 if(!movie&&!filters.platform&&items.length){
  const extra=[];
  for(const peer of peerLibraries)for(const g of peer.library){
   if(g.kind==='film'||!(g.rawg_id||g.steam_id)||!peerFor(g)?.name)continue;
   extra.push({kind:'game',name:g.name,year:g.year,genre:g.genre,features:g.features,studio:g.studio,
     rawg_id:g.rawg_id,steam_id:g.steam_id,cover:discoverySafeUrl(g.cover),platforms:[],votes:0,popularity:0})
  }
  items=items.concat(extra)
 }
 const hidden=new Set([...(prefs.played||[]),...(prefs.hidden||[]),...(prefs.saved||[]).map(discoveryKey)]),seen=new Set(),rows=[];
 for(const g of items){
  const key=discoveryKey(g);if(seen.has(key)||hidden.has(key)||(movie?discoveryKnown(g,list,true):knownGames.has(g)))continue;
  if(!movie&&g.steam_id){const sid='steam:'+g.steam_id;if(seen.has(sid)||hidden.has(sid))continue;seen.add(sid)}
  seen.add(key);
  if(filters.year&&(!g.year||g.year<filters.year))continue;
  if(!movie&&filters.platform&&!g.platforms?.includes(filters.platform))continue;
  if(!movie&&filters.genre&&!genreIdsFor(g,false).has(filters.genre))continue;
  const fit=genreFit(g,movie,prefs);if(fit.blocked)continue;
  let p;
  if(movie)p=insightPredict(model,g,true);
  else{
   const cache=model.pickCache??=new WeakMap(),stamp=[g.genre,g.features,g.studio,JSON.stringify(readProfile(profileKey(g,false)))].join(';');
   const hit=cache.get(g);
   if(hit?.stamp===stamp)p=hit.prediction;
   else{p=insightPredict(model,g,false);cache.set(g,{stamp,prediction:p})}
  }
  const votes=g.votes||0,reliability=votes/(votes+(movie?120:50));
  const reception=!p&&g.community>0?Math.max(-10,Math.min(8,(g.community-(movie?68:72))*.36))*reliability:0;
  // Genre preferences and visibility only affect the order of the cards.
  const type=tasteKey(g);
  if(!eraScores.has(type))eraScores.set(type,discoveryEra(model,type));
  const era=eraScores.get(type)(g.year);
  if(!movie){
   const peer=peerFor(g);
   const rank=(p?.score??(model.mean||65))-(filters.previous?.has(key)?18:0)+Math.max(-2,era*.5)+Math.min(6,fit.favorite*4)+
    (p?{high:3,medium:1,low:-3}[p.confidence]:reception-5)+feedback(g)+
    Math.max(-7,Math.min(7,peer?.boost||0))+(g.reviewBoost||0)+Math.min(2,Math.log10(1+g.popularity)/2);
   rows.push({g,p,key,rank,era,peer,favorite:fit.favorite,reliable:votes>=5||g.popularity>=75||!!peer?.name||p?.confidence==='high'});
   continue
  }
  const rank=(p?.score??model.mean)+era+reception+Math.min(12,fit.favorite*8)+
    (p?{high:6,medium:3,low:0}[p.confidence]:-4)+Math.min(4,Math.log10(1+g.popularity))-
    (votes<5&&g.popularity<75?14:0)-(g.cover?0:5);
  rows.push({g,p,key,rank,era,favorite:fit.favorite,reliable:votes>=5||g.popularity>=75})
 }
 return rows.sort((a,b)=>b.rank-a.rank||b.g.popularity-a.g.popularity)
}

function discoveryDiverse(rows,limit,used){const out=[],counts=new Map();for(const r of rows){if(used.has(r.key))continue;const genre=parts(r.g.genre)[0]||'';if((counts.get(genre)||0)>=3)continue;counts.set(genre,(counts.get(genre)||0)+1);out.push(r);used.add(r.key);if(out.length>=limit)break}if(out.length<limit)for(const r of rows){if(used.has(r.key))continue;out.push(r);used.add(r.key);if(out.length>=limit)break}return out;}
function renderInsights(){
 const c=$('content'),movie=cinema,max=maxMode,list=movie?films:games,owner=reportUser,epoch=peerSessionEpoch,t=discoveryText,model=insightModel(list,movie,max);$('heading').textContent=t('Рекомендации','Recommendations');$('tools').style.display='none';$('stats').hidden=true;$('covertools').hidden=true;c.onclick=null;document.querySelectorAll('nav button').forEach(b=>{b.classList.toggle('active',b.dataset.page===page);if(b.dataset.page==='AI Insights'){b.textContent=t('Рекомендации','Recommendations');b.dataset.localizedLabel=''}});
 const stateKey=owner+':'+epoch+':'+siteLanguage+':'+(movie?'cinema':'game');let st=discoveryState.get(stateKey);if(!st){st={type:movie?'movie':'game',year:0,genre:'',platform:0,round:0,items:[],loaded:false,error:'',partial:false};discoveryState.set(stateKey,st)}const prefs=discoveryPrefs(owner);const root=document.createElement('section');root.className='discovery-page';root.dataset.localizedLabel='';root.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.style.visibility='hidden'},true);c.replaceChildren(root);const active=()=>root.isConnected&&owner===reportUser&&epoch===peerSessionEpoch&&cinema===movie&&page==='AI Insights'&&!peerActive;let run=0;
 const mediaLabel=()=>st.type==='game'?t('Игры','Games'):st.type==='tv'?t('Сериалы','TV shows'):t('Фильмы','Movies');const discoveryLabel=n=>siteLanguage==='en'?genreLabel(n):({'Casual':'Казуальные','Board Games':'Настольные','Card Game':'Карточные','MMO':'ММО','Kids':'Детские','News':'Новости','Reality':'Реалити','Soap':'Мыльные оперы','Talk':'Ток-шоу','TV Movie':'Телефильм','Action & Adventure':'Боевик и приключения','Sci-Fi & Fantasy':'Фантастика и фэнтези','War & Politics':'Война и политика'})[n]||genreLabel(n);const genreText=g=>parts(g.genre).slice(0,3).map(discoveryLabel).join(' · ');const score=p=>p?insightDisplay(p.score,movie,max).split(' / ')[0]:'—';const color=p=>p?gameTier(p.score).color:'#9aa9bf';const scale=movie?(filmChoice==='detailed'?100:10):max?10:100;const link=g=>g.kind==='film'?`https://www.themoviedb.org/${g.type==='tv'?'tv':'movie'}/${g.tmdb_id}`:g.slug&&/^[a-z0-9-]+$/i.test(g.slug)?`https://rawg.io/games/${g.slug}`:'https://rawg.io/';
 root.innerHTML=`<div class="discover-head"><div><span class="discover-kicker">XGAMEINDEX / ${t("РЕКОМЕНДАЦИИ","DISCOVER")}</span><h2>${t('Что дальше?','Find your next favorite')}</h2><p>${t('Персональная подборка на основе твоих оценок. Ничего вводить не нужно.','A personal selection based on your ratings. No title search required.')}</p></div><button class="discover-refresh" data-refresh>↻ ${t('Новая подборка','Refresh picks')}</button></div><div class="discover-controls"><div class="discover-tabs" role="group" aria-label="${t('Тип произведения','Media type')}">${(movie?['movie','tv']:['game']).map(k=>`<button data-type="${k}" aria-pressed="${st.type===k}">${k==='movie'?t('Фильмы','Movies'):k==='tv'?t('Сериалы','TV shows'):t('Игры','Games')}</button>`).join('')}</div><div class="discover-filters"><select data-genre aria-label="${t('Жанр','Genre')}"></select><select data-year aria-label="${t('Год выхода','Release year')}"><option value="0">${t('Любой год','Any year')}</option>${[2025,2020,2015,2010,2000,1990,1980].filter(y=>y<=new Date().getFullYear()).map(y=>`<option value="${y}">${y}+</option>`).join('')}</select>${!movie?`<select data-platform aria-label="${t('Платформа','Platform')}"><option value="0">${t('Все платформы','All platforms')}</option><option value="1">PC</option><option value="2">PlayStation</option><option value="3">Xbox</option><option value="8">Nintendo</option></select>`:''}<button data-apply>${t('Применить','Apply')}</button></div></div><div class="discover-status" data-status role="status"></div><button type="button" data-jump-saved hidden></button><div data-feed></div><div data-saved></div><details class="discover-extra"><summary>${t('Проверить конкретное произведение','Check a specific title')}</summary><div class="discover-search"><input autocomplete="off" data-query placeholder="${t('Название игры, фильма или сериала','Game, movie or TV title')}"><button data-search>${t('Найти','Search')}</button></div><div data-search-results></div></details><details class="discover-extra"><summary>${t('Как работают рекомендации','How recommendations work')}</summary><p>${t('Итог зависит от твоей шкалы и оценок похожих работ. Учитываем жанры, темы, серию, год и авторов. Оценки из каталога могут скорректировать прогноз максимум на 6 из 100 или 0,6 из 10. Любимые жанры влияют только на порядок карточек.','Predictions use your scale and similar rated titles, considering genre, themes, series, year and creators. Catalog ratings can adjust the prediction by up to 6/100 or 0.6/10. Favorite genres only affect the order of picks.')}</p><p data-profile></p><div class="discover-profile-tags" data-preference-tags></div><button data-ai-profile>${t('Объяснить мои вкусы через ИИ','Explain my tastes with AI')}</button><p data-profile-result role="status"></p></details><footer class="discover-credit">${movie?t('Сайт использует API TMDB. TMDB не подтверждает и не сертифицирует этот продукт.','This product uses the TMDB API but is not endorsed or certified by TMDB.'):t('Данные об играх и изображения предоставлены RAWG.','Game data and images provided by RAWG.')} <a href="${movie?'https://www.themoviedb.org/':'https://rawg.io/'}" target="_blank" rel="noopener">${movie?'TMDB':'RAWG'} ↗</a></footer>`;
 const $r=s=>root.querySelector(s),status=$r('[data-status]'),feed=$r('[data-feed]');function syncFilters(){const genre=$r('[data-genre]');genre.innerHTML=`<option value="">${t('Все жанры','All genres')}</option>`+discoveryGenreOptions(st.type).filter(([id])=>!tasteLists(prefs,st.type).exclude.includes(String(id))).map(([id,n])=>`<option value="${esc(id)}">${esc(discoveryLabel(n))}</option>`).join('');genre.value=st.genre;$r('[data-year]').value=String(st.year);if(!movie)$r('[data-platform]').value=String(st.platform);for(const b of root.querySelectorAll('[data-type]'))b.setAttribute('aria-pressed',String(b.dataset.type===st.type))}syncFilters();
  const config=document.createElement('details');config.className='discover-extra genre-settings';
 $r('.discover-controls').after(config);
 const editGenres=()=>{
  const type=st.type,selected=tasteLists(prefs,type),options=discoveryGenreOptions(type);
  config.innerHTML=`<summary>${t('Предпочтения по жанрам','Genre preferences')} <small data-totals></small></summary>
  <p>${t('Любимые жанры поднимаются выше. Исключённые не попадают в подборки. Настройки для игр, фильмов и сериалов хранятся отдельно на этом устройстве.','Favorites rank higher. Excluded genres stay out of picks. Games, movies and shows have separate preferences on this device.')}</p>
  <div class="genre-choices">${options.map(([id,name])=>`<div><span>${esc(discoveryLabel(name))}</span>${['like','exclude'].map((mode,i)=>`<button type="button" data-id="${esc(id)}" data-mood="${mode}" aria-label="${i?t('Исключить','Exclude'):t('Люблю','Like')} · ${esc(discoveryLabel(name))}">${i?'−':'+'} ${i?t('Скрыть','Hide'):t('Люблю','Like')}</button>`).join('')}</div>`).join('')}</div>
  <div class="genre-actions"><button data-reset>${t('Сбросить','Reset')}</button><button class="primary" data-prefs-save>${t('Обновить рекомендации','Update picks')}</button></div>`;
  function paint(){
   for(const b of config.querySelectorAll('[data-mood]'))b.setAttribute('aria-pressed',String(selected[b.dataset.mood].includes(b.dataset.id)));
   config.querySelector('[data-totals]').textContent=' · '+mediaLabel()+' · +'+selected.like.length+' / −'+selected.exclude.length
  }
  for(const b of config.querySelectorAll('[data-mood]'))b.onclick=()=>{
   const {id,mood}=b.dataset,add=!selected[mood].includes(id);
   for(const k of ['like','exclude'])selected[k]=selected[k].filter(x=>x!==id);
   if(add)selected[mood].push(id);paint();
  };
  config.querySelector('[data-reset]').onclick=()=>{selected.like=[];selected.exclude=[];paint()};
  config.querySelector('[data-prefs-save]').onclick=()=>{
   if(!active()||type!==st.type)return;
   prefs.genres={...prefs.genres,[type]:selected};
   if(!discoveryWrite(owner,prefs))notice(t('Не удалось сохранить на устройстве','Could not save on this device'));
   if(selected.exclude.includes(st.genre)||selected.like.length)st.genre='';
   st.previous=null;st.round=0;config.open=false;syncFilters();draw();load();
  };
  paint();
 };
 editGenres();
 if(!movie){
  const test=document.createElement('button'),out=document.createElement('p');
  test.textContent=t('Проверить точность прогноза','Test prediction accuracy');test.disabled=model.rows.length<6;
  test.title=t('Нужно минимум 6 оценённых игр','Requires at least 6 rated games');
  const hint=document.createElement('p');
  hint.textContent=t('Учитываем сочетания жанров и особенностей. «Интересно» сохраняет игру и поднимает похожие, «Неинтересно» снижает их приоритет. «Уже играл» просто убирает карточку. Выбор хранится в этом браузере. Оценки друзей с похожими вкусами и отзывы Steam влияют на порядок выдачи.','Genre and feature combinations inform predictions. Interested saves a game and promotes similar titles. Not interested lowers their priority. Played only hides the card. Choices stay in this browser. Friends with similar tastes and Steam reviews affect ranking.');
  $r('[data-profile-result]').after(hint,test,out);
  test.onclick=async()=>{
   test.disabled=true;out.textContent=t('Проверяю…','Checking…');
   const rows=model.rows,n=Math.min(40,rows.length);let count=0,error=0,base=0;
   for(let i=0;i<n;i++){
    if(!active())return;
    const target=rows[Math.floor(i*rows.length/n)],train=insightModel(list,false,max,target.g),pred=insightPredict(train,target.g,false);
    if(pred){count++;error+=Math.abs(pred.score-target.y);base+=Math.abs(train.mean-target.y)}
    if(i%3===0)await new Promise(resolve=>setTimeout(resolve,0));
   }
   out.textContent=count?t('Скрывали по одной оценке. Прогнозов: ','Held out one rating at a time. Predictions: ')+count+'/'+n+t(' · Средняя ошибка из 100: ',' · Mean absolute error out of 100: ')+(error/count).toFixed(1)+t(' · У прогноза по среднему: ',' · Mean baseline: ')+(base/count).toFixed(1):t('Не нашлось похожих игр','No matching games');
   test.disabled=false
  }
 }
 function reasonMarkup(r){
   const icon=!movie&&r.peer?.name?window.XHub?.mark(r.peer.name,false):'';
   return (icon||'')+esc(reason(r));
 }
 function reason(r){if(!movie&&r.peer?.name)return r.peer.name+' · '+Math.round(r.peer.score)+'/100';
 if(!movie&&r.p?.neighbors.some(n=>n.y>=80&&n.shared.length>=2))return t('Похоже на ','Similar to ')+displayTitle(r.p.neighbors.find(n=>n.y>=80&&n.shared.length>=2).g);
 if(r.favorite)return t('Любимый жанр','Favorite genre')+' · '+discoveryGenreOptions(tasteKey(r.g)).filter(([id])=>tasteLists(prefs,tasteKey(r.g)).like.includes(String(id))&&genreIdsFor(r.g,movie).has(String(id))).map(([,name])=>discoveryLabel(name)).join(' · ');if(!r.p)return t('Популярное в каталоге · пока мало данных о вкусе','Popular in the catalog · limited taste data');const neighbors=r.p.neighbors.filter(n=>n.y>=model.mean).slice(0,2).map(n=>displayTitle(n.g));return neighbors.length?t('Похоже на: ','Similar to: ')+neighbors.join(' · '):t('На основе похожих жанров и оценок','Based on similar genres and ratings')}
 function savePref(g,action){if(!active())return;const key=g?discoveryKey(g):'';
 if(!movie){
  prefs.rejected??={};prefs.played??=[];
  if(action==='played'){prefs.played=[...new Set([...prefs.played,key])].slice(-1000);prefs.saved=prefs.saved.filter(x=>discoveryKey(x)!==key);delete prefs.rejected[key]}
  if(action==='hide')prefs.rejected=Object.fromEntries([...Object.entries(prefs.rejected),[key,insightTags(g,false)]].slice(-200));
  if(action==='restore'){prefs.rejected={};prefs.played=[]}
  if(action==='save'){delete prefs.rejected[key];prefs.hidden=prefs.hidden.filter(k=>k!==key);prefs.played=prefs.played.filter(k=>k!==key)}
 }
 if(action==='hide'){prefs.hidden=[...new Set([...prefs.hidden,key])].slice(-1000);prefs.saved=prefs.saved.filter(x=>discoveryKey(x)!==key)}else if(action==='restore')prefs.hidden=prefs.hidden.filter(k=>movie?k.startsWith('game:')||k.startsWith('steam:'):!k.startsWith('game:')&&!k.startsWith('steam:'));else if(action==='save'){if(g&&!prefs.saved.some(x=>discoveryKey(x)===key))analyticsRecordForecast(g,insightPredict(model,g,movie),list,movie,max,owner);if(prefs.saved.some(x=>discoveryKey(x)===key))prefs.saved=prefs.saved.filter(x=>discoveryKey(x)!==key);else prefs.saved=[...prefs.saved.filter(accountSave),...[...prefs.saved.filter(x=>!accountSave(x)),g].slice(-200)]}
 if(accountSave(g)&&(action==='save'||action==='hide'||action==='played')){
   const keep=prefs.saved.some(x=>discoveryKey(x)===key);
   changeBookmark(owner,g,keep?g:null);
 }
 if(!discoveryWrite(owner,prefs))notice(t('Не удалось сохранить на устройстве','Could not save on this device'));draw()}
 const rateButton='<button type="button" data-rate>'+t('Оценить','Rate')+'</button>';
 let opening=false;
 async function rate(g,button,dialog=null){
  if(opening||busy||!active()||!writeAllowed())return;
  const initialType=st.type,initialRound=st.round;
  const current=()=>active()&&initialType===st.type&&initialRound===st.round&&(!dialog||dialog.open);
  const existing=()=> (movie?films:games).find(x=>discoveryKnown(g,[x],movie));
  const openExisting=record=>{if(dialog)dialog.close();edit(record.id)};
  const prior=existing();if(prior){openExisting(prior);return}
  opening=true;button.disabled=true;const label=button.textContent;button.textContent=t('Загрузка…','Loading…');
  try{
   const draft={name:g.name,year:g.year||'',genre:g.genre||'',cover:discoverySafeUrl(g.cover),...(movie?{type:g.type==='tv'?'tv':'movie',tmdb_id:g.tmdb_id,community:g.community,votes:g.votes,overview:g.overview||'',backdrop:discoverySafeUrl(g.backdrop)}:{steam_id:g.steam_id,rawg_id:g.rawg_id,features:g.features||''})};
   let timeout;
   try{
    const data=await Promise.race([mediaMetaPatch(draft,movie),new Promise(resolve=>{timeout=setTimeout(()=>resolve(null),3000)})]);
    for(const [key,value] of Object.entries(data||{}))if(value&&(!Array.isArray(value)||value.length))draft[key]=value;
   }catch{}finally{clearTimeout(timeout)}
   if(!current()||busy||!writeAllowed()||[...document.querySelectorAll('dialog[open]')].some(d=>d!==dialog))return;
   const match=existing();if(match){openExisting(match);return}
   if(dialog)dialog.close();
   edit(null,draft);
  }finally{button.textContent=label;button.disabled=false;opening=false}
 }
 function tmdbBadge(g){
  if(!movie)return '<span class="tmdb-badge steam-badge" title="'+t('Нет данных об отзывах Steam','Steam reviews unavailable')+'"><small>Steam</small><b>…</b></span>';
  const rating=Number(g.vote_average??(g.community/10));
  const value=rating>0&&rating<=10&&(g.vote_count??g.votes)>0?rating.toFixed(1):'—';
  const hint=value==='—'?t('Нет оценки TMDB','No TMDB rating'):'TMDB · '+value+' / 10';
  return `<span class="tmdb-badge" title="${hint}" aria-label="${hint}"><small>TMDB</small><b>${value}</b></span>`;
 }
 function detail(r,manual=false){if(!active())return;const g=r.g,d=document.createElement('dialog');d.className='discover-dialog';d.dataset.localizedLabel='';d.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.style.visibility='hidden'},true);const current=()=>d.open&&active();d.innerHTML=`<div class="discover-dialog-top"><span class="discover-kicker">${manual?t('ПРОГНОЗ','PREDICTION'):t('РЕКОМЕНДАЦИЯ','RECOMMENDATION')}</span><button data-close aria-label="${t('Закрыть','Close')}">×</button></div><div class="discover-dialog-title">${g.cover?`<img src="${esc(discoverySafeUrl(g.cover))}" alt="">`:''}<div><h2>${esc(displayTitle(g))}</h2>${tmdbBadge(g)}<p>${esc(g.year||'—')} · ${esc(genreText(g))}</p></div></div><div data-prediction></div><p data-synopsis>${esc(movie?filmOverview(g):siteLanguage==='en'?latinText(g.english?.overview)||latinText(g.overview):russianSummary(g.overview))}</p><p data-reason>${reasonMarkup(r)}</p><div class="discover-dialog-actions">${rateButton}<button data-save>${prefs.saved.some(x=>discoveryKey(x)===discoveryKey(g))?t('Убрать из списка','Remove from list'):t('Хочу посмотреть / сыграть','Save for later')}</button><button data-refine>${t('Уточнить через ИИ','Refine with AI')}</button><a href="${esc(link(g))}" target="_blank" rel="noopener">${movie?'TMDB':'RAWG'} ↗</a></div><p data-refine-status role="status"></p>`;const show=()=>{d.querySelector('[data-prediction]').innerHTML=forecastMarkup(r.p,model.system);
d.querySelector('[data-reason]').innerHTML=reasonMarkup(r)};
 const matchForPrediction=manual&&list.find(x=>discoveryKnown(g,[x],movie));
 const currentModel=matchForPrediction?insightModel(list,movie,max,matchForPrediction):model;
 r.p=insightPredict(currentModel,g,movie);show();
 const first=r.p;
 requestProfile(g,movie).then(changed=>{
  if(!current()||first!==r.p)return;
  if(!changed){analyticsRecordForecast(g,r.p,list,movie,max,owner);return}
  if(!manual)d.addEventListener('close',()=>{if(active())draw()},{once:true});
  r.p=insightPredict(currentModel,g,movie);
  show();analyticsRecordForecast(g,r.p,list,movie,max,owner);
 });
 d.querySelector('[data-close]').onclick=()=>d.close();d.onclose=()=>d.remove();d.querySelector('[data-rate]').onclick=e=>rate(g,e.currentTarget,d);d.querySelector('[data-save]').onclick=()=>{savePref(g,'save');d.querySelector('[data-save]').textContent=prefs.saved.some(x=>discoveryKey(x)===discoveryKey(g))?t('Убрать из списка','Remove from list'):t('Хочу посмотреть / сыграть','Save for later')};d.querySelector('[data-refine]').onclick=async e=>{const b=e.currentTarget,o=d.querySelector('[data-refine-status]');b.disabled=true;o.textContent=t('Анализ метаданных…','Analyzing metadata…');try{const x=await cachedAIClassification(g,false,movie);if(!current())return;const copy={...g,genre:[...x.main,...x.sub].join(', '),[movie?'themes':'features']:x.features.join(', ')};const existing=manual?list.find(x=>discoveryKnown(g,[x],movie)):null;const refined=insightPredict(existing?insightModel(list,movie,max,existing):model,copy,movie);if(refined){r.p=refined;analyticsRecordForecast(g,refined,list,movie,max,owner);show()}o.textContent=refined?t('Прогноз уточнён по классификации ИИ','Prediction refined with AI classification'):t('Недостаточно похожих оценок','Not enough similar ratings')}catch{if(current())o.textContent=t('ИИ недоступен или исчерпан лимит','AI unavailable or quota reached')}finally{b.disabled=false}};document.body.append(d);d.showModal();watchReviews(d,g);
 if(movie&&siteLanguage==='ru'&&!filmOverview(g)){
  const synopsis=d.querySelector('[data-synopsis]');
  synopsis.textContent='Описание на русском недоступно.';
  if(needsRussian(g)){
    synopsis.textContent='Загружаем описание…';
    loadRussianSummary(g).then(()=>{if(current())synopsis.textContent=filmOverview(g)||'Описание на русском недоступно.'})
  }
 }
 if(movie&&siteLanguage==='en'&&!filmOverview(g)){
  const synopsis=d.querySelector('[data-synopsis]');synopsis.textContent='Loading synopsis…';
  loadEnglish(g,true).then(()=>{if(current())synopsis.textContent=filmOverview(g)||'English synopsis unavailable.'})
 }}
 function tile(r,local=false){const g=r.g,el=document.createElement('article');el.className='discover-card';const saved=prefs.saved.some(x=>discoveryKey(x)===r.key);el.innerHTML=`<button class="discover-art" data-detail aria-label="${esc(displayTitle(g))}">${g.cover?`<img loading="lazy" src="${esc(discoverySafeUrl(g.cover))}" alt="">`:'<span class="discover-placeholder">◇</span>'}${tmdbBadge(g)}<span class="discover-score" title="${t('Прогноз твоей оценки','Your predicted rating')}" style="--score-color:${color(r.p)}">${score(r.p)}${r.p?`<small>/${scale}</small>`:''}</span></button><div class="discover-card-body"><button class="discover-name" data-detail>${esc(displayTitle(g))}</button><p>${esc(g.year||'—')} · ${esc(genreText(g)||mediaLabel())}</p><small class="discover-reason">${reasonMarkup(r)}</small><div class="discover-card-actions">${rateButton}${local?'':`<button data-save aria-pressed="${saved}" title="${t('Сохранить на потом','Save for later')}">${saved?'✓':'+'} ${saved?t('В списке','Saved'):t('Хочу','Save')}</button><button data-hide title="${t('Не интересует','Not interested')}">⊘ ${t('Скрыть','Hide')}</button>`}</div></div>`;for(const b of el.querySelectorAll('[data-detail]'))b.onclick=()=>local?edit(g.id):detail(r,el.closest('[data-search-results]')!==null);el.querySelector('[data-rate]').onclick=e=>local?edit(g.id):rate(g,e.currentTarget);el.querySelector('[data-save]')?.addEventListener('click',()=>savePref(g,'save'));el.querySelector('[data-hide]')?.addEventListener('click',()=>savePref(g,'hide'));if(movie&&!local)el.dataset.pick=discoveryKey(g);if(!movie&&!local){playButtons(el,g);el.dataset.pick=r.key}watchReviews(el,g);return el}
 function playButtons(el,g){
  const hide=el.querySelector('[data-hide]'),save=el.querySelector('[data-save]');
  hide.textContent=t('Неинтересно','Not interested');
  save.textContent=t('Интересно','Interested');
  if(prefs.saved.some(x=>discoveryKey(x)===discoveryKey(g)))save.textContent=t('Убрать','Unsave');
  const b=document.createElement('button');b.textContent=t('Уже играл','Played');b.dataset.played='';
  b.onclick=()=>savePref(g,'played');hide.after(b)
 }
 function section(parent,title,subtitle,rows,local=false){if(!rows.length)return;const el=document.createElement('section');el.className='discover-shelf';el.innerHTML=`<div class="discover-shelf-head"><div><h3>${title}</h3><p>${subtitle}</p></div><span>${rows.length}</span></div><div class="discover-row"></div>`;const grid=el.querySelector('.discover-row');grid.append(...rows.map(r=>tile(r,local||r.fromLibrary)));parent.append(el)}
 let lastRows=[];function draw(){if(!active())return;
 {
  const savedKeys=new Set(prefs.saved.map(discoveryKey));
  for(const card of root.querySelectorAll('[data-search-results] [data-pick]')){
   const btn=card.querySelector('[data-save]'),yes=savedKeys.has(card.dataset.pick);
   if(btn){btn.setAttribute('aria-pressed',String(yes));btn.textContent=!movie?(yes?t('Убрать','Unsave'):t('Интересно','Interested')):yes?'✓ '+t('В списке','Saved'):'+ '+t('Хочу','Save')}
  }
 }
 const rows=lastRows=discoveryRank(model,st.items,movie,list,prefs,st),used=new Set();feed.replaceChildren();const pool=rows.some(x=>x.reliable)?rows.filter(x=>x.reliable):rows,best=movie?pool[0]:pool.find(r=>r.p?.score>=75&&r.p.confidence!=='low')||pool.find(r=>!r.p||r.p.score>=60)||pool[0];if(best){used.add(best.key);const g=best.g,hero=document.createElement('article');hero.className='discover-hero';hero.innerHTML=`${tmdbBadge(g)}${g.backdrop||g.cover?`<img class="discover-hero-img" src="${esc(discoverySafeUrl(g.backdrop||g.cover))}" alt="">`:''}<div class="discover-hero-content"><span class="discover-kicker">${best.p&&(movie||best.p.score>=75&&best.p.confidence!=='low')?t('ГЛАВНАЯ РЕКОМЕНДАЦИЯ','TOP PICK'):t('ИЗ КАТАЛОГА','FROM THE CATALOG')}</span><h2>${esc(displayTitle(g))}</h2><p>${esc(g.year||'—')} · ${esc(genreText(g)||mediaLabel())}</p><div class="discover-hero-rating"><strong style="color:${color(best.p)}">${score(best.p)}</strong><div>${best.p?t('Прогноз твоей оценки','Your predicted rating'):t('Нет прогноза','No prediction')}<small>${best.p?'/ '+scale+' · '+best.p.neighbors.length+' '+t('похожих оценок','similar ratings'):''}</small></div></div><p class="discover-hero-reason">${reasonMarkup(best)}</p><div class="discover-hero-buttons">${rateButton}<button data-detail>${t('Подробнее','Details')}</button><button data-save>${prefs.saved.some(x=>discoveryKey(x)===best.key)?'✓ '+t('В списке','Saved'):'+ '+t('Хочу','Save')}</button><button data-hide>${t('Не интересует','Not interested')}</button></div></div>`;hero.querySelector('[data-rate]').onclick=e=>rate(g,e.currentTarget);hero.querySelector('[data-detail]').onclick=()=>detail(best);hero.querySelector('[data-save]').onclick=()=>savePref(g,'save');hero.querySelector('[data-hide]').onclick=()=>savePref(g,'hide');if(!movie){playButtons(hero,g);hero.dataset.pick=best.key}feed.append(hero);watchReviews(hero,g);
 if(!movie){
  const strong=pool.filter(r=>r.p&&r.p.confidence!=='low');
  const shelf=(ru,en,sub,eng,items,n=8)=>section(feed,t(ru,en),t(sub,eng),discoveryDiverse(items,n,used));
  shelf('Потенциальные шедевры','Potential masterpieces','Прогноз от 85 из 100','Predicted 85/100 or higher',strong.filter(r=>r.p.score>=85),6);
  shelf('Высоко оценили друзья','Friends’ favorites','От 80 у людей с похожими вкусами','Rated 80+ by people with similar tastes',pool.filter(r=>r.peer?.name&&(!r.p||r.p.score>=65)),5);
  shelf('На основе любимых игр','Based on your favorites','Совпадают несколько признаков с играми, которым ты поставил от 80','Multiple similarities to games you rated 80 or higher',strong.filter(r=>r.p.score>=70&&r.p.neighbors.some(n=>n.y>=80&&n.shared.length>=2)),5);
  shelf('Скрытые жемчужины','Hidden gems','От 75 по прогнозу и от 5 до 199 оценок в каталоге','Predicted 75+ with 5–199 catalog ratings',strong.filter(r=>r.p.score>=75&&r.g.votes>=5&&r.g.votes<200),5);
  shelf('Стоит попробовать','Worth a try','Прогноз от 75 из 100','Predicted 75/100 or higher',strong.filter(r=>r.p.score>=75),12);
  shelf('За пределами привычного','Explore something new','Менее знакомые жанры и игры с небольшим числом совпадений','Less familiar genres and titles with fewer matches',pool.filter(r=>!r.p||r.p.score>=60).sort((a,b)=>(a.p?.confidence==='high')-(b.p?.confidence==='high')||b.rank-a.rank),10);
 }else{const predicted=pool.filter(r=>r.p||r.favorite);const high=predicted.filter(r=>r.p?.score>=85&&r.p.confidence!=='low');section(feed,t('Потенциальные шедевры','Potential masterpieces'),t('Прогноз от 85/100 или 8.5/10','Predicted 85/100 or 8.5/10 and above'),discoveryDiverse(high,12,used));section(feed,t('Специально для тебя','Picked for you'),t('По твоим оценкам, жанрам и годам выхода','Based on ratings, genres and release years'),discoveryDiverse(predicted,12,used));const explore=[...pool].sort((a,b)=>b.favorite-a.favorite||Math.floor(b.era/6)-Math.floor(a.era/6)||(a.p?.neighbors[0]?.w||0)-(b.p?.neighbors[0]?.w||0)||b.rank-a.rank);section(feed,t('Открой что-то новое','Explore something new'),t('Менее знакомые жанры и популярные находки','Less familiar genres and popular finds'),discoveryDiverse(explore,12,used))}}else if(st.loaded&&!st.error){feed.innerHTML=`<div class="discover-empty">${t('Подходящих новых произведений не найдено. Попробуй другую подборку или фильтры.','No new matching titles. Try another selection or different filters.')}</div>`}
 const saved=$r('[data-saved]');saved.replaceChildren();const pending=list.filter(g=>(movie?(g.type==='tv'?'tv':'movie'):'game')===st.type&&awaitingScore(g,movie)).map(g=>({g,p:insightPredict(model,g,movie),key:'library:'+g.id,fromLibrary:true}));
 const knownGames=movie?null:gameLookup(list);
 const bookmarks=prefs.saved.filter(g=>tasteKey(g)===st.type&&!(movie?discoveryKnown(g,list,true):knownGames.has(g))).map(g=>({g,p:insightPredict(model,g,movie),key:discoveryKey(g)}));
 const combined=pending.concat(bookmarks),jump=$r('[data-jump-saved]');
 jump.hidden=!combined.length;jump.textContent=t('Сохранённые','Saved')+' · '+combined.length;jump.onclick=()=>saved.scrollIntoView({block:'start'});
 section(saved,t('Сохранённые','Saved for later'),t('Здесь также собраны записи без оценки. После оценки они появятся в библиотеке.','Includes unrated entries. Rate one to show it in your library.'),combined);const hiddenCount=prefs.hidden.filter(k=>movie!==/^(game|steam):/.test(k)).length+(movie?0:prefs.played?.length||0);if(hiddenCount){const b=document.createElement('button');b.className='discover-restore';b.textContent=t('Вернуть скрытые','Restore hidden')+' ('+hiddenCount+')';b.onclick=()=>savePref(null,'restore');saved.append(b)}}
 async function load(){if(!active())return;const seq=++run;const snapshot={prefs,type:st.type,year:st.year,genre:st.genre,platform:st.platform,round:st.round};const fresh=()=>active()&&seq===run;status.textContent=t('Подбираем произведения из каталога…','Finding titles in the catalog…');status.className='discover-status loading';$r('[data-refresh]').disabled=true;$r('[data-apply]').disabled=true;if(!st.items.length)feed.innerHTML='<div class="discover-skeleton"><i></i><i></i><i></i></div>';try{const q=discoveryQueries(model,snapshot,snapshot.type,snapshot.round),res=movie?await Promise.allSettled(q.map(x=>discoveryFetch(x,owner))):await playCatalog(q,owner,fresh);if(!fresh())return;const success=res.filter(x=>x.status==='fulfilled');if(!success.length)throw Error(res[0]?.reason?.message||'Catalog unavailable');const candidates=success.flatMap(x=>x.value).map(x=>discoveryCandidate(x,snapshot.type)).filter(Boolean);st.items=[...new Map(candidates.map(g=>[discoveryKey(g),g])).values()];st.loaded=true;st.error='';st.partial=success.length<res.length;draw();
 const top=lastRows.slice(0,12);
 if(model.rows.length>=5)loadProfiles(top.map(r=>r.g),movie,fresh,draw);
 if(!movie)playSteam(top.slice(0,8),fresh,draw);
 status.textContent=(movie?'':t('Игр в выборке: ','Games sampled: ')+st.items.length+' · ')+(model.rows.length<5?t('Пока мало оценок: показываем находки из каталога. ','Too few ratings: showing catalog picks. '):t('Подборка обновлена. ','Selection updated. '))+(st.partial?t('Часть запросов не удалась.','Some catalog requests failed.'):t('Прогноз не является фактической оценкой.','Predictions are not actual ratings.'));status.className='discover-status'}catch(e){if(!fresh())return;st.error=String(e.message||e);status.className='discover-status error';status.textContent=t('Не удалось загрузить каталог. Проверь подключение catalog-proxy и попробуй снова.','Could not load catalog. Check the catalog-proxy deployment and retry.');draw();if(!st.items.length)feed.innerHTML=`<div class="discover-empty">${t('Каталог временно недоступен. Ручной поиск и локальные рекомендации работают отдельно.','Catalog unavailable. Manual search and local recommendations work separately.')}</div>`}finally{if(fresh()){$r('[data-refresh]').disabled=false;$r('[data-apply]').disabled=false}}}
 $r('[data-refresh]').onclick=()=>{if(!movie)st.previous=new Set([...feed.querySelectorAll('[data-pick]')].map(el=>el.dataset.pick));st.round++;load()};$r('[data-apply]').onclick=()=>{st.genre=$r('[data-genre]').value;st.year=+$r('[data-year]').value;st.platform=movie?0:+$r('[data-platform]').value;st.previous=null;st.round=0;st.items=[];st.loaded=false;load()};for(const b of root.querySelectorAll('[data-type]'))b.onclick=()=>{if(st.type===b.dataset.type)return;st.type=b.dataset.type;st.genre='';st.items=[];st.loaded=false;st.round=0;st.error='';syncFilters();editGenres();draw();load()};
 const search=$r('[data-search]'),searchOut=$r('[data-search-results]');search.onclick=async()=>{const q=$r('[data-query]').value.trim();if(q.length<2)return;search.disabled=true;searchOut.textContent=t('Поиск…','Searching…');try{const d=movie?await tmdb({action:'search',query:q,language:siteLanguage==='en'?'en-US':'ru-RU'}):await findGames(q);if(!active())return;const items=(Array.isArray(d)?d:d.results||[]).filter(x=>!movie||['movie','tv'].includes(x.media_type)).slice(0,12).map(x=>discoveryCandidate(x,movie?x.media_type:'game')).filter(Boolean);searchOut.replaceChildren();const grid=document.createElement('div');grid.className='discover-row';const renderResults=()=>{grid.replaceChildren();for(const g of items){const existing=list.find(x=>discoveryKnown(g,[x],movie)),p=insightPredict(existing?insightModel(list,movie,max,existing):model,g,movie);grid.append(tile({g,p,key:discoveryKey(g)}))}};renderResults();searchOut.append(grid);loadProfiles(items.slice(0,6),movie,()=>active()&&grid.isConnected,renderResults);if(!items.length)searchOut.textContent=t('Ничего не найдено','No results')}catch{if(active())searchOut.textContent=t('Ошибка поиска','Search failed')}finally{search.disabled=false}};$r('[data-query]').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(!search.disabled)search.click()}};
 const ranked=[...model.tags].filter(([,a])=>a.n>=2).map(([k,a])=>({k,n:a.n,avg:a.sum/a.n,delta:(a.sum-model.mean*a.n)/(a.n+4)})).sort((a,b)=>b.delta-a.delta);$r('[data-profile]').textContent=model.rows.length+' '+t('оценённых произведений · средняя оценка: ','rated titles · average: ')+(model.rows.length?insightDisplay(model.mean,movie,max):'—');const tags=$r('[data-preference-tags]');tags.innerHTML=ranked.filter(a=>a.delta>0).slice(0,8).map(a=>`<span>${esc(discoveryLabel(a.k.slice(a.k.indexOf(':')+1)))}</span>`).join('');const ai=$r('[data-ai-profile]');ai.disabled=model.rows.length<5;ai.onclick=async()=>{ai.disabled=true;const out=$r('[data-profile-result]');out.textContent='…';try{const {data,error}=await db.functions.invoke('ai-proxy',{body:{action:'taste',media:movie?'cinema':'game',language:siteLanguage,count:model.rows.length,mean:model.mean,preferences:ranked.filter(a=>a.delta>0).slice(0,12),dislikes:ranked.filter(a=>a.delta<0).reverse().slice(0,8)}});if(error||!data?.text)throw Error();if(active())out.textContent=data.text}catch{if(active())out.textContent=t('ИИ недоступен или исчерпан лимит','AI unavailable or quota reached')}finally{ai.disabled=false}};
 {
   const state=accountList(owner,movie),info=document.createElement('div');
   info.setAttribute('role','status');
   status.after(info);
   state.refresh=()=>{
     if(!active()){state.refresh=null;return}
     info.replaceChildren();info.hidden=!state.failed;
     if(state.failed){
       info.textContent=!movie?(state.edits.length?t('Изменения списка игр ещё не сохранены в аккаунте. ','Game list changes have not synced yet. '):t('Не удалось загрузить сохранённые игры. ','Could not load saved games. ')):state.edits.length?t('Изменения списка фильмов ещё не сохранены в аккаунте. ','Movie list changes have not synced yet. '):t('Не удалось загрузить сохранённые фильмы из аккаунта. ','Could not load saved movies. ');
       const retry=document.createElement('button');retry.textContent=t('Повторить','Retry');retry.onclick=()=>syncList(owner,movie);info.append(retry);
     }
     if(state.running)return;
     const before=prefs.saved.filter(movie?isMovieSave:isGameSave);
     mergeListPrefs(prefs,state);
     if(before.length!==state.items.length||before.some((x,i)=>discoveryKey(x)!==discoveryKey(state.items[i])))draw();
   };
   syncList(owner,movie);
 }
 draw();if(st.loaded&&st.items.length&&!st.error){status.textContent=t('Персональная подборка · обнови, чтобы найти новые произведения','Personal selection · refresh for more titles')}else load();
}

// v2.2.3 — read-only comparison; reuse converter identity, rating and conversion rules.
const comparisonStates=new Map();
const comparisonColors=['#4ec9b0','#91b4ec','#d9a6f3','#f2b577','#e68d9c','#b6d879'];
const comparisonMean=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:null;
function comparisonRanks(a){const indices=a.map((_,i)=>i).sort((i,j)=>a[i]-a[j]),out=[];for(let i=0;i<indices.length;){let j=i+1;while(j<indices.length&&a[indices[j]]===a[indices[i]])j++;for(let k=i;k<j;k++)out[indices[k]]=(i+j-1)/2;i=j}return out}
function comparisonCorrelation(a,b){if(a.length<3||a.length!==b.length)return null;const x=comparisonRanks(a),y=comparisonRanks(b),mx=comparisonMean(x),my=comparisonMean(y);let xx=0,yy=0,xy=0;for(let i=0;i<x.length;i++){xx+=(x[i]-mx)**2;yy+=(y[i]-my)**2;xy+=(x[i]-mx)*(y[i]-my)}return xx&&yy?Math.max(-1,Math.min(1,xy/Math.sqrt(xx*yy))):null}
function comparisonGroups(sets,movie){
 const nodes=sets.flatMap((u,i)=>u.library.map((g,j)=>({g,i,j,key:i+':'+j,group:null,links:new Map()})));
 const byUser=sets.map((_,i)=>nodes.filter(n=>n.i===i));
 // Compare games through the same identity rules used in friend cards.
 const lookups=movie?null:byUser.map(rows=>gameLookup(rows,x=>x.g));
 for(let i=0;i<sets.length;i++)for(let j=i+1;j<sets.length;j++){
  const left=byUser[i],right=byUser[j],a=new Map(),b=new Map();
  const put=(map,k,n,rank)=>{const x=map.get(k);if(!x||rank>x.rank)map.set(k,{rank,items:[n]});else if(rank===x.rank)x.items.push(n)};
  for(const x of left)for(const y of movie?right:lookups[j].candidates(x.g)){const rank=converterIdentity(x.g,y.g,movie);if(rank){put(a,x,y,rank);put(b,y,x,rank)}}
  for(const [x,m] of a)if(m.items.length===1){const y=m.items[0],r=b.get(y);if(r?.items.length===1&&r.items[0]===x){x.links.set(y,m.rank);y.links.set(x,m.rank)}}
 }
 const groups=new Set(),edges=[];for(const n of nodes){n.group=new Set([n]);groups.add(n.group);for(const [m,rank] of n.links)if(n.i<m.i)edges.push({n,m,rank})}
 edges.sort((a,b)=>b.rank-a.rank);
 for(const {n,m} of edges){const a=n.group,b=m.group;if(a===b)continue;if([...a].some(x=>[...b].some(y=>x.i===y.i||!x.links.has(y))))continue;for(const y of b){a.add(y);y.group=a}groups.delete(b)}
 return [...groups].map(group=>{const entries=Array(sets.length).fill(null);for(const n of group)entries[n.i]=n.g;return {g:[...group].sort((a,b)=>a.i-b.i)[0].g,entries}});
}
function comparisonCriteria(g,movie,max){if(movie)return filmDetailed(g)?filmKeys.map(k=>converterNumber(g[k],10)):Array(3).fill(null);if(converterSystem(g,false,max)==='game10')return converterMaxCriteria(g);const e=converterMultiplier(g.endgame,conversionEndgame),o=converterMultiplier(g.impression,conversionOV);return [...converterClassicCriteria(g),e?(e.lo+e.hi)/2:null,o?(o.lo+o.hi)/2:null]}
function comparisonModel(sets,movie,method,ctx,groups){
 const reference=ctx.reference||ctx.own,library=reference.fullLibrary||reference.library,scale=converterScale(ctx.system);
 const target=converterDistribution(library,movie,reference.max);
 const converted=sets.map(u=>{
  const source=converterDistribution(u.fullLibrary||u.library,movie,u.max);
  const self=reference.key?reference.key===u.key:u.own;
  return new Map(u.library.map(g=>{
   const r=converterRating(g,movie,u.max);
   let v=converterConvert(r,ctx.system,method,source,target,self,g,library);
   // The comparison can align two people's distributions even with identical scales.
   if(method==='percentile'&&!self&&r.score>0&&r.system===ctx.system){
    const valid=source.length>1&&target.length>1&&source[0]!==source.at(-1)&&target[0]!==target.at(-1);
    v=valid?{value:crossQuant(target,crossPercent(source,r.normal))*scale/100,mode:'percentile'}:{value:r.normal*scale/100,mode:'fallback'};
   }
   return [g,{r,v,n:v.value==null?null:v.value/scale*100}];
  }));
 });
 const rows=groups.map(row=>{const scores=row.entries.map((g,i)=>g?converted[i].get(g):null),nums=scores.map(s=>s?.n).filter(n=>n!=null);return {...row,scores,count:nums.length,gap:nums.length>=2?Math.max(...nums)-Math.min(...nums):null,min:nums.length?Math.min(...nums):null,mean:comparisonMean(nums)}}),pairs=[];
 for(let i=0;i<sets.length;i++)for(let j=i+1;j<sets.length;j++){const r=rows.filter(x=>x.scores[i]?.n!=null&&x.scores[j]?.n!=null);pairs.push({i,j,n:r.length,gap:comparisonMean(r.map(x=>Math.abs(x.scores[i].n-x.scores[j].n))),rho:comparisonCorrelation(r.map(x=>x.scores[i].r.normal),r.map(x=>x.scores[j].r.normal))})}
 const genreMaps=sets.map((u,i)=>{const map=new Map();for(const g of u.library){const n=converted[i].get(g).n;if(n==null)continue;for(const tag of [...new Set(parts(g.genre).map(movie?filmGenreName:genreCanonical))]){if(!map.has(tag))map.set(tag,[]);map.get(tag).push(n)}}return map});
 const genres=[...new Set(genreMaps.flatMap(m=>[...m.keys()]))].map(name=>({name,stats:genreMaps.map(m=>{const a=m.get(name)||[];return {n:a.length,avg:comparisonMean(a)}})})).filter(x=>x.stats.filter(s=>s.n>=3).length>=2).sort((a,b)=>b.stats.reduce((s,x)=>s+x.n,0)-a.stats.reduce((s,x)=>s+x.n,0));
 const all=rows.filter(r=>r.count===sets.length),criteria=Array.from({length:movie?3:6},(_,k)=>{const samples=all.map(r=>r.entries.map((g,i)=>comparisonCriteria(g,movie,sets[i].max)[k])).filter(a=>a.every(x=>x!=null));return {n:samples.length,avg:sets.map((_,i)=>comparisonMean(samples.map(a=>a[i])))}});
 return {rows,pairs,genres,criteria,all,shared:rows.filter(r=>r.count>=2),overlap:rows.filter(r=>r.entries.filter(Boolean).length>=2).length,unique:sets.map((_,i)=>rows.filter(r=>r.entries[i]&&r.entries.filter(Boolean).length===1).length),rated:sets.map((u,i)=>u.library.filter(g=>converted[i].get(g).n!=null).length),fallback:converted.reduce((s,m)=>s+[...m.values()].filter(x=>['criteria-fallback','fallback'].includes(x.v.mode)).length,0)}
}
function renderCross(){
 const c=$('content'),movie=cinema,t=storageText,owner=reportUser,epoch=peerSessionEpoch,ctx=converterContext(movie);$('heading').textContent=t('Сравнение','Comparison');$('tools').style.display='none';$('stats').hidden=true;$('covertools').hidden=true;c.onclick=null;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
 const stateKey=owner+':'+epoch+':'+movie;let st=comparisonStates.get(stateKey);if(!st){st={selected:null,method:movie?'linear':crossMethod,query:'',sort:'gap',scope:'any',media:'all',limit:30};comparisonStates.set(stateKey,st)}if(movie&&st.method==='criteria')st.method='linear';
 const root=document.createElement('section');root.className='taste-comparison';root.dataset.localizedLabel='';c.replaceChildren(root);const active=()=>root.isConnected&&owner===reportUser&&epoch===peerSessionEpoch&&page==='Сравнение'&&cinema===movie&&!peerActive;let peers=peerLibraries.slice(),sets=[],model=null,selected=[],loading=false,loadError='',groupCache=null,refreshSeq=0;
 const color=i=>comparisonColors[i%comparisonColors.length],num=n=>n==null?'—':Number(n.toFixed(1)).toLocaleString(siteLanguage==='en'?'en-US':'ru-RU',{maximumFractionDigits:1}),scale=()=>converterScale(ctx.system),score=n=>n==null?'—':converterFormat(n*scale()/100,scale()),gapText=n=>n==null?'—':num(n*scale()/100),safeImg=g=>discoverySafeUrl(g.cover),img=(g)=>safeImg(g)?`<img loading="lazy" src="${esc(safeImg(g))}" alt="" onerror="this.hidden=true">`:'<span class="tc-placeholder">◇</span>',userLabel=u=>esc(u.name),avatar=(u,i)=>`<span class="tc-avatar" style="--person:${color(i)}">${window.XHub?.mark(u.name,u.own,true)??esc((u.name||'?').trim().charAt(0).toUpperCase())}</span>`;
 const methodLabel=m=>({linear:t('Пропорция','Proportional'),percentile:t('Статистика','Statistical'),criteria:t('По критериям','By criteria')})[m];
 root.innerHTML=`<div class="tc-intro"><div><span class="tc-kicker">XGAMEINDEX / ${t("СРАВНЕНИЕ","COMPARE")}</span><h2>${t('На одной волне?','On the same wavelength?')}</h2><p>${t('Сравни библиотеки, оценки и предпочтения.','Compare libraries, ratings and preferences.')}</p></div><button data-refresh>↻ ${t('Обновить','Refresh')}</button></div><div class="tc-controls"><div><span class="tc-label">${t('Участники','Participants')}</span><div data-users class="tc-user-select"></div></div><div class="tc-controls-bottom"><label>${t('Шкала оценок','Rating scale')}<select data-scale><option value="10">${t('10 баллов','10 points')}</option><option value="100">${t('100 баллов','100 points')}</option></select></label><label>${t('Чья система','Reference library')}<select data-reference></select></label><div><span class="tc-label">${t('Метод конвертации','Conversion method')}</span><div class="tc-method" role="group">${(movie?['linear','percentile']:['linear','percentile','criteria']).map(m=>`<button data-method="${m}" aria-pressed="false">${methodLabel(m)}</button>`).join('')}</div></div>${movie?`<label>${t('Тип произведения','Media type')}<select data-media><option value="all">${t('Всё кино','All cinema')}</option><option value="movie">${t('Фильмы','Movies')}</option><option value="tv">${t('Сериалы','TV shows')}</option></select></label>`:''}</div><p class="tc-hint" data-scale-hint></p><p data-status class="tc-status" role="status"></p></div><div data-summary></div><div data-analysis></div><section class="tc-panel tc-table-panel" data-table-panel hidden><div class="tc-panel-head"><div><h3>${t('Общие произведения','Shared titles')}</h3><p data-table-count></p></div></div><div class="tc-table-controls"><input autocomplete="off" data-query placeholder="${t('Поиск по названию…','Search title…')}"><select data-sort aria-label="${t('Сортировка','Sort')}"><option value="gap">${t('Наибольшие различия','Largest gaps')}</option><option value="close">${t('Наибольшие совпадения','Closest ratings')}</option><option value="best">${t('Общие фавориты','Shared favorites')}</option><option value="name">${t('По названию','Title')}</option></select><select data-scope aria-label="${t('Совпадения','Overlap')}"><option value="all">${t('Оценено всеми','Rated by everyone')}</option><option value="any">${t('Оценено минимум двумя','Rated by at least two')}</option><option value="library">${t('Все общие, включая без оценки','All shared, including unrated')}</option></select></div><div class="tc-table-scroll" data-table></div><button class="tc-more" data-more hidden>${t('Показать ещё','Show more')}</button></section>`;
 const $r=s=>root.querySelector(s),status=$r('[data-status]'),allUsers=()=>[ctx.own,...peers.map(p=>({...p,max:peerMax(p),own:false}))].map((u,i)=>({...u,key:u.own?'own':`peer:${u.user_id||u.id||u.name}`,fullLibrary:u.library,library:u.library.filter(g=>(g.kind==='film')===movie&&(!movie||st.media==='all'||(g.type==='tv'?'tv':'movie')===st.media))}));
 function setUsers(){const users=allUsers();if(st.selected===null)st.selected=users.slice(0,2).map(u=>u.key);else st.selected=st.selected.filter(k=>users.some(u=>u.key===k));if(!st.initialized&&users.length>=2){st.selected=users.slice(0,2).map(u=>u.key);st.initialized=true;}$r('[data-users]').innerHTML=users.map((u,i)=>`<button data-user="${i}" aria-pressed="${st.selected.includes(u.key)}" title="${userLabel(u)}">${avatar(u,i)}<span>${userLabel(u)}</span><span class="tc-check">✓</span></button>`).join('')+(users.length>2?`<button data-all aria-pressed="${st.selected.length===users.length}">${t('Все','All')}</button>`:'');for(const b of root.querySelectorAll('[data-user]'))b.onclick=()=>{const key=users[+b.dataset.user].key;if(st.selected.includes(key)){st.selected=st.selected.filter(k=>k!==key)}else st.selected.push(key);st.initialized=true;st.limit=30;groupCache=null;update()};const all=$r('[data-all]');if(all)all.onclick=()=>{st.selected=st.selected.length===users.length?users.slice(0,2).map(u=>u.key):users.map(u=>u.key);st.limit=30;groupCache=null;update()};sets=users.filter(u=>st.selected.includes(u.key));}
 function scoreCell(s){if(!s||s.n==null)return '<span class="tc-muted">—</span>';return `<span class="tc-score" style="color:${gameTier(s.n).color}" title="${esc(t('Исходная оценка','Original rating')+': '+converterFormat(s.r.score,s.r.scale)+' / '+s.r.scale)}">${score(s.n)}</span>`}
 function openTitle(r){if(!active())return;const d=document.createElement('dialog');d.className='rating-converter tc-title-dialog';d.dataset.localizedLabel='';d.innerHTML=`<div class="converter-head"><div><span class="converter-eyebrow">XGAMEINDEX / ${t("СРАВНЕНИЕ","COMPARE")}</span><h2>${esc(displayTitle(r.g))}</h2></div><button class="converter-close" data-close aria-label="${t('Закрыть','Close')}">×</button></div><div class="converter-titlebar">${img(r.g)}<div><h3>${esc(displayTitle(r.g))}</h3><p>${esc(r.g.year||'—')} · ${esc(parts(r.g.genre).map(genreLabel).join(' · '))}</p></div></div>${r.scores.map((s,i)=>`<article class="converter-row" style="--converter-color:${s?.n!=null?gameTier(s.n).color:'#858b96'}"><div class="converter-row-head"><strong>${window.XHub?.mark(sets[i].name,sets[i].own)||''}${userLabel(sets[i])}</strong><div class="converter-value">${score(s?.n)}<small> / ${scale()}</small></div></div><div class="converter-track"><i style="width:${s?.n??0}%"></i></div><p>${s?.n!=null?esc(t('Исходная оценка','Original rating')+': '+converterFormat(s.r.score,s.r.scale)+' / '+s.r.scale+' · '+(s.v.mode==='same'?t('Та же система','Same system'):s.v.mode.includes('fallback')?t('Пропорция (мало данных)','Proportional (limited data)'):methodLabel(st.method))):r.entries[i]?t('Без оценки','Unrated'):t('Нет совпадения','No match')}</p>${s?.v.detail?converterDetailMarkup(s.v.detail):''}</article>`).join('')}<p class="tc-hint">${t('Сравнение не меняет исходные оценки.','Comparison never changes original ratings.')}</p>`;d.querySelector('[data-close]').onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal()}
 function titleCard(r){const index=model.rows.indexOf(r);return `<button class="tc-title" data-row="${index}">${img(r.g)}<div><strong>${esc(displayTitle(r.g))}</strong><small>${t('Разница','Gap')} · ${gapText(r.gap)}</small><div class="tc-title-scores">${r.scores.map((s,i)=>`<span style="--person:${color(i)}" title="${userLabel(sets[i])}"><i></i>${scoreCell(s)}</span>`).join('')}</div></div><span class="tc-chevron">›</span></button>`}
 function renderTable(){if(!model)return;let rows=(st.scope==='all'?model.all:st.scope==='any'?model.shared:model.rows.filter(r=>r.entries.filter(Boolean).length>=2)).filter(r=>!st.query||r.entries.some(g=>g&&[g.name,g.english?.name,g.customTitle,g.sourceTitle].some(v=>String(v||'').toLowerCase().includes(st.query.toLowerCase()))));const sort=st.sort;rows.sort((a,b)=>sort==='name'?displayTitle(a.g).localeCompare(displayTitle(b.g)):sort==='best'?(b.min??-1)-(a.min??-1):sort==='close'?(a.gap??Infinity)-(b.gap??Infinity):(b.gap??-1)-(a.gap??-1));$r('[data-table-count]').textContent=rows.length+' '+t('совпадений · оценка / ','matches · rating / ')+scale();$r('[data-table]').innerHTML=rows.length?`<table class="tc-table" data-sort-ready="1"><thead><tr><th>${t('Название','Title')}</th>${sets.map((u,i)=>`<th style="--person:${color(i)}"><i></i>${window.XHub?.mark(u.name,u.own)||''}${userLabel(u)}</th>`).join('')}<th>Δ</th></tr></thead><tbody>${rows.slice(0,st.limit).map(r=>`<tr><td><button class="tc-table-title" data-row="${model.rows.indexOf(r)}">${img(r.g)}<span>${esc(displayTitle(r.g))}<small>${esc(r.g.year||'')}</small></span></button></td>${r.scores.map(s=>`<td>${scoreCell(s)}</td>`).join('')}<td>${gapText(r.gap)}</td></tr>`).join('')}</tbody></table>`:`<div class="tc-empty">${t('Нет совпадений для выбранных условий.','No matches for these filters.')}</div>`;$r('[data-more]').hidden=rows.length<=st.limit;}
 function draw(){const summary=$r('[data-summary]'),analysis=$r('[data-analysis]');$r('[data-table-panel]').hidden=sets.length<2;if(sets.length<2){model=null;summary.innerHTML=`<div class="tc-empty tc-panel">${t('Нужны минимум две доступные библиотеки.','At least two accessible libraries are needed.')}</div>`;analysis.replaceChildren();return}if(!groupCache)groupCache=comparisonGroups(sets,movie);model=comparisonModel(sets,movie,st.method,ctx,groupCache);const n=sets.length,all=model.all.length,pairCount=model.pairs.reduce((a,p)=>a+p.n,0),avg=pairCount?model.pairs.reduce((a,p)=>a+(p.gap??0)*p.n,0)/pairCount:null,favorites=model.all.filter(r=>r.min>=75).sort((a,b)=>b.min-a.min||b.mean-a.mean),close=[...model.all].sort((a,b)=>a.gap-b.gap).slice(0,3),gap=[...model.all].sort((a,b)=>b.gap-a.gap).slice(0,3),union=model.rows.length,common=model.rows.filter(r=>r.entries.every(Boolean)).length;
 summary.innerHTML=`<div class="tc-people">${sets.map((u,i)=>`<article class="tc-person" style="--person:${color(i)}">${avatar(u,i)}<div><strong>${userLabel(u)}</strong><small>${u.own?t('Моя библиотека','My library'):t('Общая библиотека','Shared library')}</small></div><div class="tc-person-total"><b>${u.library.length}</b><small>${model.rated[i]} ${t('оценено','rated')}</small></div></article>`).join('')}</div><div class="tc-metrics">${[[t('Оценено всеми','Rated by everyone'),all,t('Общих оценённых','Shared rated')],[t('Средняя разница','Average gap'),gapText(avg),t('По парам оценок · /','Across rated pairs · /')+scale()],[t('Общие фавориты','Shared favorites'),favorites.length,t('У всех ≥ ','Everyone ≥ ')+score(75)],[t('Совпадение библиотек','Library overlap'),union?Math.round(common/union*100)+'%':'—',common+' / '+union+' '+t('уникальных названий','unique titles')]].map(([l,v,s])=>`<article><small>${l}</small><b>${v}</b><span>${s}</span></article>`).join('')}</div><section class="tc-panel"><div class="tc-panel-head"><div><h3>${t('Пересечение библиотек','Library overlap')}</h3><p>${movie?t('Совпадения по ID, названию, году и сезону. Неоднозначные записи не объединяются.','Matched by ID, title, year and season. Ambiguous entries stay separate.'):t('Учитываем Steam, RAWG, название, студию и год выпуска. Неоднозначные версии остаются отдельно.','Matches use Steam and RAWG IDs, titles, studios and release years. Ambiguous editions stay separate.')}</p></div><b>${model.overlap} ${t('общих','shared')}</b></div><div class="tc-overlap-track">${[{n:common,c:'#e4eaf4',l:t('У всех','In all')},...(n>2?[{n:model.overlap-common,c:'#657891',l:t('У части','Some users')}]:[]),...model.unique.map((v,i)=>({n:v,c:color(i),l:sets[i].name}))].filter(x=>x.n).map(x=>`<span style="flex:${x.n};background:${x.c}" title="${esc(x.l)}: ${x.n}"></span>`).join('')}</div><div class="tc-legend"><span><i style="background:#e4eaf4"></i>${t('У всех','In all')} <b>${common}</b></span>${n>2?`<span><i style="background:#657891"></i>${t('У части','Some users')} <b>${model.overlap-common}</b></span>`:''}${sets.map((u,i)=>`<span><i style="background:${color(i)}"></i>${userLabel(u)} · ${t('только','only')} <b>${model.unique[i]}</b></span>`).join('')}</div></section>`;
 const pairMarkup=model.pairs.map(p=>`<div class="tc-pair"><div><span style="color:${color(p.i)}">${userLabel(sets[p.i])}</span> <span class="tc-muted">×</span> <span style="color:${color(p.j)}">${userLabel(sets[p.j])}</span></div><b>${p.n}</b><b>${gapText(p.gap)}</b><b>${p.rho==null?'—':p.rho.toLocaleString(siteLanguage==='en'?'en-US':'ru-RU',{maximumFractionDigits:2})}</b></div>`).join('');const criteriaNames=movie?[t('Сюжет','Story'),t('Аудио','Audio'),t('Визуал','Visual')]:[t('Геймплей','Gameplay'),t('Аудио','Audio'),t('Визуал','Visual'),t('Сюжет','Story'),t('Эндгейм','Endgame'),t('Впечатление','OV')];
 const bars=(stats,max=100)=>stats.map((s,i)=>`<div class="tc-bar-line"><span class="tc-bar-person" title="${userLabel(sets[i])}">${userLabel(sets[i])}</span><div class="tc-bar-track"><i style="width:${s.avg==null?0:Math.max(0,Math.min(100,s.avg/max*100))}%;background:${color(i)}"></i></div><b>${s.avg==null?'—':max===100?gapText(s.avg):num(s.avg)}</b><small>${s.n}</small></div>`).join('');
 const shelves=[[t('На одной волне','On the same wavelength'),close],[t('Самые спорные','Biggest disagreements'),gap],[t('Общие фавориты','Shared favorites'),favorites.slice(0,3)]];
 analysis.innerHTML=`<div class="tc-shelves">${shelves.map(([l,a])=>`<section class="tc-panel"><h3>${l}</h3>${a.length?a.map(titleCard).join(''):`<p class="tc-muted">${t('Нет подходящих оценок у всех выбранных участников.','No matching ratings across all selected users.')}</p>`}</section>`).join('')}</div><section class="tc-panel"><div class="tc-panel-head"><div><h3>${t('Сходство оценивания','Rating similarity')}</h3><p>${t('Ранговая корреляция Спирмена по исходным оценкам: +1 — одинаковый порядок, −1 — противоположный. Нужно минимум 3 общих оценки.','Spearman rank correlation on original ratings: +1 same order, −1 reversed. At least 3 shared ratings required.')}</p></div></div><div class="tc-pair-grid"><div class="tc-pair tc-pair-head"><span>${t('Пользователи','Users')}</span><span>${t('Общие','Shared')}</span><span>Δ / ${scale()}</span><span>ρ</span></div>${pairMarkup}</div></section><div class="tc-analysis-grid"><section class="tc-panel"><div class="tc-panel-head"><div><h3>${t('Жанровые предпочтения','Genre preferences')}</h3><p>${t('Средняя оценка по всей выбранной библиотеке. Жанр показан, если у двух участников ≥3 оценок; меньшие выборки отмечены числом.','Mean rating across each selected library. Genres require ≥3 ratings from two users; counts show smaller samples.')}</p></div></div>${model.genres.length?model.genres.slice(0,12).map(g=>`<div class="tc-bar-group"><strong>${esc(genreLabel(g.name))}</strong>${bars(g.stats)}</div>`).join(''):`<p class="tc-muted">${t('Недостаточно общих жанров.','Not enough shared genres.')}</p>`}${model.genres.length>12?`<details class="tc-extra"><summary>${t('Другие жанры','More genres')} (${model.genres.length-12})</summary>${model.genres.slice(12).map(g=>`<div class="tc-bar-group"><strong>${esc(genreLabel(g.name))}</strong>${bars(g.stats)}</div>`).join('')}</details>`:''}</section><section class="tc-panel"><div class="tc-panel-head"><div><h3>${t('Оценивание по критериям','Rating by criteria')}</h3><p>${movie?t('Только общие произведения с детальными оценками всех участников.','Shared titles with detailed scores from all participants only.'):t('Только общие игры с доступным критерием у всех. Эндгейм и впечатление переведены в середины согласованных диапазонов 1–10.','Shared games with a criterion available for everyone. Endgame and OV use agreed 1–10 range midpoints.')}</p></div></div>${model.criteria.some(x=>x.n)?model.criteria.map((x,i)=>`<div class="tc-bar-group"><strong>${criteriaNames[i]}</strong>${bars(x.avg.map(avg=>({avg,n:x.n})),10)}</div>`).join(''):`<p class="tc-muted">${t('Нет сопоставимых детальных оценок.','No comparable detailed ratings.')}</p>`}</section></div>`;renderTable();}
 const referenceSelect=$r('[data-reference]'),scaleSelect=$r('[data-scale]');
 const nativeScale=u=>movie?(u.own?filmChoice==='detailed':u.fullLibrary.some(filmDetailed))?100:10:u.max?10:100;
 scaleSelect.onchange=()=>{st.scale=Number(scaleSelect.value);update()};
 referenceSelect.onchange=()=>{st.reference=referenceSelect.value;st.scale=null;update()};
 function update(){
  setUsers();
  const users=allUsers(),user=users.find(u=>u.key===st.reference)||users[0];
  ctx.reference=user;ctx.system=(movie?'film':'game')+(st.scale||nativeScale(user));
  referenceSelect.replaceChildren(...users.map(u=>new Option(u.name,u.key)));referenceSelect.value=user.key;
  scaleSelect.value=String(scale());
  $r('[data-scale-hint]').textContent=converterSystemLabel(ctx.system)+' · '+(st.method==='percentile'?t('Сравниваем место оценки в каждой библиотеке с выбранной библиотекой.','Ratings are mapped by percentile to the reference library.'):st.method==='criteria'?t('Критерии пересчитываются по выбранной системе.','Criteria are converted to the selected system.'):t('Оценки переведены пропорционально.','Ratings are scaled proportionally.'));
  for(const b of root.querySelectorAll('[data-method]'))b.setAttribute('aria-pressed',String(b.dataset.method===st.method));draw();status.textContent=loading?t('Обновляем общие библиотеки…','Refreshing shared libraries…'):loadError?t('Не удалось обновить данные. Показаны доступные библиотеки.','Refresh failed. Showing available libraries.'):model?.fallback?t('Оценок с пропорциональной заменой метода: ','Ratings using proportional fallback: ')+model.fallback:'';$r('[data-refresh]').disabled=loading}
 async function refresh(){const seq=++refreshSeq;loading=true;loadError='';update();try{const result=await fetchPeers();if(!active()||seq!==refreshSeq)return;peers=result;groupCache=null}catch(e){if(active()&&seq===refreshSeq)loadError=String(e.message||e)}finally{if(active()&&seq===refreshSeq){loading=false;update()}}}
 root.addEventListener('click',e=>{const b=e.target.closest('[data-row]');if(b&&model){const r=model.rows[+b.dataset.row];if(r)openTitle(r)}});for(const b of root.querySelectorAll('[data-method]'))b.onclick=()=>{st.method=b.dataset.method;st.limit=30;update()};$r('[data-refresh]').onclick=refresh;const media=$r('[data-media]');if(media){media.value=st.media;media.onchange=()=>{st.media=media.value;st.limit=30;groupCache=null;update()}};$r('[data-query]').value=st.query;$r('[data-query]').oninput=e=>{st.query=e.target.value;st.limit=30;renderTable()};$r('[data-sort]').value=st.sort;$r('[data-sort]').onchange=e=>{st.sort=e.target.value;st.limit=30;renderTable()};$r('[data-scope]').value=st.scope;$r('[data-scope]').onchange=e=>{st.scope=e.target.value;st.limit=30;renderTable()};$r('[data-more]').onclick=()=>{st.limit+=30;renderTable()};update();if(!peers.length)refresh();
}

// v2.2.4 — aligned, read-only analytics and an explicit pre-rating forecast journal.
const analyticsViews=new Map();
function analyticsMean(a){return a.length?a.reduce((s,x)=>s+x,0)/a.length:null}
function analyticsSystem(movie,max){return movie?(filmChoice==='detailed'?'film100':'film10'):max?'game10':'game100'}
function analyticsForecastKey(owner,movie){return 'xgi-forecast-v1:'+owner+':'+(movie?'cinema':'games')}
function analyticsRead(key,fallback){try{return JSON.parse(localStorage.getItem(key)||'null')??fallback}catch{return fallback}}
function analyticsRecordForecast(g,p,list,movie,max,owner){if(peerActive||!owner||owner!==reportUser||!g||!p||!Number.isFinite(p.score))return;const match=converterMatch(g,list,movie);if(match.status==='ambiguous'||match.entry&&insightScore(match.entry,movie,max)>0)return;const key=analyticsForecastKey(owner,movie),system=analyticsSystem(movie,max),old=analyticsRead(key,[]),rows=Array.isArray(old)?old:[];if(rows.some(r=>r.system===system&&(r.entry.id&&g.id&&r.entry.id===g.id||converterIdentity(r.entry,g,movie))))return;const entry=Object.fromEntries(['id','kind','name','year','type','rawg_id','tmdb_id','sourceTitle','customTitle','original_title','original_name'].filter(k=>g[k]!=null).map(k=>[k,g[k]]));if(g.english?.name)entry.english={name:g.english.name};if(movie)entry.kind='film';try{localStorage.setItem(key,JSON.stringify([...rows,{entry,system,score:p.score,at:Date.now(),similar:p.neighbors.length}].slice(-1000)))}catch{}}
function analyticsForecastResults(list,movie,max,owner){const system=analyticsSystem(movie,max),rows=analyticsRead(analyticsForecastKey(owner,movie),[]);if(!Array.isArray(rows))return [];return rows.filter(r=>r.system===system&&Number.isFinite(r.score)&&r.entry).map(r=>{const byId=r.entry.id&&list.find(g=>g.id===r.entry.id);const m=byId?{status:'matched',entry:byId}:converterMatch(r.entry,list,movie);const g=m.entry;if(!g||m.status!=='matched'||converterSystem(g,movie,max)!==system)return null;const actual=insightScore(g,movie,max);return actual>0?{g,pred:r.score,actual,error:Math.abs(actual-r.score),at:r.at}:null}).filter(Boolean)}
function analyticsGroups(rows,fn){const map=new Map();for(const r of rows){for(const name of new Set(fn(r.g).filter(Boolean))){if(!map.has(name))map.set(name,{name,total:0,scores:[]});const a=map.get(name);a.total++;if(r.score>0)a.scores.push(r.score)}}return [...map.values()].map(a=>({...a,n:a.scores.length,avg:analyticsMean(a.scores)})).sort((a,b)=>(b.n>=3)-(a.n>=3)||(b.avg??-1)-(a.avg??-1)||b.total-a.total||a.name.localeCompare(b.name))}
function analyticsDate(g){try{return filmDateInput(g.last)}catch{return ''}}
function analyticsModel(list,movie,max){const rows=list.map(g=>({g,score:insightScore(g,movie,max),date:analyticsDate(g),runs:Math.max(0,Number(g.runs)||0)})),rated=rows.filter(r=>Number.isFinite(r.score)&&r.score>0),avg=analyticsMean(rated.map(r=>r.score)),sorted=[...rated].sort((a,b)=>b.score-a.score),runs=rows.reduce((s,r)=>s+r.runs,0),repeat=rows.reduce((s,r)=>s+Math.max(0,r.runs-1),0);return {rows,rated,avg,sorted,runs,repeat}}
function xgiReport(types,period,media,ai,scopeName){
 const en=siteLanguage==='en',date=new Date().toLocaleDateString(en?'en-US':'ru-RU',{day:'numeric',month:'long',year:'numeric'});
 const sections=types.map(movie=>renderAnalytics({movie,period,media,ai})).join('');
 const css=".analytics-page{--an-bg:#141d2a;--an-line:#2b3748;--an-sub:#a1afc0;--an-accent:#a6e57e;display:grid;gap:18px;min-width:0;width:100%;max-width:1440px;margin-inline:auto;color:#edf2f8;box-sizing:border-box}\n.analytics-page *,.ai-queue *{box-sizing:border-box}.an-header{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap}.an-kicker,.aq-head small{font-size:10px;font-weight:700;letter-spacing:.16em;color:#a6e57e}.an-header h2{font-size:clamp(22px,3vw,32px);line-height:1.2;margin:7px 0 5px;letter-spacing:-.025em}.an-header p,.an-panel-head p,.aq-head p{margin:0;color:var(--an-sub,#a1afc0);font-size:13px;line-height:1.55}.an-filters,.an-ai-controls,.aq-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.analytics-page select,.analytics-page button,.ai-queue select,.ai-queue button{max-width:100%;font:inherit;font-size:13px;min-height:36px}.an-filters select{min-width:135px}.an-tabs{display:flex;gap:4px;padding:5px;border:1px solid var(--an-line);border-radius:12px;background:#101722;overflow-x:auto;scrollbar-width:thin}.an-tabs button{flex:1;white-space:nowrap;border:0;border-radius:8px;background:transparent;color:var(--an-sub);font-weight:600;padding:10px 12px}.an-tabs button[aria-pressed=true]{background:#293e31;color:#c1f19c;box-shadow:inset 0 0 0 1px #466044}.an-scope{font-size:12px;color:var(--an-sub);margin:-7px 0 0}.an-body{display:grid;gap:16px;min-width:0}.an-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.an-metrics-three{grid-template-columns:repeat(3,minmax(0,1fr))}.an-metrics-two{grid-template-columns:repeat(2,minmax(0,1fr))}.an-metric,.an-panel{border:1px solid var(--an-line);border-radius:14px;background:var(--an-bg);min-width:0}.an-metric{padding:18px;display:flex;flex-direction:column;align-items:flex-start;gap:7px;justify-content:center;min-height:112px}.an-metric small{font-size:12px;color:var(--an-sub);font-weight:600;line-height:1.35}.an-metric strong{font-size:clamp(24px,3vw,32px);font-weight:750;font-variant-numeric:tabular-nums;line-height:1.1;letter-spacing:-.025em}.an-metric span{font-size:11px;color:var(--an-sub);line-height:1.3}.an-panel{padding:20px;display:flex;flex-direction:column;gap:16px;min-width:0}.an-panel-head{display:grid;gap:5px}.an-panel-head h3{font-size:17px;font-weight:700;margin:0;letter-spacing:-.01em;line-height:1.3}.an-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:stretch}.an-empty{color:var(--an-sub);background:#111925;border:1px dashed var(--an-line);border-radius:10px;text-align:center;padding:24px 12px;font-size:13px;line-height:1.55}.an-distribution,.an-months{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;align-items:end;padding-top:7px}.an-months{grid-template-columns:repeat(12,minmax(0,1fr));gap:8px}.an-distribution>div,.an-months>div{display:grid;gap:7px;justify-items:center;min-width:0}.an-distribution b,.an-months b{font-size:13px;font-variant-numeric:tabular-nums}.an-column-track{height:140px;width:100%;max-width:70px;border-radius:6px;background:#233042;display:flex;align-items:flex-end;overflow:hidden}.an-months .an-column-track{max-width:40px;height:115px}.an-column-track i{display:block;width:100%;min-height:0;border-radius:5px;transition:height .18s}.an-distribution small,.an-distribution span,.an-months small{font-size:11px;color:var(--an-sub);text-align:center;line-height:1.25;overflow-wrap:anywhere}.an-distribution span{font-variant-numeric:tabular-nums;font-size:10px}.an-list{display:grid;gap:0}.an-title-row{display:grid;grid-template-columns:20px 38px minmax(0,1fr) auto;align-items:center;gap:10px;text-align:left!important;width:100%;padding:9px 0!important;background:transparent!important;border:0!important;border-bottom:1px solid var(--an-line)!important;border-radius:0!important;color:inherit;min-height:60px!important}.an-title-row:last-child{border-bottom:0!important}.an-title-row:hover,.an-crown:hover{background:#1d2a38!important}.an-title-row img,.an-art-placeholder{width:38px;height:49px;object-fit:cover;border-radius:5px;background:#263344}.an-art-placeholder{display:grid;place-items:center;color:#8192a9}.an-rank{font-size:11px;color:var(--an-sub);font-variant-numeric:tabular-nums}.an-title-copy{display:grid;gap:4px;min-width:0}.an-title-copy strong{font-size:13px;font-weight:650;line-height:1.35;overflow-wrap:anywhere}.an-title-copy small{font-size:11px;color:var(--an-sub)}.an-title-row>b{font-size:17px;font-variant-numeric:tabular-nums;min-width:36px;text-align:right}.an-group-select{display:flex;justify-content:flex-end}.an-group-list{display:grid;gap:0}.an-group-row{display:grid;grid-template-columns:minmax(110px,1fr) minmax(60px,1fr) 48px;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--an-line)}.an-group-row:last-child{border:0}.an-group-row>div:first-child{display:grid;gap:4px;min-width:0}.an-group-row strong{font-size:13px;overflow-wrap:anywhere}.an-group-row small{font-size:10px;color:var(--an-sub)}.an-group-row>b{text-align:right;font-variant-numeric:tabular-nums}.an-track{height:7px;background:#273547;border-radius:99px;overflow:hidden;min-width:0}.an-track i{display:block;height:100%;border-radius:inherit}.an-bar{display:grid;gap:6px}.an-bar>div:first-child{display:flex;align-items:center;justify-content:space-between;gap:7px;font-size:12px;color:var(--an-sub)}.an-bar b{color:#e2eaf2;font-variant-numeric:tabular-nums;font-size:12px}.an-details{border-top:1px solid var(--an-line);padding-top:12px;color:var(--an-sub);font-size:13px}.an-details summary{cursor:pointer}.an-legend{display:flex;gap:16px;flex-wrap:wrap;color:var(--an-sub);font-size:12px}.an-legend span{display:flex;align-items:center;gap:6px}.an-legend i{width:9px;height:9px;border-radius:2px}.an-criteria{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.an-criterion{background:#111925;border:1px solid var(--an-line);border-radius:10px;padding:14px;display:grid;gap:12px}.an-criterion>strong{font-size:14px}.an-crown,.an-year{display:grid;grid-template-columns:minmax(90px,1fr) minmax(0,2fr);gap:10px;align-items:center;text-align:left!important;border:0!important;border-bottom:1px solid var(--an-line)!important;border-radius:0!important;background:transparent!important;padding:11px 0!important;color:inherit}.an-crown span{color:#e4c575;font-size:12px}.an-crown strong{overflow-wrap:anywhere}.an-year{grid-template-columns:1fr 1fr auto;font-size:13px}.an-year span{color:var(--an-sub)}.an-findings{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.an-findings article{display:grid;gap:8px;background:#111925;border:1px solid var(--an-line);border-radius:10px;padding:16px}.an-findings small,.an-muted,.an-ai-controls span{color:var(--an-sub);font-size:12px;line-height:1.5}.an-findings strong{font-size:14px;line-height:1.5;overflow-wrap:anywhere}.an-ai-result{display:grid;gap:10px}.an-ai-result:empty{display:none}.an-ai-result p{margin:0;line-height:1.65;padding:14px 16px;border-left:2px solid #4ec9b0;background:#111925;border-radius:0 8px 8px 0;white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px}.an-muted{margin:0}.an-table-scroll{overflow-x:auto}.an-table{width:100%;border-collapse:collapse;font-size:12px;font-variant-numeric:tabular-nums}.an-table th,.an-table td{padding:9px 6px;text-align:right;white-space:nowrap;border-bottom:1px solid var(--an-line)}.an-table th:first-child,.an-table td:first-child{text-align:left;white-space:normal}.an-table th{color:var(--an-sub);font-weight:600}.an-table td button{padding:0!important;min-height:0;background:transparent!important;border:0!important;text-align:left!important;color:inherit;overflow-wrap:anywhere}.an-table tr:last-child td{border:0}\n@media(max-width:1050px){.an-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.an-metrics-three{grid-template-columns:repeat(3,minmax(0,1fr))}.an-panel{padding:16px}.an-group-row{gap:8px}}@media(max-width:650px){.analytics-page{gap:12px}.an-header{align-items:stretch;gap:10px}.an-header h2{font-size:23px}.an-filters{width:100%}.an-filters select{flex:1;min-width:0}.an-tabs{padding:4px}.an-tabs button{flex:0 0 auto;font-size:12px;padding:8px 10px;min-height:32px}.an-body{gap:12px}.an-metrics,.an-metrics-three,.an-metrics-two{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.an-metric{min-height:96px;padding:12px;gap:5px}.an-metric strong{font-size:26px}.an-metric small{font-size:11px}.an-grid{grid-template-columns:minmax(0,1fr);gap:12px}.an-panel{padding:13px;gap:12px;border-radius:12px}.an-panel-head h3{font-size:16px}.an-panel-head p{font-size:11px}.an-distribution{gap:5px}.an-column-track{height:95px}.an-distribution small{font-size:9px}.an-distribution span{font-size:9px}.an-months{gap:4px}.an-months .an-column-track{height:88px}.an-months small,.an-months b{font-size:9px}.an-criteria{gap:8px;grid-template-columns:minmax(0,1fr)}.an-findings{grid-template-columns:minmax(0,1fr)}.an-group-row{grid-template-columns:minmax(90px,1fr) minmax(45px,.65fr) 34px;gap:7px}.an-group-row strong{font-size:12px}.an-title-row{gap:7px}.aq-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.aq-controls button{flex:1}.aq-controls select{flex-basis:100%}}\n.an-distribution{align-items:start}.an-distribution>div{grid-template-rows:17px 140px 28px 14px;align-items:center;align-content:start}.an-distribution small,.an-distribution span,.an-months small,.an-metric small,.an-title-copy small,.an-group-row small{letter-spacing:normal}.an-distribution small{overflow-wrap:normal;word-break:normal}.an-months{align-items:start}.an-months>div{grid-template-rows:17px 115px 15px;align-items:center}.an-months small{overflow-wrap:normal}.an-title-row img{display:block}";
 return `<!doctype html><html lang="${en?'en':'ru'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><title>XGAMEINDEX · ${esc(scopeName)}</title><style>${css}
 *{box-sizing:border-box}body{margin:0 auto;padding:clamp(12px,3vw,40px);max-width:1160px;background:#0e1218;color:#e9eef5;font:15px/1.5 Arial,sans-serif;overflow-wrap:anywhere;color-scheme:dark}
 header{border-bottom:1px solid #344051;padding-bottom:18px;margin-bottom:12px}header b,a,summary{color:#a6e57e}a{text-decoration:none}nav{display:flex;flex-wrap:wrap;gap:8px}nav a{background:#1c2732;padding:6px 12px;border-radius:9px;font-size:13px}
 h1{font-size:clamp(25px,4vw,42px);margin:6px 0}h2{font-size:28px;margin:0}h2 small,.scope,time{color:#97acbf;font-size:14px}.scope{margin-top:-16px}
 article.analytics-page{margin:36px auto 48px;min-width:0}.section-heading{font-size:20px;margin:14px 0 0}
 .category{min-width:0;background:#141d2a;border:1px solid #2b3748;border-radius:12px;padding:12px}.category>summary{cursor:pointer;font-weight:650}.category[open]>summary{margin-bottom:12px}
 .an-title-row{grid-template-columns:28px minmax(0,1fr) auto!important;cursor:default!important}.an-title-row .an-art-placeholder{display:none}.an-title-row,.an-crown{color:inherit}.an-table{width:100%}.an-body,.an-panel,.an-grid>*{min-width:0}
 @media(max-width:650px){.an-grid,.an-findings,.an-metrics-three{grid-template-columns:minmax(0,1fr)}.an-panel{padding:12px}.an-distribution,.an-months{overflow-x:auto}.an-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}.an-group-row{grid-template-columns:minmax(0,1fr) auto}.an-group-row .an-track{display:none}}
 @media print{body{print-color-adjust:exact}nav{display:none}.an-panel{break-inside:avoid}}
 </style></head><body id="top"><header><b>XGAMEINDEX</b><h1>${esc(scopeName)}</h1><time>${esc(date)}</time></header>${types.length>1?'<nav><a href="#games">'+(en?'Games':'Игры')+'</a><a href="#cinema">'+(en?'Cinema':'Кино')+'</a></nav>':''}${sections}</body></html>`
}
function renderAnalytics(snapshot=null){
 const movie=snapshot?snapshot.movie:cinema,max=maxMode,owner=reportUser,foreign=peerActive,t=storageText,c=snapshot?document.implementation.createHTMLDocument('').body:$('content'),all=ratedLibrary(movie?films:games,movie),system=movie?(foreign?(all.some(filmDetailed)?'film100':'film10'):filmChoice==='detailed'?'film100':'film10'):max?'game10':'game100',scale=converterScale(system),unit=scale===100?1:10;
 if(!snapshot){c.onclick=null;$('heading').textContent=t('Статистика','Statistics');$('stats').hidden=true;$('tools').hidden=true;$('tools').style.display='none';$('covertools').hidden=true;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
 }
 const viewKey=owner+':'+(foreign?'peer:'+ownView?.peer:'own')+':'+movie,st=snapshot?{tab:"overview",period:snapshot.period,media:snapshot.media,group:"genre"}:analyticsViews.get(viewKey)||{tab:'overview',period:'all',media:'all',group:'genre'};if(!snapshot)analyticsViews.set(viewKey,st);
 const fmt=(n,d=scale===100?1:2)=>n==null||!Number.isFinite(n)?'—':(n/unit).toLocaleString(siteLanguage==='en'?'en-US':'ru-RU',{maximumFractionDigits:d});const int=n=>Number(n).toLocaleString(siteLanguage==='en'?'en-US':'ru-RU');const color=n=>gameTier(n||0).color;const title=g=>esc(displayTitle(g));const scoreBadge=n=>`<b style="color:${color(n)}">${fmt(n,scale===100?0:1)}</b>`;
 const tabs=[['overview',t('Обзор','Overview')],['taste',t('Предпочтения','Preferences')],['ratings',t('Оценивание','Ratings')],['activity',t('Активность','Activity')],['ai',t('ИИ-аналитика','AI analysis')]];
 const years=[...new Set(all.map(analyticsDate).filter(Boolean).map(d=>d.slice(0,4)))].sort().reverse();if(st.period!=='all'&&!years.includes(st.period))st.period='all';
 c.innerHTML=`<div class="analytics-page" data-localized-label><div class="an-header"><div><span class="an-kicker">XGAMEINDEX / ${t("СТАТИСТИКА","ANALYTICS")}</span><h2>${t('Твоя библиотека в цифрах','Your library in numbers')}</h2><p>${t('Оценки, предпочтения и история — в одном месте.','Ratings, preferences and history in one place.')}</p></div><div class="an-filters">${foreign||snapshot?'':`<button class="primary" type="button" data-an-share>${t('Поделиться','Share')}</button>`}${movie?`<select data-an-media aria-label="${t('Тип','Type')}"><option value="all">${t('Всё кино','All cinema')}</option><option value="movie">${t('Фильмы','Movies')}</option><option value="tv">${t('Сериалы','TV shows')}</option></select>`:''}<select data-an-period aria-label="${t('Период','Period')}"><option value="all">${t('За всё время','All time')}</option>${years.map(y=>`<option value="${esc(y)}">${esc(y)}</option>`).join('')}</select></div></div><div class="an-tabs" role="group" aria-label="${t('Раздел статистики','Analytics section')}">${tabs.map(([k,n])=>`<button data-an-tab="${k}" aria-pressed="${st.tab===k}">${n}</button>`).join('')}</div><p class="an-scope" data-an-scope></p><div class="an-body" data-an-body></div></div>`;
 const root=c.firstElementChild,$r=k=>root.querySelector('[data-an-'+k+']'),body=$r('body'),active=()=>!!snapshot||root.isConnected&&owner===reportUser&&movie===cinema&&foreign===peerActive&&page==='Статистика';$r('period').value=st.period;if(movie)$r('media').value=st.media;
 const panel=(h,sub,html)=>`<section class="an-panel"><div class="an-panel-head"><h3>${h}</h3>${sub?`<p>${sub}</p>`:''}</div>${html}</section>`;const empty=msg=>`<div class="an-empty">${msg||t('Недостаточно данных','Not enough data')}</div>`;const metric=(label,v,sub='',col='')=>`<article class="an-metric"><small>${label}</small><strong ${col?`style="color:${col}"`:''}>${v}</strong>${sub?`<span>${sub}</span>`:''}</article>`;
 const rowList=(rows,mode='score')=>rows.length?`<div class="an-list">${rows.map((r,i)=>`<button class="an-title-row" data-an-id="${esc(r.g.id)}"><span class="an-rank">${i+1}</span>${!snapshot&&discoverySafeUrl(r.g.cover)?`<img loading="lazy" src="${esc(r.g.cover)}" alt="">`:'<span class="an-art-placeholder">◇</span>'}<span class="an-title-copy"><strong>${title(r.g)}</strong><small>${esc(r.g.year||'—')}${r.date?' · '+esc(r.date):''}</small></span>${mode==='runs'?`<b>${int(r.runs)}×</b>`:scoreBadge(r.score)}</button>`).join('')}</div>`:empty();
 const bar=(label,n,maxValue=100,suffix='',col='#82ce70')=>`<div class="an-bar"><div><span>${esc(label)}</span><b>${suffix}</b></div><div class="an-track"><i style="width:${maxValue?Math.min(100,Math.max(0,n/maxValue*100)):0}%;background:${col}"></i></div></div>`;
 const scope=()=>all.filter(g=>(!movie||st.media==='all'||(g.type==='tv')===(st.media==='tv'))&&(st.period==='all'||analyticsDate(g).startsWith(st.period)));
 const groupDefs=movie?{genre:[t('Жанры','Genres'),g=>parts(g.genre).map(filmGenreName),genreLabel],theme:[t('Темы','Themes'),g=>themeParts(g.themes),themeDisplay],director:[t('Режиссёры','Directors'),g=>parts(directorName(g)),x=>x],cast:[t('Актёры','Cast'),g=>(siteLanguage==='en'?(g.english?.cast||g.cast||[]):g.cast||[]).map(x=>x?.name).filter(Boolean),x=>x],year:[t('Годы выхода','Release years'),g=>g.year?[String(g.year)]:[],x=>x]}:{genre:[t('Жанры и поджанры','Genres and subgenres'),g=>genreParts(g.genre),genreLabel],feature:[t('Особенности','Features'),g=>genreParts(g.features),genreLabel],studio:[t('Студии','Studios'),g=>companyParts(g.studio),x=>x],publisher:[t('Издатели','Publishers'),g=>publisherParts(g.publisher),x=>x],year:[t('Годы выхода','Release years'),g=>g.year?[String(g.year)]:[],x=>x]};
 function draw(){if(!active())return;const list=scope(),m=analyticsModel(list,movie,max),{rows,rated,avg,sorted,runs,repeat}=m,top=sorted.filter(r=>Math.round(r.score)>=85),dated=rows.filter(r=>r.date),total=rows.length;for(const b of root.querySelectorAll('[data-an-tab]'))b.setAttribute('aria-pressed',String(b.dataset.anTab===st.tab));$r('scope').textContent=(foreign?t('Чужая библиотека · ','Shared library · '):'')+int(total)+' '+t('произведений','titles')+' · '+int(rated.length)+' '+t('оценено','rated')+(st.period==='all'?'':' · '+t('По дате последнего прохождения / просмотра','By last played / watched date'));
 if(st.tab==='overview'){
 const tiers=movie?filmTiers:gameTiers; const bands=tiers.slice(0,6).reverse().map(k=>({...k,n:rated.filter(r=>gameTier(r.score,movie).key===k.key).length})),maxCount=Math.max(1,...bands.map(b=>b.n));const chart=`<div class="an-distribution">${bands.map(b=>`<div><b>${int(b.n)}</b><div class="an-column-track"><i style="height:${b.n/maxCount*100}%;background:${b.color}"></i></div><small>${siteLanguage==='en'?b.en:b.ru}</small><span>${fmt(b.min,scale===100?0:1)}–${fmt(b.key==='S'?100:tiers[tiers.findIndex(x=>x.key===b.key)-1].min-(scale===100?1:1),scale===100?0:1)}</span></div>`).join('')}</div>`;
 body.innerHTML=`<div class="an-metrics">${metric(movie?t('Кино в библиотеке','Titles in library'):t('Игры в библиотеке','Games in library'),int(total),int(rated.length)+' '+t('оценено','rated'))}${metric(movie?t('Просмотры','Watches'):t('Прохождения','Playthroughs'),int(runs),int(repeat)+' '+t('повторных за всё время','lifetime repeats'))}${metric(t('Средняя оценка','Average rating'),fmt(avg),'/ '+scale,color(avg))}${metric(t('Шедевры','Masterpieces'),int(top.length),rated.length?Math.round(top.length/rated.length*100)+'% '+t('оценённых','of rated'):'',color(90))}</div>${panel(t('Распределение оценок','Rating distribution'),t('Только оценённые произведения · единая нормализованная шкала','Rated titles only · normalized scale'),rated.length?chart:empty())}<div class="an-grid">${panel(t('Лучшие произведения','Top rated'),t('По основной оценке, без скрытого бонуса','Base ratings, excluding hidden bonus'),rowList(sorted.slice(0,5)))}${panel(movie?t('Чаще всего пересматривали','Most watched'):t('Чаще всего перепроходили','Most replayed'),t('Количество прохождений / просмотров за всё время','Lifetime completion / watch count'),rowList([...rows].filter(r=>r.runs>0).sort((a,b)=>b.runs-a.runs).slice(0,5),'runs'))}</div>`;
 }else if(st.tab==='taste'){
 if(!groupDefs[st.group])st.group='genre';const def=groupDefs[st.group],groups=analyticsGroups(rows,def[1]),qualified=groups.filter(a=>a.n>=3),other=groups.filter(a=>a.n<3),renderGroups=a=>a.length?`<div class="an-group-list">${a.map(x=>`<div class="an-group-row"><div><strong>${esc(def[2](x.name))}</strong><small>${x.n} / ${x.total} ${t('оценено','rated')}${x.n<3?' · '+t('мало данных','small sample'):''}</small></div><div class="an-track"><i style="width:${x.avg||0}%;background:${color(x.avg)}"></i></div>${scoreBadge(x.avg)}</div>`).join('')}</div>`:empty();
 body.innerHTML=`<div class="an-grid">${panel(t('Выше среднего','Above average'),t('Не менее трёх оценок в группе','At least three ratings per group'),qualified.length?renderGroups(qualified.filter(x=>x.avg>avg).slice(0,5)):empty())}${panel(t('Ниже среднего','Below average'),t('Не менее трёх оценок в группе','At least three ratings per group'),qualified.length?renderGroups([...qualified].reverse().filter(x=>x.avg<avg).slice(0,5)):empty())}</div>${panel(t('Предпочтения по категориям','Preferences by category'),t('Средняя оценка и объём выборки · произведение может входить в несколько групп','Mean score and sample size · titles may belong to multiple groups'),`<div class="an-group-select"><select data-an-group aria-label="${t('Категория','Category')}">${Object.entries(groupDefs).map(([k,d])=>`<option value="${k}">${d[0]}</option>`).join('')}</select></div>${renderGroups(qualified)}${other.length?`<details class="an-details"><summary>${t('Малые выборки','Small samples')} (${other.length})</summary>${renderGroups(other)}</details>`:''}`)}`;$r('group').value=st.group;$r('group').onchange=()=>{st.group=$r('group').value;draw()};
 }else if(st.tab==='ratings'){
 const names=movie?[t('Сюжет','Story'),t('Аудио','Audio'),t('Визуал','Visuals')]:[t('Геймплей','Gameplay'),t('Аудио','Audio'),t('Визуал','Visuals'),t('Сюжет','Story'),t('Эндгейм','Endgame'),t('Впечатление','OV')];const criteria=rated.map(r=>comparisonCriteria(r.g,movie,max)),high=top.map(r=>comparisonCriteria(r.g,movie,max));const profile=names.map((n,i)=>{const a=criteria.map(v=>v[i]).filter(v=>v!=null),b=high.map(v=>v[i]).filter(v=>v!=null);return {n,a:analyticsMean(a),b:analyticsMean(b),count:a.length,high:b.length}});const valid=profile.some(r=>r.count),profileMarkup=valid?`<div class="an-legend"><span><i style="background:#4ec9b0"></i>${t('Все оценённые','All rated')}</span><span><i style="background:#b6d879"></i>${t('Шедевры','Masterpieces')}</span></div><div class="an-criteria">${profile.map(r=>`<div class="an-criterion"><strong>${r.n}</strong>${bar(t('Все','All'),r.a||0,10,r.a==null?'—':r.a.toFixed(1)+' / 10 · '+r.count,'#4ec9b0')}${bar(t('Шедевры','Masterpieces'),r.b||0,10,r.b==null?'—':r.b.toFixed(1)+' / 10 · '+r.high,'#b6d879')}</div>`).join('')}</div>`:empty(t('В простой системе кино отдельные критерии не выставляются.','Simple cinema ratings do not include individual criteria.'));
 const classic=!movie&&!max,detail=movie&&rated.some(r=>filmDetailed(r.g));let extras='';if(classic||detail){const fields=classic?[['endgame',t('Эндгейм','Endgame'),1.3,1],['impression',t('Впечатление','OV'),1.5,1]]:[['filmImpression',t('Впечатление','OV'),2,1]];extras=`<div class="an-grid">${fields.map(([key,label,cap,min])=>{const values=rated.filter(r=>!movie||filmDetailed(r.g)).map(r=>Number(r.g[key])).filter(v=>Number.isFinite(v)&&v>=min),groups=new Map();for(const x of values){const k=Math.min(cap,x).toFixed(1);groups.set(k,(groups.get(k)||0)+1)}return panel(label,t('Распределение выставленных множителей','Distribution of assigned multipliers'),values.length?[...groups].sort((a,b)=>+b[0]-+a[0]).map(([x,n])=>bar('×'+x,n,values.length,int(n),'#4ec9b0')).join(''):empty())}).join('')}</div>`}
 let impact='';if(classic||detail){const fields=classic?[['endgame',t('Эндгейм','Endgame')],['impression',t('Впечатление','OV')]]:[['filmImpression',t('Впечатление','OV')]];const impacts=fields.map(([key,label])=>{const a=rated.filter(r=>(!movie||filmDetailed(r.g)&&filmKeys.some(k=>Number(r.g[k])>0))&&Number(r.g[key])>=1).map(r=>r.score-insightScore({...r.g,[key]:1},movie,max));return {label,n:a.length,avg:analyticsMean(a)}});impact=panel(t('Вклад множителей в оценку','Multiplier contribution'),t('Средняя разница с тем же произведением при нейтральном множителе ×1. Не мера личных предпочтений.','Mean difference versus the same title with that multiplier set to ×1. Not a measure of personal preference.'),`<div class="an-findings">${impacts.map(x=>`<article><small>${x.label} · ${x.n} ${t('оценок','ratings')}</small><strong style="color:#82ce70">${x.avg==null?'—':'+'+fmt(x.avg)} ${t('балла','points')}</strong></article>`).join('')}</div>`)}
 const crowns=rated.flatMap(r=>movie?(r.g.filmCrowns||[]).map(k=>({g:r.g,k})):max?[]:cats.filter((k,i)=>Number(r.g[k])===(i<4?11:i===4?1.4:1.6)).map(k=>({g:r.g,k})));const crownName=k=>({gameplay:names[0],audio:names[1],visual:names[2],story:names[3],endgame:t('Эндгейм','Endgame'),impression:t('Впечатление','OV'),filmStory:names[0],filmAudio:names[1],filmVisual:names[2],filmImpression:t('Впечатление','OV')})[k]||k;
 body.innerHTML=`<div class="an-metrics an-metrics-three">${metric(t('Средняя оценка','Average rating'),fmt(avg),'/ '+scale,color(avg))}${metric(t('Медиана','Median'),rated.length?fmt(crossQuant(rated.map(r=>r.score).sort((a,b)=>a-b),50)):'—')}${metric(t('Короны','Crowns'),classic||detail?int(crowns.length):'—',classic||detail?'':t('Не в этой системе','Not in this system'))}</div>${panel(t('Профиль критериев','Criterion profile'),t('Сравнение средних выставленных критериев; эндгейм и впечатление приведены к шкале 10','Mean assigned criteria; Endgame and OV normalized to 10'),profileMarkup)}${extras}${impact}${classic||detail?panel(t('Абсолютные лидеры','Crowned titles'),t('Короны не повышают основную оценку','Crowns do not increase base ratings'),crowns.length?`<div class="an-list">${crowns.map(r=>`<button class="an-crown" data-an-id="${esc(r.g.id)}"><span>♛ ${esc(crownName(r.k))}</span><strong>${title(r.g)}</strong></button>`).join('')}</div>`:empty()):''}`;
 }else if(st.tab==='activity'){
 const byYear=new Map();for(const r of dated){const y=r.date.slice(0,4);if(!byYear.has(y))byYear.set(y,[]);byYear.get(y).push(r)}const yr=st.period==='all'?(years[0]||String(new Date().getFullYear())):st.period,month=Array.from({length:12},(_,i)=>dated.filter(r=>r.date.startsWith(yr+'-'+String(i+1).padStart(2,'0'))).length),maxM=Math.max(1,...month),months=siteLanguage==='en'?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']:['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'];const chart=`<div class="an-months">${month.map((n,i)=>`<div><b>${n}</b><div class="an-column-track"><i style="height:${n/maxM*100}%;background:${n===maxM?'#a6e57e':'#4b9684'}"></i></div><small>${months[i]}</small></div>`).join('')}</div>`;const yearly=[...byYear].sort((a,b)=>b[0].localeCompare(a[0]));
 body.innerHTML=`<div class="an-metrics an-metrics-three">${metric(t('С известной датой','With known date'),int(dated.length))}${metric(t('Без даты','No date'),int(total-dated.length))}${metric(t('Повторные прохождения / просмотры','Repeat completions / watches'),int(repeat),t('За всё время для выбранных записей','Lifetime for selected entries'))}</div>${panel(t('Последняя активность','Last activity')+' · '+esc(yr),t('Число произведений по дате последнего прохождения или просмотра. Не история всех сессий.','Titles by last played or watched date. Not a history of every session.'),dated.length?chart:empty())}<div class="an-grid">${panel(t('По годам','By year'),t('Текущие оценки произведений с последней датой в данном году','Current ratings of titles last played / watched that year'),yearly.length?`<div class="an-list">${yearly.map(([y,a])=>`<div class="an-year"><b>${esc(y)}</b><span>${a.length} ${t('произв.','titles')}</span>${scoreBadge(analyticsMean(a.filter(r=>r.score>0).map(r=>r.score)))}</div>`).join('')}</div>`:empty())}${panel(t('Недавние произведения','Recent titles'),'',rowList([...dated].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,8)))}</div>`;
 }else{
 const model=insightModel(list,movie,max),ranked=[...model.tags].filter(([,a])=>a.n>=3).map(([k,a])=>({k,n:a.n,avg:a.sum/a.n,delta:(a.sum-model.mean*a.n)/(a.n+4)})).sort((a,b)=>b.delta-a.delta),prefs=ranked.filter(a=>a.delta>0).slice(0,12),dislikes=ranked.filter(a=>a.delta<0).reverse().slice(0,8),payload={action:'taste',media:movie?'cinema':'game',language:siteLanguage,count:model.rows.length,mean:model.mean,preferences:prefs,dislikes};const cacheKey='xgi-analytics-ai-v2:'+owner+':'+movie,signature=JSON.stringify(payload),cached=analyticsRead(cacheKey,null),history=foreign?[]:analyticsForecastResults(list,movie,max,owner),mae=analyticsMean(history.map(r=>r.error));const fav=prefs[0],low=dislikes[0];const label=k=>{const v=k.slice(k.indexOf(':')+1);return esc(movie?themeDisplay(filmGenreName(v)):genreLabel(v))};const findings=[fav?[t('Выше твоего среднего','Above your average'),`${label(fav.k)} · ${fmt(fav.avg)} / ${scale} · ${fav.n} ${t('оценок','ratings')}`]:null,low?[t('Ниже твоего среднего','Below your average'),`${label(low.k)} · ${fmt(low.avg)} / ${scale} · ${low.n} ${t('оценок','ratings')}`]:null].filter(Boolean);
 body.innerHTML=`${panel(t('Что говорят твои оценки','What your ratings say'),t('Автоматические выводы по фактическим данным, не ответы ИИ','Automatic findings from actual data, not AI responses'),findings.length?`<div class="an-findings">${findings.map(([h,txt])=>`<article><small>${h}</small><strong>${txt}</strong></article>`).join('')}</div>`:empty())}${panel(t('Персональная ИИ-аналитика','Personal AI analysis'),t('ИИ интерпретирует агрегированные жанровые данные; запрос только по кнопке','AI interprets aggregated genre data; requested only on demand'),`<div class="an-ai-controls"><button data-an-generate class="primary" ${foreign||model.rows.length<5?'disabled':''}>✦ ${t('Получить анализ','Generate analysis')}</button><span data-an-ai-status role="status"></span></div><div data-an-ai-result class="an-ai-result"></div>${foreign?`<p class="an-muted">${t('ИИ доступен только для своей библиотеки.','AI is available for your own library only.')}</p>`:''}`)}${panel(t('Точность рекомендаций','Recommendation accuracy'),t('Прогнозы, сохранённые до выставления оценки на этом устройстве','Predictions saved before rating on this device'),`<div class="an-metrics an-metrics-two">${metric(t('Средняя абсолютная ошибка','Mean absolute error'),fmt(mae),'/ '+scale)}${metric(t('Проверено прогнозов','Predictions checked'),int(history.length))}</div>${history.length?`<div class="an-table-scroll"><table class="an-table"><thead><tr>${[t('Произведение','Title'),t('Прогноз','Prediction'),t('Факт','Actual'),t('Ошибка','Error')].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${history.slice().reverse().map(r=>`<tr><td><button data-an-id="${esc(r.g.id)}">${title(r.g)}</button></td><td>${fmt(r.pred)}</td><td>${fmt(r.actual)}</td><td>${fmt(r.error)}</td></tr>`).join('')}</tbody></table></div>`:empty(t('Пока нет проверенных прогнозов. Открой рекомендацию до выставления оценки, чтобы сохранить прогноз.','No evaluated forecasts yet. Open a recommendation before rating to save its forecast.'))}<div class="an-ai-controls"><button data-an-backtest ${model.rows.length<6?'disabled':''}>${t('Проверить алгоритм на библиотеке','Backtest on library')}</button><span data-an-backtest-out role="status"></span></div><p class="an-muted">${t('Ретроспективная проверка отдельно от реальных прогнозов: оценённое произведение исключается из обучения, результат сравнивается со средней оценкой.','Retrospective test separate from live predictions: the rated title is excluded from training and the result compared with the mean baseline.')}</p>` )}`;
 const result=$r('ai-result'),aiStatus=$r('ai-status');function showAI(text){result.replaceChildren();for(const part of String(text).split(/\n\s*\n/).filter(Boolean)){const el=document.createElement('p');el.textContent=part;result.append(el)}}if(!foreign&&cached?.signature===signature&&typeof cached.text==='string'){showAI(cached.text);aiStatus.textContent=t('Сохранённый анализ','Cached analysis')}
 $r('generate').onclick=async()=>{const b=$r('generate');b.disabled=true;aiStatus.textContent=t('Анализируем…','Analyzing…');try{const {data,error}=await db.functions.invoke('ai-proxy',{body:payload});if(error||typeof data?.text!=='string')throw error||Error();if(!active()||!result.isConnected)return;showAI(data.text);try{localStorage.setItem(cacheKey,JSON.stringify({signature,text:data.text,at:Date.now()}))}catch{}aiStatus.textContent=t('Готово','Ready')}catch(e){if(active()&&result.isConnected)aiStatus.textContent=aiErrorMessage({status:e?.context?.status||e?.status})}finally{if(b.isConnected)b.disabled=false}};$r('backtest').onclick=()=>{const o=$r('backtest-out'),b=$r('backtest');b.disabled=true;o.textContent=t('Считаем…','Calculating…');setTimeout(()=>{if(!active()||!o.isConnected)return;try{const r=insightBacktest(model,movie,max);o.textContent=r?`${r.n}/${r.total} · ${t('ошибка','MAE')}: ${fmt(r.mae)} · ${t('средняя как прогноз','mean baseline')}: ${fmt(r.baseline)}`:t('Недостаточно данных','Not enough data')}catch{o.textContent=t('Не удалось рассчитать','Calculation failed')}finally{b.disabled=false}},30)};
 }
 }
 if(snapshot){
  const capture=()=>{
   draw();
   const copy=body.cloneNode(true);
   const result=copy.querySelector('[data-an-ai-result]');
   if(result){
    const block=result.closest('.an-panel');
    if(!snapshot.ai||!result.textContent.trim())block.remove();
    else block.querySelector('.an-panel-head p')?.remove();
   }
   copy.querySelectorAll('.an-group-select,.an-ai-controls,.an-muted,script,iframe,object,embed,link,style,img').forEach(x=>x.remove());
   for(const b of copy.querySelectorAll('button')){
    const div=copy.ownerDocument.createElement('div');div.className=b.className;div.append(...b.childNodes);b.replaceWith(div)
   }
   for(const node of copy.querySelectorAll('*'))for(const attr of [...node.attributes])if(!['style','class','open'].includes(attr.name))node.removeAttribute(attr.name);
   return copy.innerHTML;
  };
  const key=movie?'cinema':'games',name=movie?t('Кино','Cinema'):t('Игры','Games');
  const sections=tabs.map(([tab,label])=>{
   st.tab=tab;
   const content=tab==='taste'?Object.entries(groupDefs).map(([id,def])=>{
    st.group=id;return '<details class="category" '+(id==='genre'?'open':'')+'><summary>'+esc(def[0])+'</summary><div class="an-body">'+capture()+'</div></details>';
   }).join(''):capture();
   return '<section id="'+key+'-'+tab+'" class="an-body"><h3 class="section-heading">'+label+'</h3>'+content+'</section>';
  }).join('');
  return '<article id="'+key+'" class="analytics-page"><h2>'+name+' <small> / '+scale+'</small></h2><div class="scope">'+esc($r('scope').textContent)+'</div><nav>'+tabs.map(([id,label])=>'<a href="#'+key+'-'+id+'">'+label+'</a>').join('')+'</nav>'+sections+'<a href="#top">'+t('К началу ↑','Back to top ↑')+'</a></article>';
 }
 if(!foreign)$r('share').onclick=()=>{
  if(!active())return;
  const d=document.createElement('dialog');d.className='report-share';d.dataset.localizedLabel='';
  d.innerHTML=`<div class="modalhead"><h2>${t('Поделиться статистикой','Share statistics')}</h2><button type="button" data-close aria-label="${t('Закрыть','Close')}">×</button></div>
  <label><select data-mode aria-label="${t('Состав отчёта','Report scope')}"><option value="all">${t('Игры и кино · за всё время','Games and cinema · all time')}</option><option value="games">${t('Игры · за всё время','Games · all time')}</option><option value="cinema">${t('Кино · за всё время','Cinema · all time')}</option><option value="movie">${t('Только фильмы · за всё время','Movies only · all time')}</option><option value="tv">${t('Только сериалы · за всё время','TV shows only · all time')}</option>${st.period!=='all'?`<option value="current">${esc([movie?$r('media').selectedOptions[0].textContent:t('Игры','Games'),st.period].join(' · '))}</option>`:''}</select></label>
  <label class="report-check"><input type="checkbox" data-ai> ${t('Включить сохранённый ИИ-разбор, если есть','Include cached AI commentary if available')}</label>
  <p>${t('В файле будут названия, оценки, даты и предпочтения. Его можно открыть без интернета и входа в аккаунт.','The file includes titles, ratings, dates and preferences. It opens offline without signing in.')}</p>
  <button type="button" class="primary" data-download>${t('Скачать HTML','Download HTML')}</button><p role="status" hidden></p>`;
  d.querySelector('[data-close]').onclick=()=>d.close();d.onclose=()=>d.remove();
  d.querySelector('[data-download]').onclick=()=>{
   if(!active())return d.close();
   try{
    const mode=d.querySelector('[data-mode]').value,current=mode==='current',ai=d.querySelector('[data-ai]').checked;
    const scopeName=d.querySelector('[data-mode]').selectedOptions[0].textContent;
    const html=xgiReport(mode==='all'?[false,true]:[current?movie:mode!=='games'],current?st.period:'all',current?st.media:['tv','movie'].includes(mode)?mode:'all',ai,scopeName);
    const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'})),a=document.createElement('a');
    a.download='XGAMEINDEX-'+(current?(movie?(st.media==='all'?'cinema':st.media):'games')+'-'+st.period:mode)+'-'+new Date().toISOString().slice(0,10)+'.html';a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);d.close();
   }catch(e){const msg=d.querySelector('[role=status]');msg.hidden=false;msg.textContent=t('Не удалось собрать отчёт. Попробуй ещё раз.','Could not build report. Try again.');console.error(e)}
  };
  document.body.append(d);d.showModal()
 };
 root.addEventListener('click',e=>{const b=e.target.closest('[data-an-id]');if(b){const g=all.find(g=>String(g.id)===b.dataset.anId);if(g)edit(g.id)}});for(const b of root.querySelectorAll('[data-an-tab]'))b.onclick=()=>{st.tab=b.dataset.anTab;draw()};$r('period').onchange=()=>{st.period=$r('period').value;draw()};if(movie)$r('media').onchange=()=>{st.media=$r('media').value;draw()};draw();
}

// XGI Assistant — read-only, account-scoped local conversation history.
const xgiAssistantEditors=new WeakMap();
const xgiAssistant={owner:'',epoch:-1,threads:[],active:'',open:false,expanded:false,job:null,criterion:'',host:null,lang:'',message:''};
const xaT=(ru,en)=>storageText(ru,en);
const xaId=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const xaKey=owner=>'xgi-assistant-v1:'+owner;
const xaText=(v,n=300)=>String(v??'').slice(0,n);
const xaRound=n=>Number.isFinite(n)?Math.round(n*100)/100:null;
const xaNorm=v=>String(v||'').normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const xaNames={gameplay:['Геймплей','Gameplay'],audio:['Аудио','Audio'],visual:['Визуал','Visuals'],story:['Сюжет','Story'],music:['Музыка','Music'],style:['Стиль','Style'],plot:['Сюжет','Story'],endgame:['Эндгейм','Endgame'],impression:['Впечатление','OV'],subjective:['Субъективная оценка','Subjective'],filmStory:['Сюжет','Story'],filmAudio:['Аудио','Audio'],filmVisual:['Визуал','Visuals'],filmImpression:['Впечатление','OV'],rating:['Оценка','Rating']};
const xaLabel=k=>xaNames[k]?.[siteLanguage==='en'?1:0]||k;
function xaOwn(movie){return {list:peerActive?(movie?ownView?.films:ownView?.games)||[]:movie?films:games,max:peerActive?!!ownView?.maxMode:maxMode};}
function xaSystemKeys(system){return system==='game100'?cats:system==='game10'?maxKeys:system==='film100'?[...filmKeys,'filmImpression']:['rating'];}
function xaCriteria(g,system){if(isSimpleGame(g))return {};const out={};for(const k of xaSystemKeys(system)){let v=system==='game10'?maxValues(g)[maxKeys.indexOf(k)]:k==='rating'?filmBase(g):Number(g[k]);if(!Number.isFinite(v)||v<=0)continue;if(['endgame','impression','filmImpression'].includes(k)&&system!=='game10'){out[k]=v;continue;}out[k]=Math.min(10,v);}return out;}
function xaDraft(){const d=[...document.querySelectorAll('dialog[open]')].reverse().find(el=>xgiAssistantEditors.has(el));if(!d)return null;const ed=xgiAssistantEditors.get(d),f=ed.form;if(!f?.isConnected)return null;let g={...ed.get()};const e=f.elements;for(const k of ['name','customTitle','year','genre','features','themes','studio','publisher','director','type','runs','last'])if(e[k])g[k]=e[k].value;const movie=ed.movie,max=ed.max,system=movie?(ed.detailed?'film100':'film10'):max?'game10':'game100';g.kind=movie?'film':max?'maxgame':'game';if(movie){g.filmSystem=ed.detailed?'detailed':'simple';g.notWatched=!!e.notWatched?.checked;}if(isSimpleGame(g)&&e.rating)g.rating=+e.rating.value;for(const k of xaSystemKeys(system))if(e[k])g[k]=Number(e[k].value);if(movie&&ed.detailed&&e.filmImpressionLevel)g.filmImpression=filmImpressionMultiplier(+e.filmImpressionLevel.value);return {g,movie,max,system,foreign:peerActive,dialog:d,form:f};}
function xaRegisterEditor(d,f,get,movie,max,detailed){xgiAssistantEditors.set(d,{form:f,get,movie,max,detailed});layoutEditor232(d,f,movie);if(peerActive)return;for(const k of xaSystemKeys(movie?(detailed?'film100':'film10'):max?'game10':'game100')){const input=f.elements[k]||(k==='filmImpression'?f.elements.filmImpressionLevel:null);if(!input)continue;const head=input.closest('.score')?.querySelector('.scorehead');if(!head||head.querySelector('[data-xa-criterion]'))continue;const b=document.createElement('button');b.type='button';b.className='xa-criterion';b.dataset.xaCriterion=k;b.dataset.localizedLabel='';b.textContent='✧ '+xaT('Помоги оценить','Help me rate');b.onclick=()=>{xaOpen(k);const el=xgiAssistant.host?.querySelector('[data-xa-input]');if(el&&!el.value){el.value=xaT(`Помоги определиться с оценкой за ${xaLabel(k).toLowerCase()}.`,`Help me decide the ${xaLabel(k)} rating.`);el.focus();}};head.append(b);} }
function xaCriterion(question,system,preferred=''){const keys=xaSystemKeys(system);const q=xaNorm(question);const rules=[[/сюжет|story|plot|нарратив|повествован/,['story','plot','filmStory']],[/геймпле|gameplay|боевк|боевую/,['gameplay']],[/аудио|звук|музык|audio|music|sound/,['audio','music','filmAudio']],[/визуал|график|стил[ьяе]|visual|graphics|style/,['visual','style','filmVisual']],[/endgame|эндгейм|ендгейм/,['endgame']],[/\bov\b|впечатлен|subjective|субъектив/,['impression','subjective','filmImpression']]];for(const [re,ks] of rules)if(re.test(q)){const k=ks.find(x=>keys.includes(x));if(k)return k;}return keys.includes(preferred)?preferred:system==='film10'&&/оцен|rating|score/.test(q)?'rating':'';}
function xaChoices(question,current){const words={один:1,два:2,три:3,четыре:4,пять:5,шесть:6,семь:7,восемь:8,девять:9,десять:10,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};let nums=[...String(question).matchAll(/(?:^|[^\d.,])(10|[1-9])(?:[.,]([0-9]))?(?![\d.,])/g)].map(m=>Number(m[1]+(m[2]?'.'+m[2]:'')));nums.push(...xaNorm(question).split(' ').filter(w=>words[w]).map(w=>words[w]));nums=[...new Set(nums)];if(nums.length===1){const v=nums[0],n=Number(current);if(n>=1&&n<=10&&n!==v&&Math.abs(n-v)<=3)return [n,v].sort((a,b)=>a-b);return v===1?[1,2]:[v-1,v];}if(nums.length===2&&Math.abs(nums[0]-nums[1])<=3)return nums.sort((a,b)=>a-b);const n=Math.max(1,Math.min(10,Math.floor(Number(current)||6)));return n===10?[9,10]:[n,n+1];}
function xaScore(g,movie,max){const r=converterRating(g,movie,max);return {value:xaRound(r.score),scale:r.scale};}
function xaRatingEvidence(d,question,preferred,own){if(!d||d.foreign||d.g.notWatched)return null;const k=xaCriterion(question,d.system,preferred);if(!k)return null;const current=xaCriteria(d.g,d.system)[k];if(['impression','filmImpression'].includes(k)||k==='endgame'&&d.system==='game100'){const options=k==='filmImpression'?Array.from({length:6},(_,i)=>[1+i*.2,'EDCBAS'[i]]):tierOptions[k].filter(([v])=>v<=(k==='endgame'?1.3:1.5));return {criterion:xaLabel(k),current,options:options.map(([v,label])=>({label,multiplier:xaRound(v),...xaScore({...d.g,[k]:v},d.movie,d.max)})),note:'Multiplier choices use current unsaved draft. No changes applied.'};}
 const choices=xaChoices(question,current),descKey=({music:'audio',style:'visual',plot:'story',filmStory:'story',filmAudio:'audio',filmVisual:'visual'})[k]||k,desc=(siteLanguage==='en'?englishDescriptions:descriptions)[descKey];const targetTags=new Set(insightTags(d.g,d.movie));const pool=own.list.filter(g=>g.id!==d.g.id&&!converterIdentity(g,d.g,d.movie)&&converterSystem(g,d.movie,own.max)===d.system);const similar=g=>insightTags(g,d.movie).filter(v=>targetTags.has(v)).length;return {criterion:xaLabel(k),current:current??null,options:choices.map(v=>{const all=pool.filter(g=>Math.abs((xaCriteria(g,d.system)[k]??-100)-v)<.0001);const near=all.sort((a,b)=>similar(b)-similar(a)||insightScore(b,d.movie,own.max)-insightScore(a,d.movie,own.max)).slice(0,5);return {criterionValue:v,description:desc?.[Math.ceil(v)-1]||null,totalExamples:all.length,examples:near.map(g=>({title:xaText(displayTitle(g)),value:v,sharedTags:similar(g),overall:xaScore(g,d.movie,own.max)})),overallIfSelected:xaScore({...d.g,[k]:v},d.movie,d.max)};}),note:'Exact criterion examples in the same rating system. 0 is unrated. The calculator holds all other draft values fixed. Do not infer the user’s reasons from numbers alone.'};}
function xaSummary(list,movie,max){const model=insightModel(list,movie,max);const rated=model.rows;const tags=[...model.tags].filter(([,v])=>v.n>=3).map(([name,v])=>({name,count:v.n,mean100:xaRound(v.sum/v.n),delta:(v.sum-model.mean*v.n)/(v.n+4)})).sort((a,b)=>b.delta-a.delta);return {count:list.length,rated:rated.length,mean100:rated.length?xaRound(model.mean):null,meanBasis:'native final ratings normalized proportionally to 100',totalRuns:list.reduce((n,g)=>n+Math.max(0,Number(g.runs)||0),0),favoriteTags:tags.slice(0,8).map(({delta,...r})=>r),lowerTags:tags.slice(-6).reverse().map(({delta,...r})=>r),top:rated.slice().sort((a,b)=>b.y-a.y).slice(0,8).map(r=>({title:xaText(displayTitle(r.g)),score:xaScore(r.g,movie,max)}))};}
// Assistant Intelligence, v2.3.7. No provider calls for preferences or factual tools.
const xaMemKey=owner=>'xgi-assistant-memory-v237:'+owner;
function xaMemory(owner=reportUser){
 if(!owner)return [];
 const saved=analyticsRead(xaMemKey(owner),[]);
 return (Array.isArray(saved)?saved:[]).filter(x=>x&&typeof x.text==='string'&&typeof x.id==='string').slice(0,24);
}
function xaMemorySave(items,owner=reportUser){
 if(!owner||owner!==reportUser)return false;
 try{localStorage.setItem(xaMemKey(owner),JSON.stringify(items.slice(0,24)));return true}catch{return false}
}
function xaMemoryAdd(text){
 const cleaned=String(text||'').trim(),items=xaMemory();
 if(!cleaned||cleaned.length>240)return false;
 if(items.some(x=>xaNorm(x.text)===xaNorm(cleaned)))return true;
 if(items.length>=24)return false;
 return xaMemorySave([...items,{id:xaId(),text:cleaned}]);
}
function xaMemoryCommand(q){
 const m=q.match(/^\s*(?:запомни(?:\s*,?\s*что)?|remember(?:\s+that)?)\s*[:—-]?\s+(.+)$/i);
 if(m)return {text:xaMemoryAdd(m[1])?xaT('Запомнил. Учту это в следующих диалогах. Изменить или удалить можно в разделе «Память».','Saved. I’ll use this preference in future chats. You can edit or remove it in Memory.'):xaT('Не удалось сохранить. В памяти может быть до 24 записей, по 240 символов.','Could not save. Memory supports up to 24 notes, 240 characters each.'),refs:[],local:true};
 if(/^\s*(?:что ты (?:помнишь|знаешь) обо мне|what do you remember about me)\s*[?!.]?$/i.test(q)){
  const notes=xaMemory();return {text:notes.length?xaT('Ты попросил меня запомнить:','You asked me to remember:')+'\n'+notes.map(n=>'• '+n.text).join('\n'):xaT('Пока ты не сохранил никаких предпочтений. Напиши «Запомни, что…» или открой «Память».','No saved preferences yet. Say “Remember that…” or open Memory.'),refs:[],local:true};
 }
 return null;
}
function xaMemoryMarkup(){
 return `<section class="xa-memory" aria-label="${xaT('Память ассистента','Assistant memory')}"><div class="xa-memory-top"><strong>${xaT('Мои предпочтения','My preferences')}</strong><small>${xaMemory().length}/24</small></div><p>${xaT('Сохраняется на этом устройстве для твоего аккаунта. Передаётся ИИ при разговоре.','Stored on this device for your account. Shared with AI during chat.')}</p><div class="xa-memory-items">${xaMemory().map(m=>`<div><span>${esc(m.text)}</span><button type="button" data-xa-memory-edit="${esc(m.id)}" aria-label="${xaT('Изменить предпочтение','Edit preference')}">✎</button><button type="button" data-xa-memory-delete="${esc(m.id)}" aria-label="${xaT('Удалить предпочтение','Delete preference')}">×</button></div>`).join('')||`<small>${xaT('Пока пусто. Например, «Люблю хороший сюжет, не терплю гринд».','Empty. For example, “I love a great story and hate grinding.”')}</small>`}</div><div class="xa-memory-add"><input data-xa-memory-input maxlength="240" placeholder="${xaT('Добавить предпочтение…','Add a preference…')}"><button type="button" data-xa-memory-add>${xaT('Сохранить','Save')}</button></div></section>`;
}
function xaSearchNorm(v){
 return xaNorm(v).replace(/\bmarvel s\b/g,'marvel').replace(/марвел|marvels/g,'marvel')
 .replace(/человек[а-я]* паук[а-я]*|спайдерм[еэ]н[а-я]*|спайдер м[еэ]н[а-я]*|spider man/g,'spiderman')
 .replace(/б[эе]тмен[а-я]*|bat man/g,'batman').replace(/аркх[еэ]м[а-я]*|аркхам[а-я]*/g,'arkham')
 .replace(/гта|grand theft auto/g,'gta').replace(/ред дед редемпшен|red dead redemption/g,'rdr')
 .replace(/\bt lou\b|\btlou\b|одни из нас|ласт оф ас/g,'last of us').replace(/\bгот\b|\bgot\b|игра престолов/g,'game of thrones')
 .replace(/ведьмак[а-я]*|the witcher/g,'witcher').replace(/киберпанк[а-я]*/g,'cyberpunk')
 .replace(/интерстеллар[а-я]*/g,'interstellar').replace(/\b(viii|vii|vi|iv|iii|ii|v|ix|x)\b/g,x=>({ii:'2',iii:'3',iv:'4',v:'5',vi:'6',vii:'7',viii:'8',ix:'9',x:'10'})[x]).replace(/\s+/g,' ').trim();
}
const xaSearchStop=new Set('a an the of and s in on to for with is it my your me game games film films movie movies series season part chapter edition remake remaster marvel игра игры игру игр игре кино фильм фильмы фильмов сериалы сериал серии серия часть оценка оценки оценку мне моя мой мою моего моих сравни сравнить сравнение покажи найди какой какая какие лучше хуже сколько сюжет сюжету визуал музыка аудио рейтинг score rating compare show find story audio visual gameplay'.split(' '));
function xaSearchWords(v){return xaSearchNorm(v).split(' ').filter(w=>w.length>=3&&!xaSearchStop.has(w)&&!/^\d+$/.test(w))}
function xaNearWord(a,b){
 if(a===b)return true;
 if(a.length<5||b.length<5||Math.abs(a.length-b.length)>1)return false;
 if(a[0]!==b[0])return false;
 let i=0,j=0,errors=0;
 while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++errors>1)return false;if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++}}
 return errors+(a.length-i)+(b.length-j)<=1;
}
function xaTitleMatch(g,question){
 const query=xaSearchNorm(question),words=xaSearchWords(question),names=[g.name,g.customTitle,g.english?.name,g.originalTitle,g.original_title,g.original_name,g.sourceTitle].filter(Boolean);
 let best={score:0,hits:[],exact:false};
 for(const raw of names){
  const n=xaSearchNorm(raw),tokens=[...new Set(xaSearchWords(n))];
  if(!tokens.length)continue;
  // A short numbered title is specific. GTA 6 must never resolve to GTA V.
  const lead=tokens[0],parts=query.split(' '),seq=parts.findIndex((w,i)=>w===lead&&/^\d{1,2}$/.test(parts[i+1]||''));
  if(seq>=0&&n.split(' ')[0]===lead&&n.split(' ')[1]!==parts[seq+1])continue;
  const exact=n.length>=3&&(' '+query+' ').includes(' '+n+' ');
  const hits=tokens.map(t=>words.find(w=>w===t)||words.find(w=>xaNearWord(t,w))).filter(Boolean);
  const exactHits=tokens.filter(t=>words.includes(t)).length;
  const coverage=hits.length/tokens.length;
  let score=exact?220+Math.min(n.length,80):hits.length?36*hits.length+28*coverage+8*exactHits:0;
  // Partial matches to names with several words are weaker than exact matches.
  if(score&&g.year&&query.split(' ').includes(String(g.year)))score+=24;
  if(score&&n.split(' ').includes('marvel')&&query.split(' ').includes('marvel'))score+=24;
  const number=n.match(/(?:^| )(\d{1,2})$/),asked=query.match(/(?:^| )(\d{1,2})(?: |$)/);
  if(score&&number&&asked&&number[1]===asked[1])score+=35;
  if(score>best.score)best={score,hits:[...new Set(hits)],exact};
 }
 return best;
}
function xaRelevant(g,q,movie,max){
 const m=xaTitleMatch(g,q);
 if(m.score)return m.score;
 const meta=xaSearchNorm([g.genre,g.features,g.themes,g.studio,g.director,...(Array.isArray(g.cast)?g.cast:[]).map(a=>a.name)].join(' '));
 return xaSearchWords(q).filter(w=>w.length>=4&&meta.includes(w)).length*2;
}
function xaFindTitles(pools,question,previous='',preferredMovie=false){
 const candidates=pools.flatMap(o=>o.list.map(g=>({g,o,match:xaTitleMatch(g,question),prior:xaTitleMatch(g,previous)})));
 const explicitBoth=/игр.*фильм|фильм.*игр|games?.*movies?|movies?.*games?/.test(xaNorm(question));
 const stronger=(a,b)=>a.o.name===b.o.name&&a!==b&&a.match.hits.every(w=>b.match.hits.includes(w))&&
  (b.match.hits.length>a.match.hits.length&&b.match.score>a.match.score||
   b.match.hits.length===a.match.hits.length&&(
   b.match.score>=a.match.score+28||
   !explicitBoth&&a.o.movie!==b.o.movie&&b.o.movie===preferredMovie&&b.match.score>=a.match.score-3&&!a.match.exact));
 const direct=candidates.filter(r=>r.match.score>=48),fresh=direct.filter(r=>r.match.exact||!direct.some(b=>stronger(r,b)));
 const usePrior=!fresh.length||/^(?:а\s|и\s|а если|а что|тогда|а по|what about|and |how about)/i.test(question.trim())||/\b(?:it|them|those)\b|их оцен|эт[аиоу] игр|эти фильмы|из них/.test(question);
 let prior=candidates.filter(r=>r.prior.score>=50).filter(r=>r.prior.exact||!candidates.some(b=>b.o.name===r.o.name&&b.prior.hits.length>r.prior.hits.length&&r.prior.hits.every(w=>b.prior.hits.includes(w))&&b.prior.score>r.prior.score));
 if(prior.some(r=>r.prior.exact))prior=prior.filter(r=>r.prior.exact);
 const matched=[...new Set([...fresh.sort((a,b)=>b.match.score-a.match.score),...(usePrior?prior.sort((a,b)=>b.prior.score-a.prior.score):[])])];
 return {candidates,fresh,matched,priorUsed:usePrior&&prior.length>0};
}
function xaCompareEvidence(records,draft,coverage,mode){
 const rows=records.map(r=>({ref:r.ref,title:r.title,owner:r.owner,year:r.year,type:r.type,system:r.system,rating:r.rating,criteria:r.criteria,draft:false}));
 if(draft&&!draft.readOnly){
  const row={title:draft.title,owner:xaT('Ты','You'),type:draft.type,system:draft.system,rating:draft.score,criteria:draft.criteria,draft:true};
  const i=rows.findIndex(r=>r.owner===row.owner&&xaSearchNorm(r.title)===xaSearchNorm(row.title)&&r.type===row.type);
  if(i>=0)rows.splice(i,1,row);else rows.unshift(row);
 }
 if(!rows.length)return null;
 return {rows:rows.slice(0,16),scanned:coverage.scanned,matched:coverage.titleMatches,truncated:coverage.titleMatches>records.length,mode};
}
function xaEvidenceMarkup(e){
 if(!e?.rows?.length)return '';
 const cols=e.rows.map(r=>r.system),same=cols.every(k=>k===cols[0]),keys=same?xaSystemKeys(cols[0]).filter(k=>e.rows.some(r=>r.criteria?.[k]>0)):[];
 const fmt=r=>r?.value>0?converterFormat(r.value,r.scale)+' / '+r.scale:'—';
 const val=(r,k)=>r.criteria?.[k]>0?((r.system!=='game10'&&['endgame','impression','filmImpression'].includes(k)?'×':'')+String(r.criteria[k])):'—';
 return `<details class="xa-evidence xa-source-table" ${e.mode==='local'?'open':''}><summary>${xaT('Факты из библиотеки','Library evidence')} · ${e.rows.length}</summary><div class="xa-source-scroll"><table><thead><tr><th>${xaT('Произведение','Title')}</th><th>${xaT('Оценка','Score')}</th>${keys.map(k=>`<th>${esc(xaLabel(k))}</th>`).join('')}</tr></thead><tbody>${e.rows.map(r=>`<tr><td>${esc(r.title)}<small>${esc(r.owner)}${r.year?' · '+esc(r.year):''}${r.draft?' · '+xaT('черновик','draft'):''}</small></td><td><b>${esc(fmt(r.rating))}</b></td>${keys.map(k=>`<td>${esc(val(r,k))}</td>`).join('')}</tr>`).join('')}</tbody></table></div><small>${same?xaT('Сохранённые оценки и текущий черновик, если он открыт.','Saved ratings and the open draft, if present.'):xaT('Разные системы оценивания. Показана родная шкала каждой записи.','Different scoring systems. Each record uses its native scale.')}${e.truncated?' '+xaT('Показана часть совпадений.','Some matches are omitted.'):''}</small></details>`;
}
function xaLocalQuestion(question,ctx,refs,evidence){
 const q=xaSearchNorm(question),t=xaT,rows=evidence?.rows||[];
 if(ctx.prediction&&/^(?:сделай |дай |покажи )?(?:прогноз|предскажи|predict|prediction)(?: |$)/.test(q)&&!/почему|объясни|why|explain/.test(q)){
  const p=ctx.prediction,precision={low:t('мало данных','limited data'),medium:t('средняя','medium'),high:t('высокая','high')}[p.confidence]||p.confidence;
  const criteria=Object.entries(p.criteria||{}).map(([k,v])=>'• '+xaLabel(k)+' — '+(p.system!=='game10'&&['endgame','impression','filmImpression'].includes(k)?'×':'')+Number(v.toFixed(2))).join('\n');
  return {text:p.title+' — **'+converterFormat(p.nativeScore,p.scale)+' / '+p.scale+'** '+t('(прогноз)','(prediction)')+'\n'+t('Уверенность: ','Confidence: ')+precision+(criteria?'\n'+criteria:'')+(p.examples?.length?'\n'+t('Ориентиры: ','Based on: ')+p.examples.map(r=>r.title).join(', '):''),refs:p.ref&&refs[p.ref]?[refs[p.ref]]:[],local:true};
 }
 const nuance=/почему|объясн|аргумент|стоит|помоги|посовет|рекоменд|предскаж|прогноз|why|explain|should|recommend|predict/.test(q);
 if(nuance)return null;
 if(ctx.ratingAdvice&&ctx.draft&&!ctx.draft.readOnly&&/если|what if/.test(q)&&/итог|общ[а-я]* оцен|рейтинг|final|overall/.test(q)&&ctx.ratingAdvice.options?.length){
  const r=ctx.ratingAdvice;
  return {text:t('Посчитал на текущем черновике. Остальные критерии остаются прежними.','Calculated on your current draft. Other criteria stay unchanged.')+'\n'+r.options.map(o=>{const v=o.overallIfSelected||o;return r.criterion+' '+(o.criterionValue??o.label)+' → '+converterFormat(v.value,v.scale)+' / '+v.scale}).join('\n'),rating:r,refs:[],local:true};
 }
 if(ctx.simpleCount)return {text:ctx.simpleCount,refs:[],local:true};
 const factual=/^(?:какая|какой|сколько|что я поставил|покажи|выведи|what|show|list|how many).*(?:оцен|балл|рейтинг|rating|score)/.test(q);
 const compare=/сравн|compare/.test(q)&&/по (?:оценк|балл|рейтинг)|ratings|scores/.test(q);
 if(factual&&!rows.length&&!ctx.searchCoverage.titleMatches&&!ctx.peerWarning&&/^(?:какая|какой|что я поставил|what(?: is|'s)?).*(?:оцен|рейтинг|rating|score)/.test(q))
  return {text:t('Не нашёл уверенного совпадения по названию в доступных библиотеках. Уточни полное название или год выпуска.','I could not confidently identify that title in the accessible libraries. Please clarify the full title or release year.'),refs:[],local:true};
 if((factual||compare)&&rows.length&&ctx.searchCoverage.freshMatches&&!ctx.peerWarning&&!ctx.searchCoverage.truncated&&!ctx.draft?.readOnly){
  const distinct=new Set(rows.map(r=>xaSearchNorm(r.title)));
  if(compare&&distinct.size<2)return null;
  return {text:xaT('Найденные записи:','Matching entries:')+'\n'+rows.map(r=>r.title+(r.draft?' ('+t('черновик','draft')+')':'')+' · '+r.owner+' — '+(r.rating?.value>0?converterFormat(r.rating.value,r.rating.scale)+' / '+r.rating.scale:t('без оценки','unrated'))).join('\n'),refs:rows.map(r=>refs[r.ref]).filter(Boolean).slice(0,8),evidence:{...evidence,mode:'local'},local:true};
 }
 return null;
}
function xaMessageBadge(m){
 const label=m.degraded?xaT('ИИ недоступен · данные библиотеки','AI unavailable · library data'):m.local?xaT('Без расхода ИИ','No AI usage'):m.model||'';
 return label?'<small class="xa-local-label">'+esc(label)+'</small>':'';
}
function xaFilterRows(list,q,movie,max){const raw=String(q).toLowerCase(),year=raw.match(/(?:после|after|новее|since|с\s+)(?:\s+)?(19\d\d|20\d\d)/),score=raw.match(/(?:выше|больше|от|не ниже|above|over|at least|>=|>)\s*(\d{1,3}(?:[.,]\d)?)(?:\s*(?:балл|points|\/10))?/),tagRules=[[/открыт[а-яё]* мир|open world/u,'Open World'],[/сюжетн[а-яё]* игр|story rich/u,'Story Rich'],[/\brpg\b|ролев/u,'RPG'],[/\bshooter\b|шутер/u,'Shooter'],[/horror|хоррор|ужас/u,'Horror'],[/racing|гонк/u,'Racing'],[/комеди|comedy/u,'Comedy'],[/фантастик|sci.fi|science fiction/u,'Science Fiction']];const tags=tagRules.filter(([re])=>re.test(raw)).map(([,v])=>v);if(!year&&!score&&!tags.length)return null;const min=score?Number(score[1].replace(',','.')):null;const normal=min==null?null:min<=10&&(movie||max)?min*10:min;const inclusive=score&&/от|не ниже|at least|>=/.test(score[0]);const result=list.filter(g=>(!year||(+g.year&&( /since|^с\s/.test(year[0])?+g.year>=+year[1]:+g.year>+year[1])))&&(normal==null||(inclusive?insightScore(g,movie,max)>=normal:insightScore(g,movie,max)>normal))&&tags.every(t=>insightTags(g,movie).some(k=>genreCanonical(k.slice(k.indexOf(':')+1))===genreCanonical(t))));return {list:result,criteria:{releaseYear:year?year[0]:null,score100:normal,comparison:inclusive?'>=':'>',tags}};}
function xaRecord(g,movie,max,ref,ownerName){return {ref,title:xaText(displayTitle(g),180),year:g.year||null,type:movie?(g.type==='tv'?'series':'movie'):'game',rating:xaScore(g,movie,max),criteria:xaCriteria(g,converterSystem(g,movie,max)),genres:xaText(g.genre),features:xaText(movie?g.themes:g.features),system:converterSystem(g,movie,max),creator:xaText(movie?g.director:g.studio,150),studio:xaText(g.studio,100),cast:movie?(g.cast||[]).slice(0,5).map(a=>xaText(a.name,60)):undefined,runs:Number(g.runs)||0,owner:ownerName};}
function xaRef(g,movie,source,ownerName){return {name:xaText(displayTitle(g),180),year:g.year||'',cover:discoverySafeUrl(g.cover),id:source!=='catalog'?String(g.id||''):'',catalogId:movie?g.tmdb_id:g.rawg_id,slug:!movie&&typeof g.slug==='string'&&/^[a-z0-9-]+$/.test(g.slug)?g.slug:'',kind:movie?(g.type==='tv'?'tv':'movie'):'game',source,owner:ownerName};}
function xaCurrentOwners(movie){const own=xaOwn(movie);return [{name:xaT('Ты','You'),list:own.list,max:own.max,source:'own'},...(peerActive?[{name:peerLibraries[ownView?.peer]?.name||xaT('Чужая библиотека','Shared library'),list:movie?films:games,max:maxMode,source:'view'}]:[])];}
async function xaContext(question,thread,signal){const owner=reportUser,epoch=peerSessionEpoch,d=xaDraft(),recent=thread.messages.filter(m=>m.role==='user').slice(-3).filter(m=>m.text!==question).map(m=>m.text).join(' '),previous=(thread.focus||[]).map(r=>r.name).join(' ')||recent,norm=xaNorm(question),q=question;
 let movie=d?.movie??thread.lastMovie??cinema;{if(/\b(movie|film|series|tv)\b|фильм|сериал|кино|посмотреть/.test(xaNorm(question)))movie=true;else if(/\b(game|games|play)\b|игр|поиграть/.test(xaNorm(question)))movie=false;}let own=xaOwn(movie),owners=xaCurrentOwners(movie),refs={},records=[],add=(g,m,max,source,name)=>{const key='R'+(Object.keys(refs).length+1);refs[key]=xaRef(g,m,source,name);records.push(xaRecord(g,m,max,key,name));return key;};const peerAlias=p=>{const n=xaNorm(p.name);return /максим|max|maxlaren/.test(n)?/максим|maxim|maxlaren/.test(norm):/богдан|bogdan|bombich/.test(n)?/богдан|bogdan|bombich/.test(norm):!!n&&(' '+norm+' ').includes(' '+n+' ')};
const wantPeers=/вместе|совместн|обоим|обоих|всем|together|both|everyone|shared tastes|с друз|у друз|чуж[а-я]* библиот|friends|shared librar|максим|богдан|bogdan|bombich|maxlaren/.test(norm)||peerLibraries.some(peerAlias);let peerWarning='';if(wantPeers){let peers=peerLibraries;try{peers=await fetchPeers();}catch{peerWarning='Shared libraries could not be refreshed; cached results only.';}if(signal.aborted||owner!==reportUser||epoch!==peerSessionEpoch)throw Error('Session changed');const named=peers.filter(peerAlias);for(const p of (named.length?named:peers).slice(0,5)){if(owners.some(o=>o.name===p.name))continue;owners.push({name:p.name,list:p.library.filter(g=>(g.kind==='film')===movie),max:peerMax(p),source:'peer'});}}
 const pools=owners.map(o=>({...o,movie})),other=xaOwn(!movie);
 pools.push({name:owners[0].name,list:other.list,max:other.max,source:'own',movie:!movie});
 if(peerActive&&ownView){const name=owners[1]?.name;if(name)pools.push({name,list:movie?games:films,max:maxMode,source:'view',movie:!movie})}
 if(wantPeers)for(const p of peerLibraries){if(owners.some(o=>o.name===p.name)&&!pools.some(o=>o.name===p.name&&o.movie===!movie))pools.push({name:p.name,list:p.library.filter(g=>(g.kind==='film')===!movie),max:peerMax(p),source:'peer',movie:!movie})}
 const search=xaFindTitles(pools,question,previous,movie);
 const freshMedia=new Set(search.fresh.filter(r=>r.o.source==='own').map(r=>r.o.movie));
 if(!/фильм|сериал|кино|игр|поиграть|посмотреть|movie|film|series|games|play/.test(norm)&&freshMedia.size===1&&!d){movie=[...freshMedia][0];own=xaOwn(movie);owners=pools.filter(o=>o.movie===movie).map(({movie,...o})=>o)}
 const filtered=xaFilterRows(own.list,question,movie,own.max);
 const searchIntent=/найди|покажи|список|find|list|show/.test(norm)&&filtered;
 const titleMatches=search.matched,compareIntent=/сравн|compare|против|versus/.test(norm);
 const chosen=titleMatches.length?titleMatches.slice(0,16):searchIntent?filtered.list.slice(0,12).map(g=>({g,o:{movie,max:own.max,source:'own',name:owners[0].name}})):search.candidates.filter(r=>r.o.movie===movie&&r.o.source==='own').sort((a,b)=>xaRelevant(b.g,q,movie,b.o.max)-xaRelevant(a.g,q,movie,a.o.max)||insightScore(b.g,movie,b.o.max)-insightScore(a.g,movie,a.o.max)).slice(0,6);
 for(const {g,o} of chosen)add(g,o.movie,o.max,o.source,o.name);
 const summaries=owners.map(o=>({name:o.name,...xaSummary(o.list,movie,o.max)}));
 if(/вкус|предпочтен|люблю|taste|preferences|what.*ratings/.test(norm)){
  ctxTasteMarker();
 }
 function ctxTasteMarker(){
  for(let i=0;i<owners.length;i++){
   const groups={};
   for(const g of owners[i].list){if(!(converterRating(g,movie,owners[i].max).normal>0))continue;const system=converterSystem(g,movie,owners[i].max),a=groups[system]||(groups[system]={});
    for(const [k,v] of Object.entries(xaCriteria(g,system))){const x=a[k]||(a[k]={n:0,total:0});x.n++;x.total+=v}}
   summaries[i].criterionProfile=Object.fromEntries(Object.entries(groups).map(([system,a])=>[system,Object.fromEntries(Object.entries(a).map(([k,v])=>[k,{count:v.n,mean:xaRound(v.total/v.n)}]))]));
  }
 }
 const comparisons=[];if(wantPeers&&owners.length>1){const sets=owners.map(o=>({...o,library:o.list}));const groups=comparisonGroups(sets,movie);for(let i=0;i<owners.length;i++)for(let j=i+1;j<owners.length;j++){const rows=groups.filter(r=>r.entries[i]&&r.entries[j]).map(r=>({title:displayTitle(r.g),a:converterRating(r.entries[i],movie,owners[i].max).normal,b:converterRating(r.entries[j],movie,owners[j].max).normal})).filter(r=>r.a>0&&r.b>0);comparisons.push({left:owners[i].name,right:owners[j].name,sharedRated:rows.length,averageGap100:xaRound(comparisonMean(rows.map(r=>Math.abs(r.a-r.b)))),rankCorrelation:xaRound(comparisonCorrelation(rows.map(r=>r.a),rows.map(r=>r.b))),largestDifferences:rows.slice().sort((a,b)=>Math.abs(b.a-b.b)-Math.abs(a.a-a.b)).slice(0,4),sharedFavorites:rows.filter(r=>Math.min(r.a,r.b)>=85).sort((a,b)=>Math.min(b.a,b.b)-Math.min(a.a,a.b)).slice(0,4),method:'proportional / 100-point normalized'});}}if(d&&!d.foreign){const chosen=xaCriterion(question,d.system,thread.criterion);if(chosen)thread.criterion=chosen;}const rating=xaRatingEvidence(d,question,thread.criterion,d?xaOwn(d.movie):own);const ctx={media:movie?'cinema':'games',page,viewedOwner:owners[peerActive?1:0]?.name,ownSystem:analyticsSystem(movie,own.max),summaries,comparisons,records,recordCount:records.length,recordsAreSample:true,searchCoverage:{scanned:search.candidates.length,titleMatches:titleMatches.length,freshMatches:search.fresh.length,returned:chosen.length,priorUsed:search.priorUsed,truncated:titleMatches.length>chosen.length,media:"games and cinema",note:"Full local scan for title matches; absence from selected records is not proof of absence."},preferences:xaMemory(owner).map(x=>x.text),ownCounts:{games:xaOwn(false).list.length,movies:xaOwn(true).list.filter(g=>g.type!=='tv').length,series:xaOwn(true).list.filter(g=>g.type==='tv').length},peerWarning,draft:d?{title:xaText(displayTitle(d.g)||d.g.name),type:d.movie?(d.g.type==='tv'?'series':'movie'):'game',system:d.system,genre:xaText(d.g.genre),criteria:xaCriteria(d.g,d.system),score:xaScore(d.g,d.movie,d.max),notWatched:!!d.g.notWatched,readOnly:d.foreign}:null,ratingAdvice:rating,filters:searchIntent?{...filtered.criteria,total:filtered.list.length,results:filtered.list.slice(0,30).map(g=>({title:xaText(displayTitle(g)),year:g.year,score:xaScore(g,movie,own.max)})),truncated:filtered.list.length>30}:null};
 const recommend=!compareIntent&&/посовет|рекоменд|похож|поиграть|посмотреть|подбер|suggest|recommend|similar|what (?:to|should)|next game|next movie/.test(norm);const quoted=String(question).match(/[«“"]([^»”"\n]{2,100})[»”"]/);const forecastQuery=(!d&&!titleMatches.length?question.match(/^(?:сделай |дай |покажи )?(?:прогноз(?: моей оценки)?|предскажи(?: мою оценку)?|predict(?: my rating)?)(?: (?:для|по|на|for))? +(.+)/i)?.[1]:'')||'';
 const lookup=!titleMatches.length&&!/в (?:моей )?библиотек|in (?:my )?library/.test(norm)&&((/найди|что за|расскажи о|search|find|tell me about/.test(norm)&&quoted?.[1])||forecastQuery);const catalog=[];let catalogWarning='',catalogTarget=null;if(recommend||lookup){try{let candidates=[];if(lookup){const data=movie?await tmdb({action:'search',query:lookup,language:siteLanguage==='en'?'en-US':'ru-RU'}):await rawg({action:'search',query:lookup});candidates=(Array.isArray(data)?data:data.results||[]).map(x=>discoveryCandidate(x,movie?(x.media_type==='tv'?'tv':'movie'):'game')).filter(Boolean).slice(0,12);}else{const model=insightModel(own.list,movie,own.max),types=movie?(/сериал|series|\btv\b/.test(norm)?['tv']:/фильм|movie|film/.test(norm)?['movie']:['movie','tv']):['game'];const desired=xaFilterRows(own.list,question,movie,own.max)?.criteria.tags||[];const seedTitle=d?.movie===movie?d.g:titleMatches.find(r=>r.o.movie===movie&&r.o.source==='own')?.g;
 const targetTags=seedTitle?new Set(insightTags(seedTitle,movie)):null;const batches=await Promise.allSettled(types.flatMap(type=>{const queries=discoveryQueries(model,{year:0,platform:'',genre:'',prefs:discoveryPrefs(owner)},type,0);const genre=discoveryGenreOptions(type).find(([id,n])=>desired.some(t=>genreCanonical(t)===genreCanonical(n)));if(genre)queries.unshift({...queries[0],genre:genre[0]});if(movie&&seedTitle?.tmdb_id&&(seedTitle.type==='tv')===(type==='tv'))queries.unshift({...queries[0],genre:'',seed:+seedTitle.tmdb_id});return queries.slice(0,3).map(async query=>{const rows=await discoveryFetch(query,owner);return rows.map(x=>discoveryCandidate(x,type)).filter(Boolean);})}));const results=batches.flatMap(r=>r.status==='fulfilled'?r.value:[]);if(!results.length)throw Error('Catalog unavailable');const distinct=new Map(results.map(g=>[discoveryKey(g),g]));const otherModels=owners.slice(1).map(o=>({...o,model:insightModel(o.list,movie,o.max)}));const prefs=discoveryPrefs(owner),ranked=discoveryRank(model,[...distinct.values()],movie,own.list,prefs,{year:0,platform:''});candidates=ranked.filter(r=>!wantPeers||otherModels.every(o=>!discoveryKnown(r.g,o.list,movie))).map(r=>{const scores=[r.p?.score,...otherModels.map(o=>insightPredict(o.model,r.g,movie)?.score)].filter(Number.isFinite);const joint=scores.length===otherModels.length+1&&scores.length?Math.min(...scores):null;const tags=insightTags(r.g,movie);const boost=desired.filter(t=>tags.some(k=>genreCanonical(k.slice(k.indexOf(':')+1))===genreCanonical(t))).length*10+(targetTags?tags.filter(k=>targetTags.has(k)).length*2:0);return {...r,rank:(wantPeers?(joint??-1)+r.era:r.rank)+boost};}).sort((a,b)=>b.rank-a.rank).slice(0,16).map(r=>r.g);}if(forecastQuery){const ordered=candidates.map(g=>({g,m:xaTitleMatch(g,forecastQuery)})).filter(r=>r.m.score>=75).sort((a,b)=>b.m.score-a.m.score);if(ordered.length&&(ordered.length===1||ordered[0].m.score>ordered[1].m.score+20))catalogTarget=ordered[0].g;}
 const models=owners.map(o=>({owner:o.name,model:insightModel(o.list,movie,o.max)}));for(const g of candidates.slice(0,10)){const ref='C'+(catalog.length+1);refs[ref]=xaRef(g,movie,'catalog','');catalog.push({ref,title:xaText(displayTitle(g)),year:g.year,type:g.type||'game',genres:xaText(g.genre),overview:xaText(g.overview,280),alreadyInOwnLibrary:discoveryKnown(g,own.list,movie),predictions100:models.map(o=>({owner:o.owner,score:xaRound(insightPredict(o.model,g,movie)?.score)}))});}}catch{catalogWarning='Catalog lookup unavailable. Do not claim external titles were verified.';}}
 if(signal.aborted||owner!==reportUser||epoch!==peerSessionEpoch)throw Error('Session changed');
 ctx.catalog=catalog;ctx.catalogWarning=catalogWarning;
 const targeted=titleMatches.length>0;
 const evidence=(targeted||compareIntent&&d)?xaCompareEvidence(targeted?records:[],(compareIntent||d&&xaTitleMatch(d.g,question).score>=48)?ctx.draft:null,ctx.searchCoverage,compareIntent?'compare':'ai'):null;
 if(/^(?:сколько|how many) (?:у меня )?(?:игр|фильмов|сериалов|games|movies|films|series)(?: (?:у меня|в (?:моей )?библиотеке|do i have|in my library))*[?!. ]*$/i.test(question.trim())&&!wantPeers){
  const k=/сериал|series/.test(norm)?'series':/фильм|movie|film/.test(norm)?'movies':'games';
  ctx.simpleCount=xaT('Сейчас в твоей библиотеке: ','In your library: ')+ctx.ownCounts[k]+' '+(k==='games'?xaT('игровых записей','game entries'):k==='series'?xaT('записей сериалов','series entries'):xaT('фильмов','movies'))+'.';
 }
 if(/прогноз|предскажи|predict|prediction/.test(norm)&&!recommend){
  const target=d&&!d.foreign&&(!titleMatches.length||xaTitleMatch(d.g,question).score>=48)?{g:d.g,o:{movie:d.movie,max:d.max,source:'own',name:owners[0].name}}:titleMatches.length===1?titleMatches[0]:catalogTarget?{g:catalogTarget,o:{movie,max:own.max,source:'own'}}:null;
  if(target&&target.o.source==='own'){
   const l=xaOwn(target.o.movie).list,existing=l.find(g=>String(g.id)===String(target.g.id)||converterIdentity(g,target.g,target.o.movie));
   const m=insightModel(l,target.o.movie,target.o.max,existing),p=insightPredict(m,target.g,target.o.movie);
   ctx.prediction=p?{title:displayTitle(target.g),ref:catalogTarget?catalog.find(r=>r.title===displayTitle(catalogTarget))?.ref:undefined,system:p.system,score100:xaRound(p.score),nativeScore:xaRound(p.score*converterScale(p.system)/100),scale:converterScale(p.system),confidence:p.confidence,criteria:p.criteria,examples:p.neighbors.slice(0,5).map(r=>({title:displayTitle(r.g),score100:xaRound(r.y),signals:r.shared}))}:null;
  }
 }
 for(const summary of ctx.summaries){summary.top=summary.top.slice(0,targeted?2:5);summary.favoriteTags=summary.favoriteTags.slice(0,4);summary.lowerTags=summary.lowerTags.slice(0,3)}
 if(JSON.stringify(ctx).length>14000){for(const summary of ctx.summaries){summary.top=[];summary.lowerTags=[]}for(const r of ctx.records){delete r.cast}}
 while(JSON.stringify(ctx).length>14000&&ctx.catalog.length>4){const r=ctx.catalog.pop();delete refs[r.ref]}
 while(JSON.stringify(ctx).length>14000&&ctx.records.length>8){const r=ctx.records.pop();delete refs[r.ref]}
 ctx.recordCount=ctx.records.length;ctx.searchCoverage.returned=ctx.records.length;ctx.searchCoverage.truncated=titleMatches.length>ctx.records.length;
 const focus=targeted?titleMatches.slice(0,12).map(r=>({name:displayTitle(r.g),movie:r.o.movie,owner:r.o.name})):null;
 return {ctx,refs,rating,evidence,focus,movie};}
function xaPersist(){const s=xgiAssistant;if(!s.owner)return;try{localStorage.setItem(xaKey(s.owner),JSON.stringify({threads:s.threads.slice(0,xaThreadLimit),active:s.active}));s.storageError=false}catch{s.storageError=true;}}
function xaThread(){return xgiAssistant.threads.find(t=>t.id===xgiAssistant.active);}
function xaNew(criterion=''){const s=xgiAssistant;if(s.threads.length>=xaThreadLimit){
 s.message=xaT('Лимит диалогов. Удали ненужный диалог.','Chat limit reached. Delete an unused conversation.');return null}
 const t={id:xaId(),title:'',criterion,messages:[],updatedAt:Date.now()};s.threads.unshift(t);s.active=t.id;xaPersist();return t;
}
function xaSync(){const s=xgiAssistant;if(s.owner===reportUser&&s.epoch===peerSessionEpoch)return false;s.job?.controller.abort();s.job=null;if(s.host)s.host.querySelector('[data-xa-panel]').replaceChildren();s.owner=reportUser;s.epoch=peerSessionEpoch;s.open=false;s.expanded=false;s.active='';s.threads=[];s.message='';s.criterion='';s.memoryOpen=false;s.memoryEdit='';s.drafts={};s.historyOpen=false;s.historyQuery='';s.rename=false;s.editIndex=null;s.scrollBottom=true;if(reportUser){const val=analyticsRead(xaKey(reportUser),{});s.threads=Array.isArray(val.threads)?val.threads.filter(t=>t&&typeof t.id==='string'&&Array.isArray(t.messages)).slice(0,xaThreadLimit):[];s.active=s.threads.some(t=>t.id===val.active)?val.active:s.threads[0]?.id||'';if(!xaThread())xaNew();}return true;}
function xaOpen(k=''){xaSync();const s=xgiAssistant;if(!s.owner)return;s.open=true;if(k&&!s.job){let t=xaThread();if(!t||t.messages.length&&t.criterion!==k)t=xaNew(k);if(t){t.criterion=k;s.criterion=k;s.editIndex=null;s.historyOpen=s.expanded&&innerWidth>740;s.memoryOpen=false;s.scrollBottom=true;xaPersist()}}xaDraw();s.host?.querySelector('[data-xa-input]')?.focus();}
function xaStop(){const s=xgiAssistant;if(s.job){const job=s.job;s.job=null;job.controller.abort();s.message=xaT('Остановлено. Запрос уже мог быть учтён в лимите.','Stopped. The request may already count toward your quota.');xaDraw();}}
function xaError(e){const status=e?.status||e?.context?.status;if(status===429)return xaT('Лимит ИИ на сегодня или временный лимит провайдера. История на месте; попробуй позже.','Daily AI quota or provider rate limit reached. Try again later.');if(status===401||status===403)return xaT('Сессия истекла. Войди снова.','Session expired. Sign in again.');return xaT('ИИ сейчас не отвечает. Попробуй повторить.','AI is unavailable right now. Try again.');}
// A regenerated answer commits only on success. Editing a completed turn forks
// the history, so earlier answers and account-local preferences are never lost.
const xaThreadLimit=20;
function xaTouch(t){t.updatedAt=Date.now()}
function xaCreateBranch(t,end,title){
 const s=xgiAssistant;
 if(s.job||s.threads.length>=xaThreadLimit){s.message=xaT('Лимит диалогов. Удали ненужный диалог, чтобы создать ветку.','Chat limit reached. Delete an unused conversation to create a branch.');xaDraw();return null}
 const branch={id:xaId(),title:xaText(title,64),criterion:'',messages:structuredClone(t.messages.slice(0,end)),updatedAt:Date.now()};
 xaRestoreFocus(branch);
 s.threads.unshift(branch);s.active=branch.id;s.editIndex=null;s.rename=false;s.memoryOpen=false;s.historyOpen=s.expanded&&innerWidth>740;xaPersist();
 return branch;
}
function xaRestoreFocus(t){
 const last=t.messages.slice().reverse().find(m=>m.role==='assistant'&&(m.turnFocus?.length||m.refs?.length));
 t.focus=last?.turnFocus?.length?structuredClone(last.turnFocus):(last?.refs||[]).filter(r=>r.source!=='catalog').slice(0,12).map(r=>({name:r.name,movie:r.kind!=='game',owner:r.owner}));
 t.lastMovie=typeof last?.turnMovie==='boolean'?last.turnMovie:t.focus.length?t.focus[0].movie:undefined;
 t.criterion=last?.turnCriterion||'';
}
function xaEditTurn(index,text){
 const s=xgiAssistant,t=xaThread(),m=t?.messages[index],q=xaText(text,1800).trim();if(s.job||m?.role!=='user'||!q)return;
 if(q===m.text){s.editIndex=null;xaDraw();return}
 s.editIndex=null;
 if(index===t.messages.length-1){t.messages[index]={role:'user',text:q};xaRestoreFocus(t);xaTouch(t);xaPersist();xaSend(q,true);return}
 const branch=xaCreateBranch(t,index,xaText(t.title||q,50)+' · '+xaT('ветка','branch'));
 if(branch)xaSend(q);
}
function xaRegenerate(index){
 const s=xgiAssistant,t=xaThread(),m=t?.messages[index];
 if(s.job||m?.role!=='assistant'||m.local&&!m.degraded)return;
 let u=index-1;while(u>=0&&t.messages[u].role!=='user')u--;
 if(u<0)return;
 if(index===t.messages.length-1&&u===index-1){xaSend(t.messages[u].text,true,{replaceAt:index});return}
 const branch=xaCreateBranch(t,u+1,xaText(t.title||t.messages[u].text,50)+' · '+xaT('ветка','branch'));
 if(branch)xaSend(branch.messages[branch.messages.length-1].text,true);
}
async function xaSend(text,retry=false,opts={}){
 xaSync();
 const s=xgiAssistant,t=xaThread()||xaNew(),question=xaText(text,1800).trim();
 if(!s.owner||!t||!question||s.job)return;
 const replaceAt=Number.isInteger(opts.replaceAt)?opts.replaceAt:-1;
 const replacing=replaceAt>=0&&replaceAt===t.messages.length-1&&t.messages[replaceAt]?.role==='assistant';
 if(replaceAt>=0&&!replacing)return;
 const work=replacing?{...t,messages:t.messages.slice(0,replaceAt)}:t;
 if(replacing)xaRestoreFocus(work);
 if(!retry){t.messages.push({role:'user',text:question});if(!t.title)t.title=question.slice(0,55);t.messages=t.messages.slice(-36);xaTouch(t);xaPersist()}
 s.editIndex=null;s.rename=false;s.memoryOpen=false;s.memoryEdit='';if(!s.expanded)s.historyOpen=false;
 const finish=(m,prepared)=>{
  const snapshot={role:'assistant',...m,turnFocus:structuredClone(work.focus||[]),turnMovie:work.lastMovie,turnCriterion:work.criterion||''};
  if(replacing)t.messages[replaceAt]=snapshot;else t.messages.push(snapshot);
  t.focus=work.focus||[];t.lastMovie=work.lastMovie;t.criterion=work.criterion;
  t.messages=t.messages.slice(-36);s.message='';s.scrollBottom=true;xaTouch(t);xaPersist()
 };
 const memory=xaMemoryCommand(question);
 if(memory){finish(memory);xaDraw();return}
 const controller=new AbortController(),job={owner:s.owner,epoch:s.epoch,thread:t.id,controller,replacing};
 s.job=job;s.message=replacing?xaT('Готовлю новый вариант…','Preparing a new version…'):xaT('Собираю данные библиотеки…','Checking your library…');s.scrollBottom=true;xaDraw();
 const current=()=>s.job===job&&job.owner===reportUser&&job.epoch===peerSessionEpoch&&s.active===t.id&&!controller.signal.aborted;
 let prepared;
 try{
  prepared=await xaContext(question,work,controller.signal);
  if(!current())return;
  const {ctx,refs,rating,evidence,focus,movie}=prepared;
  if(focus?.length){work.focus=focus;work.lastMovie=movie}
  xaEnrichReferences(ctx,refs);
  const visuals=xaVisualData(ctx,question,refs);
  const local=xaLocalQuestion(question,ctx,refs,evidence);
  if(local){if(visuals?.prediction&&local.refs?.length===0){const r=ctx.records.find(r=>r.title===visuals.prediction.title&&r.owner===xaT('Ты','You'));if(r&&refs[r.ref])local.refs=[refs[r.ref]]}finish({...local,visuals});return}
  s.message=xaT('Сверяю аргументы…','Checking the arguments…');s.scrollBottom=true;xaDraw();
  const history=work.messages.slice(0,-1).slice(-5).map(m=>({role:m.role,text:xaText(m.text,650)}));
  const {data,error}=await db.functions.invoke('ai-proxy',{body:{action:'chat',language:siteLanguage,question,history,context:ctx},signal:controller.signal});
  if(!current())return;
  if(error||!data?.ok||typeof data.text!=='string'){let e=error||Error(data?.error||'Invalid response');if(error?.context?.status)e.status=error.context.status;throw e}
  const chosen=Array.isArray(data.refs)?data.refs.filter(k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(refs,k)):[];
  const grounded=(evidence?.rows||[]).map(r=>r.ref).filter(k=>refs[k]);
  const catalogFallback=!chosen.some(k=>refs[k]?.source==='catalog')&&ctx.catalog?.length?ctx.catalog.slice(0,4).map(r=>r.ref):[];
  const selected=[...new Set([...chosen,...grounded,...catalogFallback])].slice(0,8).map(k=>refs[k]).filter(Boolean);
  // A separate label identifies locally retrieved catalog results that the model did not cite.
  const autoCards=catalogFallback.filter(k=>selected.includes(refs[k])).map(k=>refs[k].catalogId+'|'+refs[k].kind);
  finish({text:xaText(data.text,6000),refs:selected,rating,evidence,visuals,autoCards,model:xaText(data.model,120)});
 }catch(e){
  if(current()){
   if(!replacing&&prepared?.evidence?.rows?.length){
    xaEnrichReferences(prepared.ctx,prepared.refs);
    finish({text:xaT('ИИ сейчас недоступен. Держи точные оценки из библиотеки. Подробности можно обсудить позже.','AI is unavailable right now. Here are the actual library scores. We can discuss them later.'),refs:prepared.evidence.rows.map(r=>prepared.refs[r.ref]).filter(Boolean).slice(0,8),evidence:{...prepared.evidence,mode:'local'},rating:prepared.rating,visuals:xaVisualData(prepared.ctx,question,prepared.refs),local:true,degraded:true})
   }else s.message=replacing?xaT('Новый вариант не получился. Предыдущий ответ сохранён. ','Regeneration failed. The previous answer is intact. ')+xaError(e):xaError(e);
  }
 }finally{if(s.job===job){s.job=null;s.scrollBottom=true;xaDraw()}}
}
// Assistant Experience: charts and cards use only locally calculated, saved evidence.
// Their data is captured with the answer; historical values are not silently replaced.
function xaVisualData(ctx,question,refs){
 const prediction=ctx.prediction&&Number.isFinite(ctx.prediction.nativeScore)?ctx.prediction:null;
 const taste=/вкус|предпочтен|люблю|taste|preferences|what.*ratings/.test(xaNorm(question));
 const profiles=taste?ctx.summaries.filter(s=>s.criterionProfile||s.favoriteTags?.length).map(s=>({name:s.name,rated:s.rated,mean100:s.mean100,criteria:s.criterionProfile,genres:s.favoriteTags||[]})).slice(0,3):[];
 const peers=ctx.comparisons?.length&&/сравн|сходств|разниц|compare|similar|difference/.test(xaNorm(question))?ctx.comparisons.filter(c=>c.sharedRated>0).slice(0,3):[];
 return prediction||profiles.length||peers.length?{prediction,profiles,peers}:null;
}
function xaEnrichReferences(ctx,refs){
 for(const r of ctx.records||[]){
  const ref=refs[r.ref];if(!ref)continue;
  Object.assign(ref,{rating:r.rating,system:r.system,genres:xaText(r.genres,130)});
 }
 for(const r of ctx.catalog||[]){
  const ref=refs[r.ref];if(!ref)continue;
  Object.assign(ref,{genres:xaText(r.genres,130),predictions:(r.predictions100||[]).filter(p=>Number.isFinite(p.score)).map(p=>({owner:xaText(p.owner,48),score:Math.max(0,Math.min(100,p.score))})).slice(0,5),alreadyInOwnLibrary:!!r.alreadyInOwnLibrary,predictionScale:['game10','film10'].includes(ctx.ownSystem)?10:100});
 }
}
function xaFiniteScore(r){return r&&[10,100].includes(r.scale)&&typeof r.value==='number'&&Number.isFinite(r.value)&&r.value>0&&r.value<=r.scale}
function xaFormatScore(r){return xaFiniteScore(r)?converterFormat(r.value,r.scale)+' / '+r.scale:'—'}
function xaCriterionCap(system,key){return system==='game10'||!['endgame','impression','filmImpression'].includes(key)?10:({endgame:1.4,impression:1.6,filmImpression:2})[key]}
function xaCriterionText(system,key,v){return Number.isFinite(v)?(xaCriterionCap(system,key)!==10?'×':'')+Number(v.toFixed(2)):'—'}
function xaBar(value,max,color=0){
 const width=Number.isFinite(value)&&Number.isFinite(max)&&max>0?Math.max(0,Math.min(100,value/max*100)):0;
 return '<span class="xa-bar-track" aria-hidden="true"><i class="xa-bar-color'+Math.abs(Math.floor(+color||0))%5+'" style="width:'+width.toFixed(2)+'%"></i></span>';
}
function xaPlotRow(label,value,max,labelValue,color=0,extra=''){
 return '<div class="xa-plot-row"><div><span>'+esc(label)+'</span><b>'+esc(labelValue)+'</b></div>'+xaBar(value,max,color)+(extra?'<small>'+esc(extra)+'</small>':'')+'</div>';
}
function xaScoreChart(e){
 const rows=(e?.rows||[]).filter(r=>xaFiniteScore(r.rating)).slice(0,8);if(rows.length<2)return '';
 const systems=new Set(rows.map(r=>r.system)),same=systems.size===1,scale=same?rows[0].rating.scale:100;
 const caption=same?xaT('Итоговые оценки','Overall ratings'):xaT('Итоги · пропорциональная шкала 100','Overall · proportional 100-point scale');
 const scores=rows.map((r,i)=>xaPlotRow(r.title+(r.draft?' · '+xaT('черновик','draft'):''),r.rating.value/r.rating.scale*scale,scale,xaFormatScore(r.rating),i,r.owner)).join('');
 const keys=same?xaSystemKeys(rows[0].system).filter(k=>rows.filter(r=>Number.isFinite(r.criteria?.[k])&&r.criteria[k]>0).length>=2):[];
 const criteria=keys.length?'<details class="xa-criteria-chart"><summary>'+xaT('Сравнить критерии','Compare criteria')+'</summary><div class="xa-legend">'+rows.map((r,i)=>'<span><i class="xa-bar-color'+i%5+'"></i>'+esc(r.title+(r.owner?' · '+r.owner:''))+'</span>').join('')+'</div>'+keys.map(k=>'<div class="xa-criterion-group"><b>'+esc(xaLabel(k))+'</b>'+rows.map((r,i)=>Number.isFinite(r.criteria?.[k])&&r.criteria[k]>0?'<div class="xa-criterion-bar">'+xaBar(r.criteria[k],xaCriterionCap(r.system,k),i)+'<span>'+esc(xaCriterionText(r.system,k,r.criteria[k]))+'</span></div>':'<small>'+esc(r.title)+' · —</small>').join('')+'</div>').join('')+'</details>':'';
 const limit=e.rows.length>rows.length?'<small>'+xaT('График показывает до 8 оценённых записей. Остальные — в таблице.','Chart shows up to 8 rated entries. See the remaining rows in the table.')+'</small>':'';
 return '<section class="xa-chart" aria-label="'+esc(caption)+'"><div class="xa-block-title">'+caption+'</div>'+scores+criteria+limit+'</section>';
}
function xaVisualMarkup(v){
 if(!v)return '';
 let html='';
 const p=v.prediction;
 if(p&&Number.isFinite(p.nativeScore)&&[10,100].includes(p.scale)){
  const confidence={low:xaT('Мало данных','Limited data'),medium:xaT('Средняя уверенность','Moderate confidence'),high:xaT('Высокая уверенность','High confidence')}[p.confidence]||'';
  const values=Object.entries(p.criteria||{}).filter(([k,a])=>Number.isFinite(a)&&xaSystemKeys(p.system).includes(k));
  html+='<section class="xa-chart xa-forecast-visual"><div class="xa-block-title">'+xaT('Персональный прогноз','Personal prediction')+'</div><div class="xa-forecast-head"><span>'+esc(p.title)+'</span><strong>'+esc(converterFormat(p.nativeScore,p.scale))+'<small> / '+p.scale+'</small></strong></div>'+xaBar(p.nativeScore,p.scale)+'<small>'+esc(confidence)+' · '+xaT('Прогноз не меняет сохранённую оценку','Prediction does not set your rating')+'</small>'+values.map(([k,a])=>xaPlotRow(xaLabel(k),a,xaCriterionCap(p.system,k),xaCriterionText(p.system,k,a))).join('')+'</section>';
 }
 for(const s of (v.profiles||[]).slice(0,3)){
  const groups=Object.entries(s.criteria||{});
  const genres=(s.genres||[]).filter(g=>Number.isFinite(g.mean100)).slice(0,4);
  if(!groups.length&&!genres.length)continue;
  html+='<details class="xa-chart xa-profile"><summary>'+xaT('Профиль оценок','Rating profile')+' · '+esc(s.name)+'</summary><small>'+esc(s.rated)+' '+xaT('оценённых записей','rated entries')+'</small>'+groups.map(([system,keys])=>'<div class="xa-block-title">'+esc(converterSystemLabel(system))+'</div>'+Object.entries(keys).map(([k,v])=>xaPlotRow(xaLabel(k),v.mean,xaCriterionCap(system,k),xaCriterionText(system,k,v.mean),0,String(v.count)+' '+xaT('оценок','ratings'))).join('')).join('')+(genres.length?'<div class="xa-block-title">'+xaT('Сильные жанры и теги · /100','Strong genres and tags · /100')+'</div>'+genres.map(g=>xaPlotRow(g.name,g.mean100,100,String(Math.round(g.mean100))+' / 100',1,String(g.count)+' '+xaT('записей','entries'))).join(''):'')+'</details>';
 }
 for(const pair of (v.peers||[]).slice(0,3)){
  const rows=(pair.largestDifferences||[]).filter(r=>Number.isFinite(r.a)&&Number.isFinite(r.b));
  if(!rows.length)continue;
  html+='<details class="xa-chart xa-profile"><summary>'+xaT('Разница во вкусах','Taste differences')+' · '+esc(pair.left)+' / '+esc(pair.right)+'</summary><small>'+esc(pair.sharedRated)+' '+xaT('общих оценок · пропорциональная шкала 100','shared ratings · proportional 100-point scale')+'</small><div class="xa-legend"><span><i class="xa-bar-color0"></i>'+esc(pair.left)+'</span><span><i class="xa-bar-color1"></i>'+esc(pair.right)+'</span></div>'+rows.map(r=>'<div class="xa-criterion-group"><b>'+esc(r.title)+'</b><div class="xa-criterion-bar">'+xaBar(r.a,100,0)+'<span>'+Math.round(r.a)+'</span></div><div class="xa-criterion-bar">'+xaBar(r.b,100,1)+'<span>'+Math.round(r.b)+'</span></div></div>').join('')+'</details>';
 }
 return html;
}
function xaCardMarkup(ref,index){
 if(!ref||typeof ref.name!=='string')return '';
 const isCatalog=ref.source==='catalog',kind=({game:xaT('Игра','Game'),tv:xaT('Сериал','Series'),movie:xaT('Фильм','Movie')})[ref.kind]||'';
 const predictions=(ref.predictions||[]).filter(p=>Number.isFinite(p.score)).slice(0,3);
 const score=xaFiniteScore(ref.rating)?xaFormatScore(ref.rating):'';
 const predicted=!score&&predictions.length?xaFormatScore({value:predictions[0].score*(ref.predictionScale||100)/100,scale:ref.predictionScale||100}):'';
 const unavailable=ref.source==='peer'&&!ref.id;
 const poster=discoverySafeUrl(ref.cover);
 const label=isCatalog?xaT('Открыть каталог','Open catalog'):xaT('Открыть карточку','Open title');
 return '<button type="button" class="xa-ref xa-card-ref" data-xa-ref="'+index+'" '+(unavailable?'disabled':'')+' aria-label="'+esc(label+' · '+ref.name)+'"><span class="xa-card-cover">'+(poster?'<img loading="lazy" src="'+esc(poster)+'" alt="">':'<span>'+esc((ref.name||'?').slice(0,1).toUpperCase())+'</span>')+'</span><span class="xa-card-info"><small>'+esc([kind,ref.year,ref.owner|| (isCatalog?xaT('Каталог','Catalog'):'')].filter(Boolean).join(' · '))+'</small><strong>'+esc(ref.name)+'</strong>'+(ref.genres?'<small class="xa-card-genre">'+esc(ref.genres)+'</small>':'')+(score||predicted?'<span class="xa-card-score '+(predicted?'xa-predicted':'')+'"><b>'+esc(score||predicted)+'</b><small>'+ (score?xaT('Оценка','Rating'):xaT('Прогноз','Prediction'))+'</small></span>':'')+(predictions.length>1?'<span class="xa-card-predictions">'+predictions.map(p=>'<small>'+esc(p.owner)+' · '+Math.round(p.score)+'/100</small>').join('')+'</span>':'')+'</span><span class="xa-card-arrow" aria-hidden="true"></span></button>';
}

function xaNavigate(ref){
 const s=xgiAssistant;if(!ref||s.job)return;
 const notice=(ru,en)=>{s.message=xaT(ru,en);xaDraw()};
 if(document.querySelector('dialog[open]')){notice('Сначала закрой текущую карточку, чтобы не потерять черновик.','Close the current card first to protect your draft.');return}
 if(busy){notice('Подожди, пока библиотека обновится.','Wait for the library to update.');return}
 const movie=ref.kind!=='game';
 if(['own','view','peer'].includes(ref.source)){
  const i=ref.source==='own'?-1:peerLibraries.findIndex(p=>p.name===ref.owner);
  if(ref.source!=='own'&&i<0){notice('Эта библиотека сейчас недоступна.','This library is unavailable.');return}
  const list=ref.source==='own'?xaOwn(movie).list:(peerLibraries[i]?.library||[]).filter(g=>(g.kind==='film')===movie);
  const match=g=>ref.id&&String(g.id)===ref.id;
  const g=list.find(match);if(!g){notice('Запись больше не найдена в библиотеке.','This record is no longer in the library.');return}
  if(i<0&&peerActive||i>=0&&(!peerActive||ownView?.peer!==i))selectPeer(i);
  if(cinema!==movie)setSection(movie);
  const current=(movie?films:games).find(match);
  if(current){s.open=false;xaDraw();edit(current.id)}
  return;
 }
 if(ref.source==='catalog'&&Number.isSafeInteger(+ref.catalogId)&&+ref.catalogId>0){
 const url=movie?`https://www.themoviedb.org/${ref.kind==='tv'?'tv':'movie'}/${+ref.catalogId}`:ref.slug&&/^[a-z0-9-]+$/.test(ref.slug)?'https://rawg.io/games/'+ref.slug:'https://rawg.io/search?query='+encodeURIComponent(ref.name);
 window.open(url,'_blank','noopener,noreferrer');
 }
}
function xaRatingMarkup(r){if(!r?.options?.length)return '';return `<details class="xa-evidence"><summary>${esc(xaT('Сверить с библиотекой и формулой','Check library and formula'))} · ${esc(r.criterion)}</summary>${r.options.map(o=>`<div class="xa-evidence-row"><b>${esc(o.criterionValue??o.label)}${o.overallIfSelected?` → ${esc(o.overallIfSelected.value)} / ${o.overallIfSelected.scale}`:o.value!=null?` → ${esc(o.value)} / ${o.scale}`:''}</b>${o.description?`<small>${esc(o.description)}</small>`:''}${o.examples?`<small>${o.totalExamples} ${xaT('точных совпадений критерия','exact criterion matches')}</small>${o.examples.map(a=>`<span>${esc(a.title)} · ${esc(a.value)}</span>`).join('')}`:''}</div>`).join('')}</details>`;}

function xaMount(){const s=xgiAssistant;if(!s.host){const el=document.createElement('div');el.id='xgi-assistant';el.dataset.localizedLabel='';el.innerHTML='<button type="button" data-xa-launch class="xa-launch" aria-label="XGI Assistant" aria-expanded="false">✧</button><section class="xa-panel" data-xa-panel hidden aria-label="XGI Assistant"></section>';s.host=el;document.body.append(el);el.querySelector('[data-xa-launch]').onclick=()=>{if(s.open){s.open=false;xaDraw()}else xaOpen();};}for(const node of s.host.querySelectorAll('[data-xa-launch],[data-xa-panel]'))node.setAttribute('aria-label',xaT('Помощник XGI','XGI Assistant'));const target=[...document.querySelectorAll('dialog[open]:not(.date-dialog):not(.forecast-dialog)')].reverse()[0]||document.body;if(s.host.parentElement!==target)target.append(s.host);const closed=target.classList?.contains('xgi-editor')&&!s.open&&!peerActive;
 if(s.host.hasAttribute('data-editor-rest')!==!!closed)s.host.toggleAttribute('data-editor-rest',!!closed);
 s.host.hidden=!reportUser||!ratingReady&&!(games.length||films.length);return s.host;}
function xaFormat(text){
 const fmt=s=>esc(s).replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>');
 return String(text||'').split(/\r?\n/).map(line=>{
  const heading=line.match(/^#{1,4}\s+(.+)$/),bullet=line.match(/^\s*[-*•]\s+(.+)$/),number=line.match(/^\s*(\d+[.)])\s+(.+)$/);
  return heading?'<div class="xa-text-heading">'+fmt(heading[1])+'</div>':bullet||number?'<div class="xa-text-list"><span>'+esc(number?number[1]:'•')+'</span><div>'+fmt(bullet?bullet[1]:number[2])+'</div></div>':line?'<div>'+fmt(line)+'</div>':'<div class="xa-text-space"></div>';
 }).join('');
}
function xaTitle(t){return t.title||xaT('Новый диалог','New chat')}
function xaCardGroup(refs,all,title){return refs.length?'<section class="xa-ref-group"><div class="xa-block-title">'+title+'</div><div class="xa-card-grid">'+refs.map(r=>xaCardMarkup(r,all.indexOf(r))).join('')+'</div></section>':''}
function xaTurnMarkup(m,i,t,refs,s){
 const disabled=s.job?'disabled':'',edit=s.editIndex===i&&m.role==='user';
 if(m.role==='user')return '<article class="xa-msg xa-user">'+(edit?'<textarea data-xa-edit-input maxlength="1800" rows="4">'+esc(m.text)+'</textarea><small>'+xaT(i<t.messages.length-1?'Создаст отдельную ветку диалога.':'Будет отправлено заново.',i<t.messages.length-1?'Creates a separate conversation branch.':'Will be sent again.')+'</small><div class="xa-turn-actions"><button data-xa-edit-save type="button" class="xa-action-primary">'+xaT('Отправить','Send')+'</button><button data-xa-edit-cancel type="button">'+xaT('Отмена','Cancel')+'</button></div>':'<div class="xa-text">'+xaFormat(m.text)+'</div><div class="xa-turn-actions"><button type="button" '+disabled+' data-xa-edit="'+i+'">'+xaT('Изменить','Edit')+'</button></div>')+'</article>';
 const auto=new Set(m.autoCards||[]),actual=(m.refs||[]).filter(r=>!auto.has(r.catalogId+'|'+r.kind)),suggested=(m.refs||[]).filter(r=>auto.has(r.catalogId+'|'+r.kind));
 return '<article class="xa-msg xa-ai"><div class="xa-ai-author"><span>✧</span><b>'+xaT('Помощник XGI','XGI Assistant')+'</b></div><div class="xa-text">'+xaFormat(m.text)+'</div>'+xaScoreChart(m.evidence)+xaVisualMarkup(m.visuals)+xaRatingMarkup(m.rating)+xaEvidenceMarkup(m.evidence)+xaCardGroup(actual,refs,xaT('Произведения в ответе','Titles in the answer'))+xaCardGroup(suggested,refs,xaT('Ещё из каталога','More from the catalog'))+'<div class="xa-turn-footer">'+xaMessageBadge(m)+'<div class="xa-turn-actions"><button type="button" data-xa-copy="'+i+'">'+xaT('Копировать','Copy')+'</button>'+(!m.local||m.degraded?'<button type="button" '+disabled+' data-xa-regenerate="'+i+'" title="'+xaT('Один новый запрос к ИИ','One new AI request')+'">↻ '+xaT('Заново','Regenerate')+'</button>':'')+'</div></div></article>';
}
function xaDraw(){
 xaSync();const s=xgiAssistant,h=xaMount(),panel=h.querySelector('[data-xa-panel]'),launch=h.querySelector('[data-xa-launch]');
 h.classList.toggle('xa-expanded',s.expanded);h.classList.toggle('xa-is-open',s.open);launch.setAttribute('aria-expanded',String(s.open));launch.textContent=s.open?'×':'✧';launch.title=xaT('ИИ-ассистент','AI assistant');panel.hidden=!s.open;if(!s.open||!s.owner)return;
 const t=xaThread()||xaNew();if(!t)return;
 s.drafts=s.drafts||{};
 const oldInput=panel.querySelector('[data-xa-input]'),oldLog=panel.querySelector('.xa-log'),oldThread=oldInput?.dataset.thread,active=document.activeElement===oldInput,caret=oldInput?.selectionStart,scroll=oldLog?.scrollTop||0,nearBottom=!oldLog||oldLog.scrollHeight-oldLog.clientHeight-scroll<65;
 if(oldInput&&oldThread===t.id)s.drafts[t.id]=oldInput.value;
 const draft=s.drafts[t.id]||'',d=xaDraft(),context=d?xaT('Карточка','Title')+' · '+xaText(d.g.customTitle||d.g.name||xaT('Новая запись','New title'),90):xaT(peerActive?'Чужая библиотека':'Моя библиотека',peerActive?'Shared library':'My library')+' · '+(cinema?xaT('Кино','Cinema'):xaT('Игры','Games'));
 const suggestions=d&&!d.foreign?[xaT('Помоги оценить сюжет','Help me rate the story'),xaT('Почему такая итоговая оценка?','Why this final rating?'),xaT('Найди похожие произведения','Find similar titles')]:[cinema?xaT('Что мне посмотреть дальше?','What should I watch next?'):xaT('Во что мне поиграть дальше?','What should I play next?'),xaT('Что посмотреть вместе с друзьями?','What should I watch with friends?'),xaT('Что мои оценки говорят обо мне?','What do my ratings say about me?')];
 const refs=t.messages.flatMap(m=>m.refs||[]),disabled=s.job?'disabled':'',threads=s.threads.slice().sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));
 panel.innerHTML=`<header class="xa-head"><div class="xa-mark">✧</div><div class="xa-title"><strong>${xaT('Помощник XGI','XGI Assistant')}</strong><small>${xaT('По делу, без спойлеров','Straight to the point, spoiler-free')}</small></div><button type="button" data-xa-history aria-pressed="${!!s.historyOpen}" title="${xaT('Диалоги','Conversations')}" aria-label="${xaT('Диалоги','Conversations')}">☰</button><button type="button" data-xa-new ${disabled} title="${xaT('Новый диалог','New chat')}" aria-label="${xaT('Новый диалог','New chat')}">＋</button><button type="button" data-xa-expand title="${s.expanded?xaT('Обычный режим','Compact mode'):xaT('На весь экран','Full screen')}" aria-label="${s.expanded?xaT('Обычный режим','Compact mode'):xaT('На весь экран','Full screen')}"></button><button type="button" data-xa-close aria-label="${xaT('Свернуть','Minimize')}" title="${xaT('Свернуть','Minimize')}">−</button></header>
 <div class="xa-shell ${s.historyOpen?'xa-show-history':''}"><aside class="xa-sidebar" aria-label="${xaT('История диалогов','Chat history')}"><div class="xa-sidebar-head"><strong>${xaT('Диалоги','Chats')}</strong><small>${s.threads.length}/${xaThreadLimit}</small></div><input autocomplete="off" type="search" data-xa-search placeholder="${xaT('Найти в диалогах…','Search chats…')}" aria-label="${xaT('Поиск по диалогам','Search chats')}"><div class="xa-thread-list">${threads.map(th=>`<button type="button" class="xa-thread-item ${th.id===t.id?'active':''}" ${disabled} data-xa-thread="${esc(th.id)}" aria-pressed="${th.id===t.id}"><strong>${esc(xaTitle(th))}</strong><small>${esc(xaText(th.messages.at(-1)?.text||xaT('Пока пусто','No messages yet'),85))}</small></button>`).join('')}<p data-xa-no-results hidden>${xaT('Ничего не нашлось.','No matches.')}</p></div>${s.historyOpen&&s.message&&!s.job?`<small role="status">${esc(s.message)}</small>`:''}<small class="xa-history-note">${xaT('История хранится на этом устройстве.','History stays on this device.')}</small></aside>
 <div class="xa-main"><div class="xa-sub"><div class="xa-current"><strong title="${esc(xaTitle(t))}">${esc(xaTitle(t))}</strong><small title="${esc(context)}">${esc(context)}</small></div><button type="button" data-xa-rename ${disabled} title="${xaT('Переименовать','Rename')}" aria-label="${xaT('Переименовать','Rename')}">✎</button><button type="button" data-xa-delete ${disabled} title="${xaT('Удалить диалог','Delete chat')}" aria-label="${xaT('Удалить диалог','Delete chat')}">×</button><button type="button" data-xa-memory aria-expanded="${!!s.memoryOpen}">${xaT('Память','Memory')}</button></div>
 ${s.rename?`<div class="xa-rename-box"><input data-xa-rename-input maxlength="64" value="${esc(xaTitle(t))}" aria-label="${xaT('Название диалога','Chat title')}"><button data-xa-rename-save type="button">${xaT('Готово','Done')}</button><button data-xa-rename-cancel type="button" aria-label="${xaT('Отмена','Cancel')}">×</button></div>`:''}
 <div class="xa-log" role="log" aria-live="polite">${s.memoryOpen?xaMemoryMarkup():t.messages.length?t.messages.map((m,i)=>xaTurnMarkup(m,i,t,refs,s)).join(''):`<div class="xa-welcome"><div class="xa-mark">✧</div><h3>${xaT('Ну что, разберём твой вкус?','Ready to unpack your taste?')}</h3><p>${xaT('Спорные оценки, игры на вечер и твои странно точные предпочтения.','Tough ratings, games for tonight, and your oddly specific tastes.')}</p>${suggestions.map((q,i)=>`<button type="button" data-xa-suggest="${i}" ${disabled}>${esc(q)}<span>↗</span></button>`).join('')}</div>`}${s.message?`<p class="xa-status" role="status">${s.job?'<span class="xa-working"></span>':''}${esc(s.message)}</p>`:''}</div>
 <div class="xa-compose"><textarea data-xa-input data-thread="${esc(t.id)}" rows="2" maxlength="1800" placeholder="${xaT('Спроси что-нибудь…','Ask away…')}"></textarea><button type="button" class="xa-send" data-xa-send aria-label="${s.job?xaT('Остановить','Stop'):xaT('Отправить','Send')}">${s.job?'■':'↑'}</button></div><div class="xa-footer"><span>${xaT('Только чтение · контекст передаётся ИИ-провайдеру','Read only · context sent to AI provider')}${s.storageError?' · '+xaT('История не сохранена','History save failed'):''}</span>${!s.job&&t.messages.at(-1)?.role==='user'?'<button type="button" data-xa-retry>'+xaT('Повторить','Retry')+'</button>':''}</div></div></div>`;
 const $a=q=>panel.querySelector(q),el=$a('[data-xa-input]');el.value=draft;
 const filter=()=>{const term=xaNorm($a('[data-xa-search]').value);s.historyQuery=$a('[data-xa-search]').value;let n=0;for(const b of panel.querySelectorAll('[data-xa-thread]')){const th=s.threads.find(t=>t.id===b.dataset.xaThread);b.hidden=!!term&&!xaNorm(xaTitle(th)+' '+th.messages.map(m=>m.text).join(' ')).includes(term);if(!b.hidden)n++}$a('[data-xa-no-results]').hidden=!!n};
 $a('[data-xa-search]').value=s.historyQuery||'';$a('[data-xa-search]').oninput=filter;filter();
 const reset=()=>{s.message='';s.rename=false;s.editIndex=null;s.memoryOpen=false;s.memoryEdit='';s.scrollBottom=true;};
 $a('[data-xa-history]').onclick=()=>{s.historyOpen=!s.historyOpen;xaDraw();if(s.historyOpen&&(!s.expanded||innerWidth<=740))$a('[data-xa-search]')?.focus()};
 $a('[data-xa-new]').onclick=()=>{if(s.job)return;if(xaNew()){reset();s.historyQuery='';s.historyOpen=s.expanded&&innerWidth>740;}xaDraw();};
 for(const b of panel.querySelectorAll('[data-xa-thread]'))b.onclick=()=>{if(s.job)return;s.active=b.dataset.xaThread;reset();s.historyOpen=s.expanded&&innerWidth>740;xaPersist();xaDraw()};
 $a('[data-xa-close]').onclick=()=>{s.open=false;xaDraw()};
 $a('[data-xa-expand]').onclick=()=>{s.expanded=!s.expanded;s.historyOpen=s.expanded&&innerWidth>740;xaDraw()};
 panel.onkeydown=e=>{if(e.key==='Escape'&&s.expanded){e.stopPropagation();e.preventDefault();s.expanded=false;s.historyOpen=false;xaDraw()}};
 $a('[data-xa-rename]').onclick=()=>{s.rename=!s.rename;xaDraw();$a('[data-xa-rename-input]')?.select()};
 const rename=$a('[data-xa-rename-input]'),saveName=()=>{if(s.job||!rename?.value.trim())return;t.title=xaText(rename.value.trim(),64);s.rename=false;xaPersist();xaDraw()};
 if(rename){$a('[data-xa-rename-save]').onclick=saveName;$a('[data-xa-rename-cancel]').onclick=()=>{s.rename=false;xaDraw()};rename.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();saveName()}}}
 $a('[data-xa-delete]').onclick=()=>{if(s.job||!confirm(xaT('Удалить этот диалог?','Delete this chat?')))return;s.threads=s.threads.filter(th=>th.id!==t.id);delete s.drafts[t.id];s.active=s.threads[0]?.id||'';if(!xaThread())xaNew();reset();xaPersist();xaDraw()};
 $a('[data-xa-memory]').onclick=()=>{s.memoryOpen=!s.memoryOpen;s.memoryEdit='';s.editIndex=null;xaDraw()};
 const memInput=$a('[data-xa-memory-input]'),memAdd=$a('[data-xa-memory-add]');
 if(memAdd)memAdd.onclick=()=>{const input=memInput.value.trim(),id=s.memoryEdit;
 const edited=id&&input&&input.length<=240&&xaMemory().some(m=>m.id===id)&&xaMemorySave(xaMemory().map(m=>m.id===id?{...m,text:input}:m));
 if(id?edited:xaMemoryAdd(input)){s.memoryEdit='';s.message='';xaDraw()}else{s.message=xaT('Не удалось сохранить предпочтение.','Could not save preference.');xaDraw()}};
 for(const b of panel.querySelectorAll('[data-xa-memory-edit]'))b.onclick=()=>{const m=xaMemory().find(x=>x.id===b.dataset.xaMemoryEdit);if(!m)return;s.memoryEdit=m.id;memInput.value=m.text;memInput.focus()};
 if(memInput)memInput.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();memAdd.click()}};
 for(const b of panel.querySelectorAll('[data-xa-memory-delete]'))b.onclick=()=>{if(xaMemorySave(xaMemory().filter(m=>m.id!==b.dataset.xaMemoryDelete)))xaDraw()};
 el.oninput=()=>{s.drafts[t.id]=el.value};const send=()=>{if(s.job){xaStop();return}const v=el.value;if(!v.trim())return;s.drafts[t.id]='';el.value='';xaSend(v)};
 el.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();if(!s.job)send()}};$a('[data-xa-send]').onclick=send;
 $a('[data-xa-retry]')?.addEventListener('click',()=>xaSend(t.messages.at(-1).text,true));
 for(const b of panel.querySelectorAll('[data-xa-suggest]'))b.onclick=()=>xaSend(suggestions[+b.dataset.xaSuggest]);
 for(const b of panel.querySelectorAll('[data-xa-edit]'))b.onclick=()=>{if(s.job)return;s.editIndex=+b.dataset.xaEdit;xaDraw();$a('[data-xa-edit-input]')?.focus()};
 $a('[data-xa-edit-save]')?.addEventListener('click',()=>xaEditTurn(s.editIndex,$a('[data-xa-edit-input]').value));
 $a('[data-xa-edit-cancel]')?.addEventListener('click',()=>{s.editIndex=null;xaDraw()});
 for(const b of panel.querySelectorAll('[data-xa-regenerate]'))b.onclick=()=>xaRegenerate(+b.dataset.xaRegenerate);
 for(const b of panel.querySelectorAll('[data-xa-ref]'))b.onclick=()=>xaNavigate(refs[+b.dataset.xaRef]);
 for(const b of panel.querySelectorAll('[data-xa-copy]'))b.onclick=async()=>{try{await navigator.clipboard.writeText(t.messages[+b.dataset.xaCopy].text);b.textContent=xaT('Скопировано','Copied')}catch{b.textContent=xaT('Не удалось скопировать','Copy failed')}};
 for(const img of panel.querySelectorAll('.xa-card-cover img')){const fallback=()=>{img.hidden=true;img.parentElement.classList.add('xa-cover-fallback')};img.onerror=fallback;if(img.complete&&!img.naturalWidth)fallback()}
 const log=$a('.xa-log');log.scrollTop=s.memoryOpen?0:s.scrollBottom||nearBottom||oldThread!==t.id?log.scrollHeight:scroll;s.scrollBottom=false;
 if(active&&oldThread===t.id&&!s.memoryOpen&&(!s.historyOpen||s.expanded&&innerWidth>740)){el.focus({preventScroll:true});if(caret!=null)el.setSelectionRange(caret,caret)}
}

// Reparent into the active native dialog so the assistant stays interactive in its top layer.
let xaObserverScheduled=false;function xaRefresh(){if(xaObserverScheduled)return;xaObserverScheduled=true;queueMicrotask(()=>{xaObserverScheduled=false;const s=xgiAssistant,changed=xaSync(),target=[...document.querySelectorAll('dialog[open]:not(.date-dialog):not(.forecast-dialog)')].reverse()[0]||document.body,move=s.host?.parentElement!==target,lang=s.lang!==siteLanguage;const contextKey=[page,cinema,peerActive,ownView?.peer,target===document.body?'body':target.querySelector('input[name=name]')?.value||target.className].join('|');if(!s.host||changed||move||lang||s.contextKey!==contextKey){s.lang=siteLanguage;s.contextKey=contextKey;xaDraw();}else xaMount();});}
new MutationObserver(records=>{if(records.every(r=>xgiAssistant.host?.contains(r.target)))return;xaRefresh();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open','hidden','class']});
xaRefresh();

// 2.3.2 — editor composition; move existing controls, never reconstruct rating fields.
function layoutEditor232(d,f,movie){
 d.classList.add('xgi-editor');d.scrollTop=0;const fields=f.querySelector('.fields'),rank=f.querySelector('.live-total'),head=f.querySelector('.modalhead'),title=head?.querySelector('h2');if(!fields||!rank||!title)return;
 const t=storageText,formName=f.elements.name;
 let identity=head.querySelector('.editor-identity');if(!identity){identity=document.createElement('div');identity.className='editor-identity';title.before(identity);identity.append(title);const caption=document.createElement('small');caption.className='editor-context';caption.dataset.localizedLabel='';identity.prepend(caption);}
 identity.querySelector('.editor-context').textContent=peerActive?t('Только просмотр','Read only'):f.dataset.recordId?t(movie?'Редактирование кино':'Редактирование игры',movie?'Edit cinema':'Edit game'):t(movie?'Новая запись':'Новая игра',movie?'New title':'New game');
 title.dataset.localizedLabel='';const refreshTitle=()=>{title.textContent=formName.value.trim()||t(movie?'Новая запись':'Новая игра',movie?'New title':'New game');title.title=title.textContent;
 if(!movie){
  let a=identity.querySelector('.store-link');
  if(!a){a=document.createElement('a');a.className='store-link';a.target='_blank';a.rel='noopener noreferrer';identity.append(a)}
  const name=formName.value.trim(),id=xgiAssistantEditors.get(d)?.get()?.steam_id;
  a.hidden=!name;a.href=storeURL(id,name);a.textContent=id?'Steam ↗':t('Найти в Steam ↗','Search Steam ↗')
 }
 };refreshTitle();formName.addEventListener('input',refreshTitle);formName.addEventListener('change',refreshTitle);
 // RAWG/TMDB selection writes the name programmatically; update header after lookup completes.
 const lookupResults=f.querySelector('.results');
 if(lookupResults){
   const syncLookup=()=>{refreshTitle();lookupResults.parentElement.classList.toggle('lookup-empty',!lookupResults.childNodes.length&&!lookupResults.parentElement.querySelector('button'))};
   syncLookup();new MutationObserver(syncLookup).observe(lookupResults,{childList:true,subtree:true,characterData:true});
 }
 const tools=rank.querySelector('.peer-tools')||document.createElement('div');
 tools.classList.add('editor-rating-tools');rank.append(tools);
 // Game headers include a Steam link. Keep the pinned score below the actual header.
 {
   const align=()=>{
     const offset=parseFloat(getComputedStyle(head).top)||0;
     rank.style.setProperty('--score-top',Math.ceil(head.getBoundingClientRect().height+offset)+'px');
   };
   align();
   const observer=new ResizeObserver(align);observer.observe(head);
   d.addEventListener('close',()=>observer.disconnect(),{once:true});
 }
 const converter=rank.querySelector('[data-open-converter]');if(converter)tools.prepend(converter);
 const classify=fields.querySelector('.card-ai');
 if(classify){
  const b=classify.querySelector('button'),status=classify.querySelector('span');b.setAttribute('aria-label',t('Классифицировать с ИИ','Classify with AI'));
  b.title=b.textContent;b.dataset.localizedLabel='';b.innerHTML='<span aria-hidden="true">✦</span> '+t('Жанры с ИИ','Classify with AI');
  status.className='class-status';status.setAttribute('role','status');tools.append(b,status);classify.remove();
 }
 if(!movie&&!peerActive)mountReference(d,f,tools);mountPrediction(d);tools.hidden=!tools.children.length;
 tools.style.setProperty('--tool-count',String(Math.max(1,tools.querySelectorAll('button').length)));
 head.querySelector('.editor-chat')?.remove();
 if(!peerActive){
  const chat=document.createElement('button');chat.type='button';chat.className='editor-chat';chat.textContent='✧';chat.setAttribute('aria-label',t('Помощник XGI','XGI Assistant'));chat.onclick=()=>xaOpen();identity.after(chat);
 }
 
 const section=(ru,en)=>{const h=document.createElement('div');h.className='editor-section-title wide';h.dataset.localizedLabel='';h.textContent=t(ru,en);return h;};
 const info=section('Информация','Information');fields.prepend(info);const nameLabel=formName.closest('label'),yearLabel=f.elements.year?.closest('label');if(nameLabel&&yearLabel){const titleRow=document.createElement('div');titleRow.className='editor-title-row wide';info.after(titleRow);titleRow.append(nameLabel,yearLabel);nameLabel.classList.remove('wide');yearLabel.classList.remove('wide');}const custom=f.elements.customTitle?.closest('label'),kind=f.elements.type?.closest('label');
 if(custom&&kind){
   const row=document.createElement('div'),details=document.createElement('details'),summary=document.createElement('summary');
   row.className='editor-alias wide';custom.before(row);row.append(details);
   const titleRow=fields.querySelector('.editor-title-row');
   if(titleRow){titleRow.classList.add('editor-cinema-title');titleRow.append(kind);kind.classList.remove('wide')}else row.append(kind);
   summary.dataset.localizedLabel='';const update=()=>summary.textContent=t('Своё название','Custom title')+(f.elements.customTitle.value.trim()?' · '+f.elements.customTitle.value.trim():'');
   f.elements.customTitle.oninput=update;update();details.append(summary,custom);
 }
 const tax=fields.querySelector('.taxonomy-stack'),publisher=f.elements.publisher?.closest('label');if(tax&&publisher)publisher.after(tax);
 
 // Keep the metadata together and give the rating criteria a separate section.
 const scores=[...fields.children].filter(x=>x.classList.contains('score')||x.matches('p.wide.muted'));
 const runs=f.elements.runs?.closest('label'),last=f.elements.last?.closest('label'),cover=f.elements.cover?.closest('label'),cast=fields.querySelector('[data-preview]');
 // Cinema's director lookup remains directly next to the director field, full-width.
 const director=f.elements.director?.closest('label'),directorSearch=fields.querySelector('[data-director-search]');if(director&&directorSearch){director.classList.add('wide');directorSearch.classList.add('wide');director.after(directorSearch);}

 if(runs||last){
   const history=document.createElement('div');history.className='editor-history wide';fields.append(history);
   if(runs)history.append(runs);if(last){last.firstChild.textContent=movie?t('Последний просмотр','Last watched'):t('Последнее прохождение','Last played');history.append(last)}

 }
 if(scores.length)fields.append(section('Оценивание','Rating'),...scores);
 if(cover){fields.append(section('Обложка','Cover'),cover);}
 if(cast&&movie){fields.append(section('Описание и актёры','Details & cast'),cast);}else if(cast){cast.hidden=true;}
}

// 2.3.3: keep the v5 cache format, use batch endpoint only for the saved bulk queue.
async function cachedAIBatch(games,refresh,movie){
 const results=[],items=[],indices=[],keys=[];for(let i=0;i<games.length;i++){const {body,key}=aiClassRequest(games[i],refresh,movie);let hit=null;if(!refresh){try{const x=JSON.parse(localStorage.getItem(key)||'null'),age=Date.now()-x?.time;if(age>=0&&age<90*86400000&&validateAIClassification(x.data,movie))hit={...x.data,cache:'local'}}catch{}}if(hit)results.push({index:i,data:hit});else{items.push(body);indices.push(i);keys.push(key)}}
 if(!items.length)return {results};
 const {data,error}=await db.functions.invoke('ai-proxy',{body:{action:'classify_batch',items},...(typeof AbortSignal.timeout==='function'?{signal:AbortSignal.timeout(100000)}:{})});
 if(error||!data?.ok){let v=data||{};try{if(error?.context?.json)v=await error.context.json()}catch{}return {results,blocked:{status:error?.context?.status||v.status||502,code:v.code||'',retryAfter:Number(v.retryAfter)||0,failures:v.failures||[]}}}
 const seen=new Set();for(const e of Array.isArray(data.results)?data.results:[]){if(!Number.isInteger(e.index)||e.index<0||e.index>=items.length||seen.has(e.index)||!validateAIClassification(e.data,movie))continue;seen.add(e.index);putDisposableCache(keys[e.index],JSON.stringify({time:Date.now(),data:e.data}),'xgi-ai-cache-v5:',90*86400000,500,500000);results.push({index:indices[e.index],data:e.data});}
 return {results,blocked:data.blocked||null};
}
function mountAIManager(panel,owner){
 $('ai-manager')?.remove();const t=storageText,box=document.createElement('section');box.id='ai-manager';box.className='stat ai-manager';box.dataset.localizedLabel='';
 box.innerHTML=`<div class="aim-head"><div><small>${t("ИИ / ЛИМИТЫ","AI / QUOTAS")}</small><h3>${t("Управление ИИ","AI Manager")}</h3><p>${t('Серверные счётчики запросов XGAMEINDEX, не баланс аккаунта провайдера.','Server-side XGAMEINDEX request counts, not provider account balance.')}</p></div><button type="button" data-manager-refresh>${t('Обновить','Refresh')}</button></div><div data-manager-content role="status">${t('Загрузка…','Loading…')}</div>`;
 panel.before(box);const b=box.querySelector('button'),out=box.querySelector('[data-manager-content]');
 function metric(name,n,limit){const d=document.createElement('div');d.className='aim-metric';const h=document.createElement('div');const label=document.createElement('span');label.textContent=name;const v=document.createElement('b');v.textContent=`${n} / ${limit}`;h.append(label,v);const bar=document.createElement('progress');bar.max=limit;bar.value=Math.max(0,Math.min(limit,Number(n)||0));d.append(h,bar);return d;}
 async function refresh(){if(b.disabled||!box.isConnected||owner!==reportUser)return;b.disabled=true;try{const {data,error}=await db.functions.invoke('ai-proxy',{body:{action:'manager_status'}});if(!box.isConnected||owner!==reportUser)return;if(error||!data?.ok)throw Error();out.replaceChildren();const top=document.createElement('div');top.className='aim-grid';top.append(metric(t('Мои запросы за сутки','My daily attempts'),data.own,300));if(data.total!==null&&data.total!==undefined)top.append(metric(t('Весь сайт','Site total'),data.total,700));out.append(top);const reset=document.createElement('p');reset.textContent=t('Сброс бюджета сайта: ','Site budget reset: ')+new Date(data.resetAt).toLocaleString()+ (data.legacyOwn?t(' · Старые запросы: ',' · Legacy attempts: ')+data.legacyOwn:'');out.append(reset);const tasks=document.createElement('div');tasks.className='aim-grid';for(const [k,label,limit] of [['classify',t('Классификация','Classification'),220],['chat',t('Ассистент','Assistant'),60],['taste',t('Аналитика','Analytics'),20]])tasks.append(metric(label,data.tasks?.[k]||0,limit));out.append(tasks);
 if(Array.isArray(data.models)&&data.models.length){const title=document.createElement('h4');title.textContent=t('Модели · скользящие 24 часа','Models · rolling 24 hours');out.append(title);const list=document.createElement('div');list.className='aim-models';for(const m of data.models){const card=document.createElement('div');card.className='aim-model';const h=document.createElement('div');h.className='aim-model-head';const name=document.createElement('b');name.textContent=m.model;const status=document.createElement('span');const cool=Date.parse(m.cooldownUntil)>Date.now();status.textContent=!data.configured?.[m.model]?t('Нет ключа','Not configured'):cool?t('Пауза до ','Cooldown until ')+new Date(m.cooldownUntil).toLocaleTimeString():m.day>=m.rpd||m.tpd&&m.tokensDay>=m.tpd?t('Бюджет исчерпан','Budget reached'):t('В рамках бюджета','Within budget');h.append(name,status);card.append(h,metric(t('За 24 ч','Last 24 h'),m.day,m.rpd),metric(t('За минуту','Last minute'),m.minute,m.rpm));if(m.tpm)card.append(metric(t('Токены / мин (оценка)','Tokens / min (estimated)'),m.tokensMinute,m.tpm));if(m.tpd)card.append(metric(t('Токены / 24 ч (оценка)','Tokens / 24 h (estimated)'),m.tokensDay,m.tpd));const foot=document.createElement('small');foot.textContent=t('Ошибок: ','Errors: ')+m.errors+(m.nextExpiry?t(' · Ближайшее освобождение 24ч квоты: ',' · Next 24h window expiry: ')+new Date(m.nextExpiry).toLocaleString():'');card.append(foot);list.append(card)}out.append(list);}
 const note=document.createElement('p');note.textContent=t('Пакеты до 5 произведений. Кеш не расходует квоту; повторные обращения к модели учитываются. При внешнем использовании ключей остаток может отличаться.','Batches of up to 5 titles. Cache hits are free; upstream retries count. External key usage may reduce actual remaining quota.');out.append(note);
 }catch{if(box.isConnected)out.textContent=t('Раздел управления ИИ недоступен. Проверьте установку SQL и ai-proxy.','AI Manager unavailable. Check SQL migration and ai-proxy deployment.');}finally{b.disabled=false;}}
 b.onclick=refresh;refresh();
}

function ratingStamp(g){
 const film=g.kind==='film',keys=film?(filmDetailed(g)&&filmHasCriteria(g)?[...filmKeys,'filmImpression']:['rating']):isSimpleGame(g)?['rating']:g.kind==='maxgame'?maxKeys:cats;
 return keys.map(k=>Number(g[k])||0).join('/')+'|'+(g.filmCrowns||[]).slice().sort().join(',')
}
function stampEntry(entry,old){
 const now=Date.now(),film=entry.kind==='film';
 if(!old)entry.addedAt=now;
 else if(old.addedAt!=null)entry.addedAt=old.addedAt;
 if(!insightScore(entry,film,entry.kind==='maxgame')||entry.notWatched)delete entry.ratedAt;
 else if(!old||ratingStamp(old)!==ratingStamp(entry)||old.notWatched)entry.ratedAt=now
}
// Only use creation timestamps for "added". Edits and watch dates are separate.
function addedTime(g){
 for(const value of [g.addedAt,g.added_at,g.createdAt,g.created_at]){
  if(value==null||value==='')continue;
  const text=String(value).trim();
  const n=/^\d+$/.test(text)?Number(text)*(text.length===10?1000:1):
   /^\d{4}-\d\d-\d\d/.test(text)?Date.parse(text):NaN;
  if(Number.isFinite(n)&&n>0&&n<=8640000000000000)return n
 }
 return 0
}
function orderByDate(a){
 const source=cinema?films:games;
 const position=new Map(source.map((g,i)=>[g.id,i]));
 const names=new Intl.Collator(siteLanguage==='en'?'en':'ru',{numeric:true,sensitivity:'base'});
 const rows=a.map(g=>({g,added:addedTime(g),last:filmDateSerial(g.last),name:displayTitle(g)}));
 rows.sort((x,y)=>y.added-x.added||(x.added?position.get(y.g.id)-position.get(x.g.id):y.last-x.last||names.compare(x.name,y.name)));
 rows.forEach((row,i)=>a[i]=row.g);
 const unknown=rows.filter(r=>!r.added);
 if(!unknown.length)return;
 const note=document.createElement('div');note.id='added-note';note.dataset.localizedLabel='';
 const t=storageText;
 const hasLast=unknown.some(r=>r.last);
 note.textContent=hasLast?(cinema?
  t('Без даты добавления — по последнему просмотру. Без обеих дат — по названию.','Missing addition date? Sorted by last watched, then by title if both dates are missing.'):
  t('Без даты добавления — по последнему прохождению. Без обеих дат — по названию.','Missing addition date? Sorted by last played, then by title if both dates are missing.')):
  t('Записи без даты добавления идут по названию.','Entries without an addition date are sorted by title.');
 $('content').before(note)
}
function addedLabel(g,sort){
 if(sort!=='addedAt:desc')return '';
 const time=addedTime(g);
 let label;
 if(time)label=storageText('Добавлено','Added')+' · '+new Date(time).toLocaleDateString(siteLanguage==='en'?'en-GB':'ru-RU');
 else if(filmDateSerial(g.last))label=(cinema?storageText('Просмотр','Watched'):storageText('Прохождение','Played'))+' · '+filmDateInput(g.last);
 else label=storageText('Без даты','Undated');
 return '<span class="xgi-added" data-localized-label>'+esc(label)+'</span>'
}
function mountReference(d,f,tools){
 const t=storageText,max=maxMode,simple=simpleGames(),keys=simple?['rating']:max?maxKeys:cats,names=simple?[t('Общая оценка','Overall rating')]:max?maxLabels:labels;
 const options=games.filter(g=>String(g.id)!==f.dataset.recordId&&insightScore(g,false,max)>0);
 if(!options.length)return;
 const toggle=document.createElement('button');toggle.type='button';toggle.textContent=t('Сравнить','Compare');tools.append(toggle);
 const box=document.createElement('div');box.className='xg-ref';box.dataset.localizedLabel='';box.hidden=true;
 box.innerHTML='<div class="xr-top"><strong>'+t('Сравнение','Compare games')+'</strong><button type="button" aria-label="'+t('Закрыть','Close')+'">×</button></div><input type="search" autocomplete="off"><div class="xr-list"></div><div class="xr-values"></div>';
 d.append(box);
 const input=box.querySelector('input'),list=box.querySelector('.xr-list'),values=box.querySelector('.xr-values');
 input.placeholder=t('Найти игру в библиотеке','Search your library');input.setAttribute('aria-label',input.placeholder);
 const life=new AbortController(),on=(el,event,fn)=>el.addEventListener(event,fn,{signal:life.signal});
 let ref=null;
 function paint(){
  if(!ref||box.hidden)return;
  const now=Object.fromEntries([...keys,'runs'].map(k=>[k,Number(f.elements[k]?.value)||0]));
  const total=g=>converterRating(g,false,max).score;
  const label=(k,n)=>!n?'—':!max&&tierOptions[k]?tierOptions[k].find(a=>a[0]===n)?.[1]||n:n===11?'👑':n;
  const row=(name,a,b,k)=>'<div class="xr-row"><span>'+esc(name)+'</span><b style="color:'+(a&&b&&a!==b?(a>b?'#65d99e':'#ff967e'):'inherit')+'">'+(k?label(k,a):a.toFixed(max?1:0))+'</b><b>'+(k?label(k,b):b.toFixed(max?1:0))+'</b></div>';
  if(simple)Object.assign(now,{kind:'maxgame',type:'simple'});const previous=max&&!simple?maxValues(ref):keys.map(k=>+ref[k]||0);
  values.innerHTML='<h3>'+esc(displayTitle(ref))+'</h3><div class="xr-row"><span>'+t('Критерий','Criterion')+'</span><span>'+t('Сейчас','Now')+'</span><span>'+t('Выбор','Ref.')+'</span></div>'+keys.map((k,i)=>row(siteLanguage==='en'?extraEnglish[names[i]]||uiEnglish[names[i]]||names[i]:names[i],now[k],previous[i],k)).join('')+(simple?'':row(t('Итог','Total'),total(now),total(ref)));
 }
 function search(){
  const norm=x=>String(x||'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const q=norm(input.value),title=norm(f.elements.name.value);
  const hits=options.filter(g=>[g.name,displayTitle(g),g.customTitle,g.english?.name,coverAliases[g.name]].some(n=>norm(n).includes(q)));
  const prefix=g=>{let i=0,s=norm(g.name);while(i<title.length&&title[i]===s[i])i++;return i};
  hits.sort((a,b)=>prefix(b)-prefix(a)||displayTitle(a).localeCompare(displayTitle(b)));
  list.replaceChildren();list.hidden=false;
  if(!hits.length)list.textContent=t('Нет совпадений','No matches');
  for(const g of hits){
   const b=document.createElement('button');b.type='button';b.textContent=displayTitle(g)+(g.year?' · '+g.year:'');
   b.onclick=()=>{ref=g;input.value='';list.hidden=true;paint();toggle.focus({preventScroll:true})};list.append(b)
  }
 }
 function position(){
  if(box.hidden)return;
  d.style.removeProperty('--xr-offset');
  const w=d.offsetWidth,wide=innerWidth>=w+340;
  if(wide)d.style.setProperty('--xr-offset',Math.max(6,(innerWidth-w-336)/2)+'px');
  box.style.left=wide?(d.getBoundingClientRect().right+12)+'px':'auto';
  box.classList.toggle('xr-small',!wide)
 }
 function close(){box.hidden=true;d.style.removeProperty('--xr-offset');toggle.setAttribute('aria-expanded','false')}
 toggle.onclick=()=>{if(!box.hidden)return close();box.hidden=false;toggle.setAttribute('aria-expanded','true');position();if(!ref)search();paint();if(!ref)input.focus({preventScroll:true})};
 box.querySelector('button').onclick=close;
 input.oninput=search;input.onfocus=search;
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();list.querySelector('button')?.click()}};
 on(d,'keydown',e=>{if(!box.hidden&&e.key==='Escape'){e.preventDefault();close()}});
 on(window,'resize',position);on(f,'input',paint);on(f,'click',()=>queueMicrotask(paint));
 d.addEventListener('close',()=>{close();life.abort();box.remove();toggle.remove()},{once:true})
}
const reviewJobs241=new Map();
async function reviewFor(g){
 const id=Number(g.steam_id),key=id?'id:'+id:g.name+'|'+g.year;
 const disk='xgi-steam242:'+key;
 try{const hit=JSON.parse(localStorage.getItem(disk)||'null');if(hit&&Date.now()-hit.at<21600000&&hit.value?.total>0)return hit.value}catch{}
 const old=reviewJobs241.get(key);if(old&&old.until>Date.now())return old.job;
 const job=(async()=>{
  const byId=async id=>(await storeRequest({review:true,id}))[0]||{missing:true};
  if(id)return byId(id);
  const query=String(g.name||'').trim();
  if(query.length<2)return {missing:true};
  const [found]=await storeRequest({review:true,query,year:+g.year||0});
  if(found)return found;
  const norm=s=>s.toLowerCase().replace(/[™®©]/g,'').normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'');
  const results=await storeRequest({query});
  const exact=results.filter(x=>norm(x.name)===norm(query));
  if(exact.length!==1)return {absent:!results.length};
  const hit=exact[0],year=releaseYear(hit);
  if(year&&g.year&&(year<+g.year-1||year>+g.year+10))return {missing:true};
  return byId(+hit.steam_id)
 })();
 if(reviewJobs241.size>=350)reviewJobs241.delete(reviewJobs241.keys().next().value);
 reviewJobs241.set(key,{job,until:Date.now()+3600000});
 try{
  const value=await job;
  if(value?.total>0&&Number.isInteger(value.positive)&&value.positive>=0&&value.positive<=value.total){
   const data=JSON.stringify({at:Date.now(),value});
   try{putDisposableCache(disk,data,'xgi-steam242:',21600000,450,150000)}catch{}
   if(value.steam_id)reviewJobs241.set('id:'+value.steam_id,{job,until:Date.now()+3600000});
  }
  return value
 }catch(e){reviewJobs241.delete(key);throw e}
}

// Only opaque indices enter browser history. Filters and library references
// stay in this document and are discarded on account changes.
window.xgiNav = (() => {
  const h=window.history;
  const supported=!!h.pushState;
  let token, stack=[], index=-1, replay=false, editor=null;
  function reset(){
    token=Array.from(crypto.getRandomValues(new Uint32Array(4))).join("-");
    stack=[];index=-1;editor=null;
  }
  reset();
  function library(){
    if(!peerActive)return null;
    const peer=peerLibraries[ownView.peer];
    return {name:peer.name,slot:ownView.peer};
  }
  function snap(){
    const hub=window.XHub?.navigation();
    const peer=library();
    const key=JSON.stringify([cinema,peer?.name,peer?.slot,page,groupFilter?.key,groupFilter?.value,
      page==='Достижения'?hub?.tab:null]);
    return {key,peer,cinema,page,hub,group:groupFilter&&{...groupFilter},cards,tierFilter,tierView,
      limit:librarySearch?.limit,search:$('search').value,genre:$('genre').value,sort:$('sort').value,y:window.scrollY,
      x:$('content').querySelector('.tablewrap')?.scrollLeft||0};
  }
  function push(view){
    const next=index+1;
    try {
      h[next?'pushState':'replaceState']({xgi:token,n:next},'');
      h.scrollRestoration='manual';
    } catch {return false}
    stack.length=next;
    stack.push(view);index=next;
    return true;
  }
  function visit(force=false){
    if(!supported||replay||editor||!reportUser)return;
    const view=snap(),old=stack[index];
    if(!force&&old?.key===view.key){stack[index]=view;return}
    if(push(view)&&old){
      view.y=0;
      window.scrollTo({top:0,behavior:'instant'});
    }
  }
  function remember(){
    if(replay||editor||!stack[index]||!reportUser)return;
    const current=snap();
    if(current.key===stack[index].key)stack[index]=current;
  }
  document.addEventListener('click',remember,true);
  document.addEventListener('input',event=>{
    if(event.target.closest('#tools,#xt-root'))remember();
  });
  window.addEventListener('scroll',()=>{
    if(!replay&&!editor&&stack[index])stack[index].y=window.scrollY;
  },{passive:true});
  document.addEventListener('scroll',e=>{
    if(!replay&&!editor&&stack[index]&&e.target.classList?.contains('tablewrap'))
      stack[index].x=e.target.scrollLeft;
  },true);
  function card(dialog,id){
    if(!id||!reportUser||index<0)return;
    // The previous close event may still be waiting for a frame. Reuse its history entry.
    if(!replay&&editor&&!editor.dialog.open&&index===editor.index){
      stack[index]={...stack[index],item:id};
    }else if(!replay&&!push({...stack[index],item:id}))return;
    const open={dialog,index};
    editor=open;
    dialog.addEventListener('close',()=>{
      if(editor!==open)return;
      if(index===open.index&&h.state?.xgi===token)h.back();
    },{once:true});
  }
  function restore(view){
    let slot=-1;
    if(view.peer){
      slot=view.peer.slot;
      if(peerLibraries[slot]?.name!==view.peer.name)
        slot=peerLibraries.findIndex(p=>p.name===view.peer.name);
      if(slot<0){setSection(cinema);return}
    }
    if((peerActive?ownView.peer:-1)!==slot)selectPeer(slot,true);
    setSection(view.cinema,true);
    page=view.page;
    groupFilter=view.group;
    cards=view.cards;tierFilter=view.tierFilter;tierView=view.tierView;
    $('search').value=view.search;
    $('sort').value=view.sort;
    const genre=$('genre');
    if(view.genre&&![...genre.options].some(o=>o.value===view.genre))
      genre.add(new Option(view.genre,view.genre));
    genre.value=view.genre;
    if(view.hub)window.XHub?.restoreNavigation(view.hub);
    render();
  }
  window.addEventListener('popstate',e=>{
    if(!reportUser||e.state?.xgi!==token)return;
    const pos=e.state.n,view=stack[pos];
    if(!view||pos===index)return;
    if(editor?.dialog.open&&pos===index-1){
      const nested=document.querySelector('.friends-modal[open]');
      if(nested){(document.querySelector('.rating-converter[open]')||nested).close();h.go(1);return}
    }
    if(busy&&!(editor&&!editor.dialog.open&&pos===index-1)){h.go(index-pos);return}
    const previous=stack[index];
    replay=true;
    try{
      index=pos;
      editor=null;
      mobileMenu(false);
      for(const d of [...document.querySelectorAll('dialog[open]')].reverse())d.close();
      // Closing a card leaves the original list intact, including edits.
      if(view.key!==previous.key||(!view.item&&!previous.item))restore(view);
      librarySearch?.extend?.(view.limit);
      const table=$('content').querySelector('.tablewrap');
      if(table)table.scrollLeft=view.x;
      window.scrollTo({top:view.y,behavior:'instant'});
      if(view.item&&(cinema?films:games).some(g=>String(g.id)===String(view.item)))edit(view.item);
    }finally{replay=false}
  });
  function releaseCard(d){
    if(editor?.dialog!==d)return;
    editor=null;
  }
  function takeCard(){
    replay=true;
    try{selectPeer(-1);if(index>=0&&!peerActive)stack[index]=snap()}finally{replay=false}
  }
  return {reset,visit,card,releaseCard,takeCard};
})();

function chooseFilm(){
 if(!cinema||peerActive||busy||!ratingReady||filmChosen||films.length||document.querySelector('dialog[open]'))return;
 const t=storageText,d=document.createElement('dialog');
 d.dataset.ratingChoice='';d.dataset.localizedLabel='';
 d.innerHTML=`<div class="modalhead"><h2>${t('Как оценивать кино?','How do you rate movies?')}</h2><button aria-label="${t('Закрыть','Close')}">×</button></div>
 <div class="rating-options">${[['simple',t('Общая оценка','Overall rating'),t('Один ползунок до 10 баллов','One slider up to 10')],['detailed',t('По критериям','Detailed rating'),t('Сюжет, аудио, визуал и впечатление до 100 баллов','Story, audio, visuals and impression up to 100')]].map(([key,title,desc])=>`<section class="stat"><h2>${title}</h2><p>${desc}</p><button class="primary" data-film-choice="${key}">${t('Выбрать','Choose')}</button></section>`).join('')}</div><p role="status"></p>`;
 d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();
 d.querySelectorAll('[data-film-choice]').forEach(b=>b.onclick=async()=>{
 const choice=b.dataset.filmChoice,owner=reportUser;
 d.querySelectorAll('button').forEach(x=>x.disabled=true);
 try{const {error}=await db.auth.updateUser({data:{film_rating_system:choice}});if(error)throw error;if(owner===reportUser){filmChoice=choice;filmChosen=true;render()}d.close()}
 catch(e){d.querySelector('[role=status]').textContent=uiError(e);d.querySelectorAll('button').forEach(x=>x.disabled=false)}
 });
 document.body.append(d);d.showModal()
}

function organizeSettings(){
 if(page!=='Настройки'||peerActive||!reportUser||!ratingReady)return;
 const root=$('content'),t=storageText,owner=reportUser;
 if(!root.querySelector('#language-settings')||root.querySelector('#xgi-options'))return;
 const nodes=[...root.children],wrap=document.createElement('div');wrap.id='xgi-options';
 function section(title,subtitle,open=false){
 const el=document.createElement('details');el.open=open;
 el.innerHTML=`<summary data-localized-label><span>${title}<small>${subtitle}</small></span></summary><div class="opt-body"></div>`;
 wrap.append(el);return el.lastElementChild}
 const account=section(t('Профиль и язык','Profile and language'),t('Имя в библиотеке, сравнениях и ленте','Name in libraries, comparisons and feed'),true);
 const form=document.createElement('form');form.className='stat';form.dataset.localizedLabel='';
 form.innerHTML=`<label>${t('Имя профиля','Display name')}<input id="profile-name" required maxlength="40" autocomplete="off"></label><button class="primary">${t('Сохранить','Save')}</button><small role="status"></small>`;
 const input=form.querySelector('input'),msg=form.querySelector('small'),save=form.querySelector('button');input.value=peerOwnName;
 form.onsubmit=async e=>{
 e.preventDefault();const name=input.value.trim();
 if(!name||/[\u0000-\u001f<>]/.test(name)){msg.textContent=t('Проверь имя профиля','Check your display name');return}
 if(busy||peerActive||owner!==reportUser||save.disabled)return;
 save.disabled=true;input.disabled=true;msg.textContent=t('Сохраняем…','Saving…');
 try{
 const {data,error}=await db.rpc('xgi_rename_self',{new_name:name});
 if(error)throw error;if(owner!==reportUser)return;
 if(typeof data!=='string'||!data)throw Error('xgi_rename_self');
 peerOwnName=input.value=data;mountPeerTabs();window.XHub?.saved();db.auth.refreshSession?.().catch(()=>{});
 msg.textContent=t('Имя сохранено','Name saved');
 }catch(err){msg.textContent=err.code==='23505'?t('Имя уже занято','Name already taken'):err.code==='PGRST202'?t('Для переименования установи SQL версии 3.2.0','Install the 3.2.0 SQL update to rename your profile'):err.message}
 finally{save.disabled=false;input.disabled=false}
 };
 account.append(form,$('language-settings'));$('rating-switch')?.querySelector('[data-backup]')?.remove();
 const scales=section(t('Системы оценивания','Rating systems'),t('Игры и кино','Games and cinema'));
 for(const id of ['rating-switch','film-rating-switch'])if($(id))scales.append($(id));
 const alerts=section(t('Достижения и уведомления','Achievements and notifications'),t('Звук, эффекты и XP','Sound, effects and XP'));
 function action(parent,label,fn){const b=document.createElement('button');b.textContent=label;b.dataset.localizedLabel='';b.onclick=fn;parent.append(b)}
 action(alerts,t('Приватность, уведомления и эффекты','Privacy, notifications and effects'),()=>window.XHub.settings());
 const ai=section(t('ИИ и метаданные','AI and metadata'),cinema?t('Киностудии, жанры и темы','Film studios, genres and themes'):t('Киностудии и классификация игр','Film studios and game classification'));
 action(ai,t('✦ Киностудии с ИИ','✦ AI movie studios'),()=>window.XHub.studios());
 for(const id of ['ai-manager','ai-classification'])if($(id))ai.append($(id));
 const meta=section(cinema?t('Данные кино','Cinema data'):t('Данные игр','Game data'),(cinema?'TMDB':'RAWG')+t(' · обложки, переводы и отчёты',' · covers, translations and reports'));
 const backup=section(t('Библиотека и резервные копии','Library and backups'),t('Облако, экспорт и импорт JSON','Cloud, export and import JSON'));
 for(const el of nodes){
 if(el.parentElement!==root)continue;
 if(el.id==='mobile-transfer'){backup.append(el);continue}
 const refresh=el.querySelector('button[onclick^="loadLibrary"]');
 if(refresh){backup.prepend(refresh);if(!cinema){const p=el.querySelector('p:first-child');if(p)p.remove();else el.querySelector('p')?.remove()}}
 meta.append(el)
 }
 root.append(wrap)
}

function friendBreakdown(x,movie,rating){
 const t=storageText,fields=[];
 function add(label,value){if(value!=null&&value!=='')fields.push(`<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`)}
 if(rating.score>0){
  if(movie&&filmDetailed(x)){
   filmKeys.forEach((k,i)=>add([t('Сюжет','Story'),t('Аудио','Audio'),t('Визуал','Visuals')][i],(x.filmCrowns||[]).includes(k)||+x[k]===11?'👑':x[k]||'—'));
   if(x.filmImpression)add(t('Впечатление','Impression'),'×'+x.filmImpression);
  }else if(!movie&&!isSimpleGame(x)){
   const max=rating.system==='game10',values=max?maxValues(x):cats.map(k=>tierOptions[k]?tier(k,x[k]):+x[k]===11?'👑':x[k]);
   const names=max?['Gameplay','Music','Style','Story','Endgame','Subjective score']:['Gameplay','Audio','Visuals','Story','Endgame','Impression'];
   values.forEach((v,i)=>add(t((max?maxLabels:labels)[i],names[i]),v??'—'));
  }
 }
 add(movie?t('Просмотры','Views'):t('Прохождения','Playthroughs'),x.runs);
 if(x.last)add(t('Последний раз','Last time'),filmDateInput(x.last));
 return `<div class="fs-detail">${esc(displayTitle(x))}${x.year?' · '+esc(x.year):''}<dl>${fields.join('')}</dl></div>`;
}
function openFriendScores(parent,g,movie){
 if(!parent.open||!g||document.querySelector('.friends-modal[open]'))return;
 const epoch=peerSessionEpoch,ctx=converterContext(movie),t=storageText,d=document.createElement('dialog');
 d.className='friends-modal';d.dataset.localizedLabel='';d.setAttribute('aria-labelledby','fs-title');
 d.innerHTML=`<header><div><h2 id="fs-title">${t('Оценки друзей','Friends’ ratings')}</h2><small>${esc(displayTitle(g))}</small></div><button type="button" aria-label="${t('Закрыть','Close')}" data-close>×</button></header>
 <div class="fs-list"></div><footer><span role="status"></span><button type="button" data-open-converter>${t('Конвертер','Converter')} ⇄</button></footer>`;
 const list=d.querySelector('.fs-list'),status=d.querySelector('[role=status]');
 function draw(peers){
  const opened=new Set([...list.querySelectorAll('details[open]')].map(el=>el.dataset.key));
  const rows=[ctx.own,...peers.map(p=>({...p,own:false,max:peerMax(p)}))].flatMap(u=>friendEntries(g,movie,u,ctx).map(match=>{
   const x=match.entry&&(movie?match.entry:nativeGame(match.entry));
   const r=x&&converterRating(x,movie,x.kind==='maxgame'),rated=r?.score>0;
   const label=x?t('Без оценки','Unrated'):match.status==='related'?t('Другой сезон или период','Different season or range'):match.status==='ambiguous'?t('Несколько совпадений','Multiple matches'):t('Нет в библиотеке','Not in library');
   const otherRelease=!movie&&x&&((g.rawg_id&&x.rawg_id&&String(g.rawg_id)!==String(x.rawg_id))||(g.steam_id&&x.steam_id&&String(g.steam_id)!==String(x.steam_id))||(g.year&&x.year&&+g.year!==+x.year));
   const who=`<span class="fs-user" style="flex-wrap:wrap">${window.XHub?.mark(u.name,u.own,true)||''}<strong>${esc(u.name)}</strong>${otherRelease?'<small>'+t('Другой релиз','Other release')+'</small>':''}${movie&&x?.type==='tv'?'<small>'+esc(scopeLabel(x))+'</small>':''}${u.own?'<small>'+t('Вы','You')+'</small>':''}</span>`;
   const line=who+(rated?`<b style="color:${indexPaint(r.score,r.scale)}">${converterFormat(r.score,r.scale)}<small> / ${r.scale}</small></b>`:`<small>${label}</small>`);
   const key=JSON.stringify([u.name,x?.id]);
   return {rank:rated?0:x?1:2,html:x?`<details data-key="${esc(key)}" ${opened.has(key)?'open':''}><summary>${line}</summary>${friendBreakdown(x,movie,r)}</details>`:`<div class="fs-missing">${line}</div>`};
  }));
  list.innerHTML=rows.sort((a,b)=>a.rank-b.rank).map(r=>r.html).join('');
 }
 async function refresh(){
  status.textContent=t('Обновляем…','Refreshing…');
  try{
   const peers=await fetchPeers();
   if(!d.open||epoch!==peerSessionEpoch)return;
   draw(peers);status.textContent=peers.length?'':t('Нет других библиотек','No other libraries');
  }catch{
   status.innerHTML=`<button type="button">${t('Не удалось обновить. Повторить','Refresh failed. Retry')}</button>`;
   status.firstChild.onclick=refresh;
  }
 }
 d.querySelector('[data-close]').onclick=()=>d.close();
 d.querySelector('[data-open-converter]').onclick=()=>openRatingConverter(d,g,movie);
 d.onclose=()=>{d.remove();if(parent.open&&epoch===peerSessionEpoch)parent.querySelector('[data-open-converter]')?.focus()};
 d.onclick=e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()};
 document.body.append(d);draw(peerLibraries);d.showModal();refresh();
}

window.xgiAppBuild='3.4.8';
