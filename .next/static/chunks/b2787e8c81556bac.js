(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,9694,e=>{"use strict";var t=e.i(83966),a=e.i(75225),r=e.i(85183),i=e.i(93230),n=e.i(44171),s=(0,t.generateCategoricalChart)({chartName:"BarChart",GraphicalChild:a.Bar,defaultTooltipEventType:"axis",validateTooltipEventTypes:["axis","item"],axisComponents:[{axisType:"xAxis",AxisComp:r.XAxis},{axisType:"yAxis",AxisComp:i.YAxis}],formatAxisMap:n.formatAxisMap});e.s(["BarChart",()=>s])},25652,e=>{"use strict";let t=(0,e.i(75254).default)("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);e.s(["TrendingUp",()=>t],25652)},29228,55706,e=>{"use strict";var t=e.i(83966),a=e.i(71645),r=e.i(73050),i=e.i(71223),n=e.i(29873),s=e.i(98892),o=e.i(7670),l=e.i(72733),d=e.i(38279),c=e.i(97865),p=e.i(69212),u=e.i(34251),m=e.i(94395),x=e.i(81977),h=e.i(62728),f=e.i(98770),g=["type","layout","connectNulls","ref"],y=["key"];function b(e){return(b="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function v(e,t){if(null==e)return{};var a,r,i=function(e,t){if(null==e)return{};var a={};for(var r in e)if(Object.prototype.hasOwnProperty.call(e,r)){if(t.indexOf(r)>=0)continue;a[r]=e[r]}return a}(e,t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);for(r=0;r<n.length;r++)a=n[r],!(t.indexOf(a)>=0)&&Object.prototype.propertyIsEnumerable.call(e,a)&&(i[a]=e[a])}return i}function j(){return(j=Object.assign.bind()).apply(this,arguments)}function A(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),a.push.apply(a,r)}return a}function N(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?A(Object(a),!0).forEach(function(t){k(e,t,a[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):A(Object(a)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))})}return e}function C(e){return function(e){if(Array.isArray(e))return w(e)}(e)||function(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||function(e,t){if(e){if("string"==typeof e)return w(e,void 0);var a=Object.prototype.toString.call(e).slice(8,-1);if("Object"===a&&e.constructor&&(a=e.constructor.name),"Map"===a||"Set"===a)return Array.from(e);if("Arguments"===a||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a))return w(e,void 0)}}(e)||function(){throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function w(e,t){(null==t||t>e.length)&&(t=e.length);for(var a=0,r=Array(t);a<t;a++)r[a]=e[a];return r}function S(e,t){for(var a=0;a<t.length;a++){var r=t[a];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,O(r.key),r)}}function E(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(E=function(){return!!e})()}function P(e){return(P=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function T(e,t){return(T=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}function k(e,t,a){return(t=O(t))in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function O(e){var t=function(e,t){if("object"!=b(e)||!e)return e;var a=e[Symbol.toPrimitive];if(void 0!==a){var r=a.call(e,t||"default");if("object"!=b(r))return r;throw TypeError("@@toPrimitive must return a primitive value.")}return("string"===t?String:Number)(e)}(e,"string");return"symbol"==b(t)?t:t+""}var F=function(e){var t,h;function A(){var e,t,a;if(!(this instanceof A))throw TypeError("Cannot call a class as a function");for(var r=arguments.length,i=Array(r),n=0;n<r;n++)i[n]=arguments[n];return t=A,a=[].concat(i),t=P(t),k(e=function(e,t){if(t&&("object"===b(t)||"function"==typeof t))return t;if(void 0!==t)throw TypeError("Derived constructors may only return object or undefined");var a=e;if(void 0===a)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return a}(this,E()?Reflect.construct(t,a||[],P(this).constructor):t.apply(this,a)),"state",{isAnimationFinished:!0,totalLength:0}),k(e,"generateSimpleStrokeDasharray",function(e,t){return"".concat(t,"px ").concat(e-t,"px")}),k(e,"getStrokeDasharray",function(t,a,r){var i=r.reduce(function(e,t){return e+t});if(!i)return e.generateSimpleStrokeDasharray(a,t);for(var n=Math.floor(t/i),s=t%i,o=a-t,l=[],d=0,c=0;d<r.length;c+=r[d],++d)if(c+r[d]>s){l=[].concat(C(r.slice(0,d)),[s-c]);break}var p=l.length%2==0?[0,o]:[o];return[].concat(C(A.repeat(r,n)),C(l),p).map(function(e){return"".concat(e,"px")}).join(", ")}),k(e,"id",(0,m.uniqueId)("recharts-line-")),k(e,"pathRef",function(t){e.mainCurve=t}),k(e,"handleAnimationEnd",function(){e.setState({isAnimationFinished:!0}),e.props.onAnimationEnd&&e.props.onAnimationEnd()}),k(e,"handleAnimationStart",function(){e.setState({isAnimationFinished:!1}),e.props.onAnimationStart&&e.props.onAnimationStart()}),e}if("function"!=typeof e&&null!==e)throw TypeError("Super expression must either be null or a function");return A.prototype=Object.create(e&&e.prototype,{constructor:{value:A,writable:!0,configurable:!0}}),Object.defineProperty(A,"prototype",{writable:!1}),e&&T(A,e),t=[{key:"componentDidMount",value:function(){if(this.props.isAnimationActive){var e=this.getTotalLength();this.setState({totalLength:e})}}},{key:"componentDidUpdate",value:function(){if(this.props.isAnimationActive){var e=this.getTotalLength();e!==this.state.totalLength&&this.setState({totalLength:e})}}},{key:"getTotalLength",value:function(){var e=this.mainCurve;try{return e&&e.getTotalLength&&e.getTotalLength()||0}catch(e){return 0}}},{key:"renderErrorBar",value:function(e,t){if(this.props.isAnimationActive&&!this.state.isAnimationFinished)return null;var r=this.props,i=r.points,n=r.xAxis,s=r.yAxis,o=r.layout,l=r.children,d=(0,x.findAllByType)(l,u.ErrorBar);if(!d)return null;var p=function(e,t){return{x:e.x,y:e.y,value:e.value,errorVal:(0,f.getValueByDataKey)(e.payload,t)}};return a.default.createElement(c.Layer,{clipPath:e?"url(#clipPath-".concat(t,")"):null},d.map(function(e){return a.default.cloneElement(e,{key:"bar-".concat(e.props.dataKey),data:i,xAxis:n,yAxis:s,layout:o,dataPointFormatter:p})}))}},{key:"renderDots",value:function(e,t,r){if(this.props.isAnimationActive&&!this.state.isAnimationFinished)return null;var i=this.props,n=i.dot,s=i.points,o=i.dataKey,l=(0,x.filterProps)(this.props,!1),d=(0,x.filterProps)(n,!0),p=s.map(function(e,t){var a=N(N(N({key:"dot-".concat(t),r:3},l),d),{},{index:t,cx:e.x,cy:e.y,value:e.value,dataKey:o,payload:e.payload,points:s});return A.renderDotItem(n,a)}),u={clipPath:e?"url(#clipPath-".concat(t?"":"dots-").concat(r,")"):null};return a.default.createElement(c.Layer,j({className:"recharts-line-dots",key:"dots"},u),p)}},{key:"renderCurveStatically",value:function(e,t,r,i){var n=this.props,s=n.type,o=n.layout,d=n.connectNulls,c=(n.ref,v(n,g)),p=N(N(N({},(0,x.filterProps)(c,!0)),{},{fill:"none",className:"recharts-line-curve",clipPath:t?"url(#clipPath-".concat(r,")"):null,points:e},i),{},{type:s,layout:o,connectNulls:d});return a.default.createElement(l.Curve,j({},p,{pathRef:this.pathRef}))}},{key:"renderCurveWithAnimation",value:function(e,t){var i=this,n=this.props,s=n.points,o=n.strokeDasharray,l=n.isAnimationActive,d=n.animationBegin,c=n.animationDuration,p=n.animationEasing,u=n.animationId,x=n.animateNewValues,h=n.width,f=n.height,g=this.state,y=g.prevPoints,b=g.totalLength;return a.default.createElement(r.default,{begin:d,duration:c,isActive:l,easing:p,from:{t:0},to:{t:1},key:"line-".concat(u),onAnimationEnd:this.handleAnimationEnd,onAnimationStart:this.handleAnimationStart},function(a){var r,n=a.t;if(y){var l=y.length/s.length,d=s.map(function(e,t){var a=Math.floor(t*l);if(y[a]){var r=y[a],i=(0,m.interpolateNumber)(r.x,e.x),s=(0,m.interpolateNumber)(r.y,e.y);return N(N({},e),{},{x:i(n),y:s(n)})}if(x){var o=(0,m.interpolateNumber)(2*h,e.x),d=(0,m.interpolateNumber)(f/2,e.y);return N(N({},e),{},{x:o(n),y:d(n)})}return N(N({},e),{},{x:e.x,y:e.y})});return i.renderCurveStatically(d,e,t)}var c=(0,m.interpolateNumber)(0,b)(n);if(o){var p="".concat(o).split(/[,\s]+/gim).map(function(e){return parseFloat(e)});r=i.getStrokeDasharray(c,b,p)}else r=i.generateSimpleStrokeDasharray(b,c);return i.renderCurveStatically(s,e,t,{strokeDasharray:r})})}},{key:"renderCurve",value:function(e,t){var a=this.props,r=a.points,i=a.isAnimationActive,n=this.state,o=n.prevPoints,l=n.totalLength;return i&&r&&r.length&&(!o&&l>0||!(0,s.default)(o,r))?this.renderCurveWithAnimation(e,t):this.renderCurveStatically(r,e,t)}},{key:"render",value:function(){var e,t=this.props,r=t.hide,i=t.dot,s=t.points,l=t.className,d=t.xAxis,u=t.yAxis,m=t.top,h=t.left,f=t.width,g=t.height,y=t.isAnimationActive,b=t.id;if(r||!s||!s.length)return null;var v=this.state.isAnimationFinished,j=1===s.length,A=(0,o.default)("recharts-line",l),N=d&&d.allowDataOverflow,C=u&&u.allowDataOverflow,w=N||C,S=(0,n.default)(b)?this.id:b,E=null!=(e=(0,x.filterProps)(i,!1))?e:{r:3,strokeWidth:2},P=E.r,T=E.strokeWidth,k=((0,x.hasClipDot)(i)?i:{}).clipDot,O=void 0===k||k,F=2*(void 0===P?3:P)+(void 0===T?2:T);return a.default.createElement(c.Layer,{className:A},N||C?a.default.createElement("defs",null,a.default.createElement("clipPath",{id:"clipPath-".concat(S)},a.default.createElement("rect",{x:N?h:h-f/2,y:C?m:m-g/2,width:N?f:2*f,height:C?g:2*g})),!O&&a.default.createElement("clipPath",{id:"clipPath-dots-".concat(S)},a.default.createElement("rect",{x:h-F/2,y:m-F/2,width:f+F,height:g+F}))):null,!j&&this.renderCurve(w,S),this.renderErrorBar(w,S),(j||i)&&this.renderDots(w,O,S),(!y||v)&&p.LabelList.renderCallByParent(this.props,s))}}],h=[{key:"getDerivedStateFromProps",value:function(e,t){return e.animationId!==t.prevAnimationId?{prevAnimationId:e.animationId,curPoints:e.points,prevPoints:t.curPoints}:e.points!==t.curPoints?{curPoints:e.points}:null}},{key:"repeat",value:function(e,t){for(var a=e.length%2!=0?[].concat(C(e),[0]):e,r=[],i=0;i<t;++i)r=[].concat(C(r),C(a));return r}},{key:"renderDotItem",value:function(e,t){var r;if(a.default.isValidElement(e))r=a.default.cloneElement(e,t);else if((0,i.default)(e))r=e(t);else{var n=t.key,s=v(t,y),l=(0,o.default)("recharts-line-dot","boolean"!=typeof e?e.className:"");r=a.default.createElement(d.Dot,j({key:n},s,{className:l}))}return r}}],t&&S(A.prototype,t),h&&S(A,h),Object.defineProperty(A,"prototype",{writable:!1}),A}(a.PureComponent);k(F,"displayName","Line"),k(F,"defaultProps",{xAxisId:0,yAxisId:0,connectNulls:!1,activeDot:!0,dot:!0,legendType:"line",stroke:"#3182bd",strokeWidth:1,fill:"#fff",points:[],isAnimationActive:!h.Global.isSsr,animateNewValues:!0,animationBegin:0,animationDuration:1500,animationEasing:"ease",hide:!1,label:!1}),k(F,"getComposedData",function(e){var t=e.props,a=e.xAxis,r=e.yAxis,i=e.xAxisTicks,s=e.yAxisTicks,o=e.dataKey,l=e.bandSize,d=e.displayedData,c=e.offset,p=t.layout;return N({points:d.map(function(e,t){var d=(0,f.getValueByDataKey)(e,o);return"horizontal"===p?{x:(0,f.getCateCoordinateOfLine)({axis:a,ticks:i,bandSize:l,entry:e,index:t}),y:(0,n.default)(d)?null:r.scale(d),value:d,payload:e}:{x:(0,n.default)(d)?null:a.scale(d),y:(0,f.getCateCoordinateOfLine)({axis:r,ticks:s,bandSize:l,entry:e,index:t}),value:d,payload:e}}),layout:p},c)}),e.s(["Line",()=>F],55706);var D=e.i(85183),$=e.i(93230),R=e.i(44171),M=(0,t.generateCategoricalChart)({chartName:"LineChart",GraphicalChild:F,axisComponents:[{axisType:"xAxis",AxisComp:D.XAxis},{axisType:"yAxis",AxisComp:$.YAxis}],formatAxisMap:R.formatAxisMap});e.s(["LineChart",()=>M],29228)},78894,e=>{"use strict";let t=(0,e.i(75254).default)("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);e.s(["AlertTriangle",()=>t],78894)},3281,e=>{"use strict";let t=(0,e.i(75254).default)("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]);e.s(["Printer",()=>t],3281)},94918,e=>{"use strict";let t=(0,e.i(75254).default)("FileSpreadsheet",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]]);e.s(["FileSpreadsheet",()=>t],94918)},48851,e=>{"use strict";function t(e,t,a){if(0===e.length)return;let r=Object.keys(e[0]),i=new Blob(["\uFEFF"+[(a?r.map(e=>a[e]||e):r).join(";"),...e.map(e=>r.map(t=>{let a=e[t];return null==a?"":"string"==typeof a&&a.includes(";")?`"${a}"`:String(a)}).join(";"))].join("\n")],{type:"text/csv;charset=utf-8;"}),n=document.createElement("a"),s=URL.createObjectURL(i);n.setAttribute("href",s),n.setAttribute("download",`${t}.csv`),n.style.visibility="hidden",document.body.appendChild(n),n.click(),document.body.removeChild(n)}function a(e){return new Promise((t,a)=>{let r=new FileReader;r.onload=e=>{try{let a=(e.target?.result).split(/\r?\n/).filter(e=>e.trim());if(a.length<2)return void t([]);let r=a[0].split(/[;,\t]/).map(e=>e.trim().toLowerCase().replace(/\s+/g,"_")),i=a.slice(1).map(e=>{let t=e.split(/[;,\t]/).map(e=>e.trim().replace(/^"|"$/g,"")),a={};return r.forEach((e,r)=>{a[e]=t[r]||""}),a});t(i)}catch(e){a(e)}},r.onerror=()=>a(Error("Failed to read file")),r.readAsText(e)})}function r(e,t){let a=window.open("","_blank");if(!a)return;let r=`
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
  `}e.s(["exportToCSV",()=>t,"generateBoletimPDF",()=>i,"generatePrintContent",()=>r,"parseExcelFile",()=>a])},38615,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(18566),i=e.i(46932),n=e.i(91432),s=e.i(8492),o=e.i(31208),l=e.i(70065),d=e.i(67881),c=e.i(94179),p=e.i(62870),u=e.i(27250),m=e.i(48851),x=e.i(17923),h=e.i(94918),f=e.i(78583),g=e.i(25652),y=e.i(61911),b=e.i(42009),v=e.i(78894),j=e.i(3281),A=e.i(9694),N=e.i(75225),C=e.i(85183),w=e.i(93230),S=e.i(72526),E=e.i(34239),P=e.i(44098),T=e.i(33808),k=e.i(38814),O=e.i(22787),F=e.i(29228),D=e.i(55706),$=e.i(20682);function R(){let e=(0,r.useRouter)(),{user:R,isAuthenticated:M}=(0,n.useAuth)(),{toast:L}=(0,$.useToast)(),[B,U]=(0,a.useState)(u.PROFESSOR_TURMAS[0]?.id.toString()||""),[_,I]=(0,a.useState)("TRI002");if((0,a.useEffect)(()=>{M&&R?.type==="professor"||e.push("/login/professor")},[M,R,e]),!M||R?.type!=="professor")return null;let z=u.PROFESSOR_TURMAS.find(e=>e.id.toString()===B),V=[{range:"0-9",count:u.TURMA_ALUNOS.filter(e=>null!==e.media&&e.media<10).length,fill:"#F43F5E"},{range:"10-13",count:u.TURMA_ALUNOS.filter(e=>null!==e.media&&e.media>=10&&e.media<14).length,fill:"#F97316"},{range:"14-16",count:u.TURMA_ALUNOS.filter(e=>null!==e.media&&e.media>=14&&e.media<17).length,fill:"#2563EB"},{range:"17-20",count:u.TURMA_ALUNOS.filter(e=>null!==e.media&&e.media>=17).length,fill:"#14B8A6"}],K=[{name:"Aprovados",value:u.TURMA_ALUNOS.filter(e=>null!==e.media&&e.media>=10).length,fill:"#14B8A6"},{name:"Reprovados",value:u.TURMA_ALUNOS.filter(e=>null!==e.media&&e.media<10).length,fill:"#F43F5E"},{name:"Pendentes",value:u.TURMA_ALUNOS.filter(e=>null===e.media).length,fill:"#F97316"}],G=[{mes:"Set",media:12.8},{mes:"Out",media:13.5},{mes:"Nov",media:14.2},{mes:"Dez",media:14.5},{mes:"Jan",media:14.8},{mes:"Fev",media:z?.mediaGeral||14.5}];return(0,t.jsxs)("div",{className:"min-h-screen bg-background",children:[(0,t.jsx)(s.DashboardSidebar,{}),(0,t.jsxs)("div",{className:"ml-64 transition-all duration-300",children:[(0,t.jsx)(o.DashboardHeader,{}),(0,t.jsx)("main",{className:"p-6",children:(0,t.jsxs)(i.motion.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},className:"space-y-6",children:[(0,t.jsxs)("div",{className:"flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between",children:[(0,t.jsxs)("div",{children:[(0,t.jsxs)("h1",{className:"text-2xl font-bold flex items-center gap-2",children:[(0,t.jsx)(x.BarChart3,{className:"w-7 h-7 text-primary"}),"Relatórios"]}),(0,t.jsx)("p",{className:"text-muted-foreground",children:"Análise de desempenho das turmas"})]}),(0,t.jsxs)("div",{className:"flex items-center gap-2",children:[(0,t.jsxs)(p.Select,{value:B,onValueChange:U,children:[(0,t.jsx)(p.SelectTrigger,{className:"w-40",children:(0,t.jsx)(p.SelectValue,{placeholder:"Turma"})}),(0,t.jsx)(p.SelectContent,{children:u.PROFESSOR_TURMAS.map(e=>(0,t.jsx)(p.SelectItem,{value:e.id.toString(),children:e.nome},e.id))})]}),(0,t.jsxs)(p.Select,{value:_,onValueChange:I,children:[(0,t.jsx)(p.SelectTrigger,{className:"w-40",children:(0,t.jsx)(p.SelectValue,{placeholder:"Trimestre"})}),(0,t.jsx)(p.SelectContent,{children:u.TRIMESTRES.map(e=>(0,t.jsx)(p.SelectItem,{value:e.id,children:e.nome},e.id))})]})]})]}),(0,t.jsxs)("div",{className:"flex gap-2",children:[(0,t.jsxs)(d.Button,{variant:"outline",onClick:()=>{let e=u.TURMA_ALUNOS.map(e=>({numero:e.numero,nome:e.nome,p1:e.p1,p2:e.p2,trabalho:e.trabalho,exame:e.exame??"",media:e.media??"",estado:e.estado}));(0,m.exportToCSV)(e,`relatorio_${z?.nome}_${new Date().toISOString().split("T")[0]}`,{numero:"Número",nome:"Nome",p1:"P1",p2:"P2",trabalho:"Trabalho",exame:"Exame",media:"Média",estado:"Estado"}),L({title:"Exportação concluída",description:"O ficheiro Excel foi descarregado com sucesso."})},className:"gap-2 bg-transparent",children:[(0,t.jsx)(h.FileSpreadsheet,{className:"w-4 h-4"}),"Exportar Excel"]}),(0,t.jsxs)(d.Button,{variant:"outline",onClick:()=>{let e=`
      <div class="header">
        <h1>Instituto Polit\xe9cnico do Mayombe</h1>
        <p>Relat\xf3rio de Desempenho - ${z?.nome}</p>
        <p style="margin-top: 10px;">Disciplina: ${z?.disciplina}</p>
      </div>

      <div class="info-grid" style="grid-template-columns: repeat(3, 1fr);">
        <div class="info-item">
          <label>Total de Alunos</label>
          <span>${z?.totalAlunos}</span>
        </div>
        <div class="info-item">
          <label>M\xe9dia da Turma</label>
          <span>${z?.mediaGeral.toFixed(1)}</span>
        </div>
        <div class="info-item">
          <label>Taxa de Aprova\xe7\xe3o</label>
          <span>${(u.TURMA_ALUNOS.filter(e=>null!==e.media&&e.media>=10).length/u.TURMA_ALUNOS.filter(e=>null!==e.media).length*100).toFixed(0)}%</span>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>N\xfamero</th>
            <th>Nome</th>
            <th class="text-center">P1</th>
            <th class="text-center">P2</th>
            <th class="text-center">Trab.</th>
            <th class="text-center">Exame</th>
            <th class="text-center">M\xe9dia</th>
            <th class="text-center">Estado</th>
          </tr>
        </thead>
        <tbody>
          ${u.TURMA_ALUNOS.map(e=>`
            <tr>
              <td>${e.numero}</td>
              <td>${e.nome}</td>
              <td class="text-center">${e.p1}</td>
              <td class="text-center">${e.p2}</td>
              <td class="text-center">${e.trabalho}</td>
              <td class="text-center">${e.exame??"-"}</td>
              <td class="text-center font-bold ${null!==e.media?e.media>=10?"text-success":"text-danger":""}">${e.media?.toFixed(1)??"-"}</td>
              <td class="text-center">
                <span class="badge ${"Aprovado"===e.estado?"badge-success":"Rascunho"===e.estado?"badge-warning":"badge-info"}">${e.estado}</span>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <div class="print-date">
        Gerado em: ${new Date().toLocaleDateString("pt-AO",{dateStyle:"full"})}
      </div>
    `;(0,m.generatePrintContent)(`Relat\xf3rio - ${z?.nome}`,e),L({title:"PDF gerado",description:"O relatório PDF foi aberto para impressão."})},className:"gap-2 bg-transparent",children:[(0,t.jsx)(f.FileText,{className:"w-4 h-4"}),"Exportar PDF"]}),(0,t.jsxs)(d.Button,{variant:"outline",onClick:()=>window.print(),className:"gap-2",children:[(0,t.jsx)(j.Printer,{className:"w-4 h-4"}),"Imprimir"]})]}),(0,t.jsxs)("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[(0,t.jsx)(l.Card,{children:(0,t.jsxs)(l.CardContent,{className:"p-4 flex items-center gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center",children:(0,t.jsx)(y.Users,{className:"w-5 h-5 text-primary"})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-2xl font-bold",children:z?.totalAlunos}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Total Alunos"})]})]})}),(0,t.jsx)(l.Card,{children:(0,t.jsxs)(l.CardContent,{className:"p-4 flex items-center gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center",children:(0,t.jsx)(g.TrendingUp,{className:"w-5 h-5 text-success"})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-2xl font-bold text-success",children:z?.mediaGeral.toFixed(1)}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Média da Turma"})]})]})}),(0,t.jsx)(l.Card,{children:(0,t.jsxs)(l.CardContent,{className:"p-4 flex items-center gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center",children:(0,t.jsx)(b.Award,{className:"w-5 h-5 text-accent"})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-2xl font-bold",children:z?.notasAprovadas}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Aprovados"})]})]})}),(0,t.jsx)(l.Card,{children:(0,t.jsxs)(l.CardContent,{className:"p-4 flex items-center gap-3",children:[(0,t.jsx)("div",{className:"w-10 h-10 rounded-xl bg-warning/10 flex items-center justify-center",children:(0,t.jsx)(v.AlertTriangle,{className:"w-5 h-5 text-warning"})}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"text-2xl font-bold text-warning",children:z?.notasPendentes}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:"Pendentes"})]})]})})]}),(0,t.jsxs)("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[(0,t.jsxs)(l.Card,{children:[(0,t.jsxs)(l.CardHeader,{children:[(0,t.jsxs)(l.CardTitle,{className:"flex items-center gap-2",children:[(0,t.jsx)(g.TrendingUp,{className:"w-5 h-5 text-primary"}),"Evolução da Média"]}),(0,t.jsx)(l.CardDescription,{children:"Progresso ao longo do período"})]}),(0,t.jsx)(l.CardContent,{children:(0,t.jsx)(P.ResponsiveContainer,{width:"100%",height:250,children:(0,t.jsxs)(F.LineChart,{data:G,children:[(0,t.jsx)(S.CartesianGrid,{strokeDasharray:"3 3",className:"stroke-muted"}),(0,t.jsx)(C.XAxis,{dataKey:"mes",className:"text-xs"}),(0,t.jsx)(w.YAxis,{domain:[10,20],className:"text-xs"}),(0,t.jsx)(E.Tooltip,{contentStyle:{backgroundColor:"rgb(var(--card))",border:"1px solid rgb(var(--border))",borderRadius:"12px"}}),(0,t.jsx)(D.Line,{type:"monotone",dataKey:"media",stroke:"#2563EB",strokeWidth:3,dot:{fill:"#2563EB",strokeWidth:2,r:4}})]})})})]}),(0,t.jsxs)(l.Card,{children:[(0,t.jsxs)(l.CardHeader,{children:[(0,t.jsxs)(l.CardTitle,{className:"flex items-center gap-2",children:[(0,t.jsx)(b.Award,{className:"w-5 h-5 text-success"}),"Taxa de Aprovação"]}),(0,t.jsx)(l.CardDescription,{children:"Distribuição por estado"})]}),(0,t.jsxs)(l.CardContent,{children:[(0,t.jsx)(P.ResponsiveContainer,{width:"100%",height:200,children:(0,t.jsxs)(T.PieChart,{children:[(0,t.jsx)(k.Pie,{data:K,cx:"50%",cy:"50%",innerRadius:50,outerRadius:80,paddingAngle:3,dataKey:"value",children:K.map((e,a)=>(0,t.jsx)(O.Cell,{fill:e.fill},`cell-${a}`))}),(0,t.jsx)(E.Tooltip,{})]})}),(0,t.jsx)("div",{className:"flex justify-center gap-4 mt-4",children:K.map(e=>(0,t.jsxs)("div",{className:"flex items-center gap-2 text-sm",children:[(0,t.jsx)("div",{className:"w-3 h-3 rounded-full",style:{backgroundColor:e.fill}}),(0,t.jsxs)("span",{children:[e.name,": ",e.value]})]},e.name))})]})]})]}),(0,t.jsxs)(l.Card,{children:[(0,t.jsxs)(l.CardHeader,{children:[(0,t.jsxs)(l.CardTitle,{className:"flex items-center gap-2",children:[(0,t.jsx)(x.BarChart3,{className:"w-5 h-5 text-accent"}),"Distribuição de Notas"]}),(0,t.jsx)(l.CardDescription,{children:"Agrupamento por faixa de notas"})]}),(0,t.jsx)(l.CardContent,{children:(0,t.jsx)(P.ResponsiveContainer,{width:"100%",height:250,children:(0,t.jsxs)(A.BarChart,{data:V,children:[(0,t.jsx)(S.CartesianGrid,{strokeDasharray:"3 3",className:"stroke-muted"}),(0,t.jsx)(C.XAxis,{dataKey:"range",className:"text-xs"}),(0,t.jsx)(w.YAxis,{className:"text-xs"}),(0,t.jsx)(E.Tooltip,{contentStyle:{backgroundColor:"rgb(var(--card))",border:"1px solid rgb(var(--border))",borderRadius:"12px"}}),(0,t.jsx)(N.Bar,{dataKey:"count",radius:[4,4,0,0],children:V.map((e,a)=>(0,t.jsx)(O.Cell,{fill:e.fill},`cell-${a}`))})]})})})]}),(0,t.jsxs)(l.Card,{children:[(0,t.jsxs)(l.CardHeader,{children:[(0,t.jsxs)(l.CardTitle,{children:["Lista de Alunos - ",z?.nome]}),(0,t.jsxs)(l.CardDescription,{children:[z?.disciplina," - ",z?.curso]})]}),(0,t.jsx)(l.CardContent,{children:(0,t.jsx)("div",{className:"rounded-xl border border-border overflow-hidden",children:(0,t.jsxs)("table",{className:"w-full",children:[(0,t.jsx)("thead",{children:(0,t.jsxs)("tr",{className:"bg-muted/50",children:[(0,t.jsx)("th",{className:"text-left py-3 px-4 font-semibold text-sm",children:"Aluno"}),(0,t.jsx)("th",{className:"text-center py-3 px-2 font-semibold text-sm",children:"P1"}),(0,t.jsx)("th",{className:"text-center py-3 px-2 font-semibold text-sm",children:"P2"}),(0,t.jsx)("th",{className:"text-center py-3 px-2 font-semibold text-sm",children:"Trab."}),(0,t.jsx)("th",{className:"text-center py-3 px-2 font-semibold text-sm",children:"Exame"}),(0,t.jsx)("th",{className:"text-center py-3 px-4 font-semibold text-sm",children:"Média"}),(0,t.jsx)("th",{className:"text-center py-3 px-4 font-semibold text-sm",children:"Estado"})]})}),(0,t.jsx)("tbody",{children:u.TURMA_ALUNOS.map((e,a)=>(0,t.jsxs)("tr",{className:"border-t border-border hover:bg-muted/30",children:[(0,t.jsx)("td",{className:"py-3 px-4",children:(0,t.jsxs)("div",{className:"flex items-center gap-3",children:[(0,t.jsx)("img",{src:e.foto||"/placeholder.svg?height=32&width=32&query=student",alt:e.nome,className:"w-8 h-8 rounded-full object-cover"}),(0,t.jsxs)("div",{children:[(0,t.jsx)("p",{className:"font-medium text-sm",children:e.nome}),(0,t.jsx)("p",{className:"text-xs text-muted-foreground",children:e.numero})]})]})}),(0,t.jsx)("td",{className:"text-center py-3 px-2",children:e.p1}),(0,t.jsx)("td",{className:"text-center py-3 px-2",children:e.p2}),(0,t.jsx)("td",{className:"text-center py-3 px-2",children:e.trabalho}),(0,t.jsx)("td",{className:"text-center py-3 px-2",children:e.exame??"-"}),(0,t.jsx)("td",{className:"text-center py-3 px-4",children:(0,t.jsx)("span",{className:`font-bold ${null!==e.media?e.media>=10?"text-success":"text-destructive":"text-muted-foreground"}`,children:e.media?.toFixed(1)??"-"})}),(0,t.jsx)("td",{className:"text-center py-3 px-4",children:(0,t.jsx)(c.Badge,{className:"Aprovado"===e.estado?"bg-success/20 text-success border-0":"Rascunho"===e.estado?"bg-warning/20 text-warning border-0":"bg-primary/20 text-primary border-0",children:e.estado})})]},e.id))})]})})})]})]})})]})]})}e.s(["default",()=>R])}]);