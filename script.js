const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=document.documentElement;
const st={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* tema, fonte, contraste */
function dark(){return R.dataset.theme?R.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches}
function applyTheme(){const d=dark();$("#tema").textContent=d?"Modo claro":"Modo escuro";$("#tema").setAttribute("aria-pressed",d)}
function toggleTheme(){R.dataset.theme=dark()?"light":"dark";st.set("tema",R.dataset.theme);applyTheme()}
const t0=st.get("tema",null);if(t0)R.dataset.theme=t0;applyTheme();
$("#tema").onclick=$("#tema2").onclick=toggleTheme;
R.dataset.size=st.get("fonte","m");
$$("[data-s]").forEach(b=>b.onclick=()=>{R.dataset.size=b.dataset.s;st.set("fonte",b.dataset.s)});
function setC(on){if(on)R.dataset.contrast="high";else delete R.dataset.contrast;$("#alto").setAttribute("aria-pressed",on);$("#alto").textContent=on?"Desativar":"Ativar";st.set("contraste",on)}
$("#alto").onclick=()=>setC(!R.dataset.contrast);setC(st.get("contraste",false));

/* abas/rotas por hash */
const ids=["inicio","tarefas","entrar","contato","acessibilidade"];
function route(){let id=location.hash.slice(1);if(!ids.includes(id))id="inicio";
 $$("main>section").forEach(s=>s.hidden=s.id!==id);
 $$("nav a").forEach(a=>a.toggleAttribute("aria-current",a.hash==="#"+id)||0);
 $$("nav a").forEach(a=>{if(a.hash==="#"+id)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")})}
addEventListener("hashchange",()=>{route();$("#conteudo").focus();scrollTo(0,0)});route();

/* tarefas */
let tasks=st.get("tarefas",[{id:1,t:"Escrever o relatório do projeto final",p:"Alta",d:false},{id:2,t:"Subir as versões no GitHub",p:"Média",d:false},{id:3,t:"Revisar o contraste das cores",p:"Baixa",d:true}]);
let filtro="todas";
function save(){st.set("tarefas",tasks)}
function render(){
 const q=$("#busca").value.trim().toLowerCase(),ul=$("#lista");ul.innerHTML="";
 const vis=tasks.filter(x=>(filtro==="todas"||(filtro==="pend"?!x.d:x.d))&&x.t.toLowerCase().includes(q));
 vis.forEach(x=>{const li=document.createElement("li");if(x.d)li.className="done";
  const cb=document.createElement("input");cb.type="checkbox";cb.checked=x.d;cb.id="c"+x.id;cb.onchange=()=>{x.d=cb.checked;save();render()};
  const lb=document.createElement("label");lb.htmlFor=cb.id;lb.className="t";lb.style.margin=0;lb.style.fontWeight=400;lb.textContent=x.t;
  const tg=document.createElement("span");tg.className="tag "+({Alta:"alta",Urgente:"urgente"}[x.p]||"");tg.textContent="Prioridade "+x.p.toLowerCase();
  const dl=document.createElement("button");dl.className="del";dl.type="button";dl.textContent="Excluir";dl.setAttribute("aria-label","Excluir “"+x.t+"”");dl.onclick=()=>{tasks=tasks.filter(y=>y!==x);save();render()};
  li.append(cb,lb,tg,dl);ul.append(li)});
 if(!vis.length){const li=document.createElement("li");li.textContent=tasks.length?"Nenhuma tarefa encontrada. Mude o filtro ou a busca.":"Sem tarefas ainda. Adicione a primeira acima.";ul.append(li)}
 const n=tasks.length,f=tasks.filter(x=>x.d).length,pc=n?Math.round(f/n*100):0;
 ["","2"].forEach(k=>{$("#resumo"+k).textContent=f+" de "+n+" tarefas concluídas ("+pc+"%).";$("#pbi"+k).style.width=pc+"%";$("#pb"+k).setAttribute("aria-valuenow",pc)})}
$("#nova").onsubmit=e=>{e.preventDefault();const v=$("#txt").value.trim();if(!v)return;tasks.unshift({id:Date.now(),t:v,p:$("#pri").value,d:false});$("#txt").value="";save();render();$("#txt").focus()};
$("#busca").oninput=render;
$$(".tabs button").forEach(b=>b.onclick=()=>{filtro=b.dataset.f;$$(".tabs button").forEach(x=>x.setAttribute("aria-selected",x===b));render()});
render();

/* carrossel (sem rotação automática, por acessibilidade) */
const sl=$$(".slide");let cur=0;
sl.forEach((_,i)=>{const b=document.createElement("button");b.className="dot";b.type="button";b.textContent=i+1;b.setAttribute("aria-label","Ir para o slide "+(i+1));b.onclick=()=>go(i);$("#dots").append(b)});
function go(i){cur=(i+sl.length)%sl.length;sl.forEach((s,k)=>s.classList.toggle("on",k===cur));$$(".dot").forEach((d,k)=>d.setAttribute("aria-current",k===cur))}
$("#prev").onclick=()=>go(cur-1);$("#next").onclick=()=>go(cur+1);go(0);

/* formulários */
function check(form,msg,ok){form.onsubmit=e=>{e.preventDefault();const m=$(msg);
 if(!form.checkValidity()){m.className="msg err";const bad=form.querySelector(":invalid");m.textContent="Corrija o campo destacado: "+(bad.labels[0]?bad.labels[0].textContent:"campo")+".";bad.focus();return}
 m.className="msg";m.textContent=ok(form);form.reset()}}
check($("#login"),"#lmsg",f=>"Login simulado com sucesso. Bem-vindo(a) de volta!");
check($("#recup"),"#rmsg",f=>"Se o e-mail estiver cadastrado, enviaremos o link de recuperação (simulação).");
$("#esqueci").onclick=()=>{$("#login").hidden=true;$("#recup").hidden=false;$("#re").focus()};
$("#voltar").onclick=()=>{$("#recup").hidden=true;$("#login").hidden=false;$("#em").focus()};
check($("#contact"),"#cmsg",f=>"Mensagem enviada (simulação). Responderemos em até dois dias úteis.");
