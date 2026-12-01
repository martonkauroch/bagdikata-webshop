import{$ as e,Z as t,i as n}from"./createLucideIcon-Bc0h7bbI.js";
import{j as useStore,W as useSettings,A as useContent}from"./index-0f-fFOYT.js";
import{t as PageHeader}from"./PageHeader-BYypCJGs.js";
var N=e(t(),1),P=n();
var h=(type,props,...kids)=>{let{key:k,...rest}=props||{};if(kids.length===1)rest.children=kids[0];else if(kids.length>1)rest.children=kids;return k===void 0?P.jsx(type,rest):P.jsx(type,rest,k)};
var NF=new Intl.NumberFormat("hu-HU");
var shared=()=>!!(window.__BK&&window.__BK.shared&&window.__BK.admin);
var api=(path,body)=>fetch(window.__BK.base+"api/"+path,{method:"POST",credentials:"same-origin",headers:{"X-BK":"1","Content-Type":"application/json"},body:JSON.stringify(body)}).then(r=>r.json().catch(()=>({})).then(j=>{if(!r.ok||!j||!j.ok)throw new Error(j&&j.error||("Hiba ("+r.status+")"));return j}));
var fmtDate=s=>{if(!s)return"–";try{let d=new Date(s);return d.toLocaleDateString("hu-HU",{year:"numeric",month:"2-digit",day:"2-digit"})+" "+d.toLocaleTimeString("hu-HU",{hour:"2-digit",minute:"2-digit"})}catch{return s}};
var S={
  card:{background:"#fff",border:"1px solid #e5e7eb",borderRadius:12,boxShadow:"0 1px 2px rgba(0,0,0,.05)",marginBottom:24},
  head:{borderBottom:"1px solid #e5e7eb",padding:"14px 20px"},
  body:{padding:20},
  h2:{fontSize:16,fontWeight:600,margin:0},
  sub:{fontSize:13,color:"#6b7280",margin:"4px 0 0"},
  grid:{display:"grid",gap:12,gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))"},
  kpi:{border:"1px solid #e5e7eb",borderRadius:10,padding:"12px 14px",background:"#fff"},
  kpiN:{fontSize:24,fontWeight:600,lineHeight:1.1},kpiL:{fontSize:12,color:"#6b7280",marginTop:2},
  th:{textAlign:"left",fontSize:12,fontWeight:500,color:"#6b7280",padding:"8px 10px",borderBottom:"1px solid #e5e7eb",whiteSpace:"nowrap"},
  td:{padding:"9px 10px",borderBottom:"1px solid #f3f4f6",fontSize:14,verticalAlign:"middle"},
  btn:{border:"1px solid #d1d5db",background:"#fff",borderRadius:8,padding:"6px 12px",fontSize:13,fontWeight:500,cursor:"pointer",color:"#111827"},
  btnD:{border:"1px solid #111827",background:"#111827",color:"#fff",borderRadius:8,padding:"8px 16px",fontSize:14,fontWeight:500,cursor:"pointer"},
  btnR:{border:"1px solid #fca5a5",background:"#fff",color:"#b91c1c",borderRadius:8,padding:"6px 12px",fontSize:13,fontWeight:500,cursor:"pointer"},
  btnG:{border:"1px solid #86efac",background:"#fff",color:"#15803d",borderRadius:8,padding:"6px 12px",fontSize:13,fontWeight:500,cursor:"pointer"},
  inp:{width:"100%",border:"1px solid #d1d5db",borderRadius:8,padding:"8px 10px",fontSize:14,background:"#fff",boxSizing:"border-box"},
  lab:{display:"block",fontSize:13,fontWeight:500,marginBottom:4,color:"#374151"},
  err:{background:"#fef2f2",color:"#b91c1c",border:"1px solid #fecaca",borderRadius:8,padding:"8px 12px",fontSize:13,margin:"0 0 12px"},
  ok:{background:"#ecfdf5",color:"#047857",border:"1px solid #a7f3d0",borderRadius:8,padding:"8px 12px",fontSize:13,margin:"0 0 12px"},
  info:{background:"#eff6ff",color:"#1e3a8a",border:"1px solid #bfdbfe",borderRadius:8,padding:"10px 14px",fontSize:13,lineHeight:1.5,margin:"0 0 20px"},
  warn:{background:"#fffbeb",color:"#78350f",border:"1px solid #fde68a",borderRadius:8,padding:"10px 14px",fontSize:13,lineHeight:1.5,margin:"0 0 16px"}
};
var Badge=({tone,children})=>{let c={green:["#ecfdf5","#047857"],red:["#fef2f2","#b91c1c"],amber:["#fffbeb","#b45309"],gray:["#f3f4f6","#4b5563"]}[tone]||["#f3f4f6","#4b5563"];return h("span",{style:{background:c[0],color:c[1],borderRadius:999,padding:"2px 10px",fontSize:12,fontWeight:600,whiteSpace:"nowrap"}},children)};
var Card=({title,description,children})=>h("section",{style:S.card},h("header",{style:S.head},h("h2",{style:S.h2},title),description&&h("p",{style:S.sub},description)),h("div",{style:S.body},children));
var NeedShared=()=>h("div",{style:S.warn},"Ez a funkció csak az éles, szerveres működésnél érhető el (api mappa feltöltve, admin belépéssel).");
var scroll={overflowX:"auto"};

