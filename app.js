const $=s=>document.querySelector(s),app=$("#app");
const fresh={xp:0,coins:20,done:{},miss:{},streak:0,last:"",day:"",today:0,claimed:false,dark:false};
let S={...fresh};try{S={...fresh,...JSON.parse(localStorage.ha||"{}")}}catch(e){}
const save=()=>{try{localStorage.ha=JSON.stringify(S)}catch(e){toast("Progress could not be saved on this browser.")}};
const date=(d=0)=>new Date(Date.now()+d*864e5).toLocaleDateString("en-CA");
const level=()=>1+Math.floor(S.xp/100);
function toast(t){$("#toast").textContent=t;clearTimeout(toast.t);toast.t=setTimeout(()=>$("#toast").textContent="",3500)}
function beep(f){try{const a=beep.a||(beep.a=new AudioContext()),o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.value=.05;o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.12)}catch(e){}}
function el(tag,text="",cls="",parent=app){const e=document.createElement(tag);e.textContent=text;e.className=cls;parent.append(e);return e}
function btn(text,fn,cls="",parent=app){const b=el("button",text,cls,parent);b.onclick=fn;return b}
function screen(title){app.innerHTML="";scrollTo(0,0);el("h2",title)}
function daily(){if(S.day!==date()){S.day=date();S.today=0;S.claimed=false}}
function win(id){daily();if(S.done[id])return toast("Practice complete (already rewarded).");
 S.done[id]=1;S.xp+=25;S.coins+=5;S.today++;
 if(S.last!==date()){S.streak=S.last===date(-1)?S.streak+1:1;S.last=date()}
 save();beep(880);toast("+25 XP, +5 coins")}
const ids=w=>{const x=WORLDS[w];return [...x.lessons.map((_,i)=>`${w}l${i}`),`${w}q`,...x.tasks.map((_,i)=>`${w}t${i}`)]};
const ready=w=>ids(w).every(i=>S.done[i]);
const open=w=>w===0||S.done[`${w-1}b`];
const views={
map(){screen("World map");el("div","🧑‍💻","hero");el("p",`Level ${level()}. Finish every mission, then beat the boss to open the next world.`);
 WORLDS.forEach((w,i)=>{btn(`${open(i)?w.icon:"🔒"} ${w.name} (Level ${Math.floor(i/2)+1})${S.done[i+"b"]?" ⭐":""}`,()=>world(i),"node").disabled=!open(i)});
 if(S.done["11b"])el("p","🎓 You finished Hacker Academy!","card")},
daily(){daily();screen("Daily mission");el("p",`Complete 2 new missions today. Done: ${Math.min(S.today,2)}/2`);
 btn(S.claimed?"Claimed today":"Claim 20 coins",()=>{S.claimed=true;S.coins+=20;save();views.daily()},"go").disabled=S.claimed||S.today<2},
profile(){screen("Your progress");const n=Object.keys(S.done).length,total=WORLDS.reduce((s,_,i)=>s+ids(i).length+1,0);
 el("p",`Level ${level()} · ${S.xp} XP · ${S.coins} coins · Streak: ${S.last>=date(-1)?S.streak:0} day(s)`);
 el("progress").value=n/total;el("p",`${n} of ${total} missions complete`);el("h3","Badges and achievements");
 [["First step",n>0],["Coin keeper (50 coins)",S.coins>=50],["Three day streak",S.streak>=3],...WORLDS.map((w,i)=>[w.name+" champion",S.done[i+"b"]])].forEach(([t,ok])=>el("div",(ok?"🏅 ":"▫️ ")+t,"card"));
 btn("Toggle dark mode",()=>{S.dark=!S.dark;save();theme()});
 btn("Reset all progress",e=>{const b=e.target;if(b.dataset.sure){S={...fresh};save();theme();views.map()}else{b.dataset.sure=1;b.textContent="Tap again to erase everything"}})},
teacher(){screen("Ask the teacher");el("p","Type a word such as port, hash or grep. I search the lessons on this device.");
 const i=el("input");i.setAttribute("aria-label","Search lessons");const out=el("div");
 i.oninput=()=>{out.innerHTML="";const q=i.value.trim().toLowerCase();if(q.length<2)return;
  const hits=WORLDS.flatMap((w,n)=>open(n)?w.lessons:[]).filter(l=>l.join(" ").toLowerCase().includes(q));
  hits.forEach(l=>{const c=el("div","","card",out);el("b",l[0],"",c);el("p",l[1],"",c)});
  if(!hits.length)el("p","No match in your unlocked lessons. Try a shorter word.","",out)}}
};
function world(w){const x=WORLDS[w];screen(`${x.icon} ${x.name}`);
 const row=(id,t,fn)=>btn(`${S.done[id]?"✅":"▶️"} ${t}`,fn,"wide");
 x.lessons.forEach((l,i)=>row(`${w}l${i}`,"Lesson: "+l[0],()=>{screen(l[0]);el("p",l[1],"card");btn("I understand",()=>{win(`${w}l${i}`);world(w)},"go")}));
 row(`${w}q`,"Quiz",()=>quiz(w,false));
 x.tasks.forEach((t,i)=>row(`${w}t${i}`,"Practice "+(i+1),()=>task(w,i)));
 row(`${w}b`,"Boss: "+x.boss,()=>quiz(w,true)).disabled=!ready(w);
 if(S.miss[w])btn("Extra practice (not scored)",()=>quiz(w,false,true),"wide")}
