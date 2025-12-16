module.exports=[60246,a=>{"use strict";let b=(0,a.i(70106).default)("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);a.s(["Users",()=>b],60246)},38783,(a,b,c)=>{"use strict";b.exports=a.r(42602).vendored["react-ssr"].ReactServerDOMTurbopackClient},53722,a=>{"use strict";let b=(0,a.i(70106).default)("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);a.s(["BookOpen",()=>b],53722)},3314,a=>{"use strict";let b=(0,a.i(70106).default)("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);a.s(["Shield",()=>b],3314)},93518,a=>{"use strict";let b=(0,a.i(70106).default)("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);a.s(["Award",()=>b],93518)},72692,a=>{"use strict";let b=(0,a.i(70106).default)("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);a.s(["Menu",()=>b],72692)},62036,a=>{"use strict";var b=a.i(87924),c=a.i(72131),d=a.i(86723),e=a.i(74290),f=a.i(1703),g=a.i(14800),h=a.i(91128),i=c,j=a.i(65802);function k(a,b){if("function"==typeof a)return a(b);null!=a&&(a.current=b)}class l extends i.Component{getSnapshotBeforeUpdate(a){let b=this.props.childRef.current;if(b&&a.isPresent&&!this.props.isPresent){let a=b.offsetParent,c=(0,h.isHTMLElement)(a)&&a.offsetWidth||0,d=this.props.sizeRef.current;d.height=b.offsetHeight||0,d.width=b.offsetWidth||0,d.top=b.offsetTop,d.left=b.offsetLeft,d.right=c-d.width-d.left}return null}componentDidUpdate(){}render(){return this.props.children}}function m({children:a,isPresent:d,anchorX:e,root:f}){let g=(0,i.useId)(),h=(0,i.useRef)(null),m=(0,i.useRef)({width:0,height:0,top:0,left:0,right:0}),{nonce:n}=(0,i.useContext)(j.MotionConfigContext),o=function(...a){return c.useCallback(function(...a){return b=>{let c=!1,d=a.map(a=>{let d=k(a,b);return c||"function"!=typeof d||(c=!0),d});if(c)return()=>{for(let b=0;b<d.length;b++){let c=d[b];"function"==typeof c?c():k(a[b],null)}}}}(...a),a)}(h,a?.ref);return(0,i.useInsertionEffect)(()=>{let{width:a,height:b,top:c,left:i,right:j}=m.current;if(d||!h.current||!a||!b)return;let k="left"===e?`left: ${i}`:`right: ${j}`;h.current.dataset.motionPopId=g;let l=document.createElement("style");n&&(l.nonce=n);let o=f??document.head;return o.appendChild(l),l.sheet&&l.sheet.insertRule(`
          [data-motion-pop-id="${g}"] {
            position: absolute !important;
            width: ${a}px !important;
            height: ${b}px !important;
            ${k}px !important;
            top: ${c}px !important;
          }
        `),()=>{o.contains(l)&&o.removeChild(l)}},[d]),(0,b.jsx)(l,{isPresent:d,childRef:h,sizeRef:m,children:i.cloneElement(a,{ref:o})})}let n=({children:a,initial:d,isPresent:f,onExitComplete:h,custom:i,presenceAffectsLayout:j,mode:k,anchorX:l,root:n})=>{let p=(0,e.useConstant)(o),q=(0,c.useId)(),r=!0,s=(0,c.useMemo)(()=>(r=!1,{id:q,initial:d,isPresent:f,custom:i,onExitComplete:a=>{for(let b of(p.set(a,!0),p.values()))if(!b)return;h&&h()},register:a=>(p.set(a,!1),()=>p.delete(a))}),[f,p,h]);return j&&r&&(s={...s}),(0,c.useMemo)(()=>{p.forEach((a,b)=>p.set(b,!1))},[f]),c.useEffect(()=>{f||p.size||!h||h()},[f]),"popLayout"===k&&(a=(0,b.jsx)(m,{isPresent:f,anchorX:l,root:n,children:a})),(0,b.jsx)(g.PresenceContext.Provider,{value:s,children:a})};function o(){return new Map}var p=a.i(20410);let q=a=>a.key||"";function r(a){let b=[];return c.Children.forEach(a,a=>{(0,c.isValidElement)(a)&&b.push(a)}),b}let s=({children:a,custom:g,initial:h=!0,onExitComplete:i,presenceAffectsLayout:j=!0,mode:k="sync",propagate:l=!1,anchorX:m="left",root:o})=>{let[s,t]=(0,p.usePresence)(l),u=(0,c.useMemo)(()=>r(a),[a]),v=l&&!s?[]:u.map(q),w=(0,c.useRef)(!0),x=(0,c.useRef)(u),y=(0,e.useConstant)(()=>new Map),[z,A]=(0,c.useState)(u),[B,C]=(0,c.useState)(u);(0,f.useIsomorphicLayoutEffect)(()=>{w.current=!1,x.current=u;for(let a=0;a<B.length;a++){let b=q(B[a]);v.includes(b)?y.delete(b):!0!==y.get(b)&&y.set(b,!1)}},[B,v.length,v.join("-")]);let D=[];if(u!==z){let a=[...u];for(let b=0;b<B.length;b++){let c=B[b],d=q(c);v.includes(d)||(a.splice(b,0,c),D.push(c))}return"wait"===k&&D.length&&(a=D),C(r(a)),A(u),null}let{forceRender:E}=(0,c.useContext)(d.LayoutGroupContext);return(0,b.jsx)(b.Fragment,{children:B.map(a=>{let c=q(a),d=(!l||!!s)&&(u===B||v.includes(c));return(0,b.jsx)(n,{isPresent:d,initial:(!w.current||!!h)&&void 0,custom:g,presenceAffectsLayout:j,mode:k,root:o,onExitComplete:d?void 0:()=>{if(!y.has(c))return;y.set(c,!0);let a=!0;y.forEach(b=>{b||(a=!1)}),a&&(E?.(),C(x.current),l&&t?.(),i&&i())},anchorX:m,children:a},c)})})};a.s(["AnimatePresence",()=>s],62036)},46842,a=>{"use strict";let b=(0,a.i(70106).default)("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);a.s(["User",()=>b],46842)},11300,39761,a=>{"use strict";var b=a.i(70106);let c=(0,b.default)("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);a.s(["ClipboardList",()=>c],11300);let d=(0,b.default)("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);a.s(["BarChart3",()=>d],39761)},77994,a=>{"use strict";var b=a.i(72131);function c(a){let c=b.useRef({value:a,previous:a});return b.useMemo(()=>(c.current.value!==a&&(c.current.previous=c.current.value,c.current.value=a),c.current.previous),[a])}a.s(["usePrevious",()=>c])},24669,a=>{"use strict";let b=(0,a.i(70106).default)("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);a.s(["TrendingUp",()=>b],24669)},18155,a=>{"use strict";var b=a.i(24231),c=a.i(23665),d=a.i(58042),e=a.i(94222),f=a.i(99738),g=(0,b.generateCategoricalChart)({chartName:"BarChart",GraphicalChild:c.Bar,defaultTooltipEventType:"axis",validateTooltipEventTypes:["axis","item"],axisComponents:[{axisType:"xAxis",AxisComp:d.XAxis},{axisType:"yAxis",AxisComp:e.YAxis}],formatAxisMap:f.formatAxisMap});a.s(["BarChart",()=>g])},71931,a=>{"use strict";let b=(0,a.i(70106).default)("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]);a.s(["Printer",()=>b],71931)},24722,a=>{"use strict";let b=(0,a.i(70106).default)("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);a.s(["FileSpreadsheet",()=>b],24722)},59306,a=>{"use strict";function b(a,b,c){if(0===a.length)return;let d=Object.keys(a[0]),e=new Blob(["\uFEFF"+[(c?d.map(a=>c[a]||a):d).join(";"),...a.map(a=>d.map(b=>{let c=a[b];return null==c?"":"string"==typeof c&&c.includes(";")?`"${c}"`:String(c)}).join(";"))].join("\n")],{type:"text/csv;charset=utf-8;"}),f=document.createElement("a"),g=URL.createObjectURL(e);f.setAttribute("href",g),f.setAttribute("download",`${b}.csv`),f.style.visibility="hidden",document.body.appendChild(f),f.click(),document.body.removeChild(f)}function c(a){return new Promise((b,c)=>{let d=new FileReader;d.onload=a=>{try{let c=(a.target?.result).split(/\r?\n/).filter(a=>a.trim());if(c.length<2)return void b([]);let d=c[0].split(/[;,\t]/).map(a=>a.trim().toLowerCase().replace(/\s+/g,"_")),e=c.slice(1).map(a=>{let b=a.split(/[;,\t]/).map(a=>a.trim().replace(/^"|"$/g,"")),c={};return d.forEach((a,d)=>{c[a]=b[d]||""}),c});b(e)}catch(a){c(a)}},d.onerror=()=>c(Error("Failed to read file")),d.readAsText(a)})}function d(a,b){let c=window.open("","_blank");if(!c)return;let d=`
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
  `}a.s(["exportToCSV",()=>b,"generateBoletimPDF",()=>e,"generatePrintContent",()=>d,"parseExcelFile",()=>c])}];

//# sourceMappingURL=_56596632._.js.map