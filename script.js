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
function setC(on){if(on)R.dataset.contrast="high";else delete R.dataset.contrast;$("#alto").setAttribute("aria-pressed",on);$("#alto").textContent=on?"Desativar alto contraste":"Ativar alto contraste";st.set("contraste",on)}
$("#alto").onclick=()=>setC(!R.dataset.contrast);setC(st.get("contraste",false));

/* frases inspiradoras (pop-up no Início e em Tarefas) */
const FR=["Um passo por vez já é movimento. Comece pela tarefa mais simples.","Feito é melhor que perfeito: conclua hoje e aperfeiçoe amanhã.","Pequenas tarefas concluídas somam grandes resultados.","Respire fundo. Você não precisa fazer tudo hoje, só o que mais importa.","Organizar o dia já é metade do trabalho.","O progresso de hoje é a tranquilidade de amanhã.","Foco em uma coisa por vez rende mais do que dez começadas.","Cada item riscado da lista é uma vitória. Comemore.","Descansar também faz parte de produzir. Faça uma pausa curta.","Comece agora, mesmo que seja por cinco minutos."];
let pi=-1,pt;const pop=$("#pop");
function nova(){let i;do{i=Math.floor(Math.random()*FR.length)}while(i===pi);pi=i;$("#popT").textContent=FR[i]}
function fecha(){clearTimeout(pt);pop.hidden=true}
function agenda(){clearTimeout(pt);pt=setTimeout(fecha,12000)}
function popup(id){if(id==="inicio"||id==="tarefas"){nova();pop.hidden=false;agenda()}else fecha()}
$("#popX").onclick=fecha;$("#popN").onclick=()=>{nova();agenda()};
pop.addEventListener("mouseenter",()=>clearTimeout(pt));pop.addEventListener("mouseleave",agenda);
pop.addEventListener("focusin",()=>clearTimeout(pt));pop.addEventListener("focusout",agenda);

/* abas/rotas por hash */
const ids=["inicio","tarefas","entrar","contato"];
function route(){let id=location.hash.slice(1);if(!ids.includes(id))id="inicio";
 $$("main>section").forEach(s=>s.hidden=s.id!==id);
 $$("nav a").forEach(a=>a.toggleAttribute("aria-current",a.hash==="#"+id)||0);
 $$("nav a").forEach(a=>{if(a.hash==="#"+id)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});popup(id)}
addEventListener("hashchange",()=>{route();$("#conteudo").focus();scrollTo(0,0)});route();

/* tarefas */
const AVISO=60*60*1000; /* avisa 1 hora antes do prazo */
function fmt(d){return new Date(d).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}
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
  const pz=document.createElement("span");
  if(x.due){const perto=!x.d&&new Date(x.due)-Date.now()<=AVISO;pz.className="tag "+(perto?"alta":"");pz.textContent=(perto?"Prazo próximo: ":"Prazo: ")+fmt(x.due)}
  li.append(cb,lb,tg,...(x.due?[pz]:[]),dl);ul.append(li)});
 if(!vis.length){const li=document.createElement("li");li.textContent=tasks.length?"Nenhuma tarefa encontrada. Mude o filtro ou a busca.":"Sem tarefas ainda. Adicione a primeira acima.";ul.append(li)}
 const n=tasks.length,f=tasks.filter(x=>x.d).length,pc=n?Math.round(f/n*100):0;
 ["","2"].forEach(k=>{$("#resumo"+k).textContent=f+" de "+n+" tarefas concluídas ("+pc+"%).";$("#pbi"+k).style.width=pc+"%";$("#pb"+k).setAttribute("aria-valuenow",pc)})}
$("#nova").onsubmit=e=>{e.preventDefault();const v=$("#txt").value.trim();if(!v)return;tasks.unshift({id:Date.now(),t:v,p:$("#pri").value,due:$("#prazo").value||null,n:false,d:false});$("#txt").value="";$("#prazo").value="";save();render();checar();$("#txt").focus()};
$("#busca").oninput=render;
$$(".tabs button").forEach(b=>b.onclick=()=>{filtro=b.dataset.f;$$(".tabs button").forEach(x=>x.setAttribute("aria-selected",x===b));render()});
render();

/* avisos de prazo: alerta na página + notificação do navegador */
function aviso(txt){const d=document.createElement("div");d.className="card aviso";const p=document.createElement("p");p.textContent=txt;const b=document.createElement("button");b.type="button";b.className="btn alt";b.textContent="Fechar";b.onclick=()=>d.remove();d.append(p,b);$("#avisos").append(d)}
function checar(){const agora=Date.now();let mudou=false;
 tasks.forEach(x=>{if(x.d||!x.due||x.n)return;const falta=new Date(x.due)-agora;if(falta>AVISO)return;
  x.n=true;mudou=true;const m=(falta<0?"Prazo vencido: ":"Prazo acabando: ")+x.t+" ("+fmt(x.due)+")";aviso(m);
  if("Notification" in window&&Notification.permission==="granted"){try{new Notification("Fio – prazo",{body:m})}catch(e){}}});
 if(mudou){save();render()}}
function nstat(){const s=$("#nst");if(!("Notification" in window)){s.textContent="Seu navegador não oferece notificações; os avisos aparecem na página.";return}
 s.textContent={granted:"Notificações ativadas.",denied:"Notificações bloqueadas no navegador; os avisos aparecem na página.",default:"Notificações desativadas; os avisos aparecem na página."}[Notification.permission]}
$("#notif").onclick=()=>{if(!("Notification" in window)){nstat();return}Notification.requestPermission().then(nstat)};
nstat();setInterval(checar,30000);checar();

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

/* menu lateral de acessibilidade */
const dock=$("#dock"),dh=$("#dockh");
dh.onclick=()=>{const o=dock.classList.toggle("open");dock.classList.remove("off");dh.setAttribute("aria-expanded",o)};
dock.addEventListener("keydown",e=>{if(e.key==="Escape"){dock.classList.remove("open");dock.classList.add("off");dh.setAttribute("aria-expanded","false");dh.focus()}});
dock.addEventListener("mouseleave",()=>dock.classList.remove("off"));
dock.addEventListener("focusout",e=>{if(!dock.contains(e.relatedTarget))dock.classList.remove("off")});
