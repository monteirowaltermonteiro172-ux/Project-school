(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,86536,e=>{"use strict";let t=(0,e.i(75254).default)("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);e.s(["Eye",()=>t],86536)},10980,e=>{"use strict";let t=(0,e.i(75254).default)("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);e.s(["BookOpen",()=>t],10980)},33525,(e,t,s)=>{"use strict";Object.defineProperty(s,"__esModule",{value:!0}),Object.defineProperty(s,"warnOnce",{enumerable:!0,get:function(){return a}});let a=e=>{}},61911,e=>{"use strict";let t=(0,e.i(75254).default)("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);e.s(["Users",()=>t],61911)},98919,e=>{"use strict";let t=(0,e.i(75254).default)("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);e.s(["Shield",()=>t],98919)},42009,e=>{"use strict";let t=(0,e.i(75254).default)("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);e.s(["Award",()=>t],42009)},92161,e=>{"use strict";let t=(0,e.i(75254).default)("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);e.s(["Menu",()=>t],92161)},88653,e=>{"use strict";e.i(47167);var t=e.i(43476),s=e.i(71645),a=e.i(31178),r=e.i(47414),l=e.i(74008),n=e.i(21476),i=e.i(72846),d=s,o=e.i(37806);function c(e,t){if("function"==typeof e)return e(t);null!=e&&(e.current=t)}class x extends d.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;if(t&&e.isPresent&&!this.props.isPresent){let e=t.offsetParent,s=(0,i.isHTMLElement)(e)&&e.offsetWidth||0,a=this.props.sizeRef.current;a.height=t.offsetHeight||0,a.width=t.offsetWidth||0,a.top=t.offsetTop,a.left=t.offsetLeft,a.right=s-a.width-a.left}return null}componentDidUpdate(){}render(){return this.props.children}}function p({children:e,isPresent:a,anchorX:r,root:l}){let n=(0,d.useId)(),i=(0,d.useRef)(null),p=(0,d.useRef)({width:0,height:0,top:0,left:0,right:0}),{nonce:m}=(0,d.useContext)(o.MotionConfigContext),h=function(...e){return s.useCallback(function(...e){return t=>{let s=!1,a=e.map(e=>{let a=c(e,t);return s||"function"!=typeof a||(s=!0),a});if(s)return()=>{for(let t=0;t<a.length;t++){let s=a[t];"function"==typeof s?s():c(e[t],null)}}}}(...e),e)}(i,e?.ref);return(0,d.useInsertionEffect)(()=>{let{width:e,height:t,top:s,left:d,right:o}=p.current;if(a||!i.current||!e||!t)return;let c="left"===r?`left: ${d}`:`right: ${o}`;i.current.dataset.motionPopId=n;let x=document.createElement("style");m&&(x.nonce=m);let h=l??document.head;return h.appendChild(x),x.sheet&&x.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${t}px !important;
            ${c}px !important;
            top: ${s}px !important;
          }
        `),()=>{h.contains(x)&&h.removeChild(x)}},[a]),(0,t.jsx)(x,{isPresent:a,childRef:i,sizeRef:p,children:d.cloneElement(e,{ref:h})})}let m=({children:e,initial:a,isPresent:l,onExitComplete:i,custom:d,presenceAffectsLayout:o,mode:c,anchorX:x,root:m})=>{let u=(0,r.useConstant)(h),f=(0,s.useId)(),g=!0,y=(0,s.useMemo)(()=>(g=!1,{id:f,initial:a,isPresent:l,custom:d,onExitComplete:e=>{for(let t of(u.set(e,!0),u.values()))if(!t)return;i&&i()},register:e=>(u.set(e,!1),()=>u.delete(e))}),[l,u,i]);return o&&g&&(y={...y}),(0,s.useMemo)(()=>{u.forEach((e,t)=>u.set(t,!1))},[l]),s.useEffect(()=>{l||u.size||!i||i()},[l]),"popLayout"===c&&(e=(0,t.jsx)(p,{isPresent:l,anchorX:x,root:m,children:e})),(0,t.jsx)(n.PresenceContext.Provider,{value:y,children:e})};function h(){return new Map}var u=e.i(64978);let f=e=>e.key||"";function g(e){let t=[];return s.Children.forEach(e,e=>{(0,s.isValidElement)(e)&&t.push(e)}),t}let y=({children:e,custom:n,initial:i=!0,onExitComplete:d,presenceAffectsLayout:o=!0,mode:c="sync",propagate:x=!1,anchorX:p="left",root:h})=>{let[y,j]=(0,u.usePresence)(x),b=(0,s.useMemo)(()=>g(e),[e]),v=x&&!y?[]:b.map(f),N=(0,s.useRef)(!0),C=(0,s.useRef)(b),w=(0,r.useConstant)(()=>new Map),[k,E]=(0,s.useState)(b),[S,F]=(0,s.useState)(b);(0,l.useIsomorphicLayoutEffect)(()=>{N.current=!1,C.current=b;for(let e=0;e<S.length;e++){let t=f(S[e]);v.includes(t)?w.delete(t):!0!==w.get(t)&&w.set(t,!1)}},[S,v.length,v.join("-")]);let M=[];if(b!==k){let e=[...b];for(let t=0;t<S.length;t++){let s=S[t],a=f(s);v.includes(a)||(e.splice(t,0,s),M.push(s))}return"wait"===c&&M.length&&(e=M),F(g(e)),E(b),null}let{forceRender:$}=(0,s.useContext)(a.LayoutGroupContext);return(0,t.jsx)(t.Fragment,{children:S.map(e=>{let s=f(e),a=(!x||!!y)&&(b===S||v.includes(s));return(0,t.jsx)(m,{isPresent:a,initial:(!N.current||!!i)&&void 0,custom:n,presenceAffectsLayout:o,mode:c,root:h,onExitComplete:a?void 0:()=>{if(!w.has(s))return;w.set(s,!0);let e=!0;w.forEach(t=>{t||(e=!1)}),e&&($?.(),F(C.current),x&&j?.(),d&&d())},anchorX:p,children:e},s)})})};e.s(["AnimatePresence",()=>y],88653)},84614,e=>{"use strict";let t=(0,e.i(75254).default)("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);e.s(["User",()=>t],84614)},91741,17923,e=>{"use strict";var t=e.i(75254);let s=(0,t.default)("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);e.s(["ClipboardList",()=>s],91741);let a=(0,t.default)("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);e.s(["BarChart3",()=>a],17923)},3116,e=>{"use strict";let t=(0,e.i(75254).default)("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);e.s(["Clock",()=>t],3116)},95468,e=>{"use strict";let t=(0,e.i(75254).default)("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);e.s(["CheckCircle2",()=>t],95468)},40160,e=>{"use strict";let t=(0,e.i(75254).default)("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);e.s(["Download",()=>t],40160)},3281,e=>{"use strict";let t=(0,e.i(75254).default)("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]);e.s(["Printer",()=>t],3281)},94918,e=>{"use strict";let t=(0,e.i(75254).default)("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);e.s(["FileSpreadsheet",()=>t],94918)},48851,e=>{"use strict";function t(e,t,s){if(0===e.length)return;let a=Object.keys(e[0]),r=new Blob(["\uFEFF"+[(s?a.map(e=>s[e]||e):a).join(";"),...e.map(e=>a.map(t=>{let s=e[t];return null==s?"":"string"==typeof s&&s.includes(";")?`"${s}"`:String(s)}).join(";"))].join("\n")],{type:"text/csv;charset=utf-8;"}),l=document.createElement("a"),n=URL.createObjectURL(r);l.setAttribute("href",n),l.setAttribute("download",`${t}.csv`),l.style.visibility="hidden",document.body.appendChild(l),l.click(),document.body.removeChild(l)}function s(e){return new Promise((t,s)=>{let a=new FileReader;a.onload=e=>{try{let s=(e.target?.result).split(/\r?\n/).filter(e=>e.trim());if(s.length<2)return void t([]);let a=s[0].split(/[;,\t]/).map(e=>e.trim().toLowerCase().replace(/\s+/g,"_")),r=s.slice(1).map(e=>{let t=e.split(/[;,\t]/).map(e=>e.trim().replace(/^"|"$/g,"")),s={};return a.forEach((e,a)=>{s[e]=t[a]||""}),s});t(r)}catch(e){s(e)}},a.onerror=()=>s(Error("Failed to read file")),a.readAsText(e)})}function a(e,t){let s=window.open("","_blank");if(!s)return;let a=`
    <!DOCTYPE html>
    <html lang="pt-AO">
    <head>
      <meta charset="UTF-8">
      <title>${e}</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: 'Segoe UI', Arial, sans-serif; 
          padding: 20px;
          color: #1a1a1a;
          line-height: 1.5;
        }
        .header { 
          text-align: center; 
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 2px solid #2563EB;
        }
        .header h1 { 
          font-size: 24px; 
          color: #1E40AF;
          margin-bottom: 5px;
        }
        .header p { 
          color: #64748B; 
          font-size: 14px;
        }
        .info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
          margin-bottom: 25px;
        }
        .info-item {
          padding: 10px;
          background: #F8FAFC;
          border-radius: 8px;
        }
        .info-item label {
          font-size: 11px;
          color: #64748B;
          text-transform: uppercase;
        }
        .info-item span {
          display: block;
          font-weight: 600;
          font-size: 14px;
        }
        table { 
          width: 100%; 
          border-collapse: collapse; 
          margin: 20px 0;
          font-size: 13px;
        }
        th, td { 
          border: 1px solid #E2E8F0; 
          padding: 10px 8px;
          text-align: left;
        }
        th { 
          background: #F1F5F9;
          font-weight: 600;
          color: #334155;
        }
        tr:nth-child(even) { 
          background: #F8FAFC; 
        }
        .text-center { text-align: center; }
        .text-success { color: #14B8A6; }
        .text-danger { color: #F43F5E; }
        .text-warning { color: #F97316; }
        .font-bold { font-weight: 700; }
        .badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 500;
        }
        .badge-success { background: #D1FAE5; color: #065F46; }
        .badge-danger { background: #FEE2E2; color: #991B1B; }
        .badge-warning { background: #FEF3C7; color: #92400E; }
        .badge-info { background: #DBEAFE; color: #1E40AF; }
        .print-date {
          text-align: right;
          font-size: 11px;
          color: #94A3B8;
          margin-top: 30px;
          padding-top: 15px;
          border-top: 1px solid #E2E8F0;
        }
        @media print {
          body { padding: 0; }
          .no-print { display: none; }
        }
      </style>
    </head>
    <body>
      ${t}
      <script>
        window.onload = function() {
          window.print();
        }
      </script>
    </body>
    </html>
  `;s.document.write(a),s.document.close()}function r(e,t,s,a){let r=t.filter(e=>null!==e.media).reduce((e,t)=>e+(t.media||0),0)/t.filter(e=>null!==e.media).length;return`
    <div class="header">
      <h1>Instituto Polit\xe9cnico do Mayombe</h1>
      <p>Boletim de Notas - ${s} - ${a}</p>
    </div>

    <div class="info-grid">
      <div class="info-item">
        <label>Aluno</label>
        <span>${e.nome}</span>
      </div>
      <div class="info-item">
        <label>N\xfamero</label>
        <span>${e.numero}</span>
      </div>
      <div class="info-item">
        <label>Curso</label>
        <span>${e.curso}</span>
      </div>
      <div class="info-item">
        <label>Turma / Ano</label>
        <span>${e.turma} - ${e.ano}\xba Ano</span>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>Disciplina</th>
          <th>Professor</th>
          <th class="text-center">P1 (25%)</th>
          <th class="text-center">P2 (25%)</th>
          <th class="text-center">Trab. (10%)</th>
          <th class="text-center">Exame (40%)</th>
          <th class="text-center">M\xe9dia Final</th>
          <th class="text-center">Estado</th>
        </tr>
      </thead>
      <tbody>
        ${t.map(e=>`
          <tr>
            <td>${e.nome}</td>
            <td>${e.professor}</td>
            <td class="text-center">${e.notas.p1}</td>
            <td class="text-center">${e.notas.p2}</td>
            <td class="text-center">${e.notas.trabalho}</td>
            <td class="text-center">${e.notas.exame??"-"}</td>
            <td class="text-center font-bold ${null!==e.media?e.media>=10?"text-success":"text-danger":""}">${e.media?.toFixed(1)??"-"}</td>
            <td class="text-center">
              <span class="badge ${"Aprovado"===e.estado?"badge-success":"Reprovado"===e.estado?"badge-danger":"badge-warning"}">${e.estado}</span>
            </td>
          </tr>
        `).join("")}
      </tbody>
      <tfoot>
        <tr>
          <td colspan="6" style="text-align: right; font-weight: 600;">M\xe9dia Geral:</td>
          <td class="text-center font-bold ${r>=10?"text-success":"text-danger"}">${r.toFixed(1)}</td>
          <td class="text-center">
            <span class="badge ${r>=10?"badge-success":"badge-danger"}">${r>=10?"Aprovado":"Reprovado"}</span>
          </td>
        </tr>
      </tfoot>
    </table>

    <div style="margin-top: 40px; display: flex; justify-content: space-between;">
      <div style="text-align: center; width: 200px;">
        <div style="border-top: 1px solid #333; padding-top: 5px;">
          <p style="font-size: 12px;">Director de Turma</p>
        </div>
      </div>
      <div style="text-align: center; width: 200px;">
        <div style="border-top: 1px solid #333; padding-top: 5px;">
          <p style="font-size: 12px;">Director Pedag\xf3gico</p>
        </div>
      </div>
    </div>

    <div class="print-date">
      Documento gerado em: ${new Date().toLocaleDateString("pt-AO",{dateStyle:"full"})}
    </div>
  `}e.s(["exportToCSV",()=>t,"generateBoletimPDF",()=>r,"generatePrintContent",()=>a,"parseExcelFile",()=>s])},43841,e=>{"use strict";var t=e.i(43476),s=e.i(71645),a=e.i(18566),r=e.i(46932),l=e.i(91432),n=e.i(8492),i=e.i(31208),d=e.i(70065),o=e.i(67881),c=e.i(94179),x=e.i(23750),p=e.i(62870),m=e.i(27250),h=e.i(48851),u=e.i(78583),f=e.i(40160),g=e.i(55436),y=e.i(86536),j=e.i(3281),b=e.i(94918),v=e.i(32095),N=e.i(61911),C=e.i(95468),w=e.i(3116),k=e.i(30374),E=e.i(20682);function S(){let e=(0,a.useRouter)(),{user:S,isAuthenticated:F}=(0,l.useAuth)(),{toast:M}=(0,E.useToast)(),[$,A]=(0,s.useState)(""),[P,T]=(0,s.useState)("all"),[B,D]=(0,s.useState)("TRI001"),[z,R]=(0,s.useState)(null),[I,L]=(0,s.useState)(!1);if((0,s.useEffect)(()=>{F&&S?.type==="admin"||e.push("/")},[F,S,e]),!F||S?.type!=="admin")return null;let O=m.ALUNOS.filter(e=>{let t=e.nome.toLowerCase().includes($.toLowerCase())||e.numero.includes($),s="all"===P||e.curso===m.CURSOS.find(e=>e.id===P)?.nome;return t&&s}),U=m.TRIMESTRES.find(e=>e.id===B),V=e=>{let t=(0,h.generateBoletimPDF)({nome:e.nome,numero:e.numero,curso:e.curso,turma:e.turma,ano:e.ano},m.ALUNO_DISCIPLINAS,U?.nome||"1º Trimestre","2024/2025");(0,h.generatePrintContent)(`Boletim - ${e.nome}`,t),M({title:"PDF gerado",description:`Boletim de ${e.nome} aberto para impress\xe3o.`})};return(0,t.jsxs)("div",{className:"min-h-screen bg-background",children:[(0,t.jsx)(n.DashboardSidebar,{}),(0,t.jsxs)("div",{className:"ml-64 transition-all duration-300",children:[(0,t.jsx)(i.DashboardHeader,{}),(0,t.jsx)("main",{className:"p-6",children:(0,t.jsxs)(r.motion.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},className:"space-y-6",children:[(0,t.jsxs)("div",{className:"flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between",children:[(0,t.jsxs)("div",{children:[(0,t.jsxs)("h1",{className:"text-2xl font-bold flex items-center gap-2",children:[(0,t.jsx)(u.FileText,{className:"w-7 h-7 text-primary"}),"Gestão de Boletins"]}),(0,t.jsx)("p",{className:"text-muted-foreground",children:"Visualizar e exportar boletins dos alunos"})]}),(0,t.jsxs)(o.Button,{onClick:()=>{let e=O.map(e=>({numero:e.numero,nome:e.nome,curso:e.curso,turma:e.turma,ano:e.ano,media:e.media,estado:e.estado}));(0,h.exportToCSV)(e,`boletins_${B}_${new Date().toISOString().split("T")[0]}`,{numero:"Número",nome:"Nome",curso:"Curso",turma:"Turma",ano:"Ano",media:"Média",estado:"Estado"}),M({title:"Exportação concluída",description:`${e.length} boletins exportados para Excel.`})},className:"gap-2",children:[(0,t.jsx)(b.FileSpreadsheet,{className:"w-4 h-4"}),"Exportar Todos (Excel)"]})]}),(0,t.jsxs)("div",{className:"grid grid-cols-1 sm:grid-cols-4 gap-4",children:[(0,t.jsx)(d.Card,{children:(0,t.jsxs)(d.CardContent,{className:"p-4 flex items-center gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center",children:(0,t.jsx)(N.Users,{className:"w-5 h-5 text-primary"})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-2xl font-bold",children:m.ALUNOS.length}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Total Alunos"})]})]})}),(0,t.jsx)(d.Card,{children:(0,t.jsxs)(d.CardContent,{className:"p-4 flex items-center gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center",children:(0,t.jsx)(C.CheckCircle2,{className:"w-5 h-5 text-success"})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-2xl font-bold text-success",children:m.ALUNOS.filter(e=>e.media>=10).length}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Aprovados"})]})]})}),(0,t.jsx)(d.Card,{children:(0,t.jsxs)(d.CardContent,{className:"p-4 flex items-center gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center",children:(0,t.jsx)(w.Clock,{className:"w-5 h-5 text-warning"})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-2xl font-bold text-warning",children:"156"}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Pendentes"})]})]})}),(0,t.jsx)(d.Card,{children:(0,t.jsxs)(d.CardContent,{className:"p-4 flex items-center gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center",children:(0,t.jsx)(v.GraduationCap,{className:"w-5 h-5 text-accent"})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-2xl font-bold",children:"14.2"}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Média Geral"})]})]})})]}),(0,t.jsx)(d.Card,{children:(0,t.jsx)(d.CardContent,{className:"p-4",children:(0,t.jsxs)("div",{className:"flex flex-col sm:flex-row gap-4",children:[(0,t.jsxs)("div",{className:"relative flex-1",children:[(0,t.jsx)(g.Search,{className:"absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"}),(0,t.jsx)(x.Input,{placeholder:"Pesquisar por nome ou número...",className:"pl-9",value:$,onChange:e=>A(e.target.value)})]}),(0,t.jsxs)(p.Select,{value:P,onValueChange:T,children:[(0,t.jsx)(p.SelectTrigger,{className:"w-48",children:(0,t.jsx)(p.SelectValue,{placeholder:"Curso"})}),(0,t.jsxs)(p.SelectContent,{children:[(0,t.jsx)(p.SelectItem,{value:"all",children:"Todos os Cursos"}),m.CURSOS.map(e=>(0,t.jsxs)(p.SelectItem,{value:e.id,children:[e.sigla," - ",e.nome]},e.id))]})]}),(0,t.jsxs)(p.Select,{value:B,onValueChange:D,children:[(0,t.jsx)(p.SelectTrigger,{className:"w-48",children:(0,t.jsx)(p.SelectValue,{placeholder:"Trimestre"})}),(0,t.jsx)(p.SelectContent,{children:m.TRIMESTRES.map(e=>(0,t.jsx)(p.SelectItem,{value:e.id,children:e.nome},e.id))})]})]})})}),(0,t.jsx)("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:O.map(e=>(0,t.jsx)(r.motion.div,{initial:{opacity:0,scale:.95},animate:{opacity:1,scale:1},className:"group",children:(0,t.jsx)(d.Card,{className:"card-hover h-full",children:(0,t.jsxs)(d.CardContent,{className:"p-4",children:[(0,t.jsxs)("div",{className:"flex items-start gap-4",children:[(0,t.jsx)("img",{src:e.foto||"/placeholder.svg?height=64&width=64&query=student",alt:e.nome,className:"w-16 h-16 rounded-xl object-cover"}),(0,t.jsxs)("div",{className:"flex-1 min-w-0",children:[(0,t.jsx)("h3",{className:"font-semibold truncate",children:e.nome}),(0,t.jsx)("p",{className:"text-sm text-muted-foreground",children:e.numero}),(0,t.jsxs)("div",{className:"flex items-center gap-2 mt-2",children:[(0,t.jsx)(c.Badge,{variant:"outline",className:"text-xs",children:e.turma}),(0,t.jsxs)(c.Badge,{variant:"outline",className:"text-xs",children:[e.ano,"º Ano"]})]})]})]}),(0,t.jsxs)("div",{className:"mt-4 pt-4 border-t border-border",children:[(0,t.jsxs)("div",{className:"flex items-center justify-between mb-3",children:[(0,t.jsx)("span",{className:"text-sm text-muted-foreground",children:"Média:"}),(0,t.jsx)("span",{className:`text-lg font-bold ${e.media>=10?"text-success":"text-destructive"}`,children:e.media.toFixed(1)})]}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground mb-3",children:e.curso}),(0,t.jsxs)("div",{className:"flex gap-2",children:[(0,t.jsxs)(o.Button,{variant:"outline",size:"sm",className:"flex-1 gap-1 bg-transparent",onClick:()=>{R(e),L(!0)},children:[(0,t.jsx)(y.Eye,{className:"w-3 h-3"}),"Ver"]}),(0,t.jsxs)(o.Button,{variant:"outline",size:"sm",className:"flex-1 gap-1 bg-transparent",onClick:()=>V(e),children:[(0,t.jsx)(f.Download,{className:"w-3 h-3"}),"PDF"]})]})]})]})})},e.id))}),(0,t.jsx)(k.Dialog,{open:I,onOpenChange:L,children:(0,t.jsxs)(k.DialogContent,{className:"max-w-4xl max-h-[90vh] overflow-y-auto",children:[(0,t.jsx)(k.DialogHeader,{children:(0,t.jsxs)(k.DialogTitle,{className:"flex items-center gap-2",children:[(0,t.jsx)(u.FileText,{className:"w-5 h-5 text-primary"}),"Boletim de Notas - ",z?.nome]})}),z&&(0,t.jsxs)("div",{className:"space-y-6",children:[(0,t.jsxs)("div",{className:"grid grid-cols-4 gap-4 p-4 rounded-xl bg-muted/30",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Nome"}),(0,t.jsx)("p",{className:"font-semibold",children:z.nome})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Número"}),(0,t.jsx)("p",{className:"font-semibold",children:z.numero})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Curso"}),(0,t.jsx)("p",{className:"font-semibold",children:z.curso})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Turma"}),(0,t.jsxs)("p",{className:"font-semibold",children:[z.turma," - ",z.ano,"º Ano"]})]})]}),(0,t.jsx)("div",{className:"rounded-xl border border-border overflow-hidden",children:(0,t.jsxs)("table",{className:"w-full",children:[(0,t.jsx)("thead",{children:(0,t.jsxs)("tr",{className:"bg-muted/50",children:[(0,t.jsx)("th",{className:"text-left py-3 px-4 font-semibold",children:"Disciplina"}),(0,t.jsx)("th",{className:"text-center py-3 px-2 font-semibold",children:"P1"}),(0,t.jsx)("th",{className:"text-center py-3 px-2 font-semibold",children:"P2"}),(0,t.jsx)("th",{className:"text-center py-3 px-2 font-semibold",children:"Trab."}),(0,t.jsx)("th",{className:"text-center py-3 px-2 font-semibold",children:"Exame"}),(0,t.jsx)("th",{className:"text-center py-3 px-4 font-semibold",children:"Média"}),(0,t.jsx)("th",{className:"text-center py-3 px-4 font-semibold",children:"Estado"})]})}),(0,t.jsx)("tbody",{children:m.ALUNO_DISCIPLINAS.map(e=>(0,t.jsxs)("tr",{className:"border-t border-border",children:[(0,t.jsxs)("td",{className:"py-3 px-4",children:[(0,t.jsx)("p",{className:"font-medium",children:e.nome}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:e.professor})]}),(0,t.jsx)("td",{className:"text-center py-3 px-2",children:e.notas.p1}),(0,t.jsx)("td",{className:"text-center py-3 px-2",children:e.notas.p2}),(0,t.jsx)("td",{className:"text-center py-3 px-2",children:e.notas.trabalho}),(0,t.jsx)("td",{className:"text-center py-3 px-2",children:e.notas.exame??"-"}),(0,t.jsx)("td",{className:"text-center py-3 px-4",children:(0,t.jsx)("span",{className:`font-bold ${null!==e.media?e.media>=10?"text-success":"text-destructive":""}`,children:e.media?.toFixed(1)??"-"})}),(0,t.jsx)("td",{className:"text-center py-3 px-4",children:(0,t.jsx)(c.Badge,{className:"Aprovado"===e.estado?"bg-success/20 text-success border-0":"Reprovado"===e.estado?"bg-destructive/20 text-destructive border-0":"bg-primary/20 text-primary border-0",children:e.estado})})]},e.id))})]})}),(0,t.jsxs)("div",{className:"flex gap-2 justify-end",children:[(0,t.jsxs)(o.Button,{variant:"outline",onClick:()=>window.print(),className:"gap-2",children:[(0,t.jsx)(j.Printer,{className:"w-4 h-4"}),"Imprimir"]}),(0,t.jsxs)(o.Button,{onClick:()=>V(z),className:"gap-2",children:[(0,t.jsx)(f.Download,{className:"w-4 h-4"}),"Exportar PDF"]})]})]})]})})]})})]})]})}e.s(["default",()=>S])}]);