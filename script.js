"use strict";

const challenges = [
  ["Cleaner Transport", "People should cycle more.", "cycling", "A bicycle on a sunny street in the Japanese mountains."],
  ["Solar Energy", "More homes should use solar energy.", "solar-homes", "Solar panels on traditional homes beside green gardens."],
  ["Fast Fashion", "People should buy fewer clothes.", "clothes", "A second-hand clothing shop on a leafy Japanese street."]
];
const steps = [
  ["Opinion", "What do you think?", "notebook"],
  ["Reason", "Why do you think so?", "lamp"],
  ["Example", "Can you give an example?", "photo"],
  ["Conditional", "What would happen if people followed your idea?", "sprout"]
];
const projects = [
  ["Clean the Oceans", 400000, "coast"], ["Plant More Trees", 300000, "trees"],
  ["Build Solar Power Stations", 600000, "solar"], ["Protect Endangered Animals", 400000, "reserve"],
  ["Build Recycling Centres", 500000, "recycling"], ["Create Cycling Routes", 200000, "route"]
];
const questions = ["Which of your projects is more important? Why?", "Why didn't you choose one of the other projects?", "What would you do if you had another $500,000?", "How could teenagers help with your projects?"];
const criteria = ["I expressed my opinion.", "I gave reasons and examples.", "I used linking expressions.", "I used the First Conditional.", "I used the Second Conditional."];
const groups = [
  ["Giving an opinion", "Give your opinion", ["In my opinion, …", "In my view, …", "Some people believe that …"]],
  ["Adding an idea", "Add an idea", ["Furthermore, …", "In addition to this, …"]],
  ["Showing a contrast", "Show a contrast", ["However, …"]],
  ["Giving a reason", "Explain your choice", ["This is because …", "The main reason is …"]],
  ["Giving an example", "Give an example", ["For example, …", "For instance, …"]],
  ["Talking about results", "Predict the results", ["If we invest in …, our town will …", "If more people …, they would …"]],
  ["Summarising", "Summarise", ["To sum up, …"]]
];
const targets = new Set(["In my view, …", "Some people believe that …", "Furthermore, …", "In addition to this, …", "However, …", "For instance, …", "To sum up, …"]);
const model = [
  "<mark>In my view</mark>, plastic bags should be banned.",
  "<mark>This is because</mark> they pollute rivers and oceans and harm animals.",
  "<mark>For instance</mark>, sea turtles sometimes eat plastic bags because they look like food.",
  '<mark class="second">If people used reusable bags, there would be less plastic waste.</mark>'
];
const icons = {
  restart:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
  book:'<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/>',
  clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
  check:'<path d="m5 12 4 4L19 6"/>', right:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  left:'<path d="M20 12H5m6-6-6 6 6 6"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
  pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  leaf:'<path d="M3 19C0 10 7 4 21 3c0 12-6 17-15 16m-3 2L17 7"/>',
  down:'<path d="m5 9 7 7 7-7"/>'
};
function icon(name){return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">${icons[name]}</svg>`;}
const $ = s=>document.querySelector(s);
const money = n=>"$"+n.toLocaleString("en-US");
const img = (name,alt="",cls="")=>`<img class="${cls}" src="assets/images/${name}.webp" alt="${alt}">`;
const btn = (act,label,cls="",attrs="")=>`<button class="btn ${cls}" data-act="${act}" ${attrs}>${label}</button>`;
const key="guru.harumori.v1";
const blank=()=>({version:1,level:1,challenge:0,steps:[[],[],[]],phrases:[[],[],[],[]],seen:[false,false],selected:[],defence:false,question:null,finished:false,wrap:false,feedback:[]});
function restore(){
  try{
    const s=JSON.parse(localStorage.getItem(key));
    if(!s || s.version!==1 || ![1,2].includes(s.level) || ![0,1,2].includes(s.challenge))return blank();
    if(!Array.isArray(s.steps)||s.steps.length!==3||!s.steps.every(Array.isArray)||
       !Array.isArray(s.phrases)||s.phrases.length!==4||!s.phrases.every(Array.isArray)||
       !Array.isArray(s.seen)||s.seen.length!==2||!Array.isArray(s.feedback))return blank();
    if(!Array.isArray(s.selected)||s.selected.length>2||new Set(s.selected).size!==s.selected.length||
       !s.selected.every(i=>Number.isInteger(i)&&projects[i])||
       s.selected.reduce((a,i)=>a+projects[i][1],0)>1000000)return blank();
    return {...blank(),...s,defence:Boolean(s.defence&&s.selected.length===2)};
  }catch{return blank();}
}
let state=restore();
let sample=false, toolkitOpen=true, taskScroll=0;
function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{/* The session also works in memory. */}}
function firstVisit(){sample=!state.finished&&!state.seen[state.level-1];if(sample)state.seen[state.level-1]=true;save();}
function toggle(list,item){const i=list.indexOf(item);if(i<0)list.push(item);else list.splice(i,1);}
const remaining=()=>1000000-state.selected.reduce((sum,i)=>sum+projects[i][1],0);
const notes=()=>state.phrases[state.level===1?state.challenge:3];
function announce(message){$("#announcement").textContent=message;}
function hero(){
  const one=state.level===1;
  return `<div class="hero-scene"></div><div class="hero-cloud" aria-hidden="true"></div>
  <div class="hero-copy"><div class="hero-meta"><span class="chapter">Level 0${state.level}</span><span>${icon("clock")} ${one?"6":"8"} minutes</span></div>
  <h1>${one?"Build Your Argument":"Save Your Town"}</h1>
  <p>${one?"Turn an environmental idea into a spoken argument.":"Choose a greener future for Harumori."}</p></div>
  <span class="location">${icon("pin")} Harumori, Japan</span>`;
}
function toolkit(){
  const one=state.level===1, marked=notes();
  const order=one?[0,1,2,3,4,5,6]:[0,3,1,4,2,5,6];
  const body=order.map(i=>{
    const [a,b,phrases]=groups[i];
    let rows=(i===5&&one?[]:phrases).map((t,j)=>{
      const id=`${i}-${j}`, on=marked.includes(id), target=targets.has(t);
      return `<button class="phrase ${target?"target":""}" data-act="phrase" data-id="${id}" aria-pressed="${on}" ${target?'aria-label="Target phrase: '+t+'"':""}><span>${t}</span><i class="tick">${on?icon("check"):""}</i></button>`;
    }).join("");
    if(i===5)rows+=`<dl class="grammar"><dt>First Conditional</dt><dd>If + Present Simple → will + verb</dd><dt>Second Conditional</dt><dd>If + Past Simple → would + verb</dd></dl>`;
    return `<section class="phrase-group"><h3>${one?a:b}</h3>${rows}</section>`;
  }).join("");
  return `<div class="kit-head"><span class="kit-icon">${icon("book")}</span><h2>Language Toolkit</h2><button class="kit-toggle" data-act="kit" aria-controls="kit-body" aria-expanded="${toolkitOpen}" aria-label="Toggle language phrases">${icon("down")}</button></div>
  <div id="kit-body" class="${toolkitOpen?"":"folded"}"><p class="kit-intro">Tick the phrases you use.</p><div class="legend"><i></i> Target language</div>${body}${btn("return-task",icon("left")+" Back to task","return-task")}</div>`;
}
function head(kicker,title,action=""){return `<div class="section-head"><div><div class="eyebrow">${kicker}</div><h2>${title}</h2></div>${action}</div>`;}
function sampleButton(){return btn("sample",icon("book")+" Show example","small");}
function closeExample(){return btn("close-sample",icon("close"),"iconbtn",'aria-label="Close example" title="Close example"');}
function exampleOne(){
  return head("Worked example","How to build an argument",closeExample())+`<div class="example-layout">
  <figure class="postcard"><div class="photo-frame">${img("river","Plastic bags caught in a sunlit Japanese river.")}<span class="photo-tag">${icon("pin")} Harumori River</span></div><figcaption><span class="eyebrow">Statement</span><h3>Plastic bags should be banned.</h3></figcaption></figure>
  <ol class="model-steps">${steps.map(([name],i)=>`<li><span class="step-number">0${i+1}</span><div><h3>${name}</h3><p>${model[i]}</p></div></li>`).join("")}</ol></div>
  <div class="complete-model"><div class="eyebrow">${icon("book")} The complete argument</div><p>${model.join(" ")}</p></div>
  <div class="actions end">${btn("close-sample","Let's try! "+icon("right"),"primary")}</div>`;
}
function cyclingModel(){
  const open = document.querySelector("#cycling-model")?.open;
  return `<details class="cycling-model" id="cycling-model" ${open ? "open" : ""}>
    <summary class="btn small">${icon("book")} Compare with a model answer ${icon("down")}</summary>
    <p><mark>In my view</mark>, people should cycle more.
    <mark>The main reason is</mark> that bikes do not produce exhaust fumes.
    <mark>For instance</mark>, students who live near school can ride there together.
    <mark class="second">If more students cycled to school, the air around the school would be cleaner.</mark></p>
  </details>`;
}
function challenge(){
  const n=state.challenge,[title,statement,art,alt]=challenges[n],done=state.steps[n];
  return head(`Challenge ${n+1} / 3`,title,sampleButton())+`<div class="challenge-layout">
    <figure class="postcard"><div class="photo-frame">${img(art,alt)}<span class="photo-tag">${icon("pin")} Harumori, Japan</span></div><figcaption><span class="eyebrow">Your statement</span><h3>${statement}</h3>${n===0?cyclingModel():""}</figcaption></figure>
    <div class="builder"><h3>Argument Builder</h3><p class="hint">Say each part, then tick it.</p><div class="branch">
    ${steps.map(([name,prompt,art],i)=>`<button class="step ${done.includes(i)?"grown":""}" data-act="step" data-id="${i}" aria-pressed="${done.includes(i)}">${img(art)}<span><small>0${i+1} · ${name}</small><strong>${prompt}</strong></span><i class="tick">${done.includes(i)?icon("check"):""}</i></button>`).join("")}
    </div></div></div>
    ${done.length===4?'<div class="callout"><strong>Now put it all together!</strong> Present your complete argument in four or five sentences.</div>':""}
    <div class="challenge-controls">${btn("reset-challenge",icon("restart")+" Reset challenge","plain")}<div class="actions">${btn("previous",icon("left")+" Previous","",n===0?"disabled":"")}${btn("next","Next "+icon("right"),"primary")}</div></div>
    ${state.wrap?`<div class="callout wrap"><strong>Great work! You're ready to use your ideas.</strong>${btn("level","Go to Level 02 "+icon("right"),"primary",'data-id="2"')}</div>`:""}`;
}
function exampleTwo(){
  return head("Worked example","A plan for Harumori",closeExample())+`<div class="demo-invest">
  <div><span class="eyebrow">Project one</span><h3>Build Community Gardens</h3><strong>$250,000</strong></div><div><span class="eyebrow">Project two</span><h3>Install Water-Saving Systems</h3><strong>$350,000</strong></div></div>
  <div class="demo-total"><span>Total investment <b>$600,000</b></span><span>Remaining budget <b>$400,000</b></span></div>
  <div class="complete-model"><div class="eyebrow">${icon("book")} The investor pitch</div>
  <p><mark>In my view</mark>, we should build community gardens and install water-saving systems.</p>
  <p>Community gardens are important because people can grow their own food.</p><p><mark>Furthermore</mark>, we should save more water.</p>
  <p><mark>For instance</mark>, <mark class="second">if homes used less water, there would be more water for everyone.</mark></p>
  <p><mark>To sum up</mark>, <mark class="first">if we invest in these projects, our town will become more environmentally friendly.</mark></p>
  <div class="color-key"><span class="first">First Conditional</span><span class="second">Second Conditional</span></div></div>
  <div class="actions end">${btn("close-sample","Choose your own projects "+icon("right"),"primary")}</div>`;
}
function budget(){return `<div class="fund"><div class="eyebrow">${icon("leaf")} Your environmental fund</div><div class="fund-row"><div><small>Remaining budget</small><strong id="remaining">${money(remaining())}</strong></div><div class="fund-side">Starting budget <b>$1,000,000</b><br>Projects selected <b id="count">${state.selected.length} / 2</b></div></div>
  <div class="meter" role="meter" aria-label="Remaining budget" aria-valuemin="0" aria-valuemax="1000000" aria-valuenow="${remaining()}"><i style="width:${remaining()/10000}%"></i></div></div>`;}
