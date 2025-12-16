module.exports=[77156,a=>{"use strict";let b=(0,a.i(70106).default)("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);a.s(["Eye",()=>b],77156)},17171,a=>{"use strict";var b=a.i(87924),c=a.i(72131),d=a.i(30553),e=c.forwardRef((a,c)=>(0,b.jsx)(d.Primitive.label,{...a,ref:c,onMouseDown:b=>{b.target.closest("button, input, select, textarea")||(a.onMouseDown?.(b),!b.defaultPrevented&&b.detail>1&&b.preventDefault())}}));e.displayName="Label";var f=a.i(97895);function g({className:a,...c}){return(0,b.jsx)(e,{"data-slot":"label",className:(0,f.cn)("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",a),...c})}a.s(["Label",()=>g],17171)},92258,a=>{"use strict";let b=(0,a.i(70106).default)("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);a.s(["Mail",()=>b],92258)},21958,a=>{"use strict";var b=a.i(87924),c=a.i(72131),d=a.i(7554),e=a.i(50104),f=a.i(24050),g=a.i(77192),h=a.i(30553),i=a.i(7827),j=a.i(25152),k=a.i(92843),l="Tabs",[m,n]=(0,e.createContextScope)(l,[f.createRovingFocusGroupScope]),o=(0,f.createRovingFocusGroupScope)(),[p,q]=m(l),r=c.forwardRef((a,c)=>{let{__scopeTabs:d,value:e,onValueChange:f,defaultValue:g,orientation:l="horizontal",dir:m,activationMode:n="automatic",...o}=a,q=(0,i.useDirection)(m),[r,s]=(0,j.useControllableState)({prop:e,onChange:f,defaultProp:g});return(0,b.jsx)(p,{scope:d,baseId:(0,k.useId)(),value:r,onValueChange:s,orientation:l,dir:q,activationMode:n,children:(0,b.jsx)(h.Primitive.div,{dir:q,"data-orientation":l,...o,ref:c})})});r.displayName=l;var s="TabsList",t=c.forwardRef((a,c)=>{let{__scopeTabs:d,loop:e=!0,...g}=a,i=q(s,d),j=o(d);return(0,b.jsx)(f.Root,{asChild:!0,...j,orientation:i.orientation,dir:i.dir,loop:e,children:(0,b.jsx)(h.Primitive.div,{role:"tablist","aria-orientation":i.orientation,...g,ref:c})})});t.displayName=s;var u="TabsTrigger",v=c.forwardRef((a,c)=>{let{__scopeTabs:e,value:g,disabled:i=!1,...j}=a,k=q(u,e),l=o(e),m=y(k.baseId,g),n=z(k.baseId,g),p=g===k.value;return(0,b.jsx)(f.Item,{asChild:!0,...l,focusable:!i,active:p,children:(0,b.jsx)(h.Primitive.button,{type:"button",role:"tab","aria-selected":p,"aria-controls":n,"data-state":p?"active":"inactive","data-disabled":i?"":void 0,disabled:i,id:m,...j,ref:c,onMouseDown:(0,d.composeEventHandlers)(a.onMouseDown,a=>{i||0!==a.button||!1!==a.ctrlKey?a.preventDefault():k.onValueChange(g)}),onKeyDown:(0,d.composeEventHandlers)(a.onKeyDown,a=>{[" ","Enter"].includes(a.key)&&k.onValueChange(g)}),onFocus:(0,d.composeEventHandlers)(a.onFocus,()=>{let a="manual"!==k.activationMode;p||i||!a||k.onValueChange(g)})})})});v.displayName=u;var w="TabsContent",x=c.forwardRef((a,d)=>{let{__scopeTabs:e,value:f,forceMount:i,children:j,...k}=a,l=q(w,e),m=y(l.baseId,f),n=z(l.baseId,f),o=f===l.value,p=c.useRef(o);return c.useEffect(()=>{let a=requestAnimationFrame(()=>p.current=!1);return()=>cancelAnimationFrame(a)},[]),(0,b.jsx)(g.Presence,{present:i||o,children:({present:c})=>(0,b.jsx)(h.Primitive.div,{"data-state":o?"active":"inactive","data-orientation":l.orientation,role:"tabpanel","aria-labelledby":m,hidden:!c,id:n,tabIndex:0,...k,ref:d,style:{...a.style,animationDuration:p.current?"0s":void 0},children:c&&j})})});function y(a,b){return`${a}-trigger-${b}`}function z(a,b){return`${a}-content-${b}`}x.displayName=w;var A=a.i(97895);function B({className:a,...c}){return(0,b.jsx)(r,{"data-slot":"tabs",className:(0,A.cn)("flex flex-col gap-2",a),...c})}function C({className:a,...c}){return(0,b.jsx)(t,{"data-slot":"tabs-list",className:(0,A.cn)("bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]",a),...c})}function D({className:a,...c}){return(0,b.jsx)(v,{"data-slot":"tabs-trigger",className:(0,A.cn)("data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",a),...c})}function E({className:a,...c}){return(0,b.jsx)(x,{"data-slot":"tabs-content",className:(0,A.cn)("flex-1 outline-none",a),...c})}a.s(["Tabs",()=>B,"TabsContent",()=>E,"TabsList",()=>C,"TabsTrigger",()=>D],21958)},24569,a=>{"use strict";let b=(0,a.i(70106).default)("SquarePen",[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",key:"1m0v6g"}],["path",{d:"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",key:"ohrbg2"}]]);a.s(["Edit",()=>b],24569)},63519,a=>{"use strict";let b=(0,a.i(70106).default)("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);a.s(["Phone",()=>b],63519)},24722,a=>{"use strict";let b=(0,a.i(70106).default)("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);a.s(["FileSpreadsheet",()=>b],24722)},59306,a=>{"use strict";function b(a,b,c){if(0===a.length)return;let d=Object.keys(a[0]),e=new Blob(["\uFEFF"+[(c?d.map(a=>c[a]||a):d).join(";"),...a.map(a=>d.map(b=>{let c=a[b];return null==c?"":"string"==typeof c&&c.includes(";")?`"${c}"`:String(c)}).join(";"))].join("\n")],{type:"text/csv;charset=utf-8;"}),f=document.createElement("a"),g=URL.createObjectURL(e);f.setAttribute("href",g),f.setAttribute("download",`${b}.csv`),f.style.visibility="hidden",document.body.appendChild(f),f.click(),document.body.removeChild(f)}function c(a){return new Promise((b,c)=>{let d=new FileReader;d.onload=a=>{try{let c=(a.target?.result).split(/\r?\n/).filter(a=>a.trim());if(c.length<2)return void b([]);let d=c[0].split(/[;,\t]/).map(a=>a.trim().toLowerCase().replace(/\s+/g,"_")),e=c.slice(1).map(a=>{let b=a.split(/[;,\t]/).map(a=>a.trim().replace(/^"|"$/g,"")),c={};return d.forEach((a,d)=>{c[a]=b[d]||""}),c});b(e)}catch(a){c(a)}},d.onerror=()=>c(Error("Failed to read file")),d.readAsText(a)})}function d(a,b){let c=window.open("","_blank");if(!c)return;let d=`
    <!DOCTYPE html>
    <html lang="pt-AO">
    <head>
      <meta charset="UTF-8">
      <title>${a}</title>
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
      ${b}
      <script>
        window.onload = function() {
          window.print();
        }
      </script>
    </body>
    </html>
  `;c.document.write(d),c.document.close()}function e(a,b,c,d){let e=b.filter(a=>null!==a.media).reduce((a,b)=>a+(b.media||0),0)/b.filter(a=>null!==a.media).length;return`
    <div class="header">
      <h1>Instituto Polit\xe9cnico do Mayombe</h1>
      <p>Boletim de Notas - ${c} - ${d}</p>
    </div>

    <div class="info-grid">
      <div class="info-item">
        <label>Aluno</label>
        <span>${a.nome}</span>
      </div>
      <div class="info-item">
        <label>N\xfamero</label>
        <span>${a.numero}</span>
      </div>
      <div class="info-item">
        <label>Curso</label>
        <span>${a.curso}</span>
      </div>
      <div class="info-item">
        <label>Turma / Ano</label>
        <span>${a.turma} - ${a.ano}\xba Ano</span>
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
        ${b.map(a=>`
          <tr>
            <td>${a.nome}</td>
            <td>${a.professor}</td>
            <td class="text-center">${a.notas.p1}</td>
            <td class="text-center">${a.notas.p2}</td>
            <td class="text-center">${a.notas.trabalho}</td>
            <td class="text-center">${a.notas.exame??"-"}</td>
            <td class="text-center font-bold ${null!==a.media?a.media>=10?"text-success":"text-danger":""}">${a.media?.toFixed(1)??"-"}</td>
            <td class="text-center">
              <span class="badge ${"Aprovado"===a.estado?"badge-success":"Reprovado"===a.estado?"badge-danger":"badge-warning"}">${a.estado}</span>
            </td>
          </tr>
        `).join("")}
      </tbody>
      <tfoot>
        <tr>
          <td colspan="6" style="text-align: right; font-weight: 600;">M\xe9dia Geral:</td>
          <td class="text-center font-bold ${e>=10?"text-success":"text-danger"}">${e.toFixed(1)}</td>
          <td class="text-center">
            <span class="badge ${e>=10?"badge-success":"badge-danger"}">${e>=10?"Aprovado":"Reprovado"}</span>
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
  `}a.s(["exportToCSV",()=>b,"generateBoletimPDF",()=>e,"generatePrintContent",()=>d,"parseExcelFile",()=>c])},73570,a=>{"use strict";let b=(0,a.i(70106).default)("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);a.s(["AlertTriangle",()=>b],73570)},84505,a=>{"use strict";let b=(0,a.i(70106).default)("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);a.s(["Download",()=>b],84505)},81560,a=>{"use strict";let b=(0,a.i(70106).default)("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);a.s(["Trash2",()=>b],81560)},50522,a=>{"use strict";var b=a.i(11989);a.s(["ChevronRight",()=>b.default])},86875,17755,81402,a=>{"use strict";var b=a.i(87924),c=a.i(72131),d=a.i(46271),e=a.i(62036),f=a.i(97895);function g({className:a,...c}){return(0,b.jsx)("div",{"data-slot":"table-container",className:"relative w-full overflow-x-auto",children:(0,b.jsx)("table",{"data-slot":"table",className:(0,f.cn)("w-full caption-bottom text-sm",a),...c})})}function h({className:a,...c}){return(0,b.jsx)("thead",{"data-slot":"table-header",className:(0,f.cn)("[&_tr]:border-b",a),...c})}function i({className:a,...c}){return(0,b.jsx)("tbody",{"data-slot":"table-body",className:(0,f.cn)("[&_tr:last-child]:border-0",a),...c})}function j({className:a,...c}){return(0,b.jsx)("tr",{"data-slot":"table-row",className:(0,f.cn)("hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",a),...c})}function k({className:a,...c}){return(0,b.jsx)("th",{"data-slot":"table-head",className:(0,f.cn)("text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",a),...c})}function l({className:a,...c}){return(0,b.jsx)("td",{"data-slot":"table-cell",className:(0,f.cn)("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",a),...c})}var m=a.i(5522),n=a.i(40695),o=a.i(87682),p=a.i(87532),q=a.i(70106);let r=(0,q.default)("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);var s=a.i(50522),t=a.i(24722),u=a.i(4720);function v({data:a,columns:q,searchable:v=!0,searchPlaceholder:w="Pesquisar...",searchKeys:x=[],exportable:y=!0,pageSize:z=10,onRowClick:A,emptyMessage:B="Nenhum registo encontrado"}){let[C,D]=(0,c.useState)(""),[E,F]=(0,c.useState)(1),[G,H]=(0,c.useState)(z),I=a.filter(a=>{if(!C)return!0;let b=C.toLowerCase();return x.length>0?x.some(c=>String(a[c]).toLowerCase().includes(b)):Object.values(a).some(a=>String(a).toLowerCase().includes(b))}),J=Math.ceil(I.length/G),K=(E-1)*G,L=I.slice(K,K+G);return(0,b.jsxs)("div",{className:"space-y-4",children:[(0,b.jsxs)("div",{className:"flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between",children:[v&&(0,b.jsxs)("div",{className:"relative w-full sm:w-80",children:[(0,b.jsx)(p.Search,{className:"absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"}),(0,b.jsx)(m.Input,{placeholder:w,value:C,onChange:a=>{D(a.target.value),F(1)},className:"pl-9"})]}),(0,b.jsx)("div",{className:"flex items-center gap-2",children:y&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(n.Button,{variant:"outline",size:"sm",onClick:()=>{let a=q.map(a=>a.label).join(","),b=I.map(a=>q.map(b=>`"${String(a[b.key]||"")}"`).join(",")).join("\n"),c=new Blob([`${a}
${b}`],{type:"text/csv;charset=utf-8;"}),d=document.createElement("a");d.href=URL.createObjectURL(c),d.download=`export_${new Date().toISOString().split("T")[0]}.csv`,d.click()},children:[(0,b.jsx)(t.FileSpreadsheet,{className:"w-4 h-4 mr-2"}),"CSV"]}),(0,b.jsxs)(n.Button,{variant:"outline",size:"sm",children:[(0,b.jsx)(u.FileText,{className:"w-4 h-4 mr-2"}),"PDF"]})]})})]}),(0,b.jsx)("div",{className:"rounded-xl border border-border overflow-hidden bg-card",children:(0,b.jsxs)(g,{children:[(0,b.jsx)(h,{children:(0,b.jsx)(j,{className:"bg-muted/50 hover:bg-muted/50",children:q.map(a=>(0,b.jsx)(k,{className:(0,f.cn)("font-semibold",a.className),children:a.label},String(a.key)))})}),(0,b.jsx)(i,{children:(0,b.jsx)(e.AnimatePresence,{mode:"popLayout",children:0===L.length?(0,b.jsx)(j,{children:(0,b.jsx)(l,{colSpan:q.length,className:"h-32 text-center text-muted-foreground",children:B})}):L.map((a,c)=>(0,b.jsx)(d.motion.tr,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{delay:.02*c},className:(0,f.cn)("border-b border-border last:border-0 hover:bg-muted/50 transition-colors",A&&"cursor-pointer"),onClick:()=>A?.(a),children:q.map(c=>(0,b.jsx)(l,{className:c.className,children:c.render?c.render(a):String(a[c.key]||"-")},String(c.key)))},c))})})]})}),(0,b.jsxs)("div",{className:"flex flex-col sm:flex-row gap-4 items-center justify-between",children:[(0,b.jsxs)("div",{className:"flex items-center gap-2 text-sm text-muted-foreground",children:[(0,b.jsx)("span",{children:"Mostrar"}),(0,b.jsxs)(o.Select,{value:String(G),onValueChange:a=>{H(Number(a)),F(1)},children:[(0,b.jsx)(o.SelectTrigger,{className:"w-20 h-8",children:(0,b.jsx)(o.SelectValue,{})}),(0,b.jsxs)(o.SelectContent,{children:[(0,b.jsx)(o.SelectItem,{value:"5",children:"5"}),(0,b.jsx)(o.SelectItem,{value:"10",children:"10"}),(0,b.jsx)(o.SelectItem,{value:"20",children:"20"}),(0,b.jsx)(o.SelectItem,{value:"50",children:"50"})]})]}),(0,b.jsxs)("span",{children:["de ",I.length," registos"]})]}),(0,b.jsxs)("div",{className:"flex items-center gap-2",children:[(0,b.jsx)(n.Button,{variant:"outline",size:"icon",className:"h-8 w-8 bg-transparent",onClick:()=>F(a=>Math.max(1,a-1)),disabled:1===E,children:(0,b.jsx)(r,{className:"w-4 h-4"})}),(0,b.jsx)("div",{className:"flex items-center gap-1",children:Array.from({length:Math.min(5,J)},(a,c)=>{let d;return d=J<=5||E<=3?c+1:E>=J-2?J-4+c:E-2+c,(0,b.jsx)(n.Button,{variant:E===d?"default":"ghost",size:"icon",className:"h-8 w-8",onClick:()=>F(d),children:d},d)})}),(0,b.jsx)(n.Button,{variant:"outline",size:"icon",className:"h-8 w-8 bg-transparent",onClick:()=>F(a=>Math.min(J,a+1)),disabled:E===J,children:(0,b.jsx)(s.ChevronRight,{className:"w-4 h-4"})})]})]})]})}a.s(["DataTable",()=>v],86875);let w=(0,q.default)("Ellipsis",[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]]);a.s(["MoreHorizontal",()=>w],17755);let x=(0,q.default)("Key",[["path",{d:"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4",key:"g0fldk"}],["path",{d:"m21 2-9.6 9.6",key:"1j0ho8"}],["circle",{cx:"7.5",cy:"15.5",r:"5.5",key:"yqb3hr"}]]);a.s(["Key",()=>x],81402)}];

//# sourceMappingURL=_1e79630c._.js.map