function genCode(){let a="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",s="";let r=new Uint32Array(5);crypto.getRandomValues(r);for(let i=0;i<5;i++)s+=a[r[i]%a.length];return"KATA-"+s}
function CouponsPage(){
  let{orders}=useStore();
  let[list,setList]=N.useState(null),[err,setErr]=N.useState(null),[ok,setOk]=N.useState(null),[busy,setBusy]=N.useState(false);
  let[f,setF]=N.useState({code:"",percent:"10",max:"20",note:""}),[ed,setEd]=N.useState(null);
  let load=()=>shared()?api("coupons.php",{action:"list"}).then(j=>setList(j.coupons)).catch(e=>setErr(e.message)):0;
  N.useEffect(()=>{load();let t=window.setInterval(load,20000);return()=>window.clearInterval(t)},[]);
  let act=(body,msg)=>{setErr(null);setOk(null);setBusy(true);return api("coupons.php",body).then(j=>{setList(j.coupons);if(msg)setOk(msg);return true}).catch(e=>{setErr(e.message);return false}).finally(()=>setBusy(false))};
  let stats=N.useMemo(()=>{let m={};for(let o of orders||[]){if(!o.coupon||!o.coupon.code||o.coupon.invalid)continue;let k=o.coupon.code,x=m[k]||(m[k]={n:0,sum:0,cancelled:0});if(o.status==="torolve")x.cancelled++;else{x.n++;x.sum+=Number(o.coupon.discount)||0}}return m},[orders]);
  let create=ev=>{ev.preventDefault();act({action:"create",code:f.code,percent:Number(f.percent),max:Number(f.max)||0,note:f.note},"A kupon létrejött: "+f.code.trim().toUpperCase()).then(r=>{if(r)setF({code:"",percent:f.percent,max:f.max,note:""})})};
  let del=c=>{if(window.confirm("Biztosan törlöd a(z) "+c.code+" kupont? A már leadott rendelések nem változnak, de a kód ezután ismeretlen lesz."))act({action:"delete",code:c.code},"Törölve: "+c.code)};
  let state=c=>c.disabled?["red","Letiltva"]:(c.max>0&&c.used>=c.max?["amber","Elfogyott"]:["green","Aktív"]);
  let saveEd=()=>act({action:"update",code:ed.code,percent:Number(ed.percent),max:Number(ed.max)||0,note:ed.note},"Mentve: "+ed.code).then(r=>{if(r)setEd(null)});
  let copy=c=>{try{navigator.clipboard.writeText(c);setOk("Kimásolva: "+c)}catch{}};
  return h("div",null,
    h(PageHeader,{title:"Kuponok",description:"Százalékos kedvezmény kuponkóddal. A vásárló a pénztárban váltja be; a számláló a leadott rendeléseknél nő."}),
    !shared()&&h(NeedShared),
    err&&h("p",{style:S.err,role:"alert"},err),ok&&h("p",{style:S.ok,role:"status"},ok),
    h(Card,{title:"Új kupon",description:"A kód nagybetűvel, szóköz nélkül (betű, szám, kötőjel). A kedvezmény a termékek értékéből jön, a szállítási díjból nem."},
      h("form",{onSubmit:create,"data-testid":"coupon-form"},
        h("div",{style:{display:"grid",gap:12,gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",alignItems:"end"}},
          h("label",null,h("span",{style:S.lab},"Kuponkód"),h("div",{style:{display:"flex",gap:6}},h("input",{style:{...S.inp,textTransform:"uppercase"},value:f.code,maxLength:24,placeholder:"pl. NYAR10",onChange:ev=>setF({...f,code:ev.target.value.replace(/\s/g,"")}),"data-testid":"coupon-code"}),h("button",{type:"button",style:S.btn,onClick:()=>setF({...f,code:genCode()}),title:"Véletlen kód generálása"},"Generál"))),
          h("label",null,h("span",{style:S.lab},"Kedvezmény (%)"),h("input",{style:S.inp,type:"number",min:1,max:90,value:f.percent,onChange:ev=>setF({...f,percent:ev.target.value}),"data-testid":"coupon-percent"})),
          h("label",null,h("span",{style:S.lab},"Mennyiség (db, 0 = korlátlan)"),h("input",{style:S.inp,type:"number",min:0,max:100000,value:f.max,onChange:ev=>setF({...f,max:ev.target.value}),"data-testid":"coupon-max"})),
          h("label",null,h("span",{style:S.lab},"Megjegyzés (csak neked látszik)"),h("input",{style:S.inp,value:f.note,maxLength:120,onChange:ev=>setF({...f,note:ev.target.value})}))),
        h("div",{style:{marginTop:14}},h("button",{type:"submit",style:{...S.btnD,opacity:busy||!shared()?.5:1},disabled:busy||!shared(),"data-testid":"coupon-create"},"Kupon létrehozása")))),
    h(Card,{title:"Kuponok ("+(list?list.length:0)+")",description:"A letiltott vagy elfogyott kupont a pénztár „Ez a kupon már nem érvényes” üzenettel utasítja el – a rendelés leadásakor is újra ellenőrzi."},
      !list?h("p",{style:S.sub},shared()?"Betöltés…":"–"):list.length===0?h("p",{style:S.sub},"Még nincs kupon. Hozz létre egyet fent."):
      h("div",{style:scroll},h("table",{style:{width:"100%",borderCollapse:"collapse",minWidth:760},"data-testid":"coupon-table"},
        h("thead",null,h("tr",null,["Kupon","Kedvezmény","Felhasználva","Maradt","Adott kedvezmény","Állapot","",""].map((x,i)=>h("th",{key:i,style:S.th},x)))),
        h("tbody",null,list.map(c=>{let[tone,lbl]=state(c),st=stats[c.code]||{n:0,sum:0,cancelled:0},isEd=ed&&ed.code===c.code,left=c.max>0?Math.max(0,c.max-c.used):null,pct=c.max>0?Math.min(100,Math.round(c.used/c.max*100)):0;
          return h("tr",{key:c.code,"data-testid":"coupon-row"},
            h("td",{style:S.td},h("div",{style:{fontFamily:"ui-monospace,Menlo,monospace",fontWeight:700,letterSpacing:.5}},c.code," ",h("button",{type:"button",style:{...S.btn,padding:"1px 7px",fontSize:11},onClick:()=>copy(c.code)},"másol")),isEd?h("input",{style:{...S.inp,marginTop:6},value:ed.note,maxLength:120,placeholder:"megjegyzés",onChange:ev=>setEd({...ed,note:ev.target.value})}):c.note&&h("div",{style:{fontSize:12,color:"#6b7280",marginTop:2}},c.note)),
            h("td",{style:S.td},isEd?h("input",{style:{...S.inp,width:70},type:"number",min:1,max:90,value:ed.percent,onChange:ev=>setEd({...ed,percent:ev.target.value})}):"−"+c.percent+"%"),
            h("td",{style:S.td},h("div",{style:{fontWeight:600}},"Eddig "+NF.format(c.used)+" db"+(c.max>0?" / "+NF.format(c.max):"")),c.max>0&&h("div",{style:{height:5,background:"#e5e7eb",borderRadius:3,marginTop:4,width:110}},h("div",{style:{height:5,borderRadius:3,width:pct+"%",background:pct>=100?"#d97706":"#4f46e5"}})),st.cancelled>0&&h("div",{style:{fontSize:11,color:"#6b7280",marginTop:2}},"ebből törölt rendelés: "+st.cancelled)),
            h("td",{style:S.td},isEd?h("input",{style:{...S.inp,width:90},type:"number",min:0,value:ed.max,title:"0 = korlátlan",onChange:ev=>setEd({...ed,max:ev.target.value})}):(left===null?"korlátlan":NF.format(left)+" db")),
            h("td",{style:S.td},st.n>0?NF.format(st.sum)+" Ft ("+st.n+" rend.)":"–"),
            h("td",{style:S.td},h(Badge,{tone},lbl)),
            h("td",{style:{...S.td,whiteSpace:"nowrap"}},c.disabled?h("button",{type:"button",style:S.btnG,disabled:busy,onClick:()=>act({action:"toggle",code:c.code,disabled:false},"Engedélyezve: "+c.code),"data-testid":"coupon-enable"},"Engedélyezés"):h("button",{type:"button",style:S.btnR,disabled:busy,onClick:()=>act({action:"toggle",code:c.code,disabled:true},"Letiltva: "+c.code+" – a pénztár már nem fogadja el."),"data-testid":"coupon-disable"},"Letiltás")),
            h("td",{style:{...S.td,whiteSpace:"nowrap"}},isEd?h("span",null,h("button",{type:"button",style:S.btnD,onClick:saveEd},"Mentés")," ",h("button",{type:"button",style:S.btn,onClick:()=>setEd(null)},"Mégse")):h("span",null,h("button",{type:"button",style:S.btn,onClick:()=>setEd({code:c.code,percent:String(c.percent),max:String(c.max),note:c.note||""})},"Szerkeszt")," ",h("button",{type:"button",style:S.btn,onClick:()=>del(c)},"Töröl"))))})))),
      h("p",{style:{...S.sub,marginTop:12}},"A „Felhasználva” számláló a leadott rendelésekkel nő (törölt rendelésnél nem csökken). A „Adott kedvezmény” a nem törölt rendeléseken adott összeg.")));
}

var SRC={checkout:"Pénztár",footer:"Weboldal",landing:"Hamarosan oldal"},STAT={confirmed:["green","Megerősített"],pending:["amber","Megerősítésre vár"],unsubscribed:["gray","Leiratkozott"]};
var CSTAT={sending:["amber","Folyamatban"],paused:["red","Szünetel"],done:["green","Kész"],stopped:["gray","Leállítva"]};
function NewsletterPage(){
  let[data,setData]=N.useState(null),[err,setErr]=N.useState(null),[ok,setOk]=N.useState(null);
  let NLE={subject:"",body:"",subjectEn:"",bodyEn:"",ctaLabel:"",ctaLabelEn:"",ctaUrl:"",title:"",titleEn:"",preheader:"",preheaderEn:"",hero:""};let[f,setF]=N.useState(()=>{try{let d=JSON.parse(localStorage.getItem("bk_nl_draft")||"null");if(d&&d.f)return{...NLE,...d.f}}catch(e){}return NLE}),[en,setEn]=N.useState(()=>{try{let d=JSON.parse(localStorage.getItem("bk_nl_draft")||"null");return!!(d&&d.en)}catch(e){return false}});
  let[editId,setEditId]=N.useState(()=>{try{let d=JSON.parse(localStorage.getItem("bk_nl_draft")||"null");return d&&d.editId||null}catch(e){return null}});
  N.useEffect(()=>{try{localStorage.setItem("bk_nl_draft",JSON.stringify({f,en,editId}))}catch(e){}},[f,en,editId]);
  let[run,setRun]=N.useState(null),[q,setQ]=N.useState(""),[sf,setSf]=N.useState("all"),[lim,setLim]=N.useState(50);
  let stop=N.useRef(false);
  let load=()=>shared()?api("newsletter.php",{action:"list"}).then(setData).catch(e=>setErr(e.message)):0;
  N.useEffect(()=>{load();let t=window.setInterval(()=>{if(!run)load()},30000);return()=>window.clearInterval(t)},[run]);
  let[trBusy,setTrBusy]=N.useState(false);
  let trNow=()=>{if(!f.subject.trim()&&!f.body.trim())return;setTrBusy(true);window.__bkTrItems([{hu:f.subject,en:""},{hu:f.body,en:""},{hu:f.ctaLabel||"",en:""},{hu:f.title||"",en:""},{hu:f.preheader||"",en:""}]).then(r=>{setTrBusy(false);if(window.__bkTrErr&&window.__bkTrErr()){window.__bkToast&&window.__bkToast(window.__bkTrErr(),1);setErr("Az angol fordítás nem sikerült: "+window.__bkTrErr());return}setErr("");setF(x=>({...x,subjectEn:r[0]||x.subjectEn,bodyEn:r[1]?String(r[1]).replace(/\[\[\s*(?:termek|termék|product)\s*:\s*([A-Za-z0-9_-]+)\s*\]\]/gi,"[[termek:$1]]").replace(/\[\[\s*(?:kupon|coupon)\s*:\s*([A-Za-z0-9_-]+)\s*\]\]/gi,(m,c)=>"[[kupon:"+c.toUpperCase()+"]]").replace(/\[\[\s*(?:kép|kep|image|picture)\s*:\s*(srv:[a-f0-9]{32}\.(?:jpg|png|webp|gif))\s*\]\]/gi,"[[kep:$1]]"):x.bodyEn,ctaLabelEn:r[2]||x.ctaLabelEn,titleEn:r[3]||x.titleEn||"",preheaderEn:r[4]||x.preheaderEn||""}))})};
  let payload=()=>({subject:f.subject,body:f.body,subjectEn:en?f.subjectEn:"",bodyEn:en?f.bodyEn:"",ctaLabel:f.ctaLabel,ctaLabelEn:en?f.ctaLabelEn:"",ctaUrl:f.ctaUrl,title:f.title||"",titleEn:en?f.titleEn||"":"",preheader:f.preheader||"",preheaderEn:en?f.preheaderEn||"":"",hero:f.hero||""});
  let test=(lang,dz,to)=>{setErr(null);setOk(null);api("newsletter.php",{action:"test",lang,design:dz||void 0,to:to&&to.length?to:void 0,...payload()}).then(j=>{setOk("A tesztlevél elment ide: "+j.to+" (a lábléc leiratkozó linkje a teszten nem működik; a „Megnyitás böngészőben” igen).");j.errors&&j.errors.length&&setErr("Nem ment ki: "+j.errors.join("; "))}).catch(e=>setErr(e.message))};
  let[pv,setPv]=N.useState(null),[pvLang,setPvLang]=N.useState("hu"),[pvW,setPvW]=N.useState(620),[pvBusy,setPvBusy]=N.useState(false);
  let preview=lang=>{setErr(null);setOk(null);setPvBusy(true);setPvLang(lang);api("newsletter.php",{action:"preview",lang,...payload()}).then(j=>{setPv(j);setPvBusy(false)}).catch(e=>{setPvBusy(false);setErr(e.message)})};
  let runCampaign=async id=>{stop.current=false;setRun({id});try{for(;;){let r=await api("newsletter.php",{action:"campaign_send",id});setData(r);let c=r.campaigns.find(x=>x.id===id);if(!c||c.status!=="sending"||c.remaining===0){if(c)setOk("Kiküldés kész: "+c.sent+" elküldve"+(c.failed?", "+c.failed+" sikertelen":"")+".");if(c&&c.status==="paused")setErr("A kiküldés megszakadt: "+(c.lastError||"levélküldési hiba")+". A Folytatás gombbal újrapróbálhatod (a tárhelyek óránkénti levélkorlátja miatt érdemes várni).");break}if(stop.current){setOk("A kiküldés szünetel – a Folytatás gombbal újraindíthatod.");break}}}catch(e){setErr(e.message)}setRun(null);load()};
  let send=()=>{setErr(null);setOk(null);let n=data?data.counts.confirmed:0;if(!f.subject.trim()||!f.body.trim()){setErr("A tárgy és a levél szövege kötelező.");return}
    let ne=data?data.subscribers.filter(s=>s.lang==="en"&&s.status==="confirmed").length:0;if(!window.confirm("Elküldöd a hírlevelet "+n+" megerősített feliratkozónak"+(ne?" ("+(n-ne)+" magyar, "+ne+" angol nyelvű – "+(en?"ők az angol változatot kapják":"angol változat nélkül ők is a magyart kapják")+")":"")+"?\n\nTárgy: „"+f.subject+"”\n\nA kiküldés nem vonható vissza. Javasolt előbb tesztlevelet küldeni magadnak."))return;
    if(!bkNlSure("KIKÜLDÖM","Ez már az ÉLES kiküldés "+n+" feliratkozónak – nem teszt.")){setOk("A kiküldés megszakítva, semmi nem ment ki.");return}
    api("newsletter.php",{action:"campaign_create",id:editId||void 0,...payload()}).then(r=>{setEditId(null);setData(r);runCampaign(r.campaignId)}).catch(e=>setErr(e.message))};
  let campAct=(action,id)=>api("newsletter.php",{action,id}).then(setData).catch(e=>setErr(e.message));
  let subAct=(action,s)=>{let m=action==="delete"?"Véglegesen törlöd ezt a címet ("+s.email+")? (Adattörlési kérésnél ez a teendő.)":"Leiratkoztatod ezt a címet ("+s.email+")? Többé nem kap hírlevelet.";if(window.confirm(m))api("newsletter.php",{action,id:s.id}).then(setData).catch(e=>setErr(e.message))};
  let subs=data?data.subscribers.filter(s=>(sf==="all"||s.status===sf)&&(!q.trim()||(s.email+" "+s.name).toLowerCase().includes(q.trim().toLowerCase()))):[];
  let cnt=data?data.counts:{confirmed:0,pending:0,unsubscribed:0};
  return h("div",null,
    h(PageHeader,{title:"Hírlevél",description:"Feliratkozók gyűjtése (pénztár és lábléc), jogszerű nyilvántartás és hírlevél-küldés."}),
    !shared()&&h(NeedShared),
    err&&h("p",{style:S.err,role:"alert"},err),ok&&h("p",{style:S.ok,role:"status"},ok),
    h("div",{style:S.info},h("strong",null,"Hogyan jogszerű? "),"Hírlevelet csak olyannak küldhetsz, aki kifejezetten kérte (Grt. 6. §, GDPR). Ezért a pénztári jelölőnégyzet alapból üres, a feliratkozó e-mailben megerősíti a címét (kettős megerősítés), a hozzájárulás időpontját és forrását eltároljuk, és minden levél alján ott a leiratkozás. Csak a „Megerősített” címekre megy levél. Címeket ne importálj hozzájárulás nélkül. Az adatkezelési tájékoztatót a ",h("a",{href:"#/admin/jogi-szovegek",style:{textDecoration:"underline"}},"Jogi szövegek"),"ben szerkesztheted (nyilvános címe: /hirlevel)."),
    h("div",{style:{...S.grid,marginBottom:24},"data-testid":"nl-counts"},
      [["Megerősített",cnt.confirmed],["Megerősítésre vár",cnt.pending],["Leiratkozott",cnt.unsubscribed],["Összes cím",cnt.confirmed+cnt.pending+cnt.unsubscribed]].map(([l,n])=>h("div",{key:l,style:S.kpi},h("div",{style:S.kpiN},NF.format(n)),h("div",{style:S.kpiL},l)))),
    h(NlEditor,{f,setF,en,setEn,trNow,trBusy,test,send,run,stop,data,cnt,editId,setEditId,setData,setOk,setErr}),
    (()=>{let cs=data?data.campaigns:[],plan=cs.filter(c=>c.status==="draft"||c.status==="scheduled").sort((x,y)=>(x.status===y.status?0:x.status==="scheduled"?-1:1)||String(x.sendAt||"").localeCompare(String(y.sendAt||""))),past=cs.filter(c=>c.status!=="draft"&&c.status!=="scheduled"),pc=(n,d)=>d?Math.round(n/d*1000)/10+"%":"–";
      let edit=c=>{if(editId!==c.id&&(f.subject.trim()||f.body.trim())&&!window.confirm("Betöltöd ezt a hírlevelet a szerkesztőbe? A szerkesztőben lévő jelenlegi szöveg helyére kerül."))return;api("newsletter.php",{action:"camp_get",id:c.id}).then(j=>{setF({subject:"",body:"",subjectEn:"",bodyEn:"",ctaLabel:"",ctaLabelEn:"",ctaUrl:"",title:"",titleEn:"",preheader:"",preheaderEn:"",hero:"",...j.f});setEn(!!(j.f.subjectEn||j.f.bodyEn));setEditId(j.id);setOk("Betöltve a szerkesztőbe: „"+j.f.subject+"”"+(j.sendAt?" – időzítve: "+fmtDate(j.sendAt):" (piszkozat)"));window.scrollTo({top:0,behavior:"smooth"})}).catch(e=>setErr(e.message))};
      let del=c=>{if(window.confirm("Törlöd ezt a "+(c.status==="scheduled"?"időzített hírlevelet":"piszkozatot")+"? („"+c.subject+"”)"))api("newsletter.php",{action:"camp_delete",id:c.id}).then(r=>{setData(r);if(editId===c.id)setEditId(null)}).catch(e=>setErr(e.message))};
      return h(N.Fragment,null,
      h(Card,{title:"Időzített hírlevelek és piszkozatok",description:"Az időzített hírlevél a megadott időpont után magától kimegy (a szerver óránként – vagy amikor valaki megnyitja az oldalt – ellenőrzi). Kiküldés előtt bármikor szerkesztheted vagy törölheted."},
        !plan.length?h("p",{style:S.sub},"Nincs időzített hírlevél vagy mentett piszkozat. A szerkesztő „Küldés” fülén időzíthetsz vagy menthetsz piszkozatot."):
        h("div",{style:{display:"grid",gap:10},"data-testid":"nl-plan"},plan.map(c=>h("div",{key:c.id,"data-testid":"nl-plan-row",style:{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap",border:"1px solid "+(editId===c.id?"#111827":"#e5e7eb"),borderRadius:10,padding:"10px 14px",background:c.status==="scheduled"?"#f0fdf4":"#fafafa"}},
          h(Badge,{tone:c.status==="scheduled"?"green":"gray"},c.status==="scheduled"?"Időzítve":"Piszkozat"),
          h("div",{style:{flex:"1 1 240px",minWidth:0}},h("div",{style:{fontWeight:600,fontSize:14,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},c.subject),h("div",{style:S.sub},c.status==="scheduled"?"Kiküldés: "+fmtDate(c.sendAt):"Mentve: "+fmtDate(c.updatedAt||c.createdAt))),
          editId===c.id&&h("span",{style:{fontSize:12,color:"#111827",fontWeight:600}},"szerkesztés alatt"),
          h("button",{type:"button",style:S.btn,onClick:()=>edit(c),"data-testid":"nl-plan-edit"},"Szerkesztés"),
          h("button",{type:"button",style:S.btnR,onClick:()=>del(c)},"Törlés"))))),
      h(Card,{title:"Kiküldött hírlevelek",description:"Megnyitás: hányan nyitották meg (a képeket letiltó levelezőknél nem mérhető, ezért a valós szám ennél magasabb). Kattintás: hányan kattintottak a levélben bármelyik linkre, gombra vagy termékre. Részletes bontás: Statisztika › Hírlevél."},
        !past.length?h("p",{style:S.sub},"Még nem küldtél hírlevelet."):
        h("div",{style:scroll},h("table",{style:{width:"100%",borderCollapse:"collapse",minWidth:720},"data-testid":"nl-past"},h("thead",null,h("tr",null,["Időpont","Tárgy","Elküldve","Megnyitás","Kattintás","Állapot",""].map((x,i)=>h("th",{key:i,style:S.th},x)))),
          h("tbody",null,past.map(c=>{let[tone,lbl]=CSTAT[c.status]||["gray",c.status];return h("tr",{key:c.id},h("td",{style:S.td},fmtDate(c.createdAt)),h("td",{style:{...S.td,maxWidth:260}},c.subject,c.auto&&h("div",{style:{fontSize:11,color:"#6b7280"}},"időzítve indult")),h("td",{style:S.td},c.sent+" / "+c.total+(c.failed?" ("+c.failed+" hiba)":"")),
            h("td",{style:S.td},c.trk?h("span",null,h("strong",null,c.uniqueOpens)," ",h("span",{style:{color:"#6b7280"}},pc(c.uniqueOpens,c.sent))):"–"),
            h("td",{style:S.td},c.trk?h("span",null,h("strong",null,c.uniqueClicks)," ",h("span",{style:{color:"#6b7280"}},pc(c.uniqueClicks,c.sent))):"–"),
            h("td",{style:S.td},h(Badge,{tone},lbl)),
            h("td",{style:S.td},(c.status==="sending"||c.status==="paused")&&c.remaining>0&&!run&&h("span",null,h("button",{type:"button",style:S.btn,onClick:()=>runCampaign(c.id)},"Folytatás")," ",h("button",{type:"button",style:S.btn,onClick:()=>campAct("campaign_cancel",c.id)},"Leállít"))))}))))))})(),
    h(Card,{title:"Feliratkozók",description:"A hozzájárulás időpontja és forrása a jogi megfelelés bizonyítéka – ne töröld, amíg nem kérik."},
      h("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginBottom:12,alignItems:"center"}},
        h("input",{style:{...S.inp,maxWidth:260},placeholder:"Keresés e-mail vagy név szerint",value:q,onChange:ev=>{setQ(ev.target.value);setLim(50)}}),
        h("select",{style:{...S.inp,maxWidth:200},value:sf,onChange:ev=>{setSf(ev.target.value);setLim(50)}},h("option",{value:"all"},"Minden állapot"),h("option",{value:"confirmed"},"Megerősített"),h("option",{value:"pending"},"Megerősítésre vár"),h("option",{value:"unsubscribed"},"Leiratkozott")),
        h("a",{href:window.__BK&&window.__BK.base?window.__BK.base+"api/newsletter.php?export=csv":"#",style:{...S.btn,textDecoration:"none"},"data-testid":"nl-export"},"Exportálás (CSV)")),
      !data?h("p",{style:S.sub},shared()?"Betöltés…":"–"):subs.length===0?h("p",{style:S.sub},data.subscribers.length?"Nincs találat.":"Még nincs feliratkozó. A pénztárban és a lábléc űrlapján érkeznek."):
      h("div",{style:scroll},h("table",{style:{width:"100%",borderCollapse:"collapse",minWidth:760},"data-testid":"nl-table"},h("thead",null,h("tr",null,["E-mail","Név","Állapot","Forrás","Hozzájárulás","Megerősítve",""].map((x,i)=>h("th",{key:i,style:S.th},x)))),
        h("tbody",null,subs.slice(0,lim).map(s=>{let[tone,lbl]=STAT[s.status]||["gray",s.status];return h("tr",{key:s.id,"data-testid":"nl-row"},h("td",{style:S.td},s.email),h("td",{style:S.td},s.name||"–"),h("td",{style:S.td},h(Badge,{tone},lbl)),h("td",{style:S.td},(SRC[s.source]||s.source)+(s.lang==="en"?" · EN":"")),h("td",{style:S.td},fmtDate(s.consentAt)),h("td",{style:S.td},s.status==="unsubscribed"?"leiratkozott: "+fmtDate(s.unsubscribedAt):fmtDate(s.confirmedAt)),
          h("td",{style:{...S.td,whiteSpace:"nowrap"}},s.status!=="unsubscribed"&&h("button",{type:"button",style:S.btn,onClick:()=>subAct("unsub",s)},"Leiratkoztat")," ",h("button",{type:"button",style:S.btnR,onClick:()=>subAct("delete",s)},"Töröl")))})))),
      subs.length>lim&&h("p",{style:{marginTop:12}},h("button",{type:"button",style:S.btn,onClick:()=>setLim(lim+100)},"További "+Math.min(100,subs.length-lim)+" megjelenítése"))),
    h(NlTplCard,null));
}
function bkNlSure(word,why){let v=window.prompt("Második megerősítés\n\n"+why+"\n\nA folytatáshoz írd be ezt a szót: "+word,"");if(v===null)return false;if(v.trim().toUpperCase()!==word){window.alert("Nem egyezik – a művelet megszakítva, semmi nem ment ki.");return false}return true}
var NLD_PRE={natur:"Meleg, natúr",feher:"Letisztult fehér",erdo:"Erdőzöld",ejkek:"Éjkék"};
function NlEditor({f,setF,en,setEn,trNow,trBusy,test,send,run,stop,data,cnt,editId,setEditId,setData,setOk,setErr}){
  let[when,setWhen]=N.useState(""),[svBusy,setSvBusy]=N.useState(false),[tTo,setTTo]=N.useState(()=>{try{return localStorage.getItem("bk_nl_testto")||""}catch(e){return""}});
  N.useEffect(()=>{try{localStorage.setItem("bk_nl_testto",tTo)}catch(e){}},[tTo]);
  let tList=tTo.split(/[\s,;]+/).map(x=>x.trim()).filter(Boolean),tBad=tList.filter(x=>!/^\S+@\S+\.\S+$/.test(x));
  let editC=data&&editId?data.campaigns.find(c=>c.id===editId):null;
  N.useEffect(()=>{if(editC&&editC.sendAt){let d=new Date(editC.sendAt),p=n=>String(n).padStart(2,"0");setWhen(d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+"T"+p(d.getHours())+":"+p(d.getMinutes()))}},[editId,editC&&editC.sendAt]);
  let saveCamp=sched=>{if(sched&&!when){setErr("Add meg az időpontot.");return}if(sched){let n=cnt.confirmed;if(!window.confirm("Időzíted a hírlevelet erre az időpontra: "+new Date(when).toLocaleString("hu-HU",{year:"numeric",month:"long",day:"numeric",weekday:"long",hour:"2-digit",minute:"2-digit"})+"?\n\nTárgy: „"+f.subject+"”\n\nAkkor magától kimegy minden akkor megerősített feliratkozónak (most: "+n+")."))return;if(!bkNlSure("IDŐZÍTEM","Az időzített levél a megadott időpontban ÉLESBEN kimegy – nem teszt.")){setOk("Az időzítés megszakítva.");return}}setSvBusy(true);setErr(null);setOk(null);api("newsletter.php",{action:"camp_save",id:editId||void 0,sendAt:sched?new Date(when).toISOString():"",...payload()}).then(r=>{setData(r);setEditId(r.savedId);setOk(sched?"Időzítve: "+fmtDate(new Date(when).toISOString())+" – a hírlevél ekkor magától kimegy. Lent, az „Időzített hírlevelek” listában látod.":"Piszkozat elmentve a szerverre.")}).catch(e=>setErr(e.message)).finally(()=>setSvBusy(false))};
  let[step,setStep]=N.useState("content"),[pv,setPv]=N.useState(null),[pvLang,setPvLang]=N.useState("hu"),[pvW,setPvW]=N.useState(620),[pvBusy,setPvBusy]=N.useState(false),[pvErr,setPvErr]=N.useState("");
  let[dz,setDz]=N.useState(null),[dzSaved,setDzSaved]=N.useState(""),[presets,setPresets]=N.useState({}),[dzMsg,setDzMsg]=N.useState(null),[pk,setPk]=N.useState(null);
  N.useEffect(()=>{if(!shared())return;api("newsletter.php",{action:"design_get"}).then(j=>{setDz(j.design);setDzSaved(JSON.stringify(j.design));setPresets(j.presets||{})}).catch(()=>{})},[]);
  let payload=()=>({subject:f.subject,body:f.body,subjectEn:en?f.subjectEn:"",bodyEn:en?f.bodyEn:"",ctaLabel:f.ctaLabel,ctaLabelEn:en?f.ctaLabelEn:"",ctaUrl:f.ctaUrl,title:f.title||"",titleEn:en?f.titleEn||"":"",preheader:f.preheader||"",preheaderEn:en?f.preheaderEn||"":"",hero:f.hero||""});
  let ready=f.subject.trim()&&f.body.trim()&&(!f.ctaLabel.trim()&&!f.ctaUrl.trim()||/^https:\/\/\S{4,}$/.test(f.ctaUrl.trim())&&f.ctaLabel.trim());
  let lang=en&&pvLang==="en"?"en":"hu";
  let key=JSON.stringify([payload(),lang,dz]);
  N.useEffect(()=>{if(!shared()||!dz)return;if(!ready){setPv(null);setPvErr("");return}let alive=true;let t=window.setTimeout(()=>{setPvBusy(true);api("newsletter.php",{action:"preview",lang,design:dz,...payload()}).then(j=>{if(alive){setPv(j);setPvErr("")}}).catch(e=>{alive&&setPvErr(e.message)}).finally(()=>{alive&&setPvBusy(false)})},700);return()=>{alive=false;window.clearTimeout(t)}},[key]);
  let ins=(field,tid,before,after,ph)=>{let el=document.querySelector('[data-testid="'+tid+'"]'),v=String(f[field]||""),a=el&&typeof el.selectionStart==="number"?el.selectionStart:v.length,b=el&&typeof el.selectionEnd==="number"?el.selectionEnd:v.length,sel=v.slice(a,b)||ph||"";let nv=v.slice(0,a)+before+sel+(after||"")+v.slice(b);setF({...f,[field]:nv});window.setTimeout(()=>{try{el&&el.focus();let p=a+before.length;el&&el.setSelectionRange(p,p+sel.length)}catch(e){}},0)};
  let line=(field,tid,txt)=>{let el=document.querySelector('[data-testid="'+tid+'"]'),v=String(f[field]||""),a=el&&typeof el.selectionStart==="number"?el.selectionStart:v.length;let pre=v.slice(0,a),post=v.slice(a);let t=(pre&&!pre.endsWith("\n")?"\n":"")+txt+(post.startsWith("\n")?"":"\n");setF({...f,[field]:pre+t+post})};
  let tb=(field,tid)=>{let B=(lbl,title,fn,tst)=>h("button",{type:"button",title,onClick:fn,"data-testid":tst,style:{...S.btn,padding:"5px 10px",fontSize:12.5}},lbl);
    return h("div",{style:{display:"flex",gap:6,flexWrap:"wrap",marginBottom:6}},
      B("Alcím","Új szakasz címe (a sor elején ## jel)",()=>line(field,tid,"## Alcím"),"nl-tb-h"),
      B(h("strong",null,"F"),"Félkövér kiemelés (**szöveg**)",()=>ins(field,tid,"**","**","kiemelt szöveg"),"nl-tb-b"),
      B("• Felsorolás","Felsorolás pont (a sor elején - jel)",()=>line(field,tid,"- pont"),"nl-tb-ul"),
      B("— Elválasztó","Díszes elválasztó (---)",()=>line(field,tid,"---"),"nl-tb-hr"),
      B("👤 Megszólítás","A feliratkozó neve (ha nincs megadva, a Megjelenés fülön beállított szó, pl. Barátunk)",()=>ins(field,tid,"{nev}","",""),"nl-tb-name"),
      B("❗ Fontos","Kiemelt, színes doboz – a sorok elején !! jel. A kijelölt sorokat dobozba teszi.",()=>{let el=document.querySelector('[data-testid="'+tid+'"]'),v=String(f[field]||""),a=el&&typeof el.selectionStart==="number"?el.selectionStart:v.length,b=el&&typeof el.selectionEnd==="number"?el.selectionEnd:v.length;if(b>a){let s0=v.lastIndexOf("\n",a-1)+1,e0=v.indexOf("\n",b);if(e0<0)e0=v.length;let blk=v.slice(s0,e0).split("\n").map(x=>/^\s*!!/.test(x)?x:"!! "+x).join("\n");setF({...f,[field]:v.slice(0,s0)+blk+v.slice(e0)})}else line(field,tid,"!! ## Fontos\n!! Ide írd a kiemelt szöveget – pl. csak a hétvégén!")},"nl-tb-note"),
      B("🖼 Kép","Kép beszúrása a Fotókból",()=>setPk({field,tid}),"nl-tb-img"))};
  let help=h("p",{style:{...S.sub,margin:"6px 0 0",fontSize:12}},"Üres sor = új bekezdés · ## = alcím · - = felsorolás · **szöveg** = félkövér · --- = elválasztó · két egymás alatti termék = kétoszlopos kártyák · [[kupon:KÓD]] = kuponkártya · !! a sor elején = kiemelt „Fontos” doboz (!! ## = a doboz címe) · {nev} = a feliratkozó neve (a tárgyban és a főcímben is működik). Az előnézet magától frissül.");
  let tab=(k,l,n)=>h("button",{type:"button",onClick:()=>setStep(k),"data-testid":"nl-step-"+k,style:{flex:"1 1 auto",border:0,borderBottom:step===k?"2px solid #111827":"2px solid transparent",background:"none",padding:"10px 8px",fontSize:14,fontWeight:step===k?600:500,color:step===k?"#111827":"#6b7280",cursor:"pointer",whiteSpace:"nowrap"}},h("span",{style:{display:"inline-flex",width:20,height:20,borderRadius:999,background:step===k?"#111827":"#e5e7eb",color:step===k?"#fff":"#374151",fontSize:11,alignItems:"center",justifyContent:"center",marginRight:6}},n),l);
  let fld=(lbl,k,o)=>h("label",{style:{display:"block"}},h("span",{style:S.lab},lbl),o&&o.area?h("textarea",{style:{...S.inp,minHeight:o.rows||220,fontFamily:"inherit",lineHeight:1.55},value:f[k]||"",onChange:ev=>setF({...f,[k]:ev.target.value}),"data-testid":o.tid}):h("input",{style:S.inp,value:f[k]||"",maxLength:o&&o.max||150,placeholder:o&&o.ph,onChange:ev=>setF({...f,[k]:ev.target.value}),"data-testid":o&&o.tid}),o&&o.hint&&h("span",{style:{display:"block",fontSize:12,color:"#6b7280",marginTop:3}},o.hint));
  let heroUrl=f.hero?(window.__BK&&window.__BK.imgUrl?window.__BK.imgUrl(f.hero):""):"";
  let dzDirty=dz&&JSON.stringify(dz)!==dzSaved;
  let setD=(k,v)=>setDz(x=>({...x,[k]:v,preset:["bg","card","text","muted","accent","btnText","line","font","radius","noteBorder","noteBg","noteText"].includes(k)?"egyeni":x.preset}));
  let col=(k,l)=>h("label",{style:{display:"flex",alignItems:"center",gap:8,fontSize:13}},h("input",{type:"color",value:dz[k],onChange:ev=>setD(k,ev.target.value),style:{width:36,height:30,border:"1px solid #d1d5db",borderRadius:6,padding:2,background:"#fff"},"data-testid":"nl-d-"+k}),l);
  let ne=data?data.subscribers.filter(s=>s.lang==="en"&&s.status==="confirmed").length:0;
  return h(Card,{title:"Új hírlevél",description:"Bal oldalon szerkesztesz, jobb oldalon élőben látod, ahogy a feliratkozó megkapja. A piszkozat automatikusan mentődik ebben a böngészőben."},
    h("div",{style:{display:"flex",flexWrap:"wrap",gap:24,alignItems:"flex-start"},"data-testid":"nl-editor"},
      h("div",{style:{flex:"3 1 520px",minWidth:0}},
        h("div",{style:{display:"flex",borderBottom:"1px solid #e5e7eb",marginBottom:16,overflowX:"auto"}},tab("content","Tartalom",1),tab("design","Megjelenés",2),tab("en","Angol",3),tab("send","Küldés",4)),
        step==="content"&&h("div",{style:{display:"grid",gap:14}},
          fld("Tárgy *","subject",{tid:"nl-subject",ph:"pl. Megérkeztek a téli sapkák"}),
          fld("Előnézeti szöveg","preheader",{tid:"nl-preheader",ph:"A tárgy mellett szürkén látszik a postafiókban",hint:"Rövid kedvcsináló mondat – a legtöbb levelező a tárgy mellett mutatja."}),
          h("div",null,h("span",{style:S.lab},"Fejléckép (nem kötelező)"),
            h("div",{style:{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap"}},
              heroUrl?h("img",{src:heroUrl,alt:"",style:{width:120,height:68,objectFit:"cover",borderRadius:8,border:"1px solid #e5e7eb"},"data-testid":"nl-hero-img"}):h("span",{style:{width:120,height:68,borderRadius:8,border:"1px dashed #d1d5db",display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"#9ca3af"}},"nincs kép"),
              h("button",{type:"button",style:S.btn,onClick:()=>setPk({hero:1}),"data-testid":"nl-hero-pick"},heroUrl?"Csere":"Kép a Fotókból"),
              heroUrl&&h("button",{type:"button",style:S.btn,onClick:()=>setF({...f,hero:""})},"Eltávolítás")),
            h("span",{style:{display:"block",fontSize:12,color:"#6b7280",marginTop:3}},"Széles, fekvő kép mutat a legjobban a levél tetején.")),
          fld("Főcím (nem kötelező)","title",{tid:"nl-title",max:120,ph:"pl. Itt a tél – és vele az új színek"}),
          h("div",null,h("span",{style:S.lab},"Levél szövege *"),tb("body","nl-body"),
            h("textarea",{style:{...S.inp,minHeight:Math.min(1400,Math.max(460,(String(f.body).split("\n").length+4)*25)),fontFamily:"inherit",fontSize:15,lineHeight:1.6,padding:"12px 14px",resize:"vertical"},value:f.body,onChange:ev=>setF({...f,body:ev.target.value}),"data-testid":"nl-body"}),
            h(NlProdPick,{field:"body",f,setF,tid:"nl-body"}),h(NlCouponPick,{field:"body",f,setF,tid:"nl-body"}),help),
          h("div",{style:{border:"1px solid #e5e7eb",borderRadius:10,padding:12,background:"#fafafa",display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))"}},
            h("strong",{style:{gridColumn:"1/-1",fontSize:13}},"Kiemelt gomb a levél végén (nem kötelező, a kattintást méri a statisztika)"),
            fld("Gomb felirata","ctaLabel",{max:60,ph:"pl. Megnézem a webshopban",tid:"nl-cta-label"}),
            fld("Gomb linkje","ctaUrl",{max:300,ph:"https://bagdikata.hu",tid:"nl-cta-url"}))),
        step==="design"&&(!dz?h("p",{style:S.sub},"Betöltés…"):h("div",{style:{display:"grid",gap:16},"data-testid":"nl-design"},
          h("p",{style:{...S.sub,margin:0}},"A megjelenés minden hírlevélre vonatkozik. A változást jobbra azonnal látod; a Mentés után lesz érvényes."),
          h("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))"}},Object.keys(presets).map(k=>{let p=presets[k],on=dz.preset===k;return h("button",{key:k,type:"button","data-testid":"nl-preset-"+k,onClick:()=>setDz(x=>({...x,...p,preset:k})),style:{textAlign:"left",border:on?"2px solid #111827":"1px solid #e5e7eb",borderRadius:10,padding:8,background:"#fff",cursor:"pointer"}},
            h("div",{style:{background:p.bg,borderRadius:6,padding:8}},h("div",{style:{background:p.card,borderRadius:Math.min(p.radius,8),padding:"8px 8px 10px",border:"1px solid "+p.line}},h("div",{style:{fontFamily:p.font==="serif"?"Georgia,serif":"Helvetica,Arial,sans-serif",fontSize:13,color:p.text}},"Aa"),h("div",{style:{height:4,background:p.line,borderRadius:2,margin:"6px 0"}}),h("div",{style:{display:"inline-block",background:p.accent,borderRadius:999,width:44,height:12}}))),
            h("div",{style:{fontSize:12.5,fontWeight:600,marginTop:6}},NLD_PRE[k]||k))})),
          h("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))"}},col("bg","Háttér"),col("card","Levél háttere"),col("text","Szöveg"),col("muted","Halvány szöveg"),col("accent","Kiemelő szín (gombok)"),col("btnText","Gomb felirata"),col("line","Keretvonalak"),col("noteBorder","„Fontos” doboz kerete"),col("noteBg","„Fontos” doboz háttere"),col("noteText","„Fontos” doboz szövege")),
          h("div",{style:{display:"flex",gap:16,flexWrap:"wrap",alignItems:"center"}},
            h("label",{style:{fontSize:13,display:"flex",gap:6,alignItems:"center"}},"Címek betűje:",h("select",{style:{...S.inp,width:"auto"},value:dz.font,onChange:ev=>setD("font",ev.target.value),"data-testid":"nl-d-font"},h("option",{value:"serif"},"Elegáns, talpas"),h("option",{value:"sans"},"Modern, talp nélküli"))),
            h("label",{style:{fontSize:13,display:"flex",gap:6,alignItems:"center"}},"Lekerekítés:",h("input",{type:"range",min:0,max:24,value:dz.radius,onChange:ev=>setD("radius",Number(ev.target.value))}),dz.radius+" px"),
            h("label",{style:{fontSize:13,display:"flex",gap:6,alignItems:"center"}},h("input",{type:"checkbox",checked:!!dz.logo,onChange:ev=>setDz(x=>({...x,logo:ev.target.checked}))}),"Logó a levél tetején")),
          h("div",{style:{border:"1px solid #e5e7eb",borderRadius:10,padding:12,background:"#fafafa",display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))"},"data-testid":"nl-d-name"},
            h("div",{style:{gridColumn:"1/-1"}},h("strong",{style:{fontSize:13}},"Megszólítás – {nev}"),h("div",{style:{...S.sub,margin:"2px 0 0"}},"A szövegben a {nev} helyére a feliratkozó neve kerül (a rendeléskor megadott név). Akinél nincs név, ott az alábbi szó jelenik meg.")),
            h("label",{style:{display:"block"}},h("span",{style:S.lab},"Név formája"),h("select",{style:S.inp,value:dz.nameMode||"given",onChange:ev=>{let v=ev.target.value;setDz(x=>({...x,nameMode:v}))},"data-testid":"nl-d-namemode"},h("option",{value:"given"},"Csak keresztnév (Kiss Anna → Anna)"),h("option",{value:"full"},"Teljes név (Kiss Anna)"))),
            h("label",{style:{display:"block"}},h("span",{style:S.lab},"Ha nincs név (magyar)"),h("input",{style:S.inp,maxLength:40,value:dz.nameFallback&&dz.nameFallback.hu||"",placeholder:"pl. Barátunk",onChange:ev=>{let v=ev.target.value;setDz(x=>({...x,nameFallback:{...(x.nameFallback||{}),hu:v}}))},"data-testid":"nl-d-fb-hu"})),
            h("label",{style:{display:"block"}},h("span",{style:S.lab},"Ha nincs név (angol)"),h("input",{style:S.inp,maxLength:40,value:dz.nameFallback&&dz.nameFallback.en||"",placeholder:"e.g. friend",onChange:ev=>{let v=ev.target.value;setDz(x=>({...x,nameFallback:{...(x.nameFallback||{}),en:v}}))},"data-testid":"nl-d-fb-en"}))),
          (()=>{let tx=(k,l,lbl,ph)=>h("label",{style:{display:"block"}},h("span",{style:S.lab},lbl),h("input",{style:S.inp,maxLength:40,value:dz[k]&&dz[k][l]||"",placeholder:ph,onChange:ev=>{let v=ev.target.value;setDz(x=>({...x,[k]:{...(x[k]||{}),[l]:v}}))},"data-testid":"nl-d-"+k+"-"+l}));
            return h("div",{style:{border:"1px solid #e5e7eb",borderRadius:10,padding:12,background:"#fafafa",display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))"}},
              h("div",{style:{gridColumn:"1/-1"}},h("strong",{style:{fontSize:13}},"Termékkártyák a levélben"),h("div",{style:{...S.sub,margin:"2px 0 0"}},"Ár és gomb nélkül: a kép és a név fölött egy kiemelt címke, alatta egy kedvcsináló link – a kattintás a termékoldalra visz (és a statisztika méri). Üresen hagyva az adott elem nem jelenik meg.")),
              tx("badge","hu","Címke (magyar)","pl. Egyedi darab"),tx("badge","en","Címke (angol)","e.g. One of a kind"),
              tx("teaser","hu","Kedvcsináló link (magyar)","pl. Nézd meg közelebbről →"),tx("teaser","en","Kedvcsináló link (angol)","e.g. Take a closer look →"),
              tx("soldBadge","hu","Címke elfogyott terméknél (magyar)","pl. Elfogyott"),tx("soldBadge","en","Címke elfogyott terméknél (angol)","e.g. Sold out"))})(),
          dzMsg&&h("p",{style:dzMsg.e?S.err:S.ok},dzMsg.t),
          h("div",{style:{display:"flex",gap:10,flexWrap:"wrap"}},
            h("button",{type:"button",style:{...S.btnD,opacity:dzDirty?1:.5},disabled:!dzDirty,"data-testid":"nl-d-save",onClick:()=>api("newsletter.php",{action:"design_save",design:dz}).then(j=>{setDz(j.design);setDzSaved(JSON.stringify(j.design));setDzMsg({t:"Megjelenés elmentve – minden hírlevél így megy ki."})}).catch(e=>setDzMsg({e:1,t:e.message}))},"Megjelenés mentése"),
            dzDirty&&h("button",{type:"button",style:S.btn,onClick:()=>setDz(JSON.parse(dzSaved))},"Elvetés")))),
        step==="en"&&h("div",{style:{display:"grid",gap:14}},
          h("label",{style:{display:"flex",gap:8,alignItems:"flex-start",fontSize:14}},h("input",{type:"checkbox",checked:en,"data-testid":"nl-en-toggle",onChange:ev=>{setEn(ev.target.checked);if(ev.target.checked&&!f.subjectEn.trim()&&!f.bodyEn.trim()&&shared())setTimeout(trNow,0)}}),h("span",null,"Angol változat is – az angolul feliratkozottak az angolt, a többiek a magyart kapják.",!en&&ne>0&&h("span",{style:{display:"block",color:"#92400e",fontSize:13,marginTop:4}},ne+" angol nyelvű feliratkozód van – angol változat nélkül ők is a magyar levelet kapják."))),
          en&&h("div",{style:{display:"grid",gap:14}},
            h("div",null,h("button",{type:"button",style:S.btn,onClick:trNow,disabled:!shared()||trBusy},trBusy?"Fordítás…":"Fordítás újra a magyarból"),h("span",{style:{...S.sub,marginLeft:8}},"Automatikus fordítás – érdemes átolvasni.")),
            fld("Subject (English) *","subjectEn",{tid:"nl-subject-en"}),
            fld("Preview text (English)","preheaderEn",{tid:"nl-preheader-en"}),
            fld("Headline (English)","titleEn",{tid:"nl-title-en",max:120}),
            h("div",null,h("span",{style:S.lab},"Message (English) *"),tb("bodyEn","nl-body-en"),h("textarea",{style:{...S.inp,minHeight:Math.min(1400,Math.max(460,(String(f.bodyEn).split("\n").length+4)*25)),fontFamily:"inherit",fontSize:15,lineHeight:1.6,padding:"12px 14px",resize:"vertical"},value:f.bodyEn,onChange:ev=>setF({...f,bodyEn:ev.target.value}),"data-testid":"nl-body-en"}),h(NlProdPick,{field:"bodyEn",f,setF,tid:"nl-body-en",en:true}),h(NlCouponPick,{field:"bodyEn",f,setF,tid:"nl-body-en",en:true})),
            fld("Button label (English)","ctaLabelEn",{max:60}))),
        step==="send"&&h("div",{style:{display:"grid",gap:14}},
          h("div",{style:{...S.grid}},[["Címzett összesen",cnt.confirmed],["ebből magyar",cnt.confirmed-ne],["ebből angol",ne]].map(([l,n])=>h("div",{key:l,style:S.kpi},h("div",{style:S.kpiN},NF.format(n)),h("div",{style:S.kpiL},l)))),
          !ready&&h("p",{style:S.warn},"A küldéshez kell tárgy és szöveg (a Tartalom fülön); ha gombot adsz meg, felirat és https:// link is."),
          h("div",{style:{display:"flex",flexWrap:"wrap",gap:10}},
            h("div",{style:{flexBasis:"100%",border:"1px solid #e5e7eb",borderRadius:10,padding:12,background:"#fafafa",display:"grid",gap:8},"data-testid":"nl-test-box"},
              h("label",null,h("span",{style:S.lab},"Tesztlevél címzettjei (legfeljebb 5, vesszővel vagy szóközzel elválasztva)"),h("input",{style:S.inp,value:tTo,onChange:ev=>setTTo(ev.target.value),placeholder:"üresen: az admin e-mail-címe","data-testid":"nl-test-to"})),
              tBad.length>0&&h("span",{style:{fontSize:12.5,color:"#b91c1c"}},"Hibás cím: "+tBad.join(", ")),
              tList.length>5&&h("span",{style:{fontSize:12.5,color:"#b45309"}},"Csak az első 5 címre megy ki."),
              h("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},
                h("button",{type:"button",style:S.btn,onClick:()=>test("hu",dz,tList.slice(0,5)),disabled:!shared()||!!run||!ready||tBad.length>0,"data-testid":"nl-test"},"Tesztlevél küldése"+(tList.length?" ("+Math.min(5,tList.length)+" cím)":"")),
                en&&h("button",{type:"button",style:S.btn,onClick:()=>test("en",dz,tList.slice(0,5)),disabled:!shared()||!!run||!ready||tBad.length>0,"data-testid":"nl-test-en"},"Teszt angolul")),
              h("span",{style:{fontSize:12,color:"#6b7280"}},"A teszt a jelenlegi (akár még nem mentett) megjelenéssel megy ki, „[TESZT]” jelöléssel a tárgyban; a statisztikába nem számít.")),
            h("button",{type:"button",style:{...S.btnD,opacity:(!shared()||run||!cnt.confirmed||!ready)?.5:1},onClick:send,disabled:!shared()||!!run||!cnt.confirmed||!ready,"data-testid":"nl-send"},"Kiküldés "+NF.format(cnt.confirmed)+" feliratkozónak"),
            run&&h("button",{type:"button",style:S.btn,onClick:()=>{stop.current=true}},"Szüneteltetés")),
          run&&data&&(()=>{let c=data.campaigns.find(x=>x.id===run.id);if(!c)return null;let done=c.sent+c.failed,pct=c.total?Math.round(done/c.total*100):0;return h("div",{role:"status"},h("div",{style:{fontSize:13,marginBottom:4}},"Küldés folyamatban: "+done+" / "+c.total+" – ne zárd be az oldalt."),h("div",{style:{height:8,background:"#e5e7eb",borderRadius:4}},h("div",{style:{height:8,borderRadius:4,width:pct+"%",background:"#4f46e5"}})))})(),
          h("p",{style:S.sub},"Előbb küldj tesztlevelet magadnak. A tárhelyek óránként korlátozhatják a kimenő levelek számát; ha a küldés megszakad, a Folytatás gomb onnan folytatja – senki nem kap kétszer levelet."),
          h("div",{style:{border:"1px solid #e5e7eb",borderRadius:10,padding:14,background:"#fafafa",display:"grid",gap:10},"data-testid":"nl-schedule"},
            h("strong",{style:{fontSize:14}},"Időzített kiküldés"+(editC&&editC.status==="scheduled"?" – jelenleg: "+fmtDate(editC.sendAt):"")),
            h("div",{style:{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"}},
              h("input",{type:"datetime-local",style:{...S.inp,width:"auto"},value:when,min:(()=>{let d=new Date(Date.now()+5*60000),p=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+"T"+p(d.getHours())+":"+p(d.getMinutes())})(),onChange:ev=>setWhen(ev.target.value),"data-testid":"nl-when"}),
              h("button",{type:"button",style:{...S.btnD,opacity:(!ready||!when||svBusy)?.5:1},disabled:!shared()||!ready||!when||svBusy,onClick:()=>saveCamp(true),"data-testid":"nl-schedule-btn"},editC&&editC.status==="scheduled"?"Időzítés frissítése":"Időzítés"),
              h("button",{type:"button",style:S.btn,disabled:!shared()||!ready||svBusy,onClick:()=>saveCamp(false),"data-testid":"nl-save-draft"},editC&&editC.status==="scheduled"?"Időzítés törlése (piszkozat marad)":"Mentés piszkozatként")),
            h("p",{style:{...S.sub,margin:0}},"A megadott idő után a szerver magától kiküldi a levelet minden akkor megerősített feliratkozónak (legfeljebb óránként 120 levelet, hogy a tárhely korlátja ne akassza meg). Pontos indításhoz a cPanel időzített feladata (cron) 10–15 percenként fusson.")),
          editId&&h("p",{style:{...S.sub,margin:0}},"Szerkesztés alatt: mentett "+(editC&&editC.status==="scheduled"?"időzített hírlevél":"piszkozat")+". ",h("button",{type:"button",style:{border:0,background:"none",color:"#1d4ed8",textDecoration:"underline",cursor:"pointer",padding:0,font:"inherit"},onClick:()=>setEditId(null)},"Leválasztás (új levélként kezelés)")),
          h("button",{type:"button",style:{...S.btn,justifySelf:"start"},onClick:()=>{if(window.confirm("Törlöd a piszkozatot, és üres levéllel kezdesz?")){setEditId(null);setWhen("");setF({subject:"",body:"",subjectEn:"",bodyEn:"",ctaLabel:"",ctaLabelEn:"",ctaUrl:"",title:"",titleEn:"",preheader:"",preheaderEn:"",hero:""});setEn(false);setStep("content")}}},"Új, üres levél"))),
      h("div",{style:{position:"sticky",top:12,flex:"2 1 380px",minWidth:0}},
        h("div",{style:{display:"flex",flexWrap:"wrap",gap:6,alignItems:"center",marginBottom:8}},
          h("strong",{style:{fontSize:14,marginRight:"auto"}},"Élő előnézet"),
          en&&h("button",{type:"button",style:pvLang==="hu"?S.btnD:S.btn,onClick:()=>setPvLang("hu")},"HU"),
          en&&h("button",{type:"button",style:pvLang==="en"?S.btnD:S.btn,onClick:()=>setPvLang("en")},"EN"),
          h("button",{type:"button",style:pvW===620?S.btnD:S.btn,onClick:()=>setPvW(620)},"Asztali"),
          h("button",{type:"button",style:pvW===375?S.btnD:S.btn,onClick:()=>setPvW(375)},"Mobil")),
        h("div",{style:{background:"#eef0f3",borderRadius:12,padding:12}},
          h("div",{style:{background:"#fff",borderRadius:8,padding:"8px 12px",marginBottom:8,maxWidth:pvW,marginLeft:"auto",marginRight:"auto",fontSize:13,lineHeight:1.4,border:"1px solid #e5e7eb"},"data-testid":"nl-inbox"},
            h("div",{style:{display:"flex",justifyContent:"space-between",gap:8}},h("strong",null,"Bagdi Kata"),h("span",{style:{color:"#9ca3af",fontSize:12}},pvBusy?"frissítés…":"most")),
            h("div",{style:{fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},"data-testid":"nl-preview-subject"},(lang==="en"?f.subjectEn:f.subject)||"(tárgy)"),
            h("div",{style:{color:"#6b7280",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},(lang==="en"?f.preheaderEn:f.preheader)||(String(lang==="en"?f.bodyEn:f.body).replace(/\[\[[^\]]+\]\]|##|\*\*|---/g,"").trim().slice(0,90))||"…")),
          pv?h("iframe",{title:"Hírlevél előnézet",sandbox:"",srcDoc:pv.html,"data-testid":"nl-preview-frame",style:{display:"block",width:"100%",maxWidth:pvW,height:680,margin:"0 auto",border:0,borderRadius:8,background:"#fff",opacity:pvBusy?.6:1,transition:"opacity .2s"}}):
            h("div",{style:{height:300,display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",color:"#6b7280",fontSize:14,padding:20}},pvErr?h("span",{style:{color:"#b91c1c"}},pvErr):"Írd be a tárgyat és a levél szövegét – itt azonnal megjelenik a levél."))),
      pk&&h(N.Suspense,{fallback:null},h(IgPicker,{exclude:[],onClose:()=>setPk(null),onPick:rs=>{let p=pk;setPk(null);if(!rs||!rs.length)return;if(p.hero){setF({...f,hero:rs[0]});return}let v=String(f[p.field]||""),el=document.querySelector('[data-testid="'+p.tid+'"]'),a=el&&typeof el.selectionStart==="number"?el.selectionStart:v.length;let pre=v.slice(0,a),post=v.slice(a);let t=(pre&&!pre.endsWith("\n")?"\n":"")+rs.map(r=>"[[kep:"+r+"]]").join("\n")+(post.startsWith("\n")?"":"\n");setF({...f,[p.field]:pre+t+post})}}))));
}

function NlTplCard(){
  let[t,setT]=N.useState(null),[def,setDef]=N.useState(null),[saved,setSaved]=N.useState(""),[lg,setLg]=N.useState("hu"),[kind,setKind]=N.useState("confirm");
  let[msg,setMsg]=N.useState(null),[busy,setBusy]=N.useState(false),[pv,setPv]=N.useState(null);
  N.useEffect(()=>{if(!shared())return;api("newsletter.php",{action:"tpl_get"}).then(j=>{setT(j.tpl);setDef(j.defaults);setSaved(JSON.stringify(j.tpl))}).catch(e=>setMsg({e:1,t:e.message}))},[]);
  if(!shared())return null;
  if(!t)return h("div",{style:S.card},h("div",{style:S.body},h("p",{style:S.sub},msg?msg.t:"Betöltés…")));
  let dirty=JSON.stringify(t)!==saved;
  let K={confirm:"Megerősítő levél",welcome:"Üdvözlő levél",unsub:"Leiratkozás visszaigazolása"};
  let KD={confirm:"Feliratkozáskor megy ki; a gomb automatikusan a megerősítő linkre mutat, alatta az adatkezelési sor automatikusan bekerül. Ha 3 napig nincs megerősítés, ugyanez a levél még egyszer kimegy.",welcome:"A feliratkozás megerősítése után megy ki (ha be van kapcsolva). A leiratkozási és adatkezelési link automatikusan bekerül.",unsub:"Leiratkozáskor megy ki (ha be van kapcsolva) – visszaigazolja, hogy több hírlevelet nem küldünk."};
  let setF=(path,val)=>setT(x=>{let y=JSON.parse(JSON.stringify(x)),o=y;for(let i=0;i<path.length-1;i++)o=o[path[i]];o[path[path.length-1]]=val;return y});
  let T=t[kind],D=def[kind];
  let run=(p,okMsg)=>{setBusy(true);setMsg(null);return p.then(j=>{setBusy(false);okMsg&&setMsg({t:okMsg});return j}).catch(e=>{setBusy(false);setMsg({e:1,t:e.message})})};
  let save=()=>run(api("newsletter.php",{action:"tpl_save",tpl:t}).then(j=>{setT(j.tpl);setSaved(JSON.stringify(j.tpl));return j}),"Elmentve. Az automatikus levelek mostantól ezzel a szöveggel mennek ki.");
  let preview=()=>run(api("newsletter.php",{action:"tpl_preview",tpl:t,kind,lang:lg}).then(j=>{setPv(j);return j}));
  let test=()=>run(api("newsletter.php",{action:"tpl_test",tpl:t,kind,lang:lg}),"A tesztlevél elment az admin e-mail-címre ("+(lg==="en"?"angol":"magyar")+" változat).");
  let reset=()=>{if(!window.confirm("Visszaállítod a(z) „"+K[kind]+"” "+(lg==="en"?"angol":"magyar")+" szövegét az alapértelmezettre? (A mentés gombbal lép életbe.)"))return;["subject","heading","body","button"].forEach(f=>setF([kind,f,lg],D[f][lg]));if(kind!=="confirm")setF([kind,"url"],D.url)};
  let tab=(on,lbl,click,tid)=>h("button",{type:"button",onClick:click,"data-testid":tid,style:{...S.btn,background:on?"#111827":"#fff",color:on?"#fff":"#111827",borderColor:on?"#111827":"#d1d5db"}},lbl);
  let fld=(lbl,f,max,area)=>h("label",{style:{display:"block"}},h("span",{style:S.lab},lbl),area?h("textarea",{style:{...S.inp,minHeight:150,fontFamily:"inherit"},value:T[f][lg],maxLength:max,onChange:ev=>setF([kind,f,lg],ev.target.value),"data-testid":"tpl-"+f}):h("input",{style:S.inp,value:T[f][lg],maxLength:max,onChange:ev=>setF([kind,f,lg],ev.target.value),"data-testid":"tpl-"+f}));
  return h("div",{style:S.card,"data-testid":"nl-tpl-card"},
    h("div",{style:S.head},h("h2",{style:S.h2},"Automatikus levelek, fejléc és lábléc"),h("p",{style:S.sub},"A feliratkozáskor, megerősítés után és leiratkozáskor kimenő levelek szövege, valamint a minden hírlevélben és automatikus levélben megjelenő közös fejléc és lábléc – magyarul és angolul (a feliratkozó nyelvén megy ki).")),
    h("div",{style:{...S.body,display:"grid",gap:14}},
      msg&&h("p",{style:msg.e?S.err:S.ok,role:msg.e?"alert":"status","data-testid":"tpl-msg"},msg.t),
      h("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}},h("span",{style:{fontSize:13,color:"#6b7280"}},"Nyelv:"),tab(lg==="hu","Magyar",()=>{setLg("hu");setPv(null)},"tpl-lang-hu"),tab(lg==="en","English",()=>{setLg("en");setPv(null)},"tpl-lang-en")),
      h("div",{style:{border:"1px solid #e5e7eb",borderRadius:10,padding:14,display:"grid",gap:10,background:"#fafafa"}},
        h("strong",{style:{fontSize:14}},"Közös fejléc és lábléc ("+(lg==="en"?"angol":"magyar")+")"),
        h("label",null,h("span",{style:S.lab},"Fejléc – egy sor a logó alatt (üresen csak a logó látszik)"),h("input",{style:S.inp,value:t.header[lg],maxLength:120,placeholder:lg==="en"?"e.g. Hand-knitted hats from Budapest":"pl. Kézzel kötött sapkák, egyedi darabok",onChange:ev=>setF(["header",lg],ev.target.value),"data-testid":"tpl-header"})),
        h("label",null,h("span",{style:S.lab},"Lábléc – szabad szöveg a levél alján (pl. cégadatok, elérhetőség, közösségi oldalak)"),h("textarea",{style:{...S.inp,minHeight:70,fontFamily:"inherit"},value:t.footer[lg],maxLength:600,onChange:ev=>setF(["footer",lg],ev.target.value),"data-testid":"tpl-footer"})),
        h("p",{style:{...S.sub,margin:0}},"A leiratkozási link, az adatkezelési tájékoztató és a webshop elérhetősége ezen felül mindig automatikusan bekerül a láblécbe.")),
      h("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},Object.keys(K).map(k=>h("span",{key:k},tab(kind===k,K[k]+(k!=="confirm"?(t[k].enabled?" · be":" · ki"):""),()=>{setKind(k);setPv(null)},"tpl-kind-"+k)))),
      h("p",{style:{...S.sub,margin:0}},KD[kind]),
      kind!=="confirm"&&h("label",{style:{display:"flex",gap:8,alignItems:"center",fontSize:14,fontWeight:500}},h("input",{type:"checkbox",checked:!!T.enabled,onChange:ev=>setF([kind,"enabled"],ev.target.checked),"data-testid":"tpl-enabled",style:{width:18,height:18}}),"Küldés bekapcsolva"),
      fld("Tárgy","subject",150),fld("Címsor a levélben","heading",120),fld("Szöveg","body",3000,true),
      h("div",{style:{display:"grid",gap:12,gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))"}},fld("Gomb felirata"+(kind==="confirm"?"":" (üresen nincs gomb)"),"button",60),
        kind!=="confirm"&&h("label",null,h("span",{style:S.lab},"Gomb linkje (https://…)"),h("input",{style:S.inp,value:T.url,placeholder:"https://bagdikata.hu",onChange:ev=>setF([kind,"url"],ev.target.value),"data-testid":"tpl-url"}))),
      h("p",{style:{...S.sub,margin:0}},"Helyettesítők a tárgyban, címsorban és szövegben: {nev} – a feliratkozó neve (ha nem adta meg: „Érdeklődő” / „Subscriber”), {email} – az e-mail-címe."),
      h("div",{style:{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"}},
        h("button",{type:"button",style:{...S.btnD,opacity:busy||!dirty?.5:1},disabled:busy||!dirty,onClick:save,"data-testid":"tpl-save"},"Mentés"),
        h("button",{type:"button",style:S.btn,disabled:busy,onClick:preview,"data-testid":"tpl-preview"},"Előnézet"),
        h("button",{type:"button",style:S.btn,disabled:busy,onClick:test,"data-testid":"tpl-test"},"Tesztlevél magamnak"),
        h("button",{type:"button",style:S.btn,disabled:busy,onClick:reset},"Alapértelmezett szöveg"),
        dirty&&h("span",{style:{fontSize:13,color:"#92400e"}},"Nem mentett módosítás")),
      pv&&h("div",null,h("p",{style:{fontSize:13,margin:"0 0 6px"}},h("strong",null,"Tárgy: "),pv.subject),h("iframe",{title:"Előnézet",sandbox:"",srcDoc:pv.html,"data-testid":"tpl-frame",style:{width:"100%",maxWidth:640,height:620,border:"1px solid #e5e7eb",borderRadius:8,background:"#fff"}}))));
}


function LanguagePage(){
  let{settings,save}=useSettings();
  let eur=settings.currency?.eurEnabled!==false;
  let[st,setSt]=N.useState(null),[key,setKey]=N.useState(""),[msg,setMsg]=N.useState(null),[busy,setBusy]=N.useState(false);
  let load=()=>{if(!shared())return;api("translate.php",{action:"status"}).then(setSt).catch(e=>setMsg({e:1,t:e.message}))};
  N.useEffect(load,[]);
  let run=(body,okText)=>{setBusy(true);setMsg(null);return api("translate.php",body).then(j=>{setBusy(false);if(j.configured!==undefined)setSt(j);setMsg({t:okText(j)});return j}).catch(e=>{setBusy(false);setMsg({e:1,t:e.message});load()})};
  return h("div",{style:{maxWidth:820}},
    h(PageHeader,{title:"Nyelv és pénznem",description:"Az euró-árak megjelenítése és az angol szövegek automatikus fordítása."}),
    h(Card,{title:"Euró (€) ár megjelenítése",description:"Kikapcsolva a webshop csak forintban mutatja az árakat: eltűnik a Ft/€ váltó és az árfolyam sor, az angol oldal is forintban számol."},
      h("label",{style:{display:"flex",gap:10,alignItems:"center",fontSize:15}},
        h("input",{type:"checkbox",checked:eur,onChange:ev=>save({...settings,currency:{eurEnabled:ev.target.checked}}),"data-testid":"eur-toggle"}),
        eur?"Az árak euróban is megjeleníthetők (Ft/€ váltó látszik)":"Csak forint – az euró ki van kapcsolva"),
      !eur&&h("p",{style:{...S.sub,marginTop:10}},"A Barion fizetésnél ilyenkor csak a forint-fizetés használható.")),
    h(Card,{title:"Automatikus angol fordítás (Google Fordító)",description:"Termékek (név, leírás), Kezdőlap és tartalom, Jogi szövegek és Hírlevél. Mentéskor a megváltozott magyar szöveg angolját a Google Fordító elkészíti, a korábbi angol szöveg helyére lép."},
      !shared()&&h(NeedShared,null),
      h("div",{style:S.info},"Szabály: ha egy magyar szöveget módosítasz, az angol párja újrafordítódik. Ha ugyanabban a mentésben te magad is átírtad az angolt, azt nem bántja. Ha az angol mező üres, kitölti. Az angol szöveget később bármikor kézzel is javíthatod – ez addig marad, amíg a magyar nem változik újra."),
      st&&h("div",{style:{display:"grid",gap:8,marginBottom:14,fontSize:14}},
        h("div",null,"Állapot: ",st.configured?h(Badge,{tone:"green"},"API kulcs megadva (…"+st.keyTail+")"):h(Badge,{tone:"amber"},"nincs API kulcs – a fordítás nem működik")),
        h("div",null,"Ebben a hónapban lefordított karakter: ",h("b",null,NF.format(st.monthChars||0)),"  ·  összesen: ",NF.format(st.totalChars||0)),
        st.lastError&&h("div",{style:S.err},"Utolsó hiba: "+st.lastError)),
      msg&&h("div",{style:msg.e?S.err:S.ok},msg.t),
      h("label",null,h("span",{style:S.lab},"Google Cloud Translation API kulcs"),
        h("input",{style:S.inp,type:"password",autoComplete:"off",value:key,placeholder:st&&st.configured?"(új kulcs beírásával cserélhető)":"AIza…",onChange:ev=>setKey(ev.target.value),"data-testid":"tr-key"})),
      h("div",{style:{display:"flex",flexWrap:"wrap",gap:10,marginTop:12}},
        h("button",{type:"button",style:S.btnD,disabled:!shared()||busy||!key.trim(),onClick:()=>run({action:"setkey",key:key.trim()},()=>"A kulcs elmentve.").then(()=>setKey("")),"data-testid":"tr-save"},"Kulcs mentése"),
        h("button",{type:"button",style:S.btn,disabled:!shared()||busy||!(st&&st.configured),onClick:()=>run({action:"test"},j=>"Működik. Próbafordítás: „Kézzel kötött sapka” → „"+j.text+"”"),"data-testid":"tr-test"},"Kapcsolat próbája"),
        h("button",{type:"button",style:S.btnR,disabled:!shared()||busy||!(st&&st.configured),onClick:()=>{if(window.confirm("Törlöd a mentett API kulcsot? Utána az automatikus fordítás leáll."))run({action:"setkey",key:""},()=>"A kulcs törölve.")}},"Kulcs törlése")),
      h("p",{style:{...S.sub,marginTop:14,lineHeight:1.6}},"A kulcsot a Google Cloud Console-ban kell létrehozni (Cloud Translation API engedélyezése, majd API kulcs). A kulcs csak a szerveren tárolódik, a böngészőbe nem kerül ki. A díj karakterenként számolódik (havi 500 000 karakterig általában ingyenes), az azonos szövegeket a rendszer nem fordítja le újra."))
  );
}


function NewsAdminPage(){
  let{content,save}=useContent();
  let init=()=>JSON.parse(JSON.stringify(content.news||{enabled:false,title:{hu:"Friss hírek és akciók",en:"News & offers"},items:[]}));
  let[d,setD]=N.useState(init),[msg,setMsg]=N.useState(null);
  let dirty=JSON.stringify(d)!==JSON.stringify(content.news||{enabled:false,title:{hu:"Friss hírek és akciók",en:"News & offers"},items:[]});
  let setItem=(i,k,v)=>setD(x=>({...x,items:x.items.map((it,j)=>j===i?{...it,[k]:v}:it)}));
  let setPair=(i,k,l,v)=>setD(x=>({...x,items:x.items.map((it,j)=>j===i?{...it,[k]:{...it[k],[l]:v}}:it)}));
  let add=kind=>setD(x=>({...x,items:[{id:"n"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),kind,date:new Date().toISOString().slice(0,10),until:"",title:{hu:"",en:""},text:{hu:"",en:""},link:""},...x.items]}));
  let del=i=>{if(window.confirm("Törlöd ezt a bejegyzést?"))setD(x=>({...x,items:x.items.filter((_,j)=>j!==i)}))};
  let doSave=()=>{let n={...d,items:d.items.filter(it=>(it.title.hu||"").trim()||(it.text.hu||"").trim())};setD(n);save({...content,news:n});setMsg(shared()?"Mentve – az angol szöveg automatikusan frissül.":"Mentve.");window.setTimeout(()=>setMsg(null),4000)};
  let two={display:"grid",gap:12,gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))"};
  return h("div",{style:{maxWidth:900,paddingBottom:90}},
    h(PageHeader,{title:"Friss hírek és akciók",description:"Külön „Hírek” oldal (#/hirek). A felső menüben a „Hírek” pont csak akkor jelenik meg, ha be van kapcsolva és van aktív (le nem járt) bejegyzés."}),
    h(Card,{title:"Megjelenítés"},
      h("label",{style:{display:"flex",gap:10,alignItems:"center",fontSize:15}},h("input",{type:"checkbox",checked:!!d.enabled,onChange:ev=>setD({...d,enabled:ev.target.checked}),"data-testid":"news-toggle"}),d.enabled?"Bekapcsolva – a Hírek oldal és a menüpont látszik (ha van aktív bejegyzés)":"Kikapcsolva – a Hírek menüpont nem látszik"),
      h("div",{style:{...two,marginTop:14}},
        h("label",null,h("span",{style:S.lab},"Szekció címe (magyar)"),h("input",{style:S.inp,value:d.title.hu,maxLength:80,onChange:ev=>setD({...d,title:{...d.title,hu:ev.target.value}})})),
        h("label",null,h("span",{style:S.lab},"Title (English)"),h("input",{style:S.inp,value:d.title.en,maxLength:80,onChange:ev=>setD({...d,title:{...d.title,en:ev.target.value}})})))),
    h(Card,{title:"Bejegyzések ("+d.items.length+")",description:"A legújabb dátumú jelenik meg elöl. A lejárat napja után a bejegyzés magától eltűnik."},
      h("div",{style:{display:"flex",gap:10,marginBottom:14,flexWrap:"wrap"}},
        h("button",{type:"button",style:S.btnD,onClick:()=>add("sale"),"data-testid":"news-add-sale"},"+ Új akció"),
        h("button",{type:"button",style:S.btn,onClick:()=>add("news"),"data-testid":"news-add-news"},"+ Új hír")),
      !d.items.length&&h("p",{style:S.sub},"Még nincs bejegyzés."),
      d.items.map((it,i)=>h("div",{key:it.id,style:{border:"1px solid #e5e7eb",borderRadius:10,padding:14,marginBottom:12,background:"#fafafa"},"data-testid":"news-item"},
        h("div",{style:{...two,gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",marginBottom:10}},
          h("label",null,h("span",{style:S.lab},"Típus"),h("select",{style:S.inp,value:it.kind,onChange:ev=>setItem(i,"kind",ev.target.value)},h("option",{value:"sale"},"Akció"),h("option",{value:"news"},"Hír"))),
          h("label",null,h("span",{style:S.lab},"Dátum"),h("input",{style:S.inp,type:"date",value:it.date||"",onChange:ev=>setItem(i,"date",ev.target.value)})),
          h("label",null,h("span",{style:S.lab},"Lejár (nem kötelező)"),h("input",{style:S.inp,type:"date",value:it.until||"",onChange:ev=>setItem(i,"until",ev.target.value)}))),
        h("div",{style:two},
          h("label",null,h("span",{style:S.lab},"Cím (magyar)"),h("input",{style:S.inp,value:it.title.hu,maxLength:120,onChange:ev=>setPair(i,"title","hu",ev.target.value),"data-testid":"news-title-hu"})),
          h("label",null,h("span",{style:S.lab},"Title (English)"),h("input",{style:S.inp,value:it.title.en,maxLength:120,onChange:ev=>setPair(i,"title","en",ev.target.value)}))),
        h("div",{style:{...two,marginTop:10}},
          h("label",null,h("span",{style:S.lab},"Szöveg (magyar)"),h("textarea",{style:{...S.inp,minHeight:80,fontFamily:"inherit"},value:it.text.hu,maxLength:600,onChange:ev=>setPair(i,"text","hu",ev.target.value)})),
          h("label",null,h("span",{style:S.lab},"Text (English)"),h("textarea",{style:{...S.inp,minHeight:80,fontFamily:"inherit"},value:it.text.en,maxLength:600,onChange:ev=>setPair(i,"text","en",ev.target.value)}))),
        h("div",{style:{display:"flex",gap:12,alignItems:"end",marginTop:10,flexWrap:"wrap"}},
          h("label",{style:{flex:1,minWidth:220}},h("span",{style:S.lab},"Link (nem kötelező; https://… vagy #/termek/…)"),h("input",{style:S.inp,value:it.link||"",maxLength:300,onChange:ev=>setItem(i,"link",ev.target.value)})),
          h("button",{type:"button",style:S.btn,onClick:()=>{location.hash="#/admin/instagram?hir="+encodeURIComponent(it.id)},"data-testid":"news-ig",title:"A mentett bejegyzésből Instagram-poszt készítése"},"Instagram-poszt"),
          h("button",{type:"button",style:S.btnR,onClick:()=>del(i)},"Törlés"))))),
    msg&&h("div",{style:S.ok,role:"status"},msg),
    dirty&&h("div",{style:{position:"fixed",left:0,right:0,bottom:0,background:"#fff",borderTop:"1px solid #e5e7eb",padding:"12px 24px",display:"flex",justifyContent:"flex-end",gap:10,zIndex:20}},
      h("button",{type:"button",style:S.btn,onClick:()=>setD(init())},"Elvetés"),
      h("button",{type:"button",style:S.btnD,onClick:doSave,"data-testid":"news-save"},"Mentés")),
    !dirty&&h("div",{style:{marginTop:8}},h("button",{type:"button",style:S.btnD,onClick:doSave,"data-testid":"news-save2"},"Mentés")));
}


function EventsAdminPage(){
  let{content,save}=useContent();
  let def={enabled:false,title:{hu:"Események",en:"Events"},items:[]};
  let init=()=>JSON.parse(JSON.stringify(content.events||def));
  let[d,setD]=N.useState(init),[msg,setMsg]=N.useState(null);
  let dirty=JSON.stringify(d)!==JSON.stringify(content.events||def);
  let setItem=(i,k,v)=>setD(x=>({...x,items:x.items.map((it,j)=>j===i?{...it,[k]:v}:it)}));
  let setPair=(i,k,l,v)=>setD(x=>({...x,items:x.items.map((it,j)=>j===i?{...it,[k]:{...it[k],[l]:v}}:it)}));
  let add=()=>setD(x=>({...x,items:[...x.items,{id:"e"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),date:new Date().toISOString().slice(0,10),endDate:"",time:"",place:"",title:{hu:"",en:""},text:{hu:"",en:""},link:""}]}));
  let del=i=>{if(window.confirm("Törlöd ezt az eseményt?"))setD(x=>({...x,items:x.items.filter((_,j)=>j!==i)}))};
  let doSave=()=>{let bad=d.items.find(it=>it.link&&!/^https?:\/\//.test(it.link.trim()));if(bad){setMsg({e:1,t:"Az esemény linkje https://-sel kezdődjön."});return}
    let n={...d,items:d.items.filter(it=>(it.title.hu||"").trim()||(it.text.hu||"").trim()).map(it=>({...it,link:(it.link||"").trim()}))};setD(n);save({...content,events:n});setMsg({t:shared()?"Mentve – az angol szöveg automatikusan frissül.":"Mentve."});window.setTimeout(()=>setMsg(null),4000)};
  let two={display:"grid",gap:12,gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))"};
  let fb=content.social&&content.social.facebookUrl;
  return h("div",{style:{maxWidth:900,paddingBottom:90}},
    h(PageHeader,{title:"Események",description:"Facebook-események megjelenítése a nyitóoldalon, a termékek alatt."}),
    h(Card,{title:"Megjelenítés"},
      h("label",{style:{display:"flex",gap:10,alignItems:"center",fontSize:15}},h("input",{type:"checkbox",checked:!!d.enabled,onChange:ev=>setD({...d,enabled:ev.target.checked}),"data-testid":"events-toggle"}),d.enabled?"Bekapcsolva – az Események blokk látszik a webshopban (ha van közelgő esemény)":"Kikapcsolva – a blokk nem látszik"),
      h("div",{style:{...two,marginTop:14}},
        h("label",null,h("span",{style:S.lab},"Blokk címe (magyar)"),h("input",{style:S.inp,value:d.title.hu,maxLength:80,onChange:ev=>setD({...d,title:{...d.title,hu:ev.target.value}})})),
        h("label",null,h("span",{style:S.lab},"Title (English)"),h("input",{style:S.inp,value:d.title.en,maxLength:80,onChange:ev=>setD({...d,title:{...d.title,en:ev.target.value}})})))),
    h("div",{style:S.info},"Facebook nem engedi automatikusan lehúzni az eseményeket (ehhez külön Meta-alkalmazás és jóváhagyás kellene), ezért az eseményt itt kell felvenni, a Facebook-esemény linkjével. A webshopban a kártyán „Facebook esemény megnyitása” gomb vezet az eseményre."+(fb?" Facebook-oldalad: "+fb:"")),
    h(Card,{title:"Események ("+d.items.length+")",description:"Időrendben jelennek meg. Az esemény napja (vagy a vége dátum) után magától eltűnik."},
      h("div",{style:{marginBottom:14}},h("button",{type:"button",style:S.btnD,onClick:add,"data-testid":"events-add"},"+ Új esemény")),
      !d.items.length&&h("p",{style:S.sub},"Még nincs esemény."),
      d.items.map((it,i)=>h("div",{key:it.id,style:{border:"1px solid #e5e7eb",borderRadius:10,padding:14,marginBottom:12,background:"#fafafa"},"data-testid":"event-item"},
        h("div",{style:{...two,gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",marginBottom:10}},
          h("label",null,h("span",{style:S.lab},"Kezdő nap"),h("input",{style:S.inp,type:"date",value:it.date||"",onChange:ev=>setItem(i,"date",ev.target.value)})),
          h("label",null,h("span",{style:S.lab},"Utolsó nap (nem kötelező)"),h("input",{style:S.inp,type:"date",value:it.endDate||"",onChange:ev=>setItem(i,"endDate",ev.target.value)})),
          h("label",null,h("span",{style:S.lab},"Időpont (pl. 10:00–16:00)"),h("input",{style:S.inp,value:it.time||"",maxLength:40,onChange:ev=>setItem(i,"time",ev.target.value)})),
          h("label",null,h("span",{style:S.lab},"Helyszín"),h("input",{style:S.inp,value:it.place||"",maxLength:120,onChange:ev=>setItem(i,"place",ev.target.value)}))),
        h("div",{style:two},
          h("label",null,h("span",{style:S.lab},"Cím (magyar)"),h("input",{style:S.inp,value:it.title.hu,maxLength:120,onChange:ev=>setPair(i,"title","hu",ev.target.value),"data-testid":"event-title-hu"})),
          h("label",null,h("span",{style:S.lab},"Title (English)"),h("input",{style:S.inp,value:it.title.en,maxLength:120,onChange:ev=>setPair(i,"title","en",ev.target.value)}))),
        h("div",{style:{...two,marginTop:10}},
          h("label",null,h("span",{style:S.lab},"Leírás (magyar)"),h("textarea",{style:{...S.inp,minHeight:70,fontFamily:"inherit"},value:it.text.hu,maxLength:600,onChange:ev=>setPair(i,"text","hu",ev.target.value)})),
          h("label",null,h("span",{style:S.lab},"Description (English)"),h("textarea",{style:{...S.inp,minHeight:70,fontFamily:"inherit"},value:it.text.en,maxLength:600,onChange:ev=>setPair(i,"text","en",ev.target.value)}))),
        h("div",{style:{display:"flex",gap:12,alignItems:"end",marginTop:10,flexWrap:"wrap"}},
          h("label",{style:{flex:1,minWidth:220}},h("span",{style:S.lab},"Facebook-esemény linkje (https://www.facebook.com/events/…)"),h("input",{style:S.inp,value:it.link||"",maxLength:300,onChange:ev=>setItem(i,"link",ev.target.value),"data-testid":"event-link"})),
          h("button",{type:"button",style:S.btnR,onClick:()=>del(i)},"Törlés"))))),
    msg&&h("div",{style:msg.e?S.err||S.ok:S.ok,role:"status"},msg.t),
    dirty&&h("div",{style:{position:"fixed",left:0,right:0,bottom:0,background:"#fff",borderTop:"1px solid #e5e7eb",padding:"12px 24px",display:"flex",justifyContent:"flex-end",gap:10,zIndex:20}},
      h("button",{type:"button",style:S.btn,onClick:()=>setD(init())},"Elvetés"),
      h("button",{type:"button",style:S.btnD,onClick:doSave,"data-testid":"events-save"},"Mentés")),
    !dirty&&h("div",{style:{marginTop:8}},h("button",{type:"button",style:S.btnD,onClick:doSave,"data-testid":"events-save2"},"Mentés")));
}

function UpdateHistory(){
  let list=Array.isArray(window.__BK_CHANGELOG)?window.__BK_CHANGELOG:[];
  return h("div",{"data-testid":"updates-tab"},
    h("div",{style:S.info},"Jelenlegi verzió: ",h("b",null,"v"+(window.__BKV||"–")),". A verziószám a legfelső bejegyzésből jön, ez látszik az oldal alján és az adminban is. Így ellenőrizheted, mi ment ki élesbe."),
    h("section",{style:S.card},h("div",{style:{overflowX:"auto"}},h("table",{style:{width:"100%",borderCollapse:"collapse"}},
      h("thead",null,h("tr",null,h("th",{style:S.th},"Dátum"),h("th",{style:S.th},"Mi módosult"),h("th",{style:S.th},"Verzió"))),
      h("tbody",null,list.map((x,i)=>h("tr",{key:x.v},
        h("td",{style:{...S.td,whiteSpace:"nowrap",verticalAlign:"top"}},x.d),
        h("td",{style:S.td},h("ul",{style:{margin:0,paddingLeft:18}},x.c.map((c,j)=>h("li",{key:j},c)))),
        h("td",{style:{...S.td,verticalAlign:"top",whiteSpace:"nowrap"}},h(Badge,{tone:i===0?"green":"gray"},"v"+x.v+(i===0?" (jelenlegi)":""))))))))));
}
function HistoryTabs({Audit}){
  let[tab,setTab]=N.useState(()=>{try{return sessionStorage.getItem("bk_histtab")||"admin"}catch{return"admin"}});
  let pick=t=>{setTab(t);try{sessionStorage.setItem("bk_histtab",t)}catch{}};
  let tb=(id,label)=>h("button",{type:"button",role:"tab","aria-selected":tab===id,onClick:()=>pick(id),"data-testid":"tab-"+id,style:{border:"none",background:"none",padding:"10px 16px",fontSize:14,fontWeight:600,cursor:"pointer",color:tab===id?"#111827":"#6b7280",borderBottom:tab===id?"2px solid #4f46e5":"2px solid transparent",marginBottom:-1}},label);
  return h("div",null,
    h("div",{role:"tablist",style:{display:"flex",gap:4,borderBottom:"1px solid #e5e7eb",marginBottom:20}},tb("admin","Admin előzmények"),tb("updates","Frissítési előzmények")),
    tab==="admin"?h(Audit,null):h(UpdateHistory,null));
}


var SEC_LABELS={traffic:"Forgalom",topProducts:"Legjobb termékek",orders:"Rendelések",lowStock:"Alacsony készlet"};
function DailyReports(){
  let{settings,save}=useSettings();
  let legacy=settings.notifications.dailyReport;
  let stored=settings.notifications.dailyReports;
  let list=Array.isArray(stored)?stored:(legacy&&legacy.enabled?(legacy.recipients||[]).map((e,i)=>({id:"legacy"+i,email:e,enabled:true,time:legacy.time||"07:00",sections:{...legacy.sections},createdAt:""})):[]);
  let[nw,setNw]=N.useState({email:"",time:"07:00",sections:{traffic:true,topProducts:true,orders:true,lowStock:true}});
  let[msg,setMsg]=N.useState(null),[st,setSt]=N.useState({}),[busy,setBusy]=N.useState("");
  let loadSt=()=>{if(!shared())return;api("reports.php",{action:"status"}).then(j=>setSt(j.last||{})).catch(()=>{})};
  N.useEffect(loadSt,[Array.isArray(stored)?stored.length:-1]);
  let commit=(next,text)=>{save({...settings,notifications:{...settings.notifications,dailyReports:next}});if(text)setMsg({t:text});window.setTimeout(()=>setMsg(null),5000)};
  let add=()=>{let e=nw.email.trim().toLowerCase();if(!/^\S+@\S+\.\S+$/.test(e))return setMsg({e:1,t:"Adj meg érvényes e-mail-címet."});
    if(list.some(r=>r.email===e&&r.time===nw.time))return setMsg({e:1,t:"Erre a címre már van azonos időpontú jelentés."});
    if(list.length>=20)return setMsg({e:1,t:"Legfeljebb 20 jelentés állítható be."});
    if(!Object.values(nw.sections).some(Boolean))return setMsg({e:1,t:"Jelölj ki legalább egy tartalmi részt."});
    commit([...list,{id:"r"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),email:e,enabled:true,time:nw.time,sections:{...nw.sections},createdAt:new Date().toISOString()}],"Jelentés létrehozva: "+e+", minden nap "+nw.time+"-kor.");
    setNw({...nw,email:""})};
  let del=r=>{if(window.confirm("Törlöd ezt a napi jelentést?\n"+r.email+" – "+r.time))commit(list.filter(x=>x.id!==r.id),"Jelentés törölve: "+r.email)};
  let toggle=r=>commit(list.map(x=>x.id===r.id?{...x,enabled:!x.enabled}:x),(r.enabled?"Szüneteltetve: ":"Bekapcsolva: ")+r.email);
  let sendTest=r=>{setBusy(r.id);setMsg(null);api("reports.php",{action:"send",id:r.id}).then(j=>{setBusy("");setMsg({t:"Teszt jelentés elküldve: "+j.to});loadSt()}).catch(e=>{setBusy("");setMsg({e:1,t:e.message})})};
  let fmtLast=l=>l&&l.sentAt?(l.ok?"Utoljára elküldve: ":"Sikertelen küldés: ")+fmtDate(l.sentAt):"Még nem ment ki";
  return h("section",{style:S.card,"data-testid":"daily-reports"},
    h("header",{style:S.head},h("h2",{style:S.h2},"Napi jelentések e-mailben"),h("p",{style:S.sub},"Minden reggel összefoglaló az előző napról. Több jelentés is beállítható, akár több, egymástól független e-mail-címre, eltérő időponttal és tartalommal.")),
    h("div",{style:S.body},
      msg&&h("div",{style:msg.e?S.err:S.ok,role:"status"},msg.t),
      !list.length&&h("p",{style:S.sub},"Még nincs beállított napi jelentés."),
      list.map(r=>h("div",{key:r.id,"data-testid":"report-row",style:{border:"1px solid #e5e7eb",borderRadius:10,padding:"12px 14px",marginBottom:10,background:r.enabled?"#fff":"#f9fafb",display:"flex",flexWrap:"wrap",gap:12,alignItems:"center"}},
        h("div",{style:{flex:1,minWidth:240}},
          h("div",{style:{fontWeight:600,fontSize:15,wordBreak:"break-all"}},r.email," ",h(Badge,{tone:r.enabled?"green":"gray"},r.enabled?"aktív":"szünetel")),
          h("div",{style:{fontSize:13,color:"#4b5563",marginTop:3}},"Minden nap "+r.time+"-kor · "+Object.keys(SEC_LABELS).filter(k=>r.sections[k]).map(k=>SEC_LABELS[k]).join(", ")),
          h("div",{style:{fontSize:12,color:"#6b7280",marginTop:2}},fmtLast(st[r.id])+(r.createdAt?" · létrehozva: "+fmtDate(r.createdAt):""))),
        h("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},
          h("button",{type:"button",style:S.btn,disabled:!shared()||busy===r.id||!Array.isArray(stored),onClick:()=>sendTest(r),title:Array.isArray(stored)?"":"Előbb hozz létre vagy módosíts egy jelentést, hogy a lista elmentődjön"},busy===r.id?"Küldés…":"Teszt küldése"),
          h("button",{type:"button",style:S.btn,onClick:()=>toggle(r)},r.enabled?"Szüneteltet":"Bekapcsol"),
          h("button",{type:"button",style:S.btnR,onClick:()=>del(r),"data-testid":"report-del"},"Törlés")))),
      h("div",{style:{borderTop:"1px solid #e5e7eb",marginTop:16,paddingTop:16}},
        h("div",{style:{fontWeight:600,marginBottom:10}},"Új jelentés létrehozása"),
        h("div",{style:{display:"grid",gap:12,gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))"}},
          h("label",null,h("span",{style:S.lab},"E-mail-cím"),h("input",{style:S.inp,type:"email",value:nw.email,placeholder:"pelda@email.hu",onChange:ev=>setNw({...nw,email:ev.target.value}),"data-testid":"report-email"})),
          h("label",null,h("span",{style:S.lab},"Küldés ideje (naponta)"),h("input",{style:S.inp,type:"time",value:nw.time,onChange:ev=>setNw({...nw,time:ev.target.value||"07:00"})}))),
        h("div",{style:{display:"flex",flexWrap:"wrap",gap:16,margin:"12px 0"}},Object.keys(SEC_LABELS).map(k=>h("label",{key:k,style:{display:"flex",gap:6,alignItems:"center",fontSize:14}},h("input",{type:"checkbox",checked:!!nw.sections[k],onChange:ev=>setNw({...nw,sections:{...nw.sections,[k]:ev.target.checked}})}),SEC_LABELS[k]))),
        h("button",{type:"button",style:S.btnD,onClick:add,"data-testid":"report-add"},"Jelentés létrehozása")),
      !shared()&&h("div",{style:{...S.warn,marginTop:14}},"A tényleges kiküldéshez az éles, szerveres működés és a cPanel időzített feladata (cron) szükséges.")));
}

function ProductTexts(){
  let{content,save}=useContent();
  let DEF={
    notice:{title:{hu:"Minden darab egyedi",en:"Every piece is unique"},text:{hu:"Termékeink melanzs, azaz többféle színű szálból kevert fonalból készülnek. A szálak keveredése és az adott fonaltétel aktuális színösszetétele miatt a megvásárolt termék mintázata és árnyalata részben eltérhet a képen láthatótól.",en:"Our products are knitted from melange yarn, blended from fibres of several colours. Because of how the fibres mix and the current colour make-up of each yarn batch, the item you receive may differ somewhat in pattern and shade from the one shown in the pictures."},short:{hu:"A kevert szálú fonal miatt a termékek mintázata és árnyalata részben eltérhet a képeken láthatótól.",en:"Because of the blended yarn, pattern and shade may differ somewhat from the pictures."}},
    details:{title:{hu:"Részletek",en:"Details"},items:{hu:"Kötött, bordás minta, visszahajtható szél\nUnisex, egy méret – jól nyúlik\nKímélő kézi mosás, fektetve szárítva",en:"Ribbed knit with a fold-over brim\nUnisex, one size – nicely stretchy\nGentle hand wash, dry flat"}},
    soldout:{title:{hu:"Ez a darab jelenleg elfogyott",en:"This piece is currently sold out"},text:{hu:"Minden sapkánk kézzel készül, ezért ebből a darabból most nincs készleten.\nÍrj nekünk, vagy iratkozz fel a hírlevélre, és szólunk, amint újra elérhető – vagy készítünk neked egy hasonlót.",en:"Every piece is handmade, so this one is out of stock right now.\nWrite to us or subscribe to our newsletter and we will let you know when it is back – or we can make you a similar one."},button:{hu:"Írj nekünk",en:"Contact us"}}
  };
  let pair=()=>({hu:"",en:""});
  let fill=(k,o)=>{Object.keys(DEF[k]).forEach(f=>{let v={...pair(),...(o[f]||{})};["hu","en"].forEach(lg=>{if(!String(v[lg]||"").trim())v[lg]=DEF[k][f][lg]});o[f]=v});return o};
  let init=()=>({
    notice:fill("notice",{show:true,title:pair(),text:pair(),short:pair(),...(content.notice||{})}),
    details:fill("details",{show:true,shipping:true,title:pair(),items:pair(),...(content.details||{})}),
    soldout:fill("soldout",{title:pair(),text:pair(),button:pair(),...(content.soldout||{})})
  });
  let[d,setD]=N.useState(init),[msg,setMsg]=N.useState(null);
  let saved=JSON.stringify({notice:content.notice||null,details:content.details||null,soldout:content.soldout||null});
  N.useEffect(()=>{setD(init())},[saved]);
  let set=(k,f,v,lg)=>setD(x=>{let y=JSON.parse(JSON.stringify(x));if(lg)y[k][f]={...(y[k][f]||pair()),[lg]:v};else y[k][f]=v;return y});
  let dirty=k=>JSON.stringify(d[k])!==JSON.stringify(init()[k]);
  let doSave=k=>{save({...content,[k]:d[k]});setMsg({k,t:"Elmentve – a webshopban azonnal látszik."});setTimeout(()=>setMsg(m=>m&&m.k===k?null:m),3500)};
  let reset=k=>{if(!window.confirm("Visszaállítod az alapértelmezett szöveget? (A Mentés gombbal lép életbe.)"))return;let b=init()[k];Object.keys(DEF[k]).forEach(f=>b[f]={...DEF[k][f]});if(k==="notice")b.show=true;if(k==="details"){b.show=true;b.shipping=true}setD(x=>({...x,[k]:b}))};
  let two={display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))"};
  let fld=(k,f,label,rows,max)=>h("div",{style:{display:"grid",gap:4}},h("span",{style:S.lab},label),h("div",{style:two},["hu","en"].map(lg=>h("label",{key:lg},h("span",{style:{display:"block",fontSize:11,color:"#6b7280",marginBottom:2}},lg==="hu"?"Magyar":"English"),
    rows?h("textarea",{style:{...S.inp,minHeight:rows*22+16,fontFamily:"inherit"},value:(d[k][f]||{})[lg]||"",maxLength:max,placeholder:DEF[k][f][lg],onChange:ev=>set(k,f,ev.target.value,lg),"data-testid":"pt-"+k+"-"+f+"-"+lg})
        :h("input",{style:S.inp,value:(d[k][f]||{})[lg]||"",maxLength:max,placeholder:DEF[k][f][lg],onChange:ev=>set(k,f,ev.target.value,lg),"data-testid":"pt-"+k+"-"+f+"-"+lg})))));
  let tog=(k,f,label,hint)=>h("label",{style:{display:"flex",gap:10,alignItems:"flex-start",cursor:"pointer",fontSize:14}},h("input",{type:"checkbox",checked:d[k][f]!==false,onChange:ev=>set(k,f,ev.target.checked),style:{width:17,height:17,marginTop:2},"data-testid":"pt-"+k+"-"+f}),h("span",null,h("span",{style:{fontWeight:500}},label),hint&&h("span",{style:{display:"block",fontSize:12,color:"#6b7280"}},hint)));
  let foot=k=>h("div",{style:{display:"flex",gap:10,alignItems:"center",flexWrap:"wrap",marginTop:4}},
    h("button",{type:"button",style:{...S.btnD,opacity:dirty(k)?1:.5},disabled:!dirty(k),onClick:()=>doSave(k),"data-testid":"pt-save-"+k},"Mentés"),
    h("button",{type:"button",style:S.btn,onClick:()=>reset(k)},"Alapértelmezés"),
    dirty(k)&&h("span",{style:{fontSize:13,color:"#92400e"}},"Nem mentett módosítás"),
    msg&&msg.k===k&&h("span",{style:{fontSize:13,color:"#047857"}},msg.t));
  let hint="A mezőkben a jelenleg megjelenő szöveg áll – írd át, és mentsd.";
  return h("div",{"data-testid":"product-texts",style:{marginTop:24}},
    h("h2",{style:{fontSize:15,fontWeight:600,margin:"0 0 4px",color:"#111827"}},"Termékoldali szövegek"),
    h("p",{style:{...S.sub,margin:"0 0 14px"}},"Minden termékoldalon megjelenő közös szövegek. A kártyák a címükre kattintva összecsukhatók."),
    h(Card,{title:"„Minden darab egyedi” tájékoztató",description:"A termékoldalon a képek mellett megjelenő sárga keretes doboz, és a kosárban / pénztárban látható rövid változata. "+hint},
      h("div",{style:{display:"grid",gap:14}},tog("notice","show","Tájékoztató megjelenítése","Kikapcsolva sem a termékoldalon, sem a kosárban / pénztárban nem látszik."),
        d.notice.show!==false&&h(N.Fragment,null,fld("notice","title","Cím",0,80),fld("notice","text","Szöveg",4,600),fld("notice","short","Rövid változat (kosár, pénztár)",2,200)),foot("notice"))),
    h(Card,{title:"Részletek",description:"A termékoldal alján lévő „Részletek” lista – soronként egy pont. "+hint},
      h("div",{style:{display:"grid",gap:14}},tog("details","show","Részletek megjelenítése"),
        d.details.show!==false&&h(N.Fragment,null,fld("details","title","Címsor",0,60),fld("details","items","Pontok (soronként egy)",4,1200),tog("details","shipping","Szállítási sor a lista végén","„Szállítás 1–2 munkanap alatt, X Ft felett ingyenes.” – az összeg a Beállításokból jön.")),foot("details"))),
    h(Card,{title:"Elfogyott termék üzenete",description:"Ha egy termék készlete 0, de nincs inaktiválva, a termékoldalon a kosár gomb helyett ez látszik, egy gombbal a Kapcsolat oldalra. "+hint},
      h("div",{style:{display:"grid",gap:14}},fld("soldout","title","Cím",0,90),fld("soldout","text","Szöveg",3,500),fld("soldout","button","Gomb felirata",0,40),foot("soldout"))));
}

function NlCouponPick({field,f,setF,tid,en}){
  let[list,setList]=N.useState(null),[sel,setSel]=N.useState("");
  N.useEffect(()=>{if(!shared())return;api("coupons.php",{action:"list"}).then(j=>setList((j.coupons||[]).filter(c=>!c.disabled&&!(c.max>0&&c.used>=c.max)))).catch(()=>setList([]))},[]);
  let ins=()=>{if(!sel)return;let el=document.querySelector('[data-testid="'+tid+'"]'),v=String(f[field]||""),pos=el&&typeof el.selectionStart==="number"?el.selectionStart:v.length;let before=v.slice(0,pos),after=v.slice(pos);let tok=(before&&!before.endsWith("\n")?"\n":"")+"[[kupon:"+sel+"]]"+(after.startsWith("\n")?"":"\n");setF({...f,[field]:before+tok+after});setSel("")};
  if(!list)return null;
  return h("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginTop:6},"data-testid":"nl-couponpick-"+field},
    h("select",{style:{...S.inp,width:"auto",minWidth:220,padding:"6px 8px",fontSize:13},value:sel,onChange:ev=>setSel(ev.target.value),"data-testid":"nl-coupon-sel-"+field,disabled:!list.length},h("option",{value:""},list.length?(en?"Insert a coupon…":"Kupon beszúrása…"):"Nincs aktív kupon (Kuponok oldal)"),list.map(c=>h("option",{key:c.code,value:c.code},c.code+" – "+c.percent+"%"+(c.max>0?" (még "+Math.max(0,c.max-c.used)+" db)":"")))),
    h("button",{type:"button",style:{...S.btn,opacity:sel?1:.5},disabled:!sel,onClick:ins,"data-testid":"nl-coupon-ins-"+field},"Beszúrás a kurzorhoz"),
    h("span",{style:{fontSize:12,color:"#6b7280",flex:"1 1 240px"}},"Feltűnő kuponkártyaként jelenik meg (kód, kedvezmény, beváltási tudnivaló)."));
}
function NlProdPick({field,f,setF,tid,en}){
  let{products}=useStore();let list=(products||[]).filter(p=>p&&p.active!==false);
  let[sel,setSel]=N.useState("");
  let used=(String(f[field]||"").match(/\[\[termek:([A-Za-z0-9_-]+)\]\]/g)||[]).map(x=>x.slice(9,-2));
  let ins=()=>{if(!sel)return;let el=document.querySelector('[data-testid="'+tid+'"]'),v=String(f[field]||""),pos=el&&typeof el.selectionStart==="number"?el.selectionStart:v.length;let before=v.slice(0,pos),after=v.slice(pos);let tok=(before&&!before.endsWith("\n")?"\n":"")+"[[termek:"+sel+"]]"+(after.startsWith("\n")?"":"\n");setF({...f,[field]:before+tok+after});setSel("")};
  return h("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginTop:6},"data-testid":"nl-prodpick-"+field},
    h("select",{style:{...S.inp,width:"auto",minWidth:220,padding:"6px 8px",fontSize:13},value:sel,onChange:ev=>setSel(ev.target.value),"data-testid":"nl-prod-sel-"+field},h("option",{value:""},en?"Insert a product…":"Termék beszúrása…"),list.map(p=>h("option",{key:p.id,value:p.id},(en&&p.nameEn?p.nameEn:p.name)+(Number(p.stock)<=0?" (elfogyott)":"")))),
    h("button",{type:"button",style:{...S.btn,opacity:sel?1:.5},disabled:!sel,onClick:ins,"data-testid":"nl-prod-ins-"+field},"Beszúrás a kurzorhoz"),
    h("span",{style:{fontSize:12,color:"#6b7280",flex:"1 1 260px"}},used.length?("A levélben "+used.length+" termékkártya lesz (képpel, névvel, árral és „Megnézem” gombbal) – az Előnézet megmutatja. A [[termek:…]] sort ne írd át; törléshez töröld a sort."):"A termék képpel, névvel, árral és „Megnézem” gombbal jelenik meg a levélben – az Előnézet gombbal megnézheted."));
}

function CustomerMailCard(){
  let[t,setT]=N.useState(null),[def,setDef]=N.useState(null),[saved,setSaved]=N.useState(""),[lg,setLg]=N.useState("hu"),[kind,setKind]=N.useState("order");
  let[msg,setMsg]=N.useState(null),[busy,setBusy]=N.useState(false),[pv,setPv]=N.useState(null),[logoUrl,setLogoUrl]=N.useState("mail-logo.png");
  N.useEffect(()=>{if(!shared())return;api("mailtpl.php",{action:"get"}).then(j=>{setT(j.tpl);setDef(j.defaults);setSaved(JSON.stringify(j.tpl));j.logoUrl&&setLogoUrl(j.logoUrl)}).catch(e=>setMsg({e:1,t:e.message}))},[]);
  let upLogo=file=>{if(!file)return;let fd=new FormData();fd.append("logo",file);setBusy(true);setMsg(null);fetch(window.__BK.base+"api/mailtpl.php",{method:"POST",credentials:"same-origin",headers:{"X-BK":"1"},body:fd}).then(r=>r.json().catch(()=>({})).then(j=>{if(!r.ok||!j.ok)throw new Error(j.error||"Hiba");return j})).then(j=>{setBusy(false);setT(x=>({...x,logo:j.tpl.logo}));setSaved(s0=>{try{let o=JSON.parse(s0);o.logo=j.tpl.logo;return JSON.stringify(o)}catch{return s0}});setLogoUrl(j.logoUrl);setMsg({t:"Az új logó elmentve – minden kimenő levélben ez jelenik meg ("+j.size[0]+"×"+j.size[1]+" px)."})}).catch(e=>{setBusy(false);setMsg({e:1,t:e.message})})};
  if(!shared())return null;
  if(!t)return h("section",{style:S.card},h("div",{style:S.body},h("p",{style:S.sub},msg?msg.t:"Betöltés…")));
  let dirty=JSON.stringify(t)!==saved;
  let K={order:"Rendelés-visszaigazolás",shipped:"Csomag feladva",contact:"Kapcsolati űrlap – visszaigazolás",withdrawal:"Elállás visszaigazolása"};
  let KD={shipped:"A vásárló akkor kapja, amikor a rendelést „Feladva” állapotba teszed (ha a Beállítások › Értesítések és levelek alatt be van kapcsolva). A szöveg alatt a tételek táblázata jön. Helyettesítők: {nev}, {rendelesszam}, {szallitas} (szállítási mód / átvételi pont), {csomagszam} (csomagszám és követési link – üres, ha nem adtál meg), {kapcsolat}.",order:"A vásárló a rendelés után kapja. A szöveg alatt automatikusan jön a tételek táblázata, előre utalásnál az utalási adatok, utána a záró szöveg. Helyettesítők: {nev}, {rendelesszam}, {email}.",contact:"Az érdeklődő kapja, amikor a Kapcsolat oldalon üzenetet küld. Helyettesítők: {nev}, {azonosito}, {email}.",withdrawal:"Az elállási nyilatkozat beküldése után megy ki. A jogilag szükséges adatok (hivatkozási szám, rendelésszám, időpont, hatály) mindig automatikusan bekerülnek; a címsor és egy bevezető szöveg szerkeszthető."};
  let FL={subject:["Tárgy",150,0],heading:["Címsor a levélben",120,0],body:[ "Szöveg"+(kind==="order"?" (a tételek fölött)":kind==="withdrawal"?" (bevezető, nem kötelező)":""),3000,6],closing:["Záró szöveg (a tételek / utalási adatok alatt)",1500,4]};
  let setF=(path,val)=>setT(x=>{let y=JSON.parse(JSON.stringify(x)),o=y;for(let i=0;i<path.length-1;i++)o=o[path[i]];o[path[path.length-1]]=val;return y});
  let run=(p,ok)=>{setBusy(true);setMsg(null);return p.then(j=>{setBusy(false);ok&&setMsg({t:ok});return j}).catch(e=>{setBusy(false);setMsg({e:1,t:e.message})})};
  let save=()=>run(api("mailtpl.php",{action:"save",tpl:t}).then(j=>{setT(j.tpl);setSaved(JSON.stringify(j.tpl));return j}),"Elmentve – az ügyfeleknek küldött levelek mostantól ezzel a szöveggel mennek ki.");
  let preview=()=>run(api("mailtpl.php",{action:"preview",tpl:t,kind,lang:lg}).then(j=>{setPv(j);return j}));
  let test=()=>run(api("mailtpl.php",{action:"test",tpl:t,kind,lang:lg}),"A tesztlevél elment az admin e-mail-címre.");
  let reset=()=>{if(!window.confirm("Visszaállítod a(z) „"+K[kind]+"” és a fejléc/lábléc "+(lg==="en"?"angol":"magyar")+" szövegét az alapértelmezettre? (A Mentés gombbal lép életbe.)"))return;Object.keys(def[kind]).forEach(f=>setF([kind,f,lg],def[kind][f][lg]));["title","header","footer"].forEach(f=>setF([f,lg],def[f][lg]))};
  let tab=(on,lbl,click,tid2)=>h("button",{type:"button",onClick:click,"data-testid":tid2,style:{...S.btn,background:on?"#111827":"#fff",color:on?"#fff":"#111827",borderColor:on?"#111827":"#d1d5db"}},lbl);
  let fld=f=>{let[l,max,rows]=FL[f];let val=t[kind][f]?t[kind][f][lg]:"";return h("label",{key:f,style:{display:"block"}},h("span",{style:S.lab},l),rows?h("textarea",{style:{...S.inp,minHeight:rows*22+16,fontFamily:"inherit"},value:val,maxLength:max,onChange:ev=>setF([kind,f,lg],ev.target.value),"data-testid":"cm-"+f}):h("input",{style:S.inp,value:val,maxLength:max,onChange:ev=>setF([kind,f,lg],ev.target.value),"data-testid":"cm-"+f}))};
  return h("section",{style:S.card,"data-testid":"customer-mail-card"},
    h("div",{style:S.head},h("h2",{style:S.h2},"Ügyfeleknek küldött levelek"),h("p",{style:S.sub},"A rendelés-visszaigazolás, a kapcsolati űrlap visszaigazolása és az elállás visszaigazolása: közös fejléc és lábléc, valamint levelenként a szöveg – magyarul és angolul (a vásárló nyelvén megy ki). A hírlevél automatikus leveleit a Hírlevél oldalon szerkesztheted.")),
    h("div",{style:{...S.body,display:"grid",gap:14}},
      msg&&h("p",{style:msg.e?S.err:S.ok,role:msg.e?"alert":"status","data-testid":"cm-msg"},msg.t),
      h("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}},h("span",{style:{fontSize:13,color:"#6b7280"}},"Nyelv:"),tab(lg==="hu","Magyar",()=>{setLg("hu");setPv(null)},"cm-lang-hu"),tab(lg==="en","English",()=>{setLg("en");setPv(null)},"cm-lang-en")),
      h("div",{style:{border:"1px solid #e5e7eb",borderRadius:10,padding:14,display:"grid",gap:10,background:"#fafafa"}},
        h("strong",{style:{fontSize:14}},"Fejléc és lábléc"),
        h("div",{style:{display:"flex",gap:16,alignItems:"center",flexWrap:"wrap",background:"#ece6dc",borderRadius:8,padding:"14px 16px"},"data-testid":"cm-logo-box"},
          h("img",{src:(/^https?:/.test(logoUrl)?"":window.__BK.base)+logoUrl,alt:"Logó",style:{width:t.logoWidth||56,height:"auto",display:"block",background:"transparent"},"data-testid":"cm-logo-img"}),
          h("div",{style:{display:"grid",gap:6,flex:"1 1 260px"}},
            h("span",{style:{fontSize:13,color:"#374151"}},"Logó – minden kimenő levél tetején (a hírlevelekben is)."),
            h("div",{style:{display:"flex",gap:8,flexWrap:"wrap",alignItems:"center"}},
              h("label",{style:{...S.btn,display:"inline-block"}},"Logó cseréje…",h("input",{type:"file",accept:"image/png,image/jpeg,image/gif,image/webp",style:{display:"none"},onChange:ev=>{upLogo(ev.target.files&&ev.target.files[0]);ev.target.value=""},"data-testid":"cm-logo-file"})),
              t.logo&&h("button",{type:"button",style:S.btn,onClick:()=>{setF(["logo"],"");setLogoUrl("mail-logo.png")}},"Eredeti logó (mentés után)"),
              h("label",{style:{fontSize:13,color:"#374151",display:"flex",gap:6,alignItems:"center"}},"Szélesség:",h("input",{type:"number",min:30,max:220,value:t.logoWidth||56,onChange:ev=>setF(["logoWidth"],Math.max(30,Math.min(220,parseInt(ev.target.value||"56",10)||56))),style:{...S.inp,width:80,padding:"4px 8px"},"data-testid":"cm-logo-w"}),"px")),
            h("span",{style:{fontSize:12,color:"#6b7280"}},"PNG (átlátszó háttérrel) vagy JPG, legfeljebb 1 MB. A feltöltött logó azonnal érvénybe lép.")) ),
        h("div",{style:{display:"grid",gap:10,gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))"}},
          h("label",null,h("span",{style:S.lab},"Név a logó alatt ("+(lg==="en"?"angol":"magyar")+")"),h("input",{style:S.inp,value:t.title[lg],maxLength:60,onChange:ev=>setF(["title",lg],ev.target.value),"data-testid":"cm-title"})),
          h("label",null,h("span",{style:S.lab},"Alcím a név alatt ("+(lg==="en"?"angol":"magyar")+")"),h("input",{style:S.inp,value:t.header[lg],maxLength:120,onChange:ev=>setF(["header",lg],ev.target.value),"data-testid":"cm-header"}))),
        h("label",null,h("span",{style:S.lab},"Lábléc ("+(lg==="en"?"angol":"magyar")+") – pl. cégadatok, elérhetőség, nyitvatartás"),h("textarea",{style:{...S.inp,minHeight:70,fontFamily:"inherit"},value:t.footer[lg],maxLength:600,onChange:ev=>setF(["footer",lg],ev.target.value),"data-testid":"cm-footer"})),
        h("p",{style:{...S.sub,margin:0}},"Üresen hagyott név vagy alcím nem jelenik meg. A lábléc alatt mindig ott a webshop címe és e-mail-címe; a név, az alcím és a lábléc a rendelés-, kapcsolat- és elállási levelekre vonatkozik, a logó minden levélre.")),
      h("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},Object.keys(K).map(k=>h("span",{key:k},tab(kind===k,K[k],()=>{setKind(k);setPv(null)},"cm-kind-"+k)))),
      h("p",{style:{...S.sub,margin:0}},KD[kind]),
      Object.keys(FL).filter(f=>t[kind][f]!==undefined).map(fld),
      h("div",{style:{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center"}},
        h("button",{type:"button",style:{...S.btnD,opacity:busy||!dirty?.5:1},disabled:busy||!dirty,onClick:save,"data-testid":"cm-save"},"Mentés"),
        h("button",{type:"button",style:S.btn,disabled:busy,onClick:preview,"data-testid":"cm-preview"},"Előnézet"),
        h("button",{type:"button",style:S.btn,disabled:busy,onClick:test},"Tesztlevél magamnak"),
        h("button",{type:"button",style:S.btn,disabled:busy,onClick:reset},"Alapértelmezett szöveg"),
        dirty&&h("span",{style:{fontSize:13,color:"#92400e"}},"Nem mentett módosítás")),
      pv&&h("div",null,h("p",{style:{fontSize:13,margin:"0 0 6px"}},h("strong",null,"Tárgy: "),pv.subject),h("iframe",{title:"Előnézet",sandbox:"",srcDoc:pv.html,"data-testid":"cm-frame",style:{width:"100%",maxWidth:640,height:640,border:"1px solid #e5e7eb",borderRadius:8,background:"#fff"}}))));
}

var IgPicker=N.lazy(()=>import("./MediaLibrary-leg1.js").then(m=>({default:m.MediaPicker})));
var igPrev=r=>{let B=window.__BK||{};return B.imgUrl?B.imgUrl(r):r};
var igFt=n=>NF.format(Math.round(n||0))+" Ft";
var IG_TAGS="#bagdikata #kézzelkötött #kötöttsapka #sapka #handmade #knitting #madeinhungary";
function igCapProduct(p){if(!p)return"";let d=(p.description||"").trim();return [p.name,d,p.stock>0?igFt(p.price)+" · egyedi, kézzel kötött darab":"Ez a darab elfogyott – írj nekünk, ha hasonlót szeretnél!","Megrendelhető a webshopban – a link a profilban: bagdikata.hu",IG_TAGS].filter(Boolean).join("\n\n")}
function igCapNews(n){if(!n)return"";return [(n.title||"").trim(),(n.text||"").trim(),"bagdikata.hu",IG_TAGS].filter(Boolean).join("\n\n")}
function InstagramPage(){
  let[v,setV]=N.useState(null),[err,setErr]=N.useState(null),[ok,setOk]=N.useState(null),[busy,setBusy]=N.useState(""),[tok,setTok]=N.useState(""),[guide,setGuide]=N.useState(false);
  let[src,setSrc]=N.useState("product"),[pid,setPid]=N.useState(""),[nid,setNid]=N.useState(""),[sel,setSel]=N.useState([]),[cap,setCap]=N.useState(""),[pk,setPk]=N.useState(false),[extra,setExtra]=N.useState([]),[done,setDone]=N.useState(null);
  let base=(window.__BK&&window.__BK.base)||"";
  let load=()=>fetch(base+"api/instagram.php",{credentials:"same-origin",headers:{"X-BK":"1"}}).then(r=>r.json().catch(()=>({})).then(j=>{if(!r.ok||!j.ok)throw new Error(j.error||("Hiba ("+r.status+")"));setV(j);return j}));
  N.useEffect(()=>{load().then(j=>{let q=new URLSearchParams((location.hash.split("?")[1])||"");let t=q.get("termek"),n=q.get("hir");
    if(t){let p=j.products.find(x=>x.id===t);if(p){setSrc("product");setPid(t);setSel(p.images.slice(0,1).map(i=>i.ref));setCap(igCapProduct(p))}}
    else if(n){let x=j.news.find(y=>y.id===n);setSrc("news");if(x){setNid(n);setCap(igCapNews(x))}else setErr("A hír nem található – előbb mentsd el a Friss hírek oldalon.")}}).catch(e=>setErr(e.message))},[]);
  if(!shared())return h("div",{style:{maxWidth:900}},h(PageHeader,{title:"Instagram"}),h(NeedShared));
  let post=body=>{setErr(null);setOk(null);return api("instagram.php",body).then(j=>{setV(j);return j})};
  let prods=v?v.products:[],news=v?v.news:[],P=prods.find(x=>x.id===pid),Nw=news.find(x=>x.id===nid);
  let pool=[...(P?P.images:[]),...extra.filter(e=>!(P&&P.images.some(i=>i.ref===e.ref)))];
  let tog=r=>setSel(s=>s.includes(r)?s.filter(x=>x!==r):s.length>=10?s:[...s,r]);
  let pickProduct=id=>{setPid(id);let p=prods.find(x=>x.id===id);setSel(p&&p.images.length?[p.images[0].ref]:[]);if(src==="product")setCap(igCapProduct(p))};
  let pickNews=id=>{setNid(id);setCap(igCapNews(news.find(x=>x.id===id)))};
  let setMode=m=>{setSrc(m);setDone(null);if(m==="product"){setCap(igCapProduct(P))}else if(m==="news"){setCap(igCapNews(Nw))}else setCap("")};
  let tags=(cap.match(/#[\p{L}\p{N}_]+/gu)||[]).length;
  let canPub=v&&v.connected&&sel.length&&cap.length<=2200&&tags<=30&&!busy&&(src!=="news"||Nw)&&(src!=="product"||P);
  let publish=()=>{if(!canPub)return;if(!window.confirm("Közzéteszed ezt a posztot az Instagramon (@"+v.username+")? "+sel.length+" kép. A közzétett poszt csak az Instagramon törölhető."))return;
    setBusy("pub");post({action:"publish",images:sel.map(r=>({ref:r,y:50})),caption:cap,kind:src,id:src==="product"?pid:src==="news"?nid:"",label:src==="product"&&P?P.name:src==="news"&&Nw?Nw.title:"Egyéni poszt"}).then(j=>{setDone(j.post);setOk("A poszt megjelent az Instagramon.")}).catch(e=>setErr(e.message)).finally(()=>setBusy(""))};
  let first=sel[0]?pool.find(i=>i.ref===sel[0]):null;
  let tab=(k,l)=>h("button",{type:"button",onClick:()=>setMode(k),"data-testid":"ig-src-"+k,style:{...S.btn,padding:"8px 14px",...(src===k?{background:"#111827",color:"#fff",borderColor:"#111827"}:{})}},l);
  return h("div",{style:{maxWidth:980,paddingBottom:40}},
    h(PageHeader,{title:"Instagram",description:"Termékek, hírek vagy egyéni képek közzététele közvetlenül az összekötött Instagram-fiókba."}),
    err&&h("div",{style:S.err,role:"alert","data-testid":"ig-err"},err),
    ok&&h("div",{style:S.ok,role:"status","data-testid":"ig-ok"},ok,done&&done.permalink&&h("span",null," ",h("a",{href:done.permalink,target:"_blank",rel:"noopener noreferrer",style:{color:"#047857",fontWeight:600}},"Megnyitás az Instagramon →"))),
    !v?h("p",{style:S.sub},"Betöltés…"):h(N.Fragment,null,
    h(Card,{title:"Instagram-fiók",description:v.connected?null:"Kösd össze a webshopot a Bagdi Kata Instagram-fiókkal – utána innen egy kattintással posztolhatsz."},
      v.connected?h("div",{"data-testid":"ig-connected",style:{display:"flex",gap:14,alignItems:"center",flexWrap:"wrap"}},
        v.picture?h("img",{src:v.picture,alt:"",style:{width:48,height:48,borderRadius:"50%",objectFit:"cover"}}):h("span",{style:{width:48,height:48,borderRadius:"50%",background:"linear-gradient(45deg,#f9a03f,#e1306c,#833ab4)",display:"inline-block"}}),
        h("div",{style:{flex:1,minWidth:200}},h("div",{style:{fontWeight:600,fontSize:15}},"@"+v.username," ",h(Badge,{tone:"green"},"Összekötve")),
          h("div",{style:S.sub},(v.accountType?({BUSINESS:"Üzleti fiók",MEDIA_CREATOR:"Alkotói fiók",CREATOR:"Alkotói fiók"}[v.accountType]||v.accountType)+" · ":"")+"a hozzáférés érvényes eddig: "+fmtDate(v.expiresAt)+" (a rendszer magától megújítja)"),
          v.lastError&&h("div",{style:{...S.sub,color:"#b91c1c"}},"Utolsó megújítási hiba: "+v.lastError)),
        h("button",{type:"button",style:S.btn,disabled:!!busy,onClick:()=>{setBusy("ref");post({action:"refresh"}).then(()=>setOk("Hozzáférés megújítva.")).catch(e=>setErr(e.message)).finally(()=>setBusy(""))}},busy==="ref"?"Megújítás…":"Hozzáférés megújítása"),
        h("button",{type:"button",style:S.btnR,disabled:!!busy,"data-testid":"ig-disconnect",onClick:()=>{if(window.confirm("Leválasztod az Instagram-fiókot? Utána nem lehet innen posztolni, amíg újra össze nem kötöd."))post({action:"disconnect"}).then(()=>setOk("Az Instagram-fiók leválasztva.")).catch(e=>setErr(e.message))}},"Leválasztás"))
      :h("div",null,
        h("div",{style:S.info},h("strong",null,"Mi kell hozzá? "),"Az Instagram-fiók legyen ",h("strong",null,"szakmai fiók"),
          " (Üzleti vagy Alkotói), és kell egy ingyenes Meta fejlesztői alkalmazás, amelyből egy hozzáférési kulcsot (tokent) kapsz. Ezt kell alább beilleszteni – egyszer kell megcsinálni, kb. 10 perc. ",
          h("button",{type:"button",onClick:()=>setGuide(!guide),style:{border:0,background:"none",color:"#1d4ed8",textDecoration:"underline",cursor:"pointer",padding:0,font:"inherit"},"data-testid":"ig-guide-toggle"},guide?"Útmutató elrejtése":"Lépésről lépésre útmutató")),
        guide&&h("ol",{"data-testid":"ig-guide",style:{fontSize:13.5,lineHeight:1.6,color:"#374151",margin:"0 0 16px",paddingLeft:20}},
          h("li",null,"Instagram app › Profil › ☰ › ",h("em",null,"Fióktípus és eszközök"),": ha még nem az, ",h("em",null,"Váltás szakmai fiókra"),"."),
          h("li",null,"Számítógépen nyisd meg: ",h("a",{href:"https://developers.facebook.com/apps",target:"_blank",rel:"noopener noreferrer"},"developers.facebook.com/apps")," › lépj be a Facebook-fiókoddal › ",h("em",null,"Alkalmazás létrehozása"),"."),
          h("li",null,"Használati esetnek válaszd: ",h("em",null,"„Üzenetek és tartalom kezelése az Instagramon”")," (Instagram API), adj neki nevet (pl. „Bagdi Kata webshop”), majd hozd létre."),
          h("li",null,"Az alkalmazásban: ",h("em",null,"Instagram › API-beállítás Instagram-bejelentkezéssel"),". A ",h("em",null,"„Hozzáférési tokenek létrehozása”")," résznél ",h("em",null,"Fiók hozzáadása"),": jelentkezz be a Bagdi Kata Instagram-fiókkal, és engedélyezd."),
          h("li",null,"A fiók sorában kattints a ",h("em",null,"„Token létrehozása”")," gombra, és másold ki a hosszú kódot."),
          h("li",null,"Illeszd be az alábbi mezőbe, és kattints az ",h("em",null,"Összekötés"),"-re. A kulcs 60 napig érvényes, a rendszer naponta ellenőrzi és magától megújítja."),
          h("li",null,"Az alkalmazást nem kell nyilvánossá tenni vagy Meta-ellenőrzésre küldeni, amíg csak a saját fiókodba posztolsz.")),
        h("label",{style:{display:"block"}},h("span",{style:S.lab},"Instagram hozzáférési kulcs (token)"),
          h("input",{type:"password",autoComplete:"off",style:S.inp,value:tok,onChange:ev=>setTok(ev.target.value),placeholder:"IGAA…","data-testid":"ig-token"})),
        h("p",{style:{...S.sub,marginBottom:10}},"A kulcsot csak a szerver tárolja, a böngészőbe többé nem kerül vissza. Ne küldd el senkinek e-mailben vagy üzenetben."),
        h("button",{type:"button",style:S.btnD,disabled:!tok.trim()||!!busy,"data-testid":"ig-connect",onClick:()=>{setBusy("con");post({action:"connect",token:tok.trim()}).then(j=>{setTok("");setOk("Összekötve: @"+j.username)}).catch(e=>setErr(e.message)).finally(()=>setBusy(""))}},busy==="con"?"Ellenőrzés…":"Összekötés"))),
    h(Card,{title:"Új Instagram-poszt",description:"Válaszd ki, miről szóljon, jelöld ki a képeket (több kép = lapozós poszt, legfeljebb 10), és nézd át a szöveget. Az Instagramon a szövegben lévő link nem kattintható – ezért „link a profilban” szerepel."},
      !v.connected&&h("div",{style:S.warn},"Posztolni az Instagram-fiók összekötése után lehet – addig is összeállíthatod és megnézheted az előnézetet."),
      h("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginBottom:14}},tab("product","Termék"),tab("news","Hír / akció"),tab("custom","Egyéni kép")),
      h("div",{style:{display:"grid",gap:20,gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",alignItems:"start"}},
        h("div",null,
          src==="news"&&h("label",{style:{display:"block",marginBottom:12}},h("span",{style:S.lab},"Hír vagy akció"),
            h("select",{style:S.inp,value:nid,onChange:ev=>pickNews(ev.target.value),"data-testid":"ig-news"},h("option",{value:""},news.length?"– válassz –":"Nincs mentett hír"),news.map(n=>h("option",{key:n.id,value:n.id},(n.kind==="sale"?"Akció: ":"Hír: ")+(n.title||"(cím nélkül)")+(n.date?" · "+n.date:""))))),
          h("label",{style:{display:"block",marginBottom:12}},h("span",{style:S.lab},src==="product"?"Termék":"Képek egy termékből (nem kötelező)"),
            h("select",{style:S.inp,value:pid,onChange:ev=>pickProduct(ev.target.value),"data-testid":"ig-product"},h("option",{value:""},"– válassz –"),prods.map(p=>h("option",{key:p.id,value:p.id},p.name+" · "+igFt(p.price)+(p.stock>0?"":" · elfogyott"))))),
          h("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",margin:"4px 0 8px"}},h("span",{style:S.lab},"Képek – kattints a kijelöléshez ("+sel.length+"/10)"),
            h("button",{type:"button",style:S.btn,onClick:()=>setPk(true),"data-testid":"ig-pick"},"+ Kép a Fotókból")),
          pool.length?h("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(84px,1fr))",gap:8}},pool.map(i=>{let n=sel.indexOf(i.ref);return h("button",{key:i.ref,type:"button",onClick:()=>tog(i.ref),"data-testid":"ig-img",style:{position:"relative",padding:0,border:n>=0?"3px solid #e1306c":"1px solid #e5e7eb",borderRadius:8,overflow:"hidden",aspectRatio:"4/5",background:"#f3f4f6",cursor:"pointer"}},
            h("img",{src:i.url||igPrev(i.ref),alt:"",style:{width:"100%",height:"100%",objectFit:"cover",display:"block",opacity:n>=0?1:.75}}),
            n>=0&&h("span",{style:{position:"absolute",top:4,right:4,background:"#e1306c",color:"#fff",borderRadius:999,minWidth:20,height:20,fontSize:12,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}},n+1))})):h("p",{style:S.sub},src==="product"?"Válassz terméket.":"Válassz terméket vagy tölts be képet a Fotókból."),
          h("label",{style:{display:"block",marginTop:14}},h("span",{style:S.lab},"Szöveg"),
            h("textarea",{style:{...S.inp,minHeight:200,fontFamily:"inherit",lineHeight:1.45},value:cap,maxLength:2200,onChange:ev=>setCap(ev.target.value),"data-testid":"ig-caption"})),
          h("div",{style:{...S.sub,display:"flex",justifyContent:"space-between"}},h("span",{style:{color:tags>30?"#b91c1c":void 0}},tags+"/30 hashtag"),h("span",null,cap.length+"/2200 karakter")),
          h("div",{style:{marginTop:14,display:"flex",gap:10,flexWrap:"wrap"}},
            h("button",{type:"button",style:{...S.btnD,background:canPub?"linear-gradient(45deg,#f09433,#dc2743,#bc1888)":"#9ca3af",borderColor:"transparent"},disabled:!canPub,onClick:publish,"data-testid":"ig-publish"},busy==="pub"?"Közzététel… (akár fél perc)":"Közzététel az Instagramon"))),
        h("div",{"data-testid":"ig-preview",style:{border:"1px solid #dbdbdb",borderRadius:10,background:"#fff",overflow:"hidden",maxWidth:380,fontFamily:"-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif"}},
          h("div",{style:{display:"flex",alignItems:"center",gap:8,padding:"10px 12px"}},h("span",{style:{width:28,height:28,borderRadius:"50%",background:v.picture?"url("+v.picture+") center/cover":"linear-gradient(45deg,#f9a03f,#e1306c,#833ab4)"}}),h("strong",{style:{fontSize:13}},v.username||"bagdikata")),
          h("div",{style:{background:"#f3f4f6",position:"relative",minHeight:first?0:240}},first?h("img",{src:first.url||igPrev(first.ref),alt:"",style:{width:"100%",height:"auto",maxHeight:475,objectFit:"cover",display:"block"}}):h("div",{style:{height:240,display:"flex",alignItems:"center",justifyContent:"center",color:"#9ca3af",fontSize:13}},"Nincs kép kijelölve"),
            sel.length>1&&h("span",{style:{position:"absolute",top:10,right:10,background:"rgba(0,0,0,.6)",color:"#fff",borderRadius:999,padding:"2px 8px",fontSize:12}},"1/"+sel.length)),
          h("div",{style:{padding:"10px 12px",fontSize:13,lineHeight:1.45,whiteSpace:"pre-wrap",maxHeight:260,overflow:"auto"}},h("strong",null,(v.username||"bagdikata")+" "),cap||h("span",{style:{color:"#9ca3af"}},"(nincs szöveg)"))))),
    h(Card,{title:"Korábbi posztok"},v.posts&&v.posts.length?h("div",{style:scroll},h("table",{style:{width:"100%",borderCollapse:"collapse"}},h("thead",null,h("tr",null,h("th",{style:S.th},"Idő"),h("th",{style:S.th},"Miről"),h("th",{style:S.th},"Képek"),h("th",{style:S.th},""))),
      h("tbody",null,v.posts.map((p,i)=>h("tr",{key:i},h("td",{style:S.td},fmtDate(p.at)),h("td",{style:S.td},({product:"Termék: ",news:"Hír: ",custom:""}[p.kind]||"")+(p.label||"")),h("td",{style:S.td},p.images),h("td",{style:S.td},p.permalink?h("a",{href:p.permalink,target:"_blank",rel:"noopener noreferrer"},"Megnyitás →"):"–")))))):h("p",{style:S.sub},"Még nem ment ki poszt innen."))),
    pk&&h(N.Suspense,{fallback:null},h(IgPicker,{exclude:[],onClose:()=>setPk(false),onPick:rs=>{setPk(false);let add=rs.filter(r=>!pool.some(i=>i.ref===r)).map(r=>({ref:r,url:igPrev(r)}));setExtra(x=>[...x,...add]);setSel(s=>[...s,...rs.filter(r=>!s.includes(r))].slice(0,10))}})));
}

export{InstagramPage as AdminInstagramPage,CustomerMailCard,ProductTexts,DailyReports,HistoryTabs,NewsAdminPage as AdminNewsPage,EventsAdminPage as AdminEventsPage,LanguagePage as AdminLanguagePage,CouponsPage as AdminCouponsPage,NewsletterPage as AdminNewsletterPage};