function projectButton(i){
  const on=state.selected.includes(i),over=projects[i][1]>remaining(),full=state.selected.length===2;
  const text=on?"Selected":over?"Not enough funds":full?"Two selected":"Select project";
  return btn("project",`${on?icon("check"):""}${text}`,on?"chosen":"",`data-id="${i}" aria-label="${on?"Remove":"Select"} ${projects[i][0]}" aria-pressed="${on}" ${!on&&(over||full)?"disabled":""}`);
}
function panorama(){
  return `<figure class="town"><div class="town-scene" role="img" aria-label="Harumori landscape${state.selected.length?" with "+state.selected.map(i=>projects[i][0]).join(" and "):""}">${img("panorama","","town-base")}<span class="water-light"></span>${projects.map((p,i)=>`<img class="town-object obj-${i} ${state.selected.includes(i)?"visible":""}" src="assets/images/map-${p[2]}.webp" alt="">`).join("")}</div><figcaption>${icon("pin")} Harumori <i>·</i> Your town's future</figcaption></figure>`;
}
function selection(){
  return head("Town projects","Invest in Harumori",sampleButton())+`<p class="intro">Your town has received $1,000,000 to protect the environment.<br>Choose two projects and explain why they deserve funding.</p>${budget()}
    <div class="projects">${projects.map(([name,cost,art],i)=>`<article class="project ${state.selected.includes(i)?"selected":""}">${img("project-"+art,name)}<div><h3>${name}</h3><strong>${money(cost)}</strong>${projectButton(i)}</div></article>`).join("")}</div>
    <div class="challenge-controls">${btn("reset-selection",icon("restart")+" Reset selection","plain")}${btn("defend","Defend your plan "+icon("right"),"primary",state.selected.length===2?"":"disabled")}</div>${panorama()}`;
}
function defence(){
  return head("Investor meeting · 2–3 minutes","Present your plan",sampleButton())+`<p class="intro">Present your plan to your trainer, who is the investor.</p>
    <div class="plan-pair">${state.selected.map(i=>`<div>${img("project-"+projects[i][2])}<span><b>${projects[i][0]}</b><small>${money(projects[i][1])}</small></span></div>`).join("")}</div>
    <div class="demo-total"><span>Total investment <b>${money(1000000-remaining())}</b></span><span>Remaining budget <b>${money(remaining())}</b></span></div>
    <ol class="pitch-questions">${["Why did you choose these two projects?","How will they help the environment? Give examples.","What would happen if the town invested in these projects?"].map((q,i)=>`<li><span>0${i+1}</span>${q}</li>`).join("")}</ol>
    <div class="mission"><h3>Your speaking mission</h3><ul>${["Use at least three target phrases.","Use the First Conditional.","Use the Second Conditional.","Summarise your opinion."].map(t=>`<li>${t}</li>`).join("")}</ul></div>
    <div id="investor">${state.question===null?btn("question","Investor question "+icon("right")):`<div class="callout"><span class="eyebrow">The investor asks</span><h3>${questions[state.question]}</h3>${btn("question","Another question","small")}</div>`}</div>
    <div class="challenge-controls">${btn("edit",icon("left")+" Edit selection","plain")}${btn("finish","Finish "+icon("right"),"primary")}</div>`;
}
function finalView(){
  return `<div class="final-art">${img("panorama","Harumori, a Japanese coastal town surrounded by mountains.")}</div><div class="final-copy"><div class="eyebrow">Session reflection</div><h1>A greener tomorrow starts with you</h1><p class="motto">Small ideas can make a big difference.</p>
    <h2>Trainer's checklist</h2><div class="feedback">${criteria.map((c,i)=>`<button data-act="feedback" data-id="${i}" aria-pressed="${state.feedback.includes(i)}"><i class="tick">${state.feedback.includes(i)?icon("check"):""}</i>${c}</button>`).join("")}</div>
    <div class="actions">${btn("level","Level 01","",'data-id="1"')}${btn("level","Level 02","",'data-id="2"')}${btn("restart","Play again "+icon("right"),"primary")}</div></div>`;
}
function render(){
  document.body.classList.toggle("finished",state.finished);
  $("#hero").innerHTML=state.finished?"":hero();
  $("#activity").innerHTML=state.finished?finalView():state.level===1?(sample?exampleOne():challenge()):(sample?exampleTwo():state.defence?defence():selection());
  $("#toolkit").innerHTML=state.finished?"":toolkit();
  document.querySelectorAll("nav button").forEach(b=>b.setAttribute("aria-current",String(!state.finished&&Number(b.dataset.id)===state.level)));
  $("#kit-shortcut").innerHTML=icon("book");
  $("#restart").innerHTML=icon("restart")+"<span>Restart</span>";
}
function updateProjects(){
  $("#remaining").textContent=money(remaining());
  $("#count").textContent=`${state.selected.length} / 2`;
  $(".meter").setAttribute("aria-valuenow",remaining());$(".meter i").style.width=`${remaining()/10000}%`;
  document.querySelectorAll(".project").forEach((card,i)=>{
    const on=state.selected.includes(i);card.classList.toggle("selected",on);
    card.querySelector("button").outerHTML=projectButton(i);
    $(".obj-"+i).classList.toggle("visible",on);
  });
  $(".town-scene").setAttribute("aria-label","Harumori landscape. Selected projects: "+(state.selected.map(i=>projects[i][0]).join(", ")||"none"));
  $('[data-act="defend"]').disabled=state.selected.length!==2;
  announce(`${state.selected.length} of 2 projects selected. Remaining budget ${money(remaining())}.`);
}
function showPage(){render();window.scrollTo(0,0);$("#activity").focus({preventScroll:true});}
document.addEventListener("click",e=>{
  const b=e.target.closest("button[data-act]");if(!b||b.disabled)return;
  const act=b.dataset.act,i=Number(b.dataset.id);
  if(act==="restart"){$("#restart-dialog").showModal();return;}
  if(act==="cancel"){$("#restart-dialog").close();return;}
  if(act==="confirm"){$("#restart-dialog").close();state=blank();toolkitOpen=true;firstVisit();showPage();return;}
  if(act==="kit"){toolkitOpen=!toolkitOpen;$("#kit-body").classList.toggle("folded",!toolkitOpen);b.setAttribute("aria-expanded",toolkitOpen);return;}
  if(act==="jump-kit"){
    taskScroll=window.scrollY;toolkitOpen=true;$("#kit-body").classList.remove("folded");
    const control=$(".kit-toggle");control.setAttribute("aria-expanded","true");
    $("#toolkit").scrollIntoView({block:"start"});control.focus({preventScroll:true});return;
  }
  if(act==="return-task"){window.scrollTo(0,taskScroll);$("#activity").focus({preventScroll:true});return;}
  if(act==="level"){
    if(!state.finished&&state.level===i)return;
    state.level=i;state.finished=false;firstVisit();showPage();return;
  }
  if(act==="sample"||act==="close-sample"){sample=act==="sample";showPage();return;}
  if(act==="finish"){state.finished=true;sample=false;save();showPage();return;}
  if(act==="phrase"||act==="feedback"){
    const list=act==="phrase"?notes():state.feedback,item=act==="phrase"?b.dataset.id:i;
    toggle(list,item);const on=list.includes(item);b.setAttribute("aria-pressed",on);b.querySelector(".tick").innerHTML=on?icon("check"):"";save();return;
  }
  if(act==="project"||act==="reset-selection"){
    if(act==="reset-selection")state.selected=[];
    else if(state.selected.includes(i)||state.selected.length<2&&projects[i][1]<=remaining())toggle(state.selected,i);
    state.question=null;state.defence=false;updateProjects();save();
    if(act==="project")document.querySelector(`[data-act="project"][data-id="${i}"]`).focus({preventScroll:true});return;
  }
  if(act==="question"){
    const other=questions.map((_,n)=>n).filter(n=>n!==state.question);
    state.question=other[Math.floor(Math.random()*other.length)];save();$("#activity").innerHTML=defence();
    $('[data-act="question"]').focus({preventScroll:true});announce(questions[state.question]);return;
  }
  if(act==="step"||act==="reset-challenge"){
    if(act==="step")toggle(state.steps[state.challenge],i);
    else{const model=$("#cycling-model");if(model)model.open=false;state.steps[state.challenge]=[];state.phrases[state.challenge]=[];state.wrap=false;}
    save();render();document.querySelector(act==="step"?`[data-act="step"][data-id="${i}"]`:'[data-act="reset-challenge"]').focus({preventScroll:true});
    if(state.steps[state.challenge].length===4)announce("Now put it all together!");return;
  }
  if(act==="next"&&state.challenge===2){state.wrap=true;save();render();$(".wrap").scrollIntoView({block:"nearest"});$('.wrap button').focus({preventScroll:true});return;}
  if(act==="previous"||act==="next"){state.challenge+=act==="next"?1:-1;state.wrap=false;}
  if(act==="defend"&&state.selected.length===2)state.defence=true;
  if(act==="edit")state.defence=false;
  save();showPage();
});
firstVisit();render();
