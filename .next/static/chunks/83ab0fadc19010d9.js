(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,25652,e=>{"use strict";let t=(0,e.i(75254).default)("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);e.s(["TrendingUp",()=>t],25652)},9694,e=>{"use strict";var t=e.i(83966),a=e.i(75225),r=e.i(85183),i=e.i(93230),s=e.i(44171),n=(0,t.generateCategoricalChart)({chartName:"BarChart",GraphicalChild:a.Bar,defaultTooltipEventType:"axis",validateTooltipEventTypes:["axis","item"],axisComponents:[{axisType:"xAxis",AxisComp:r.XAxis},{axisType:"yAxis",AxisComp:i.YAxis}],formatAxisMap:s.formatAxisMap});e.s(["BarChart",()=>n])},1725,237,e=>{"use strict";var t=e.i(83966),a=e.i(71645),r=e.i(7670),i=e.i(73050),s=e.i(71223),n=e.i(86966),l=e.i(29873),o=e.i(78948),d=e.i(98892),c=e.i(72733),p=e.i(38279),u=e.i(97865),x=e.i(69212),m=e.i(62728),h=e.i(94395),f=e.i(98770),y=e.i(81977),b=["layout","type","stroke","connectNulls","isRange","ref"],g=["key"];function v(e){return(v="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function j(e,t){if(null==e)return{};var a,r,i=function(e,t){if(null==e)return{};var a={};for(var r in e)if(Object.prototype.hasOwnProperty.call(e,r)){if(t.indexOf(r)>=0)continue;a[r]=e[r]}return a}(e,t);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(e);for(r=0;r<s.length;r++)a=s[r],!(t.indexOf(a)>=0)&&Object.prototype.propertyIsEnumerable.call(e,a)&&(i[a]=e[a])}return i}function A(){return(A=Object.assign.bind()).apply(this,arguments)}function C(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,r)}return a}function N(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?C(Object(a),!0).forEach(function(t){O(e,t,a[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):C(Object(a)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))})}return e}function S(e,t){for(var a=0;a<t.length;a++){var r=t[a];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,P(r.key),r)}}function T(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(T=function(){return!!e})()}function E(e){return(E=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function w(e,t){return(w=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}function O(e,t,a){return(t=P(t))in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function P(e){var t=function(e,t){if("object"!=v(e)||!e)return e;var a=e[Symbol.toPrimitive];if(void 0!==a){var r=a.call(e,t||"default");if("object"!=v(r))return r;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==v(t)?t:t+""}var I=function(e){var t,p;function m(){var e,t,a;if(!(this instanceof m))throw TypeError("Cannot call a class as a function");for(var r=arguments.length,i=Array(r),n=0;n<r;n++)i[n]=arguments[n];return t=m,a=[].concat(i),t=E(t),O(e=function(e,t){if(t&&("object"===v(t)||"function"==typeof t))return t;if(void 0!==t)throw TypeError("Derived constructors may only return object or undefined");var a=e;if(void 0===a)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return a}(this,T()?Reflect.construct(t,a||[],E(this).constructor):t.apply(this,a)),"state",{isAnimationFinished:!0}),O(e,"id",(0,h.uniqueId)("recharts-area-")),O(e,"handleAnimationEnd",function(){var t=e.props.onAnimationEnd;e.setState({isAnimationFinished:!0}),(0,s.default)(t)&&t()}),O(e,"handleAnimationStart",function(){var t=e.props.onAnimationStart;e.setState({isAnimationFinished:!1}),(0,s.default)(t)&&t()}),e}if("function"!=typeof e&&null!==e)throw TypeError("Super expression must either be null or a function");return m.prototype=Object.create(e&&e.prototype,{constructor:{value:m,writable:!0,configurable:!0}}),Object.defineProperty(m,"prototype",{writable:!1}),e&&w(m,e),t=[{key:"renderDots",value:function(e,t,r){var i=this.props.isAnimationActive,s=this.state.isAnimationFinished;if(i&&!s)return null;var n=this.props,l=n.dot,o=n.points,d=n.dataKey,c=(0,y.filterProps)(this.props,!1),p=(0,y.filterProps)(l,!0),x=o.map(function(e,t){var a=N(N(N({key:"dot-".concat(t),r:3},c),p),{},{index:t,cx:e.x,cy:e.y,dataKey:d,value:e.value,payload:e.payload,points:o});return m.renderDotItem(l,a)}),h={clipPath:e?"url(#clipPath-".concat(t?"":"dots-").concat(r,")"):null};return a.default.createElement(u.Layer,A({className:"recharts-area-dots"},h),x)}},{key:"renderHorizontalRect",value:function(e){var t=this.props,r=t.baseLine,i=t.points,s=t.strokeWidth,l=i[0].x,o=i[i.length-1].x,d=e*Math.abs(l-o),c=(0,n.default)(i.map(function(e){return e.y||0}));return((0,h.isNumber)(r)&&"number"==typeof r?c=Math.max(r,c):r&&Array.isArray(r)&&r.length&&(c=Math.max((0,n.default)(r.map(function(e){return e.y||0})),c)),(0,h.isNumber)(c))?a.default.createElement("rect",{x:l<o?l:l-d,y:0,width:d,height:Math.floor(c+(s?parseInt("".concat(s),10):1))}):null}},{key:"renderVerticalRect",value:function(e){var t=this.props,r=t.baseLine,i=t.points,s=t.strokeWidth,l=i[0].y,o=i[i.length-1].y,d=e*Math.abs(l-o),c=(0,n.default)(i.map(function(e){return e.x||0}));return((0,h.isNumber)(r)&&"number"==typeof r?c=Math.max(r,c):r&&Array.isArray(r)&&r.length&&(c=Math.max((0,n.default)(r.map(function(e){return e.x||0})),c)),(0,h.isNumber)(c))?a.default.createElement("rect",{x:0,y:l<o?l:l-d,width:c+(s?parseInt("".concat(s),10):1),height:Math.floor(d)}):null}},{key:"renderClipRect",value:function(e){return"vertical"===this.props.layout?this.renderVerticalRect(e):this.renderHorizontalRect(e)}},{key:"renderAreaStatically",value:function(e,t,r,i){var s=this.props,n=s.layout,l=s.type,o=s.stroke,d=s.connectNulls,p=s.isRange,x=(s.ref,j(s,b));return a.default.createElement(u.Layer,{clipPath:r?"url(#clipPath-".concat(i,")"):null},a.default.createElement(c.Curve,A({},(0,y.filterProps)(x,!0),{points:e,connectNulls:d,type:l,baseLine:t,layout:n,stroke:"none",className:"recharts-area-area"})),"none"!==o&&a.default.createElement(c.Curve,A({},(0,y.filterProps)(this.props,!1),{className:"recharts-area-curve",layout:n,type:l,connectNulls:d,fill:"none",points:e})),"none"!==o&&p&&a.default.createElement(c.Curve,A({},(0,y.filterProps)(this.props,!1),{className:"recharts-area-curve",layout:n,type:l,connectNulls:d,fill:"none",points:t})))}},{key:"renderAreaWithAnimation",value:function(e,t){var r=this,s=this.props,n=s.points,d=s.baseLine,c=s.isAnimationActive,p=s.animationBegin,x=s.animationDuration,m=s.animationEasing,f=s.animationId,y=this.state,b=y.prevPoints,g=y.prevBaseLine;return a.default.createElement(i.default,{begin:p,duration:x,isActive:c,easing:m,from:{t:0},to:{t:1},key:"area-".concat(f),onAnimationEnd:this.handleAnimationEnd,onAnimationStart:this.handleAnimationStart},function(i){var s=i.t;if(b){var c,p=b.length/n.length,x=n.map(function(e,t){var a=Math.floor(t*p);if(b[a]){var r=b[a],i=(0,h.interpolateNumber)(r.x,e.x),n=(0,h.interpolateNumber)(r.y,e.y);return N(N({},e),{},{x:i(s),y:n(s)})}return e});return c=(0,h.isNumber)(d)&&"number"==typeof d?(0,h.interpolateNumber)(g,d)(s):(0,l.default)(d)||(0,o.default)(d)?(0,h.interpolateNumber)(g,0)(s):d.map(function(e,t){var a=Math.floor(t*p);if(g[a]){var r=g[a],i=(0,h.interpolateNumber)(r.x,e.x),n=(0,h.interpolateNumber)(r.y,e.y);return N(N({},e),{},{x:i(s),y:n(s)})}return e}),r.renderAreaStatically(x,c,e,t)}return a.default.createElement(u.Layer,null,a.default.createElement("defs",null,a.default.createElement("clipPath",{id:"animationClipPath-".concat(t)},r.renderClipRect(s))),a.default.createElement(u.Layer,{clipPath:"url(#animationClipPath-".concat(t,")")},r.renderAreaStatically(n,d,e,t)))})}},{key:"renderArea",value:function(e,t){var a=this.props,r=a.points,i=a.baseLine,s=a.isAnimationActive,n=this.state,l=n.prevPoints,o=n.prevBaseLine,c=n.totalLength;return s&&r&&r.length&&(!l&&c>0||!(0,d.default)(l,r)||!(0,d.default)(o,i))?this.renderAreaWithAnimation(e,t):this.renderAreaStatically(r,i,e,t)}},{key:"render",value:function(){var e,t=this.props,i=t.hide,s=t.dot,n=t.points,o=t.className,d=t.top,c=t.left,p=t.xAxis,m=t.yAxis,h=t.width,f=t.height,b=t.isAnimationActive,g=t.id;if(i||!n||!n.length)return null;var v=this.state.isAnimationFinished,j=1===n.length,A=(0,r.default)("recharts-area",o),C=p&&p.allowDataOverflow,N=m&&m.allowDataOverflow,S=C||N,T=(0,l.default)(g)?this.id:g,E=null!=(e=(0,y.filterProps)(s,!1))?e:{r:3,strokeWidth:2},w=E.r,O=E.strokeWidth,P=((0,y.hasClipDot)(s)?s:{}).clipDot,I=void 0===P||P,D=2*(void 0===w?3:w)+(void 0===O?2:O);return a.default.createElement(u.Layer,{className:A},C||N?a.default.createElement("defs",null,a.default.createElement("clipPath",{id:"clipPath-".concat(T)},a.default.createElement("rect",{x:C?c:c-h/2,y:N?d:d-f/2,width:C?h:2*h,height:N?f:2*f})),!I&&a.default.createElement("clipPath",{id:"clipPath-dots-".concat(T)},a.default.createElement("rect",{x:c-D/2,y:d-D/2,width:h+D,height:f+D}))):null,j?null:this.renderArea(S,T),(s||j)&&this.renderDots(S,I,T),(!b||v)&&x.LabelList.renderCallByParent(this.props,n))}}],p=[{key:"getDerivedStateFromProps",value:function(e,t){return e.animationId!==t.prevAnimationId?{prevAnimationId:e.animationId,curPoints:e.points,curBaseLine:e.baseLine,prevPoints:t.curPoints,prevBaseLine:t.curBaseLine}:e.points!==t.curPoints||e.baseLine!==t.curBaseLine?{curPoints:e.points,curBaseLine:e.baseLine}:null}}],t&&S(m.prototype,t),p&&S(m,p),Object.defineProperty(m,"prototype",{writable:!1}),m}(a.PureComponent);O(I,"displayName","Area"),O(I,"defaultProps",{stroke:"#3182bd",fill:"#3182bd",fillOpacity:.6,xAxisId:0,yAxisId:0,legendType:"line",connectNulls:!1,points:[],dot:!1,activeDot:!0,hide:!1,isAnimationActive:!m.Global.isSsr,animationBegin:0,animationDuration:1500,animationEasing:"ease"}),O(I,"getBaseValue",function(e,t,a,r){var i=e.layout,s=e.baseValue,n=t.props.baseValue,l=null!=n?n:s;if((0,h.isNumber)(l)&&"number"==typeof l)return l;var o="horizontal"===i?r:a,d=o.scale.domain();if("number"===o.type){var c=Math.max(d[0],d[1]),p=Math.min(d[0],d[1]);return"dataMin"===l?p:"dataMax"===l||c<0?c:Math.max(Math.min(d[0],d[1]),0)}return"dataMin"===l?d[0]:"dataMax"===l?d[1]:d[0]}),O(I,"getComposedData",function(e){var t,a=e.props,r=e.item,i=e.xAxis,s=e.yAxis,n=e.xAxisTicks,l=e.yAxisTicks,o=e.bandSize,d=e.dataKey,c=e.stackedData,p=e.dataStartIndex,u=e.displayedData,x=e.offset,m=a.layout,h=c&&c.length,y=I.getBaseValue(a,r,i,s),b="horizontal"===m,g=!1,v=u.map(function(e,t){h?a=c[p+t]:Array.isArray(a=(0,f.getValueByDataKey)(e,d))?g=!0:a=[y,a];var a,r=null==a[1]||h&&null==(0,f.getValueByDataKey)(e,d);return b?{x:(0,f.getCateCoordinateOfLine)({axis:i,ticks:n,bandSize:o,entry:e,index:t}),y:r?null:s.scale(a[1]),value:a,payload:e}:{x:r?null:i.scale(a[1]),y:(0,f.getCateCoordinateOfLine)({axis:s,ticks:l,bandSize:o,entry:e,index:t}),value:a,payload:e}});return t=h||g?v.map(function(e){var t=Array.isArray(e.value)?e.value[0]:null;return b?{x:e.x,y:null!=t&&null!=e.y?s.scale(t):null}:{x:null!=t?i.scale(t):null,y:e.y}}):b?s.scale(y):i.scale(y),N({points:v,baseLine:t,layout:m,isRange:g},x)}),O(I,"renderDotItem",function(e,t){var i;if(a.default.isValidElement(e))i=a.default.cloneElement(e,t);else if((0,s.default)(e))i=e(t);else{var n=(0,r.default)("recharts-area-dot","boolean"!=typeof e?e.className:""),l=t.key,o=j(t,g);i=a.default.createElement(p.Dot,A({},o,{key:l,className:n}))}return i}),e.s(["Area",()=>I],237);var D=e.i(85183),k=e.i(93230),R=e.i(44171),M=(0,t.generateCategoricalChart)({chartName:"AreaChart",GraphicalChild:I,axisComponents:[{axisType:"xAxis",AxisComp:D.XAxis},{axisType:"yAxis",AxisComp:k.YAxis}],formatAxisMap:R.formatAxisMap});e.s(["AreaChart",()=>M],1725)},3281,e=>{"use strict";let t=(0,e.i(75254).default)("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]);e.s(["Printer",()=>t],3281)},94918,e=>{"use strict";let t=(0,e.i(75254).default)("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);e.s(["FileSpreadsheet",()=>t],94918)},48851,e=>{"use strict";function t(e,t,a){if(0===e.length)return;let r=Object.keys(e[0]),i=new Blob(["\uFEFF"+[(a?r.map(e=>a[e]||e):r).join(";"),...e.map(e=>r.map(t=>{let a=e[t];return null==a?"":"string"==typeof a&&a.includes(";")?`"${a}"`:String(a)}).join(";"))].join("\n")],{type:"text/csv;charset=utf-8;"}),s=document.createElement("a"),n=URL.createObjectURL(i);s.setAttribute("href",n),s.setAttribute("download",`${t}.csv`),s.style.visibility="hidden",document.body.appendChild(s),s.click(),document.body.removeChild(s)}function a(e){return new Promise((t,a)=>{let r=new FileReader;r.onload=e=>{try{let a=(e.target?.result).split(/\r?\n/).filter(e=>e.trim());if(a.length<2)return void t([]);let r=a[0].split(/[;,\t]/).map(e=>e.trim().toLowerCase().replace(/\s+/g,"_")),i=a.slice(1).map(e=>{let t=e.split(/[;,\t]/).map(e=>e.trim().replace(/^"|"$/g,"")),a={};return r.forEach((e,r)=>{a[e]=t[r]||""}),a});t(i)}catch(e){a(e)}},r.onerror=()=>a(Error("Failed to read file")),r.readAsText(e)})}function r(e,t){let a=window.open("","_blank");if(!a)return;let r=`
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
  `;a.document.write(r),a.document.close()}function i(e,t,a,r){let i=t.filter(e=>null!==e.media).reduce((e,t)=>e+(t.media||0),0)/t.filter(e=>null!==e.media).length;return`
    <div class="header">
      <h1>Instituto Polit\xe9cnico do Mayombe</h1>
      <p>Boletim de Notas - ${a} - ${r}</p>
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
          <td class="text-center font-bold ${i>=10?"text-success":"text-danger"}">${i.toFixed(1)}</td>
          <td class="text-center">
            <span class="badge ${i>=10?"badge-success":"badge-danger"}">${i>=10?"Aprovado":"Reprovado"}</span>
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
  `}e.s(["exportToCSV",()=>t,"generateBoletimPDF",()=>i,"generatePrintContent",()=>r,"parseExcelFile",()=>a])},64530,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(18566),i=e.i(46932),s=e.i(91432),n=e.i(8492),l=e.i(31208),o=e.i(70065),d=e.i(67881),c=e.i(94179),p=e.i(62870),u=e.i(27250),x=e.i(48851),m=e.i(17923),h=e.i(94918),f=e.i(78583),y=e.i(25652),b=e.i(61911),g=e.i(32095),v=e.i(42009),j=e.i(3281),A=e.i(87316),C=e.i(63544),N=e.i(9694),S=e.i(75225),T=e.i(85183),E=e.i(93230),w=e.i(72526),O=e.i(34239),P=e.i(44098),I=e.i(33808),D=e.i(38814),k=e.i(22787),R=e.i(1725),M=e.i(237),F=e.i(20682);function B(){let e=(0,r.useRouter)(),{user:B,isAuthenticated:$}=(0,s.useAuth)(),{toast:L}=(0,F.useToast)(),[_,V]=(0,a.useState)("REL001"),[U,z]=(0,a.useState)("all"),[G,H]=(0,a.useState)("TRI002");if((0,a.useEffect)(()=>{$&&B?.type==="admin"||e.push("/")},[$,B,e]),!$||B?.type!=="admin")return null;let K=["#2563EB","#14B8A6","#F97316","#F43F5E","#0EA5E9"];return(0,t.jsxs)("div",{className:"min-h-screen bg-background",children:[(0,t.jsx)(n.DashboardSidebar,{}),(0,t.jsxs)("div",{className:"ml-64 transition-all duration-300",children:[(0,t.jsx)(l.DashboardHeader,{}),(0,t.jsx)("main",{className:"p-6",children:(0,t.jsxs)(i.motion.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},className:"space-y-6",children:[(0,t.jsxs)("div",{className:"flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between",children:[(0,t.jsxs)("div",{children:[(0,t.jsxs)("h1",{className:"text-2xl font-bold flex items-center gap-2",children:[(0,t.jsx)(m.BarChart3,{className:"w-7 h-7 text-primary"}),"Relatórios"]}),(0,t.jsx)("p",{className:"text-muted-foreground",children:"Análises e estatísticas do sistema"})]}),(0,t.jsxs)("div",{className:"flex gap-2",children:[(0,t.jsxs)(d.Button,{variant:"outline",onClick:()=>{let e=u.RELATORIOS_DISPONIVEIS.find(e=>e.id===_),t=[],a={};switch(_){case"REL001":t=u.COMPARATIVO_TRIMESTRES.map(e=>({turma:e.turma,t1:e.t1,t2:e.t2,t3:e.t3||""})),a={turma:"Turma",t1:"1º Trim.",t2:"2º Trim.",t3:"3º Trim."};break;case"REL002":t=u.DESEMPENHO_DISCIPLINAS.map(e=>({disciplina:e.disciplina,media:e.media,aprovados:`${e.aprovados}%`})),a={disciplina:"Disciplina",media:"Média",aprovados:"Taxa Aprovação"};break;case"REL005":t=u.EVOLUCAO_MATRICULAS,a={ano:"Ano",alunos:"Alunos",professores:"Professores"};break;default:t=u.DISTRIBUICAO_CURSOS.map(e=>({curso:e.nome,alunos:e.value})),a={curso:"Curso",alunos:"Alunos"}}(0,x.exportToCSV)(t,`${e?.nome.replace(/ /g,"_")}_${new Date().toISOString().split("T")[0]}`,a),L({title:"Exportação concluída",description:`Relat\xf3rio "${e?.nome}" exportado com sucesso.`})},className:"gap-2 bg-transparent",children:[(0,t.jsx)(h.FileSpreadsheet,{className:"w-4 h-4"}),"Excel"]}),(0,t.jsxs)(d.Button,{variant:"outline",onClick:()=>{let e=u.RELATORIOS_DISPONIVEIS.find(e=>e.id===_),t=`
      <div class="header">
        <h1>Instituto Polit\xe9cnico do Mayombe</h1>
        <p>${e?.nome}</p>
        <p style="margin-top: 10px;">Gerado em: ${new Date().toLocaleDateString("pt-AO",{dateStyle:"full"})}</p>
      </div>

      <div class="info-grid" style="grid-template-columns: repeat(4, 1fr);">
        <div class="info-item">
          <label>Total Alunos</label>
          <span>${u.ADMIN_STATS.totalAlunos}</span>
        </div>
        <div class="info-item">
          <label>Professores</label>
          <span>${u.ADMIN_STATS.totalProfessores}</span>
        </div>
        <div class="info-item">
          <label>Taxa Aprova\xe7\xe3o</label>
          <span>${u.ADMIN_STATS.taxaAprovacao}%</span>
        </div>
        <div class="info-item">
          <label>M\xe9dia Geral</label>
          <span>${u.ADMIN_STATS.mediaGeral}</span>
        </div>
      </div>

      <h3 style="margin: 20px 0 10px; color: #0F172A;">Comparativo por Turma</h3>
      <table>
        <thead>
          <tr>
            <th>Turma</th>
            <th class="text-center">1\xba Trimestre</th>
            <th class="text-center">2\xba Trimestre</th>
            <th class="text-center">3\xba Trimestre</th>
          </tr>
        </thead>
        <tbody>
          ${u.COMPARATIVO_TRIMESTRES.map(e=>`
            <tr>
              <td>${e.turma}</td>
              <td class="text-center">${e.t1}</td>
              <td class="text-center">${e.t2}</td>
              <td class="text-center">${e.t3||"-"}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <h3 style="margin: 20px 0 10px; color: #0F172A;">Desempenho por Disciplina</h3>
      <table>
        <thead>
          <tr>
            <th>Disciplina</th>
            <th class="text-center">M\xe9dia</th>
            <th class="text-center">Taxa Aprova\xe7\xe3o</th>
          </tr>
        </thead>
        <tbody>
          ${u.DESEMPENHO_DISCIPLINAS.map(e=>`
            <tr>
              <td>${e.disciplina}</td>
              <td class="text-center font-bold ${e.media>=10?"text-success":"text-danger"}">${e.media}</td>
              <td class="text-center">${e.aprovados}%</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <div class="print-date">
        Relat\xf3rio gerado pelo Sistema de Gest\xe3o Escolar do IPM
      </div>
    `;(0,x.generatePrintContent)(`Relat\xf3rio - ${e?.nome}`,t),L({title:"PDF gerado",description:"O relatório foi aberto para impressão."})},className:"gap-2 bg-transparent",children:[(0,t.jsx)(f.FileText,{className:"w-4 h-4"}),"PDF"]}),(0,t.jsxs)(d.Button,{variant:"outline",onClick:()=>window.print(),className:"gap-2",children:[(0,t.jsx)(j.Printer,{className:"w-4 h-4"}),"Imprimir"]})]})]}),(0,t.jsx)(o.Card,{children:(0,t.jsx)(o.CardContent,{className:"p-4",children:(0,t.jsxs)("div",{className:"flex flex-wrap gap-4",children:[(0,t.jsxs)(p.Select,{value:_,onValueChange:V,children:[(0,t.jsx)(p.SelectTrigger,{className:"w-64",children:(0,t.jsx)(p.SelectValue,{placeholder:"Tipo de Relatório"})}),(0,t.jsx)(p.SelectContent,{children:u.RELATORIOS_DISPONIVEIS.map(e=>(0,t.jsx)(p.SelectItem,{value:e.id,children:e.nome},e.id))})]}),(0,t.jsxs)(p.Select,{value:U,onValueChange:z,children:[(0,t.jsx)(p.SelectTrigger,{className:"w-48",children:(0,t.jsx)(p.SelectValue,{placeholder:"Curso"})}),(0,t.jsxs)(p.SelectContent,{children:[(0,t.jsx)(p.SelectItem,{value:"all",children:"Todos os Cursos"}),u.CURSOS.map(e=>(0,t.jsx)(p.SelectItem,{value:e.id,children:e.sigla},e.id))]})]}),(0,t.jsxs)(p.Select,{value:G,onValueChange:H,children:[(0,t.jsx)(p.SelectTrigger,{className:"w-48",children:(0,t.jsx)(p.SelectValue,{placeholder:"Período"})}),(0,t.jsx)(p.SelectContent,{children:u.TRIMESTRES.map(e=>(0,t.jsx)(p.SelectItem,{value:e.id,children:e.nome},e.id))})]})]})})}),(0,t.jsxs)("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[(0,t.jsx)(o.Card,{children:(0,t.jsxs)(o.CardContent,{className:"p-4 flex items-center gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center",children:(0,t.jsx)(b.Users,{className:"w-5 h-5 text-primary"})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-2xl font-bold",children:u.ADMIN_STATS.totalAlunos}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Total Alunos"})]})]})}),(0,t.jsx)(o.Card,{children:(0,t.jsxs)(o.CardContent,{className:"p-4 flex items-center gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center",children:(0,t.jsx)(g.GraduationCap,{className:"w-5 h-5 text-secondary"})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-2xl font-bold",children:u.ADMIN_STATS.totalProfessores}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Professores"})]})]})}),(0,t.jsx)(o.Card,{children:(0,t.jsxs)(o.CardContent,{className:"p-4 flex items-center gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center",children:(0,t.jsx)(v.Award,{className:"w-5 h-5 text-success"})}),(0,t.jsxs)("div",{children:[(0,t.jsxs)("p",{className:"text-2xl font-bold text-success",children:[u.ADMIN_STATS.taxaAprovacao,"%"]}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Taxa Aprovação"})]})]})}),(0,t.jsx)(o.Card,{children:(0,t.jsxs)(o.CardContent,{className:"p-4 flex items-center gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center",children:(0,t.jsx)(y.TrendingUp,{className:"w-5 h-5 text-accent"})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-2xl font-bold",children:u.ADMIN_STATS.mediaGeral}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Média Geral"})]})]})})]}),(0,t.jsxs)("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[(0,t.jsxs)(o.Card,{children:[(0,t.jsxs)(o.CardHeader,{children:[(0,t.jsxs)(o.CardTitle,{className:"flex items-center gap-2",children:[(0,t.jsx)(y.TrendingUp,{className:"w-5 h-5 text-primary"}),"Evolução de Matrículas"]}),(0,t.jsx)(o.CardDescription,{children:"Crescimento ao longo dos anos"})]}),(0,t.jsx)(o.CardContent,{children:(0,t.jsx)(P.ResponsiveContainer,{width:"100%",height:280,children:(0,t.jsxs)(R.AreaChart,{data:u.EVOLUCAO_MATRICULAS,children:[(0,t.jsx)("defs",{children:(0,t.jsxs)("linearGradient",{id:"colorAlunos",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,t.jsx)("stop",{offset:"5%",stopColor:"#2563EB",stopOpacity:.3}),(0,t.jsx)("stop",{offset:"95%",stopColor:"#2563EB",stopOpacity:0})]})}),(0,t.jsx)(w.CartesianGrid,{strokeDasharray:"3 3",className:"stroke-muted"}),(0,t.jsx)(T.XAxis,{dataKey:"ano",className:"text-xs"}),(0,t.jsx)(E.YAxis,{className:"text-xs"}),(0,t.jsx)(O.Tooltip,{contentStyle:{backgroundColor:"rgb(var(--card))",border:"1px solid rgb(var(--border))",borderRadius:"12px"}}),(0,t.jsx)(M.Area,{type:"monotone",dataKey:"alunos",stroke:"#2563EB",strokeWidth:3,fill:"url(#colorAlunos)"})]})})})]}),(0,t.jsxs)(o.Card,{children:[(0,t.jsxs)(o.CardHeader,{children:[(0,t.jsxs)(o.CardTitle,{className:"flex items-center gap-2",children:[(0,t.jsx)(C.School,{className:"w-5 h-5 text-secondary"}),"Alunos por Curso"]}),(0,t.jsx)(o.CardDescription,{children:"Distribuição actual"})]}),(0,t.jsxs)(o.CardContent,{children:[(0,t.jsx)(P.ResponsiveContainer,{width:"100%",height:220,children:(0,t.jsxs)(I.PieChart,{children:[(0,t.jsx)(D.Pie,{data:u.DISTRIBUICAO_CURSOS,cx:"50%",cy:"50%",innerRadius:50,outerRadius:80,paddingAngle:3,dataKey:"value",children:u.DISTRIBUICAO_CURSOS.map((e,a)=>(0,t.jsx)(k.Cell,{fill:K[a%K.length]},`cell-${a}`))}),(0,t.jsx)(O.Tooltip,{})]})}),(0,t.jsx)("div",{className:"grid grid-cols-2 gap-2 mt-2",children:u.DISTRIBUICAO_CURSOS.map((e,a)=>(0,t.jsxs)("div",{className:"flex items-center gap-2 text-xs",children:[(0,t.jsx)("div",{className:"w-3 h-3 rounded-full",style:{backgroundColor:K[a]}}),(0,t.jsxs)("span",{className:"truncate",children:[e.sigla,": ",e.value]})]},e.nome))})]})]})]}),(0,t.jsxs)(o.Card,{children:[(0,t.jsxs)(o.CardHeader,{children:[(0,t.jsxs)(o.CardTitle,{className:"flex items-center gap-2",children:[(0,t.jsx)(m.BarChart3,{className:"w-5 h-5 text-accent"}),"Desempenho por Disciplina"]}),(0,t.jsx)(o.CardDescription,{children:"Média e taxa de aprovação"})]}),(0,t.jsx)(o.CardContent,{children:(0,t.jsx)(P.ResponsiveContainer,{width:"100%",height:300,children:(0,t.jsxs)(N.BarChart,{data:u.DESEMPENHO_DISCIPLINAS,layout:"vertical",children:[(0,t.jsx)(w.CartesianGrid,{strokeDasharray:"3 3",className:"stroke-muted",horizontal:!1}),(0,t.jsx)(T.XAxis,{type:"number",domain:[0,20],className:"text-xs"}),(0,t.jsx)(E.YAxis,{dataKey:"disciplina",type:"category",width:80,className:"text-xs"}),(0,t.jsx)(O.Tooltip,{contentStyle:{backgroundColor:"rgb(var(--card))",border:"1px solid rgb(var(--border))",borderRadius:"12px"}}),(0,t.jsx)(S.Bar,{dataKey:"media",name:"Média",fill:"#2563EB",radius:[0,4,4,0]})]})})})]}),(0,t.jsxs)(o.Card,{children:[(0,t.jsxs)(o.CardHeader,{children:[(0,t.jsxs)(o.CardTitle,{className:"flex items-center gap-2",children:[(0,t.jsx)(A.Calendar,{className:"w-5 h-5 text-success"}),"Comparativo Trimestral por Turma"]}),(0,t.jsx)(o.CardDescription,{children:"Evolução das médias por trimestre"})]}),(0,t.jsx)(o.CardContent,{children:(0,t.jsx)("div",{className:"rounded-xl border border-border overflow-hidden",children:(0,t.jsxs)("table",{className:"w-full",children:[(0,t.jsx)("thead",{children:(0,t.jsxs)("tr",{className:"bg-muted/50",children:[(0,t.jsx)("th",{className:"text-left py-3 px-4 font-semibold",children:"Turma"}),(0,t.jsx)("th",{className:"text-center py-3 px-4 font-semibold",children:"1º Trimestre"}),(0,t.jsx)("th",{className:"text-center py-3 px-4 font-semibold",children:"2º Trimestre"}),(0,t.jsx)("th",{className:"text-center py-3 px-4 font-semibold",children:"3º Trimestre"}),(0,t.jsx)("th",{className:"text-center py-3 px-4 font-semibold",children:"Variação"})]})}),(0,t.jsx)("tbody",{children:u.COMPARATIVO_TRIMESTRES.map(e=>{let a=e.t2-e.t1;return(0,t.jsxs)("tr",{className:"border-t border-border",children:[(0,t.jsx)("td",{className:"py-3 px-4 font-medium",children:e.turma}),(0,t.jsx)("td",{className:"text-center py-3 px-4",children:e.t1}),(0,t.jsx)("td",{className:"text-center py-3 px-4",children:e.t2}),(0,t.jsx)("td",{className:"text-center py-3 px-4",children:e.t3??"-"}),(0,t.jsx)("td",{className:"text-center py-3 px-4",children:(0,t.jsxs)(c.Badge,{className:a>=0?"bg-success/20 text-success border-0":"bg-destructive/20 text-destructive border-0",children:[a>=0?"+":"",a.toFixed(1)]})})]},e.turma)})})]})})})]}),(0,t.jsxs)(o.Card,{children:[(0,t.jsxs)(o.CardHeader,{children:[(0,t.jsx)(o.CardTitle,{children:"Relatórios Disponíveis"}),(0,t.jsx)(o.CardDescription,{children:"Selecione um relatório para gerar"})]}),(0,t.jsx)(o.CardContent,{children:(0,t.jsx)("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:u.RELATORIOS_DISPONIVEIS.map(e=>(0,t.jsx)("div",{className:`p-4 rounded-xl border cursor-pointer transition-all hover:shadow-md ${_===e.id?"border-primary bg-primary/5":"border-border"}`,onClick:()=>V(e.id),children:(0,t.jsxs)("div",{className:"flex items-start gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center",children:(0,t.jsx)(f.FileText,{className:"w-5 h-5 text-primary"})}),(0,t.jsxs)("div",{className:"flex-1",children:[(0,t.jsx)("p",{className:"font-semibold",children:e.nome}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground mt-1",children:e.descricao}),(0,t.jsx)(c.Badge,{variant:"outline",className:"mt-2 text-xs capitalize",children:e.tipo})]})]})},e.id))})})]})]})})]})]})}e.s(["default",()=>B])}]);