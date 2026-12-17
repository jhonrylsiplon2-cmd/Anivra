const animeCatalog = [
  {id:"frieren",title:"Frieren: Beyond Journey's End",year:2023,score:"9.3",episodes:28,status:"Completed",genres:["Adventure","Drama","Fantasy"],symbol:"葬",colors:"linear-gradient(145deg,#597b8d,#24344b 58%,#171a30)",description:"An elf mage reflects on the meaning of time, friendship, and the people she meets on a journey that continues long after a great adventure has ended."},
  {id:"solo-leveling",title:"Solo Leveling",year:2024,score:"8.8",episodes:12,status:"Completed",genres:["Action","Fantasy"],symbol:"影",colors:"linear-gradient(145deg,#355a78,#1a2142 60%,#111322)",description:"In a world where hunters face dangerous gates, one determined young hunter discovers a mysterious system that gives him a chance to grow stronger."},
  {id:"spy-family",title:"SPY x FAMILY",year:2022,score:"8.5",episodes:25,status:"Completed",genres:["Action","Comedy"],symbol:"S×F",colors:"linear-gradient(145deg,#b77b62,#523e61 55%,#171a30)",description:"A spy, an assassin, and a telepath form an unusual family while each keeps their real identity secret."},
  {id:"violet-evergarden",title:"Violet Evergarden",year:2018,score:"8.9",episodes:13,status:"Completed",genres:["Drama","Fantasy"],symbol:"V",colors:"linear-gradient(145deg,#d3a5a4,#7a698e 60%,#25233a)",description:"A former soldier learns about emotions and human connection while working as a letter writer."},
  {id:"your-name",title:"Your Name.",year:2016,score:"8.8",episodes:1,status:"Movie",genres:["Drama","Fantasy"],symbol:"君",colors:"linear-gradient(145deg,#e8a66e,#8066a5 60%,#293b68)",description:"Two teenagers find their lives mysteriously connected across distance and time."},
  {id:"haikyuu",title:"HAIKYU!!",year:2014,score:"8.7",episodes:25,status:"Completed",genres:["Comedy","Drama"],symbol:"飛",colors:"linear-gradient(145deg,#df874d,#8a4b50 58%,#29213a)",description:"A passionate volleyball player joins his high school team and works toward reaching the national stage."},
  {id:"mob-psycho",title:"Mob Psycho 100",year:2016,score:"8.6",episodes:12,status:"Completed",genres:["Action","Comedy"],symbol:"モ",colors:"linear-gradient(145deg,#79a99b,#3e6480 55%,#24233c)",description:"A quiet middle-schooler with extraordinary psychic abilities tries to live an ordinary life and understand himself."},
  {id:"made-in-abyss",title:"Made in Abyss",year:2017,score:"8.4",episodes:13,status:"Completed",genres:["Adventure","Fantasy"],symbol:"深",colors:"linear-gradient(145deg,#a3a16e,#547d83 55%,#26354b)",description:"A young explorer descends into a vast, mysterious abyss in search of answers about her family and its secrets."}
];
const $ = (selector,root=document) => root.querySelector(selector);
const $$ = (selector,root=document) => [...root.querySelectorAll(selector)];
const savedKey = "anivra-watchlist-v1";
const historyKey = "anivra-history-v1";
let saved = readStore(savedKey,[]);
let currentAnime = null;
let toastTimer;
function readStore(key,fallback){try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch{return fallback}}
function writeStore(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{showToast("Storage is unavailable in this browser.")}}
function showToast(message){const toast=$("#toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2300)}
function posterMarkup(anime,extra=""){return `<div class="${extra||"poster"}" style="--poster:${anime.colors}"><span class="poster-tag">${anime.status==="Movie"?"MOVIE":"ANIME"}</span><span class="poster-symbol">${anime.symbol}</span><span class="poster-rating">★ ${anime.score}</span></div>`}
function cardMarkup(anime){const isSaved=saved.includes(anime.id);return `<article class="anime-card" data-id="${anime.id}"><div class="poster" style="--poster:${anime.colors}" data-open="${anime.id}" role="button" tabindex="0" aria-label="View ${anime.title}"><span class="poster-tag">${anime.status==="Movie"?"MOVIE":"ANIME"}</span><span class="poster-symbol">${anime.symbol}</span><span class="poster-rating">★ ${anime.score}</span></div><div class="card-meta"><h3 title="${anime.title}">${anime.title}</h3><span class="card-year">${anime.year}</span></div><div class="card-sub">${anime.genres.slice(0,2).join(" · ")} · ${anime.episodes} eps</div><div class="card-actions"><button class="small-action" data-open="${anime.id}">View details ↗</button><button class="small-action ${isSaved?"saved":""}" data-save="${anime.id}" aria-label="${isSaved?"Remove from":"Add to"} watchlist">${isSaved?"♥ Saved":"♡ Save"}</button></div></article>`}
function renderGrid(target,items){$(target).innerHTML=items.map(cardMarkup).join("");}
function showView(view,label){$$(".view").forEach(el=>el.classList.add("hidden"));$(`#${view}View`).classList.remove("hidden");$("#pageLabel").textContent=label;$$(".nav-link").forEach(link=>link.classList.toggle("active",link.dataset.view===view));$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});}
function route(){const hash=location.hash.replace("#","")||"home";if(hash.startsWith("anime/")){const id=hash.split("/")[1];openDetails(id,false);return}if(hash.startsWith("watch/")){const [id,episode]=hash.split("/").slice(1);openWatch(id,Number(episode)||1,false);return}if(hash==="browse"){showView("browse","Browse anime");filterBrowse();return}if(hash==="watchlist"){showView("watchlist","My watchlist");renderWatchlist();return}showView("home","Home");}
function openDetails(id,updateHash=true){const anime=animeCatalog.find(item=>item.id===id);if(!anime)return;currentAnime=anime;if(updateHash)location.hash=`anime/${id}`;showView("detail","Anime details");$("#detailContent").innerHTML=`<div class="detail-layout"><div class="detail-poster" style="--poster:${anime.colors}"><span class="poster-tag">${anime.status==="Movie"?"MOVIE":"ANIME"}</span><span class="poster-symbol">${anime.symbol}</span></div><div class="detail-copy"><span class="eyebrow">ANIVRA COLLECTION · ${anime.year}</span><h1>${anime.title}</h1><div class="detail-tags"><span>★ ${anime.score}</span><span>${anime.status}</span><span>${anime.episodes} ${anime.status==="Movie"?"film":"episodes"}</span>${anime.genres.map(g=>`<span>${g}</span>`).join("")}</div><p class="detail-desc">${anime.description}</p><div class="detail-buttons"><button class="button button-primary" id="startWatching">▶ ${anime.status==="Movie"?"Open watch page":"Start watching"}</button><button class="button button-quiet" data-save="${anime.id}">${saved.includes(anime.id)?"♥ In watchlist":"♡ Add to watchlist"}</button></div></div></div><h2 class="episode-heading">${anime.status==="Movie"?"Movie":"Episodes"}</h2><div class="episode-list">${Array.from({length:anime.status==="Movie"?1:anime.episodes},(_,i)=>`<button class="episode-button" data-episode="${i+1}">Episode ${String(i+1).padStart(2,"0")}<small>${anime.status==="Movie"?"Feature film":"Select episode to open player"}</small></button>`).join("")}</div>`;}
const sourceKey = "anivra-video-sources-v1";
const progressKey = "anivra-playback-progress-v1";
function sourceId(id,episode){return id+"-"+episode}
function validVideoUrl(value){try{const url=new URL(value);return url.protocol==="https:"||url.protocol==="http:"}catch{return false}}
function openWatch(id,episode=1,updateHash=true){
  const anime=animeCatalog.find(item=>item.id===id);if(!anime)return;
  currentAnime=anime;
  const max=anime.status==="Movie"?1:anime.episodes;
  episode=Math.min(Math.max(1,episode),max);
  if(updateHash)location.hash=`watch/${id}/${episode}`;
  showView("watch","Now watching");
  const prev=episode>1?episode-1:null,next=episode<max?episode+1:null;
  const key=sourceId(id,episode);
  const sources=readStore(sourceKey,{});
  const progress=readStore(progressKey,{});
  const savedSource=sources[key]||"";
  $("#watchContent").innerHTML=`<div class="watch-heading"><div><h1>${anime.title}</h1><p>${anime.status==="Movie"?"Movie":"Episode "+episode+" of "+max} · ${anime.year}</p></div><button class="small-action" data-open="${anime.id}">Anime details ↗</button></div>
    <div class="player-shell">
      <video id="anivraVideo" class="anivra-video" controls playsinline preload="metadata" aria-label="${anime.title} video player"></video>
      <div class="player-empty" id="playerEmpty"><div class="play-icon">▶</div><h2>Add your video source</h2><p>Paste a direct video URL that you own or are authorized to use. Direct MP4 and WebM files are supported by most browsers.</p></div>
      <p class="player-status" id="playerStatus" role="status">No video source added for this episode yet.</p>
    </div>
    <form class="source-form" id="sourceForm">
      <label for="videoUrl">Authorized video URL</label>
      <div class="source-input-row"><input id="videoUrl" type="url" inputmode="url" placeholder="https://example.com/your-video.mp4" autocomplete="url" required><button class="button button-primary" type="submit">Load video</button></div>
      <p>Only add a video URL you have permission to access and play. The URL is saved on this device for this episode.</p>
    </form>
    <div class="watch-heading"><div><h2 class="episode-heading">Episode navigation</h2><p>Choose an episode to continue.</p></div><div class="detail-buttons">${prev?'<button class="small-action" data-episode="'+prev+'">← Previous</button>':""}${next?'<button class="small-action" data-episode="'+next+'">Next →</button>':""}</div></div>`;
  const video=$("#anivraVideo"),empty=$("#playerEmpty"),status=$("#playerStatus"),input=$("#videoUrl");
  input.value=savedSource;
  function loadSource(url,restore=true){
    video.pause();video.removeAttribute("src");video.load();
    empty.classList.add("hidden");
    status.textContent="Loading video…";
    video.src=url;video.load();
    video.addEventListener("loadedmetadata",function restorePosition(){
      video.removeEventListener("loadedmetadata",restorePosition);
      const savedTime=restore?Number(progress[key])||0:0;
      if(savedTime>0&&savedTime<video.duration)video.currentTime=savedTime;
      status.textContent="Video loaded. Your playback progress is saved on this device.";
    });
  }
  if(savedSource)loadSource(savedSource);
  else empty.classList.remove("hidden");
  video.addEventListener("error",()=>{status.textContent="This video could not be loaded. Check the URL, file permissions, and whether the host allows browser playback.";empty.classList.remove("hidden")});
  let lastSaved=0;
  video.addEventListener("timeupdate",()=>{
    if(!Number.isFinite(video.currentTime)||video.currentTime-lastSaved<5)return;
    lastSaved=video.currentTime;
    const all=readStore(progressKey,{});all[key]=video.currentTime;writeStore(progressKey,all);
  });
  video.addEventListener("ended",()=>{const all=readStore(progressKey,{});delete all[key];writeStore(progressKey,all);status.textContent="Episode finished. Choose the next episode when you're ready."});
  $("#sourceForm").addEventListener("submit",event=>{
    event.preventDefault();
    const url=input.value.trim();
    if(!validVideoUrl(url)){status.textContent="Enter a valid HTTP or HTTPS video URL.";return}
    const all=readStore(sourceKey,{});all[key]=url;writeStore(sourceKey,all);
    const times=readStore(progressKey,{});delete times[key];writeStore(progressKey,times);
    lastSaved=0;loadSource(url,false);
  });
  const history=readStore(historyKey,[]).filter(x=>x.id!==id||x.episode!==episode);
  history.unshift({id,episode,viewedAt:Date.now()});writeStore(historyKey,history.slice(0,30));
}
function toggleSaved(id){if(saved.includes(id)){saved=saved.filter(x=>x!==id);showToast("Removed from your watchlist.")}else{saved.push(id);showToast("Added to your watchlist.")}writeStore(savedKey,saved);renderGrid("#popularGrid",animeCatalog.slice(0,4));if(!$("#browseView").classList.contains("hidden"))filterBrowse();if(!$("#watchlistView").classList.contains("hidden"))renderWatchlist();if(currentAnime&&location.hash===`#anime/${id}`)openDetails(id,false);}
function renderWatchlist(){const items=animeCatalog.filter(a=>saved.includes(a.id));renderGrid("#watchlistGrid",items);$("#watchlistEmpty").classList.toggle("hidden",items.length>0);$("#watchlistGrid").classList.toggle("hidden",items.length===0);}
function filterBrowse(){const query=($("#browseSearch").value||$("#globalSearch").value||"").trim().toLowerCase();const genre=$("#genreFilter").value;const sort=$("#sortFilter").value;let items=animeCatalog.filter(a=>(a.title.toLowerCase().includes(query)||a.genres.some(g=>g.toLowerCase().includes(query)))&&(genre==="all"||a.genres.includes(genre)));if(sort==="az")items.sort((a,b)=>a.title.localeCompare(b.title));if(sort==="year")items.sort((a,b)=>b.year-a.year);renderGrid("#browseGrid",items);$("#resultCount").textContent=`${items.length} title${items.length===1?"":"s"} found`;$("#browseEmpty").classList.toggle("hidden",items.length>0);$("#browseGrid").classList.toggle("hidden",items.length===0);}
function globalSearch(value){$("#browseSearch").value=value;location.hash="browse";filterBrowse();}
document.addEventListener("click",event=>{const open=event.target.closest("[data-open]");const save=event.target.closest("[data-save]");const episode=event.target.closest("[data-episode]");if(open){openDetails(open.dataset.open);return}if(save){toggleSaved(save.dataset.save);return}if(episode&&currentAnime){openWatch(currentAnime.id,Number(episode.dataset.episode));return}});
document.addEventListener("keydown",event=>{const open=event.target.closest("[data-open]");if(open&&(event.key==="Enter"||event.key===" ")){event.preventDefault();openDetails(open.dataset.open)}if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();$("#globalSearch").focus()}});
$("#globalSearch").addEventListener("keydown",event=>{if(event.key==="Enter")globalSearch(event.target.value)});$("#globalSearch").addEventListener("input",event=>{if(event.target.value.length===0&&!$("#browseView").classList.contains("hidden"))filterBrowse()});$("#browseSearch").addEventListener("input",filterBrowse);$("#genreFilter").addEventListener("change",filterBrowse);$("#sortFilter").addEventListener("change",filterBrowse);
$("#backFromDetail").addEventListener("click",()=>location.hash="browse");$("#backFromWatch").addEventListener("click",()=>location.hash=currentAnime?`anime/${currentAnime.id}`:"browse");document.addEventListener("click",event=>{if(event.target.closest("#startWatching")&&currentAnime)openWatch(currentAnime.id,1)});$("#menuButton").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#profileButton").addEventListener("click",()=>$("#profileDialog").showModal());$("#closeProfile").addEventListener("click",()=>$("#profileDialog").close());$("#profileOkay").addEventListener("click",()=>$("#profileDialog").close());
$("#homeGenres").innerHTML=["Action","Adventure","Fantasy","Drama","Comedy","Science Fiction"].map(g=>`<button class="genre-chip" data-genre="${g}">${g}</button>`).join("");$("#homeGenres").addEventListener("click",event=>{const chip=event.target.closest("[data-genre]");if(chip){$("#genreFilter").value=chip.dataset.genre;location.hash="browse";filterBrowse()}});
$("#year").textContent=new Date().getFullYear();$("#footerYear").textContent=new Date().getFullYear();renderGrid("#popularGrid",animeCatalog.slice(0,4));window.addEventListener("hashchange",route);route();