function quiz(w,boss,extra){const x=WORLDS[w],qs=[...x.quiz].sort(()=>Math.random()-.5);let n=0,hp=3,wrong=0;
 (function next(){const [q,opts,c,why]=qs[n];screen(boss?`${x.boss}  ${"❤️".repeat(hp)}`:"Quiz");el("p",q,"card");
  // Struggling learners get one wrong choice removed
  const skip=!boss&&S.miss[w]>=3?opts.findIndex((_,i)=>i!==c):-1;let answered=false;
  const list=opts.map((o,i)=>i===skip?null:btn(o,()=>{if(answered)return;answered=true;const ok=i===c;list.forEach(b=>b&&(b.disabled=true));
   if(!ok){wrong++;hp--;S.miss[w]=(S.miss[w]||0)+1;save()}else if(S.miss[w])S.miss[w]-=.5;
   beep(ok?880:200);el("p",(ok?"Correct. ":`Not quite. The answer is "${opts[c]}". `)+why,"card");
   btn("Continue",()=>{if(boss&&hp<1){screen("The boss won this round");el("p","Review the lessons, then try again.");return btn("Back",()=>world(w))}
    if(++n<qs.length)return next();
    if(!extra){if(boss||wrong<2)win(`${w}${boss?"b":"q"}`);else toast("Get at most 1 wrong to pass. Try again.")}world(w)},"go")},"wide"))})()}
function task(w,i){const t=WORLDS[w].tasks[i],id=`${w}t${i}`;screen("Practice");el("p",t.ask,"card").style.whiteSpace="pre-line";
 const done=()=>{win(id);btn("Back to world",()=>world(w),"go")};
 if(t.strength){const inp=el("input"),r=el("p");inp.setAttribute("aria-label","Practice password");let passed=false;
  inp.oninput=()=>{const p=inp.value,score=(p.length>=12)+(p.length>=16)+/[^a-z]/i.test(p)+(new Set(p).size>=9)-/password|1234|qwerty/i.test(p)*3;
   r.textContent=score>=4?"Strong":score>=2?"Medium: make it longer and more varied":"Weak: use at least 16 characters";if(score>=4&&!passed){passed=true;done()}};return}
 if(t.sql||t.xss){const inp=el("input"),res=el("div");inp.setAttribute("aria-label","Practice input");let passed=false;
  btn("Submit to mock site",()=>{res.innerHTML="";const v=inp.value;let ok;
   if(t.sql){ok=/'\s*or\s*'?1'?\s*=\s*'?1/i.test(v);el("pre",`WHERE user='${v}'\n`+(ok?"Unsafe site returns: alice, bob, admin (all fictional)":"0 rows"),"",res);el("p","Safe site with a parameterized query: your text is only a name, so 0 rows.","",res)}
   else{ok=/<b>.*<\/b>/i.test(v);el("b","Unsafe (locked sandbox, scripts blocked):","",res);const f=el("iframe","","card",res);f.setAttribute("sandbox","");f.setAttribute("title","Sandbox");f.srcdoc=v;el("b","Safe (shown as text):","",res);el("p",v,"card",res)}
   if(ok&&!passed){passed=true;done()}else if(!ok)toast("Try the example exactly as shown.")},"go");return}
 let out,inp;if(t.terminal){out=el("pre","Practice computer. Type help.\n")}
 inp=el("input");inp.setAttribute("aria-label",t.terminal?"Command":"Your answer");inp.autocapitalize="off";inp.autocomplete="off";
 let cwd="~",tries=0,solved=false;
 const fs={"~":{"readme.txt":"Secrets like to hide in notes.",notes:null},notes:{"todo.txt":"water the plants",".secret":"the word is mango"}};
 function run(line){const [c,a="",f]=line.trim().split(/\s+/),dir=fs[cwd];
  if(c==="help")return"pwd, ls, ls -a, cd FOLDER, cd .., cat FILE, grep WORD FILE, clear, answer WORD";
  if(c==="pwd")return cwd==="~"?"/home/student":"/home/student/notes";
  if(c==="ls")return Object.keys(dir).filter(k=>a==="-a"||k[0]!==".").join("  ");
  if(c==="cd"){if(a==="notes"&&cwd==="~")cwd="notes";else if(a===".."||a===""||a==="~")cwd="~";else return"No such folder";return""}
  if(c==="cat")return typeof dir[a]==="string"?dir[a]:"No such file";
  if(c==="grep")return typeof dir[f]==="string"?(dir[f].includes(a)?dir[f]:""):"No such file";
  return"Unknown command. Type help."}
 function submit(){const v=inp.value.trim();if(!v||solved)return;inp.value="";
  if(t.terminal&&!v.startsWith("answer ")){if(v==="clear")out.textContent="";else out.textContent+=`$ ${v}\n${run(v)}\n`;out.scrollTop=1e6;return}
  if(v.toLowerCase().replace(/^answer /,"")===t.a){solved=true;done()}else{beep(200);toast(++tries>=2?"Hint: "+t.hint:"Not yet. Try again.")}}
 inp.onkeydown=e=>{if(e.key==="Enter")submit()};btn(t.terminal?"Run":"Check answer",submit,"go");
 btn("Hint (5 coins)",()=>{if(S.coins<5)return toast("Not enough coins. Two wrong tries also give a hint.");S.coins-=5;save();el("p",t.hint,"card")})}
function theme(){document.body.classList.toggle("dark",S.dark)}
function net(){$("#net").textContent=navigator.onLine?"🟢 Online":"📴 Offline"}
addEventListener("online",net);addEventListener("offline",net);
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>views[b.dataset.go]());
if("serviceWorker"in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("sw.js").catch(()=>{});
theme();net();views.map();
