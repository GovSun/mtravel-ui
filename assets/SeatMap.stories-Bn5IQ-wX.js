import{r as y,j as a}from"./iframe-YIJmw91d.js";import{p as dt}from"./date-DV2FWRgl.js";import{P as xt,H as wt}from"./Phone-Bzvtlp3G.js";import{u as Ct}from"./mergeRefs-QEmuf3n-.js";import{c as A}from"./cx-2dOUpm6k.js";import{u as pt}from"./usePress-D7v9pq5_.js";import{L as Et,M as Bt}from"./zhd-cars-BXvvSuDj.js";import{a as St}from"./people-C7XPdD_A.js";import{S as Ae}from"./SectionTitle-BDyHwyxS.js";import{F as kt}from"./FloatingContainer-1ptVLCCO.js";import{F as Tt}from"./FloatingPrice-DV75xfyX.js";import{B as _t}from"./Button-Bl1F7_F8.js";import{S as jt}from"./SegmentControl-CKq6vZj5.js";const zt={width:300,seat:44,blockX:[24,176],seatGap:12,firstRow:101,pitch:52,tableGap:6,table:{w:100,h:20},service:44,attendant:{x:43,y:39},wc:{w:117,h:56,y:37,xLeft:7,xRight:176},salonW:286,footerGap:16,outer:21,compartment:{w:262,h:140,x:19,gap:8},vestibule:18},Vt={width:200,seat:32,blockX:[19,113],seatGap:4,firstRow:89,pitch:40,tableGap:6,table:{w:68,h:16},service:32,attendant:{x:37,y:43},wc:{w:80,h:44,y:37,xLeft:7,xRight:113},salonW:186,footerGap:16,outer:21,compartment:{w:162,h:110,x:19,gap:8},vestibule:17},He={pitch:56,tableGap:8},mt=t=>Array.from({length:t},(n,e)=>e),Pe=t=>t.split("–").map(Number),f=(t,n,e=!1)=>({left:Pe(t),right:Pe(n),table:e}),Dt=[f("4–3","2–1",!0),f("8–7","6–5"),f("12–11","10–9"),f("16–15","14–13",!0),f("20–19","18–17"),f("24–23","22–21"),f("28–27","26–25",!0),f("32–31","30–29"),f("36–35","34–33"),f("40–39","38–37",!0),f("44–43","42–41"),f("48–47","46–45",!0),f("51","49–50")],Rt=[f("25–26","24–23",!0),f("28–27","21–22"),f("29–30","19–20",!0),f("32–31","17–18"),f("33–34","16–15",!0),f("36–35","13–14"),f("37–38","12–11",!0),f("40–39","9–10"),f("41–42","8–7",!0),f("44–43","5–6"),f("45–46","4–3",!0),f("48–47","1–2")],$t=mt(7).map(t=>({right:[2*t+1,2*t+2],left:t<6?[52-2*t,51-2*t]:[]})),Ft=mt(7).map(t=>({right:[15+2*t,16+2*t],left:t<6?[40-2*t,39-2*t]:[]}));function ye(t,n,e,s){const r=t.seat+t.seatGap,m=[];return n.left.forEach((o,c)=>m.push({kind:"seat",id:o,x:t.blockX[0]+c*r,y:e,back:s})),n.right.forEach((o,c)=>m.push({kind:"seat",id:o,x:t.blockX[1]+c*r,y:e,back:s})),m}function le(t,n=300){const e=n===300?zt:Vt,s=[],r=[],m=e.outer,o=e.wc.h;let c=0;if(t==="standard"){s.push({kind:"service",x:e.attendant.x,y:e.attendant.y,size:e.service,service:"attendant"}),s.push({kind:"wc",x:e.wc.xRight,y:e.wc.y,w:e.wc.w,h:o,side:"right"});let l=e.firstRow;for(const g of $t)s.push(...ye(e,g,l,"bottom")),l+=e.pitch;const d=l-e.pitch+e.seat+Math.floor((e.pitch-e.seat+e.vestibule)/2);s.push({kind:"divider",y:d}),l+=e.vestibule;for(const g of Ft)s.push(...ye(e,g,l,"bottom")),l+=e.pitch;const p=l;s.push({kind:"wc",x:e.wc.xRight,y:p,w:e.wc.w,h:o,side:"right"}),c=p+o+e.footerGap}else if(t==="lux"||t==="vip"){const l=t==="lux"?Dt:Rt,d=t==="vip"&&n===300,p=d?He.pitch:e.pitch,g=d?He.tableGap:e.tableGap;t==="lux"?(s.push({kind:"service",x:e.attendant.x,y:e.attendant.y,size:e.service,service:"attendant"}),s.push({kind:"wc",x:e.wc.xRight,y:e.wc.y,w:e.wc.w,h:o,side:"right"})):(s.push({kind:"wc",x:e.wc.xLeft,y:e.wc.y,w:e.wc.w,h:o,side:"left"}),s.push({kind:"wc",x:e.wc.xRight,y:e.wc.y,w:e.wc.w,h:o,side:"right"}));let w=e.firstRow,T=w;if(l.forEach((C,k)=>{if(T=w,s.push(...ye(e,C,w,C.table?"top":"bottom")),C.table&&k<l.length-1){const _=w+e.seat+g;s.push({kind:"table",x:e.blockX[0],y:_,w:e.table.w,h:e.table.h}),s.push({kind:"table",x:e.blockX[1],y:_,w:e.table.w,h:e.table.h}),w=_+e.table.h+g}else w+=p}),t==="lux"){const C=T+e.pitch;s.push({kind:"wc",x:e.wc.xRight,y:C,w:e.wc.w,h:o,side:"right"}),c=C+o+e.footerGap}else{const C=T+e.seat+(n===300?10:16),k=n===300?[43,124,196]:[19,84,149];["buffet","attendant","luggage"].forEach((_,h)=>s.push({kind:"service",x:k[h],y:C,size:e.service,service:_})),c=C+e.service+(n===300?26:20)}}else{const l=e.compartment;s.push({kind:"wc",x:e.wc.xLeft,y:e.wc.y,w:e.wc.w,h:o,side:"left"});let d=e.firstRow;for(const g of[6,5,4,3,2,1])s.push({kind:"compartment",id:g,x:l.x,y:d,w:l.w,h:l.h}),d+=l.h+l.gap;const p=d;s.push({kind:"wc",x:e.wc.xLeft,y:p,w:e.wc.w,h:o,side:"left"}),s.push({kind:"service",x:n===300?196:137,y:p+(n===300?2:6),size:e.service,service:"attendant"}),c=p+o+e.footerGap}for(const l of s)l.kind==="seat"&&r.push(l.id),l.kind==="compartment"&&r.push(l.id);return r.sort((l,d)=>l-d),{type:t,size:n,width:e.width,height:c+e.outer,salon:{x:7,y:m,w:e.salonW,h:c-m},items:s,places:r}}const At="_root_sze1j_5",Ht="_frame_sze1j_34",Pt="_body_sze1j_39",Mt="_salon_sze1j_46",It="_divider_sze1j_52",qt="_seat_sze1j_60",Nt="_inner_sze1j_87",Ot="_compartment_sze1j_94",Wt="_chair_sze1j_110",Lt="_number_sze1j_133",Gt="_compartmentInner_sze1j_185",Zt="_compartmentLabel_sze1j_285",Xt="_compartmentTable_sze1j_290",Ut="_sofa_sze1j_294",Yt="_table_sze1j_307",Kt="_wc_sze1j_323",Jt="_service_sze1j_341",Qt="_live_sze1j_357",x={root:At,frame:Ht,body:Pt,salon:Mt,divider:It,seat:qt,inner:Nt,compartment:Ot,chair:Wt,number:Lt,compartmentInner:Gt,compartmentLabel:Zt,compartmentTable:Xt,sofa:Ut,table:Yt,wc:Kt,service:Jt,live:Qt},ht={free:"свободно",occupied:"занято",selected:"выбрано"};function ea(){return a.jsxs("svg",{className:x.chair,viewBox:"0 0 46.2 40.7",preserveAspectRatio:"none","aria-hidden":"true",focusable:"false",children:[a.jsx("path",{d:"M33 34.1C34.8225 34.1 36.3 35.5775 36.3 37.4C36.3 39.2225 34.8225 40.7 33 40.7H13.2C11.3775 40.7 9.9 39.2225 9.9 37.4C9.9 35.5775 11.3775 34.1 13.2 34.1H33Z"}),a.jsx("path",{d:"M31.9 0C36.7601 0 40.7 3.93989 40.7 8.8V12.6897C39.3851 13.4506 38.5 14.8716 38.5 16.5V29.7C38.5 30.4023 38.665 31.0661 38.9576 31.6551C38.1758 32.7034 37.1658 33.5701 36.0014 34.1849C35.2152 33.4506 34.1606 33 33 33H13.2C12.0391 33 10.9838 33.4503 10.1976 34.1849C9.03331 33.5701 8.02301 32.7034 7.24131 31.6551C7.53411 31.066 7.7 30.4025 7.7 29.7V16.5C7.7 14.8716 6.8149 13.4506 5.5 12.6897V8.8C5.5 3.93989 9.43989 0 14.3 0H31.9Z"}),a.jsx("path",{d:"M3.3 13.2C5.12254 13.2 6.6 14.6775 6.6 16.5V29.7C6.6 31.5225 5.12254 33 3.3 33C1.47746 33 5.31519e-08 31.5225 0 29.7V16.5C2.12608e-07 14.6775 1.47746 13.2 3.3 13.2Z"}),a.jsx("path",{d:"M42.9 13.2C44.7225 13.2 46.2 14.6775 46.2 16.5V29.7C46.2 31.5225 44.7225 33 42.9 33C41.0775 33 39.6 31.5225 39.6 29.7V16.5C39.6 14.6775 41.0775 13.2 42.9 13.2Z"})]})}const X=y.forwardRef(function({number:n,state:e="free",size:s=44,back:r="bottom",onPress:m,forcePressed:o=!1,nudge:c,disabled:l=!1,className:d,style:p,...g},w){const T=!!m,C=T&&e!=="occupied"&&!l,{pressed:k,handlers:_}=pt(C),h=`Место ${n}, ${ht[e]}`,z={className:A(x.seat,d),style:p,"data-part":"seat","data-state":e,"data-size":s,"data-back":r,"data-pressed":(k||o)&&C||void 0,"data-nudge":c!==void 0?c%2:void 0},R=a.jsxs("span",{className:x.inner,children:[a.jsx(ea,{}),a.jsx("span",{className:x.number,"aria-hidden":"true",children:n})]});return T?a.jsx("button",{ref:w,type:"button",...g,...z,..._,"aria-disabled":e==="occupied"||l||void 0,"aria-label":h,onClick:m,children:R}):a.jsx("span",{...g,...z,role:"img","aria-label":h,children:R})});function re({flip:t=!1,className:n}){return a.jsxs("svg",{className:A(x.sofa,n),viewBox:"0 0 72 28","aria-hidden":"true",focusable:"false","data-flip":t||void 0,children:[a.jsx("path",{d:"M8.01908 4.92082C8.58775 5.84422 9.6052 6.46154 10.7692 6.46154H15.6154V28H10.7692C7.20062 28 4.30769 25.1071 4.30769 21.5385V20.2733C5.56179 19.8294 6.46154 18.6369 6.46154 17.2308V8.61538C6.46154 7.87486 6.2096 7.19468 5.79057 6.64979C6.3938 5.92155 7.15409 5.32829 8.01908 4.92082Z"}),a.jsx("path",{d:"M64.2106 4.92082C65.0758 5.3282 65.8358 5.92154 66.4392 6.64979C66.0204 7.1946 65.7692 7.87509 65.7692 8.61538V17.2308C65.7692 18.6369 66.669 19.8294 67.9231 20.2733V21.5385C67.9231 25.1071 65.0301 28 61.4615 28H56.6154V6.46154H61.4615C62.6254 6.46154 63.6419 5.84396 64.2106 4.92082Z"}),a.jsx("rect",{x:"15.0769",y:"6.46154",width:"42.0769",height:"21.5385"}),a.jsx("rect",{x:"8.61539",y:"1.07692",width:"55",height:"4.30769",rx:"2.15385"}),a.jsx("rect",{x:"1.07692",y:"6.46154",width:"4.30769",height:"12.9231",rx:"2.15385"}),a.jsx("rect",{x:"66.8462",y:"6.46154",width:"4.30769",height:"12.9231",rx:"2.15385"})]})}function de({width:t=68,height:n=16,className:e,style:s,"aria-hidden":r}){return a.jsx("span",{className:A(x.table,e),"data-part":"table",style:{width:t,height:n,...s},"aria-hidden":r,"data-label":r?"стол":void 0,children:r?null:"стол"})}function oe({side:t="right",width:n=80,height:e=44,className:s,style:r}){return a.jsx("span",{className:A(x.wc,s),"data-part":"wc","data-side":t,style:{width:n,height:e,...r},role:"img","aria-label":"Туалет",children:"WC"})}const ta={attendant:{label:"Купе проводника",icon:a.jsx(St,{size:20})},buffet:{label:"Буфет",icon:a.jsx(Bt,{size:20})},luggage:{label:"Багаж",icon:a.jsx(Et,{size:20})}};function te({service:t="attendant",size:n=44,className:e,style:s}){const r=ta[t];return a.jsx("span",{className:A(x.service,e),"data-part":"service","data-service":t,style:{width:n,height:n,...s},role:"img","aria-label":r.label,children:r.icon})}const U=y.forwardRef(function({number:n,state:e="free",width:s=262,height:r=140,onPress:m,forcePressed:o=!1,nudge:c,disabled:l=!1,className:d,style:p,...g},w){const T=!!m,C=T&&e!=="occupied"&&!l,{pressed:k,handlers:_}=pt(C),h=`Купе ${n}, ${ht[e]}`,z={className:A(x.compartment,d),style:{width:s,height:r,...p},"data-part":"compartment","data-state":e,"data-pressed":(k||o)&&C||void 0,"data-nudge":c!==void 0?c%2:void 0},R=a.jsxs("span",{className:x.compartmentInner,children:[a.jsxs("span",{className:x.compartmentLabel,"aria-hidden":"true",children:["Купе ",n]}),a.jsx(re,{}),a.jsx(de,{width:72,height:18,className:x.compartmentTable,"aria-hidden":!0}),a.jsx(re,{flip:!0})]});return T?a.jsx("button",{ref:w,type:"button",...g,...z,..._,"aria-disabled":e==="occupied"||l||void 0,"aria-label":h,onClick:m,children:R}):a.jsx("span",{...g,...z,role:"img","aria-label":h,children:R})});X.__docgenInfo={description:"Seat (uz_seat): a chair with its number. Free = `bg/sunken-strong` chair, selected = `control/bg/accent` chair with a\nwhite number, occupied = `control/bg/disabled` chair with a disabled number. With `onPress` it is a `<button>` named\n«Место 23, свободно | занято | выбрано» (the state is in the name, there is no `aria-pressed`: it would read the state\ntwice). Occupied seats are `aria-disabled`, not `disabled`: they stay focusable and a tap on them is answered.",methods:[],displayName:"Seat",props:{number:{required:!0,tsType:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]},description:"The seat number on the chair."},state:{required:!1,tsType:{name:"union",raw:"'free' | 'occupied' | 'selected'",elements:[{name:"literal",value:"'free'"},{name:"literal",value:"'occupied'"},{name:"literal",value:"'selected'"}]},description:"Figma State. Default `free`.",defaultValue:{value:"'free'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"44 | 32",elements:[{name:"literal",value:"44"},{name:"literal",value:"32"}]},description:"Figma Size 44 | 32. Default 44.",defaultValue:{value:"44",computed:!1}},back:{required:!1,tsType:{name:"union",raw:"'top' | 'bottom'",elements:[{name:"literal",value:"'top'"},{name:"literal",value:"'bottom'"}]},description:"Figma Back: `bottom` as drawn in uz_seat Back=Bottom, `top` is the chair turned over (the row before a table).",defaultValue:{value:"'bottom'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Tap handler. Without it the seat is a picture (the states grid, the legend). Occupied seats still call it (the map answers «занято»).",defaultValue:{value:"false",computed:!1}},onPress:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: MouseEvent<HTMLElement>) => void",signature:{arguments:[{type:{name:"MouseEvent",elements:[{name:"HTMLElement"}],raw:"MouseEvent<HTMLElement>"},name:"e"}],return:{name:"void"}}},description:""},forcePressed:{required:!1,tsType:{name:"boolean"},description:"Forces the press look. For docs and visual tests only. @internal",defaultValue:{value:"false",computed:!1}},nudge:{required:!1,tsType:{name:"number"},description:"One tick of the «limit reached» nudge; changes on every refused tap. @internal"}}};re.__docgenInfo={description:"«Диван» of uz_compartment: a sofa 72 × 28 with its back on top; `flip` turns it over (the lower sofa of the compartment).",methods:[],displayName:"Sofa",props:{flip:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};de.__docgenInfo={description:"uz_table: the grey «стол» label. 100 × 20 in the 300 scheme, 68 × 16 in the 200 one (and in the compartment: 72 × 18).",methods:[],displayName:"SeatTable",props:{width:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"68",computed:!1}},height:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"16",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""},"aria-hidden":{required:!1,tsType:{name:"boolean"},description:""}}};oe.__docgenInfo={description:"uz_wc: «WC» in an open frame (Side=Right: the frame is open to the right edge of the car).",methods:[],displayName:"SeatWc",props:{side:{required:!1,tsType:{name:"union",raw:"'left' | 'right'",elements:[{name:"literal",value:"'left'"},{name:"literal",value:"'right'"}]},description:"",defaultValue:{value:"'right'",computed:!1}},width:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"80",computed:!1}},height:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"44",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""}}};te.__docgenInfo={description:"uz_service: a 20 px icon on a 32 / 44 square (radius 8): the attendant's compartment, the buffet, the luggage place.",methods:[],displayName:"SeatService",props:{service:{required:!1,tsType:{name:"union",raw:"'attendant' | 'buffet' | 'luggage'",elements:[{name:"literal",value:"'attendant'"},{name:"literal",value:"'buffet'"},{name:"literal",value:"'luggage'"}]},description:"",defaultValue:{value:"'attendant'",computed:!1}},size:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"44",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""}}};U.__docgenInfo={description:"Compartment (uz_compartment): «Купе 3» with two sofas and a table. Free = a white card with a hairline,\nselected = `control/bg/accent` with white text, occupied = `control/bg/disabled`. A `<button>` named «Купе 3, свободно»\nwhen it has `onPress`.",methods:[],displayName:"Compartment",props:{number:{required:!0,tsType:{name:"number"},description:"The compartment number: «Купе 3»."},state:{required:!1,tsType:{name:"union",raw:"'free' | 'occupied' | 'selected'",elements:[{name:"literal",value:"'free'"},{name:"literal",value:"'occupied'"},{name:"literal",value:"'selected'"}]},description:"",defaultValue:{value:"'free'",computed:!1}},width:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"262",computed:!1}},height:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"140",computed:!1}},onPress:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: MouseEvent<HTMLElement>) => void",signature:{arguments:[{type:{name:"MouseEvent",elements:[{name:"HTMLElement"}],raw:"MouseEvent<HTMLElement>"},name:"e"}],return:{name:"void"}}},description:""},forcePressed:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},nudge:{required:!1,tsType:{name:"number"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};const aa="M22 14H123C124.061 14 125.078 13.5786 125.828 12.8284C126.579 12.0783 127 11.0609 127 10V0H173V10C173 11.0609 173.421 12.0783 174.172 12.8284C174.922 13.5786 175.939 14 177 14H278C283.835 14 289.431 16.3179 293.556 20.4437C297.682 24.5695 300 30.1652 300 36V904C300 909.835 297.682 915.43 293.556 919.556C289.431 923.682 283.835 926 278 926H177C175.939 926 174.922 926.421 174.172 927.172C173.421 927.922 173 928.939 173 930V940H127V930C127 928.939 126.579 927.922 125.828 927.172C125.078 926.421 124.061 926 123 926H22C16.1652 926 10.5695 923.682 6.4437 919.556C2.3179 915.43 0 909.835 0 904V36C0 30.1652 2.3179 24.5695 6.4437 20.4437C10.5695 16.3179 16.1652 14 22 14ZM22 21C18.0218 21 14.2064 22.5804 11.3934 25.3934C8.5804 28.2064 7 32.0218 7 36V904C7 907.978 8.5804 911.794 11.3934 914.607C14.2064 917.42 18.0218 919 22 919H278C281.978 919 285.794 917.42 288.607 914.607C291.42 911.794 293 907.978 293 904V36C293 32.0218 291.42 28.2064 288.607 25.3934C285.794 22.5804 281.978 21 278 21H22Z";function ua(t,n){const e=t-940,s=o=>n===300||o<=22?o:o<278?o-50:o-100,r=o=>o>=470?o+e:o,m=o=>String(Math.round(o*1e4)/1e4);return aa.replace(/([MCHVZ])([^MCHVZ]*)/g,(o,c,l)=>{var g;const d=((g=l.match(/-?\d*\.?\d+(?:e-?\d+)?/g))==null?void 0:g.map(Number))??[];if(c==="Z")return"Z";if(c==="H")return`H${m(s(d[0]))}`;if(c==="V")return`V${m(r(d[0]))}`;const p=[];for(let w=0;w<d.length;w+=2)p.push(`${m(s(d[w]))} ${m(r(d[w+1]))}`);return c+p.join(" ")})}const H=y.forwardRef(function({carType:n="standard",size:e=300,occupied:s=[],selected:r,defaultSelected:m=[],onSelectedChange:o,maxSelected:c,limitBehavior:l="replace",onLimitReached:d,disabled:p=!1,maxHeight:g,label:w="Схема вагона",className:T,style:C,...k},_){const h=y.useMemo(()=>le(n,e),[n,e]),[z,R]=y.useState(m),ae=r!==void 0,$=y.useMemo(()=>new Set(s),[s]),P=y.useMemo(()=>(ae?r:z).filter(u=>!$.has(u)),[ae,r,z,$]),pe=y.useRef(P);pe.current=P;const me=y.useRef(null),gt=Ct(me,_),[he,Ce]=y.useState({text:"",tick:0}),[fe,Ee]=y.useState(null),ue=n==="vipCoupe",ne=ue?"Купе":"Место",ge=y.useRef(void 0),M=y.useCallback(u=>{Ce(i=>({text:u,tick:i.tick+1})),window.clearTimeout(ge.current),ge.current=window.setTimeout(()=>Ce(i=>({text:"",tick:i.tick})),1e3)},[]);y.useEffect(()=>()=>window.clearTimeout(ge.current),[]);const Be=y.useCallback(u=>{if(p)return;if($.has(u)){Ee(E=>({id:u,tick:((E==null?void 0:E.tick)??0)+1})),M(`${ne} ${u} занято`);return}const i=pe.current,b=E=>c!==void 0?`выбрано ${E.length} из ${c}`:`выбрано ${E.length}`;let B,v;if(i.includes(u))B=i.filter(E=>E!==u),v={id:u,action:"deselect"},M(`${ne} ${u} снято, ${b(B)}`);else if(c!==void 0&&i.length>=c){const E=ue?"купе":dt(c,["места","мест","мест"]);if(l==="block"||c<=0){v={id:u,action:"blocked"};const Q=`Можно выбрать не больше ${c} ${E}`;Ee(I=>({id:u,tick:((I==null?void 0:I.tick)??0)+1})),M(Q),d==null||d(v,Q);return}const j=i[0];B=[...i.slice(1),u],v={id:u,action:"replace",dropped:j};const J=ue?`Купе ${u} выбрано вместо купе ${j}`:`Место ${u} выбрано вместо места ${j}`;M(`${J}, ${b(B)}`),d==null||d(v,J)}else B=[...i,u],v={id:u,action:"select"},M(`${ne} ${u} выбрано, ${b(B)}`);ae||(pe.current=B,R(B)),o==null||o(B,v)},[p,$,c,l,ae,o,d,ue,ne,M]),V=y.useMemo(()=>{const u=e===300?22:16;return h.items.filter(i=>i.kind==="seat"||i.kind==="compartment").map(i=>{const b=i.kind==="compartment"?i.w/2:u,B=i.kind==="compartment"?i.h/2:u;return{id:i.id,cx:i.x+b,cy:i.y+B}})},[h,e]),[se,Se]=y.useState(null),bt=y.useMemo(()=>{var u,i;return se!==null&&V.some(b=>b.id===se)?se:P.find(b=>V.some(B=>B.id===b))??((u=V.find(b=>!$.has(b.id)))==null?void 0:u.id)??((i=V[0])==null?void 0:i.id)},[se,V,P,$]),yt=u=>{var i,b;Se(u),(b=(i=me.current)==null?void 0:i.querySelector(`[data-id="${u}"]`))==null||b.focus()},vt=u=>{var J,Q,I,ze,Ve,De;if((J=k.onKeyDown)==null||J.call(k,u),u.defaultPrevented||u.altKey||u.ctrlKey||u.metaKey)return;const i=u.target.closest("[data-id]");if(!i||!((Q=me.current)!=null&&Q.contains(i)))return;const b=V.find(F=>F.id===Number(i.dataset.id));if(!b)return;const B=e===300?52:40;let v;const E=[...V].sort((F,ee)=>F.cy-ee.cy||F.cx-ee.cx),j=(F,ee,Re=0)=>{let q;for(const N of V){if(N.id===b.id)continue;const be=(N.cx-b.cx)*F+(N.cy-b.cy)*ee;if(be<=1)continue;const $e=Math.abs((N.cx-b.cx)*ee)+Math.abs((N.cy-b.cy)*F),Fe=Re?$e*3+Math.abs(be-Re):be+$e*3;(!q||Fe<q.score)&&(q={id:N.id,score:Fe})}return q==null?void 0:q.id};switch(u.key){case"ArrowRight":v=j(1,0);break;case"ArrowLeft":v=j(-1,0);break;case"ArrowDown":v=j(0,1);break;case"ArrowUp":v=j(0,-1);break;case"PageDown":v=j(0,1,B*3)??((I=E[E.length-1])==null?void 0:I.id);break;case"PageUp":v=j(0,-1,B*3)??((ze=E[0])==null?void 0:ze.id);break;case"Home":v=(Ve=E[0])==null?void 0:Ve.id;break;case"End":v=(De=E[E.length-1])==null?void 0:De.id;break;default:return}u.preventDefault(),v!==void 0&&v!==b.id&&yt(v)},ke=u=>$.has(u)?"occupied":P.includes(u)?"selected":"free",Te=u=>fe&&fe.id===u?fe.tick:void 0,_e=g!==void 0,K=(u,i)=>({left:u,top:i}),je=u=>({tabIndex:u===bt?0:-1,"data-id":u,onFocus:()=>Se(u)});return a.jsxs("div",{role:"group","aria-label":w,...k,ref:gt,onKeyDown:vt,className:A(x.root,T),style:{..._e?{"--_max-h":typeof g=="number"?`${g}px`:g}:null,...C},"data-type":n,"data-size":e,"data-scrolls":_e||void 0,"data-disabled":p||void 0,"data-selected-count":P.length,children:[a.jsxs("div",{className:x.frame,style:{width:h.width,height:h.height},"data-part":"frame",children:[a.jsx("svg",{className:x.body,width:h.width,height:h.height,viewBox:`0 0 ${h.width} ${h.height}`,"aria-hidden":"true",focusable:"false",children:a.jsx("path",{d:ua(h.height,h.width),fillRule:"evenodd",clipRule:"evenodd"})}),a.jsx("div",{className:x.salon,style:{left:h.salon.x,top:h.salon.y,width:h.salon.w,height:h.salon.h}}),h.items.map((u,i)=>u.kind==="seat"?a.jsx(X,{number:u.id,size:e===300?44:32,back:u.back,state:ke(u.id),nudge:Te(u.id),disabled:p,onPress:()=>Be(u.id),style:K(u.x,u.y),...je(u.id)},`s${u.id}`):u.kind==="compartment"?a.jsx(U,{number:u.id,width:u.w,height:u.h,state:ke(u.id),nudge:Te(u.id),disabled:p,onPress:()=>Be(u.id),style:K(u.x,u.y),...je(u.id)},`c${u.id}`):u.kind==="table"?a.jsx(de,{width:u.w,height:u.h,style:{position:"absolute",...K(u.x,u.y)}},`t${i}`):u.kind==="wc"?a.jsx(oe,{side:u.side,width:u.w,height:u.h,style:{position:"absolute",...K(u.x,u.y)}},`w${i}`):u.kind==="service"?a.jsx(te,{service:u.service,size:u.size,style:{position:"absolute",...K(u.x,u.y)}},`v${i}`):a.jsx("span",{className:x.divider,style:{left:h.salon.x,top:u.y,width:h.salon.w}},`d${i}`))]}),a.jsx("div",{className:x.live,role:"status","aria-live":"polite","aria-atomic":"true",children:he.text?he.text+(he.tick%2?"​":""):""})]})});H.__docgenInfo={description:'SeatMap (Figma car_scheme 424:11894 + uz_seat, uz_compartment, uz_table, uz_wc, uz_service): the scheme of a car, where\na passenger taps free seats. Type Стандарт | Люкс | VIP | VIP-купе × Size 300 | 200.\n\n- Tap a free seat to select it, tap again to deselect; occupied seats are disabled.\n- `selected` + `onSelectedChange` (controlled) or `defaultSelected` (uncontrolled).\n- `maxSelected` limits the selection; at the limit the tap replaces the oldest seat (`limitBehavior="replace"`, default)\n  or is refused (`block`), with a visible, audible and callback answer.\n- Every seat is a button named «Место 23, свободно | занято | выбрано» (the state is in the name, no `aria-pressed`);\n  a compartment is «Купе 3, свободно». Occupied seats are `aria-disabled` and a tap on them says «занято».\n- One tab stop (roving tabindex); arrows move to the nearest seat, Home / End to the first / last, PageUp / PageDown by 3 rows.\n- With `maxHeight` the map scrolls inside its own window and does not drag the page along sideways.',methods:[],displayName:"SeatMap",props:{carType:{required:!1,tsType:{name:"union",raw:"'standard' | 'lux' | 'vip' | 'vipCoupe'",elements:[{name:"literal",value:"'standard'"},{name:"literal",value:"'lux'"},{name:"literal",value:"'vip'"},{name:"literal",value:"'vipCoupe'"}]},description:"Figma Type of car_scheme. Default `standard`.",defaultValue:{value:"'standard'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"200 | 300",elements:[{name:"literal",value:"200"},{name:"literal",value:"300"}]},description:"Figma Size: 300 (a screen) or 200 (a sheet). Default 300.",defaultValue:{value:"300",computed:!1}},occupied:{required:!1,tsType:{name:"unknown"},description:"Numbers of the occupied seats (compartments for `vipCoupe`). They are disabled.",defaultValue:{value:"[]",computed:!1}},selected:{required:!1,tsType:{name:"unknown"},description:"Controlled selection, in the order the seats were chosen (the first one is the oldest)."},defaultSelected:{required:!1,tsType:{name:"unknown"},description:"Uncontrolled initial selection.",defaultValue:{value:"[]",computed:!1}},onSelectedChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(selected: number[], change: SeatMapChange) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"number"}],raw:"number[]"},name:"selected"},{type:{name:"signature",type:"object",raw:`{
  /** The seat (compartment) that was tapped. */
  id: number;
  action: 'select' | 'deselect' | 'replace' | 'blocked';
  /** \`replace\`: the oldest selection that was dropped to make room. */
  dropped?: number;
}`,signature:{properties:[{key:"id",value:{name:"number",required:!0},description:"The seat (compartment) that was tapped."},{key:"action",value:{name:"union",raw:"'select' | 'deselect' | 'replace' | 'blocked'",elements:[{name:"literal",value:"'select'"},{name:"literal",value:"'deselect'"},{name:"literal",value:"'replace'"},{name:"literal",value:"'blocked'"}],required:!0}},{key:"dropped",value:{name:"number",required:!1},description:"`replace`: the oldest selection that was dropped to make room."}]}},name:"change"}],return:{name:"void"}}},description:"Called with the new selection and what changed."},maxSelected:{required:!1,tsType:{name:"number"},description:"The most seats that can be chosen (the number of passengers). Default: no limit. What a tap on one more free seat does\nis `limitBehavior`."},limitBehavior:{required:!1,tsType:{name:"union",raw:"'replace' | 'block'",elements:[{name:"literal",value:"'replace'"},{name:"literal",value:"'block'"}]},description:"At the limit: `replace` (default) moves the oldest selection to the tapped seat, `block` keeps the selection and\nrefuses the tap. Either way the map answers: the replaced seat lets go in the same 160 ms colour change, a refused\nseat shakes (≤ 240 ms), a status line is read to screen readers and `onLimitReached` is called.",defaultValue:{value:"'replace'",computed:!1}},onLimitReached:{required:!1,tsType:{name:"signature",type:"function",raw:"(change: SeatMapChange, message: string) => void",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
  /** The seat (compartment) that was tapped. */
  id: number;
  action: 'select' | 'deselect' | 'replace' | 'blocked';
  /** \`replace\`: the oldest selection that was dropped to make room. */
  dropped?: number;
}`,signature:{properties:[{key:"id",value:{name:"number",required:!0},description:"The seat (compartment) that was tapped."},{key:"action",value:{name:"union",raw:"'select' | 'deselect' | 'replace' | 'blocked'",elements:[{name:"literal",value:"'select'"},{name:"literal",value:"'deselect'"},{name:"literal",value:"'replace'"},{name:"literal",value:"'blocked'"}],required:!0}},{key:"dropped",value:{name:"number",required:!1},description:"`replace`: the oldest selection that was dropped to make room."}]}},name:"change"},{type:{name:"string"},name:"message"}],return:{name:"void"}}},description:"Called when a tap hit the limit (replaced or refused), to show your own message."},disabled:{required:!1,tsType:{name:"boolean"},description:"No taps at all (the order is being paid, the map only shows).",defaultValue:{value:"false",computed:!1}},maxHeight:{required:!1,tsType:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]},description:"Height of the scrolling window. Without it the map is as tall as the car and the page scrolls."},label:{required:!1,tsType:{name:"string"},description:"Name of the map for screen readers. Default «Схема вагона».",defaultValue:{value:"'Схема вагона'",computed:!1}}}};const ie=[{type:"standard",number:3,subtitle:"Стандарт, без столов",price:"150 ⃀",som:150,seats:46},{type:"lux",number:10,subtitle:"Люкс · кресла у столов",price:"500 ⃀",som:500,seats:37},{type:"vip",number:12,subtitle:"VIP · столики на 4",price:"800 ⃀",som:800,seats:18},{type:"vipCoupe",number:15,subtitle:"VIP-купе · купе на 6 человек",price:"6 000 ⃀",som:6e3,seats:2}];function na(t,n,e=7){const s=le(t).places,r=s.length,m=Math.min(n,r);let o=5+e%7;const c=(d,p)=>p?c(p,d%p):d;for(;c(o,r)!==1;)o++;const l=[];for(let d=0,p=e%r;d<m;d++,p=(p+o)%r)l.push(s[p]);return l.sort((d,p)=>d-p)}const we=t=>na(t.type,t.seats,t.number),xe=t=>{const n=new Set(we(t));return le(t.type).places.filter(e=>!n.has(e))},ve={title:t=>`Вагон ${t.number}`,passengers:2,seatsCaption:t=>t===0?"Выберите места на схеме":`${t} ${dt(t,["место","места","мест"])}`},{expect:S,fn:Me,userEvent:D,waitFor:sa,within:ce}=__STORYBOOK_MODULE_TEST__,ra=t=>`https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=${t}`,oa={title:"Components/ЖД/SeatMap",tags:["status:new"],component:H,parameters:{layout:"fullscreen",design:{type:"figma",url:ra("2097-1402")}},args:{carType:"standard",size:300,occupied:[3,4,17,18,35],maxSelected:2,limitBehavior:"replace",disabled:!1,maxHeight:520,onSelectedChange:Me(),onLimitReached:Me()},argTypes:{carType:{control:"inline-radio",options:["standard","lux","vip","vipCoupe"]},size:{control:"inline-radio",options:[200,300]},limitBehavior:{control:"inline-radio",options:["replace","block"]},maxSelected:{control:{type:"number",min:0,max:6}},maxHeight:{control:{type:"number",min:200,max:1200}},occupied:{control:"object"},selected:{control:"object"},defaultSelected:{control:"object"},onSelectedChange:{control:!1},onLimitReached:{control:!1}}},Y=({children:t})=>a.jsx("span",{className:"im-12-r",style:{color:"var(--color-text-tertiary)"},children:t}),ft=({children:t})=>a.jsx("div",{style:{width:393,maxWidth:"100%",boxSizing:"border-box",padding:16,background:"var(--color-bg-sunken-subtle)",display:"grid",gap:8},children:t}),O={render:t=>a.jsx(ft,{children:a.jsx(H,{...t})})},W={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>a.jsxs("div",{style:{display:"grid",gap:16,padding:16,overflowX:"auto",maxWidth:"100%",boxSizing:"border-box",background:"var(--color-bg-surface)"},children:[[44,32].map(t=>a.jsxs("div",{style:{display:"grid",gap:4},children:[a.jsxs(Y,{children:["uz_seat · Size ",t,": Free / Selected / Occupied / нажато, Back Bottom (первая строка) и Top (вторая)"]}),["bottom","top"].map(n=>a.jsxs("div",{style:{display:"flex",gap:12},children:[a.jsx(X,{number:17,size:t,back:n,state:"free"}),a.jsx(X,{number:17,size:t,back:n,state:"selected"}),a.jsx(X,{number:17,size:t,back:n,state:"occupied"}),a.jsx(X,{number:17,size:t,back:n,state:"free",forcePressed:!0,onPress:()=>{}})]},n))]},t)),a.jsxs("div",{style:{display:"grid",gap:4},children:[a.jsx(Y,{children:"uz_compartment · Free / Selected / Occupied / нажато"}),a.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap"},children:[a.jsx(U,{number:1,width:174,height:118,state:"free"}),a.jsx(U,{number:1,width:174,height:118,state:"selected"}),a.jsx(U,{number:1,width:174,height:118,state:"occupied"}),a.jsx(U,{number:1,width:174,height:118,state:"free",forcePressed:!0,onPress:()=>{}})]})]}),a.jsxs("div",{style:{display:"grid",gap:4},children:[a.jsx(Y,{children:"uz_table · uz_wc Left / Right · Диван · uz_service Проводник, Буфет, Багаж"}),a.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"},children:[a.jsx(de,{}),a.jsx(oe,{side:"left"}),a.jsx(oe,{side:"right"}),a.jsx("span",{style:{color:"var(--color-bg-sunken-strong)"},children:a.jsx(re,{})}),a.jsx(te,{service:"attendant",size:32}),a.jsx(te,{service:"buffet",size:32}),a.jsx(te,{service:"luggage",size:32})]})]}),a.jsxs("div",{style:{display:"grid",gap:4},children:[a.jsx(Y,{children:"car_scheme · Стандарт, Люкс, VIP, VIP-купе · Size 300 и Size 200"}),a.jsx("div",{style:{display:"flex",gap:16,alignItems:"flex-start"},children:[300,200].flatMap(t=>["standard","lux","vip","vipCoupe"].map(n=>a.jsx(H,{carType:n,size:t,occupied:[3,4,17],defaultSelected:n==="vipCoupe"?[5]:[1,2],"aria-label":`${n} ${t}`,style:{flex:"none"}},`${n}-${t}`)))})]})]})},L={name:"Лимит мест",parameters:{controls:{disable:!0}},render:()=>{const[t,n]=y.useState({});return a.jsx("div",{style:{display:"flex",gap:24,padding:16,flexWrap:"wrap",background:"var(--color-bg-sunken-subtle)"},children:["replace","block"].map(e=>a.jsxs("div",{style:{display:"grid",gap:4,width:300},children:[a.jsxs(Y,{children:['limitBehavior="',e,'", maxSelected=2, выбраны 5 и 6']}),a.jsx(H,{"aria-label":`Лимит: ${e}`,carType:"standard",size:300,maxSelected:2,limitBehavior:e,defaultSelected:[5,6],maxHeight:420,onLimitReached:(s,r)=>n(m=>({...m,[e]:r}))}),a.jsx("span",{className:"im-14-r",style:{color:"var(--color-text-secondary)",minHeight:16},"data-testid":`hint-${e}`,children:t[e]??""})]},e))})},play:async({canvasElement:t})=>{const n=ce(t);for(const e of["replace","block"]){const s=n.getByRole("group",{name:`Лимит: ${e}`}),r=ce(s);await D.click(r.getByRole("button",{name:"Место 7, свободно"})),e==="replace"?(await S(r.getByRole("button",{name:"Место 7, выбрано"})).toBeVisible(),await S(r.getByRole("button",{name:"Место 5, свободно"})).toBeVisible(),await S(n.getByTestId("hint-replace")).toHaveTextContent("Место 7 выбрано вместо места 5")):(await S(r.getByRole("button",{name:"Место 7, свободно"})).toBeVisible(),await S(r.getByRole("button",{name:"Место 5, выбрано"})).toBeVisible(),await S(n.getByTestId("hint-block")).toHaveTextContent("Можно выбрать не больше 2 мест"))}}},ia=[{value:"standard",label:"Стандарт"},{value:"lux",label:"Люкс"},{value:"vip",label:"VIP"},{value:"vipCoupe",label:"VIP-купе"}],G={name:"Кейсы · ЖД — Выбор места",parameters:{controls:{disable:!0}},render:()=>{const t=ie[0],[n,e]=y.useState([]),[s,r]=y.useState(""),m=(n.length*t.som).toLocaleString("ru-RU").replace(/ | /g," ");return a.jsx(xt,{overlay:a.jsxs(kt,{homeIndicator:a.jsx(wt,{}),style:{position:"absolute",left:0,right:0,bottom:0},children:[a.jsx(Tt,{price:`${m} ⃀`,caption:a.jsx("span",{"data-testid":"caption",children:ve.seatsCaption(n.length)})}),a.jsx(_t,{size:48,disabled:n.length===0,children:"Продолжить"})]}),children:a.jsxs("div",{style:{padding:"16px 16px 140px",display:"grid",gap:8,background:"var(--color-bg-sunken-subtle)"},children:[a.jsx("style",{children:"[data-phone-scroller]{scroll-padding-bottom:140px}"}),a.jsxs("div",{style:{display:"grid",gap:2},children:[a.jsx(Ae,{size:18,children:"Выберите места"}),a.jsx("span",{className:"im-14-r",style:{color:"var(--color-text-secondary)"},children:"Бишкек — Балыкчы · сб, 20 июн"})]}),a.jsx(Ae,{size:18,children:ve.title(t)}),a.jsx("span",{className:"im-14-r",style:{color:"var(--color-text-secondary)"},children:"Стандарт · 150 ⃀ за место"}),a.jsx(H,{carType:t.type,occupied:xe(t),selected:n,onSelectedChange:e,maxSelected:ve.passengers,onLimitReached:(o,c)=>r(c)}),a.jsx("span",{className:"im-12-r",style:{color:"var(--color-text-tertiary)",minHeight:14},"data-testid":"hint",children:s})]})})},play:async({canvasElement:t})=>{const n=ce(t),e=ie[0],s=we(e),[r,m,o]=[s[0],s[1],s[2]];await D.click(n.getByRole("button",{name:`Место ${r}, свободно`})),await S(n.getByRole("button",{name:`Место ${r}, выбрано`})).toBeVisible(),await S(n.getByTestId("caption")).toHaveTextContent("1 место"),await D.click(n.getByRole("button",{name:`Место ${m}, свободно`})),await S(n.getByTestId("caption")).toHaveTextContent("2 места"),await D.click(n.getByRole("button",{name:`Место ${m}, выбрано`})),await S(n.getByTestId("caption")).toHaveTextContent("1 место");const c=xe(e)[0];await S(n.getByRole("button",{name:`Место ${c}, занято`})).toHaveAttribute("aria-disabled","true"),await D.click(n.getByRole("button",{name:`Место ${m}, свободно`})),await D.click(n.getByRole("button",{name:`Место ${o}, свободно`})),await sa(()=>S(n.getByRole("button",{name:`Место ${r}, свободно`})).toBeVisible()),await S(n.getByRole("button",{name:`Место ${o}, выбрано`})).toBeVisible(),await S(n.getByTestId("hint")).toHaveTextContent(`Место ${o} выбрано вместо места ${r}`),await S(n.getByTestId("caption")).toHaveTextContent("2 места")}},Z={name:"Кейсы · ЖД — Выбор места, типы вагонов",parameters:{controls:{disable:!0}},render:()=>{const[t,n]=y.useState("lux"),e=ie.find(s=>s.type===t);return a.jsxs(ft,{children:[a.jsx(jt,{items:ia,value:t,onValueChange:s=>n(s)}),a.jsx(H,{carType:t,occupied:e?xe(e):[],maxSelected:t==="vipCoupe"?1:2,maxHeight:560,"aria-label":`Схема: ${t}`},t),a.jsxs(Y,{children:[le(t).places.length," ",t==="vipCoupe"?"купе":"мест"," на схеме"]})]})},play:async({canvasElement:t})=>{const n=ce(t);await D.click(n.getByRole("radio",{name:"VIP-купе"}));const e=we(ie.find(r=>r.type==="vipCoupe"))[0],s=await n.findByRole("button",{name:`Купе ${e}, свободно`});await D.click(s),await S(n.getByRole("button",{name:`Купе ${e}, выбрано`})).toBeVisible()}},ca=["Playground","States","Limit","CaseSeatPick","CaseTypes"];var Ie,qe,Ne,Oe,We;O.parameters={...O.parameters,docs:{...(Ie=O.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  render: args => <Page>
      <SeatMap {...args} />
    </Page>
}`,...(Ne=(qe=O.parameters)==null?void 0:qe.docs)==null?void 0:Ne.source},description:{story:"Схема вагона. Тап по свободному месту выбирает его, второй тап снимает; занятые места не нажимаются. Окно прокручивается внутри.",...(We=(Oe=O.parameters)==null?void 0:Oe.docs)==null?void 0:We.description}}};var Le,Ge,Ze,Xe,Ue;W.parameters={...W.parameters,docs:{...(Le=W.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 16,
    padding: 16,
    overflowX: 'auto',
    maxWidth: '100%',
    boxSizing: 'border-box',
    background: 'var(--color-bg-surface)'
  }}>
      {([44, 32] as const).map(size => <div key={size} style={{
      display: 'grid',
      gap: 4
    }}>
          <Caption>uz_seat · Size {size}: Free / Selected / Occupied / нажато, Back Bottom (первая строка) и Top (вторая)</Caption>
          {(['bottom', 'top'] as const).map(back => <div key={back} style={{
        display: 'flex',
        gap: 12
      }}>
              <Seat number={17} size={size} back={back} state="free" />
              <Seat number={17} size={size} back={back} state="selected" />
              <Seat number={17} size={size} back={back} state="occupied" />
              <Seat number={17} size={size} back={back} state="free" forcePressed onPress={() => {}} />
            </div>)}
        </div>)}
      <div style={{
      display: 'grid',
      gap: 4
    }}>
        <Caption>uz_compartment · Free / Selected / Occupied / нажато</Caption>
        <div style={{
        display: 'flex',
        gap: 12,
        flexWrap: 'wrap'
      }}>
          <Compartment number={1} width={174} height={118} state="free" />
          <Compartment number={1} width={174} height={118} state="selected" />
          <Compartment number={1} width={174} height={118} state="occupied" />
          <Compartment number={1} width={174} height={118} state="free" forcePressed onPress={() => {}} />
        </div>
      </div>
      <div style={{
      display: 'grid',
      gap: 4
    }}>
        <Caption>uz_table · uz_wc Left / Right · Диван · uz_service Проводник, Буфет, Багаж</Caption>
        <div style={{
        display: 'flex',
        gap: 16,
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
          <SeatTable />
          <SeatWc side="left" />
          <SeatWc side="right" />
          <span style={{
          color: 'var(--color-bg-sunken-strong)'
        }}>
            <Sofa />
          </span>
          <SeatService service="attendant" size={32} />
          <SeatService service="buffet" size={32} />
          <SeatService service="luggage" size={32} />
        </div>
      </div>
      <div style={{
      display: 'grid',
      gap: 4
    }}>
        <Caption>car_scheme · Стандарт, Люкс, VIP, VIP-купе · Size 300 и Size 200</Caption>
        <div style={{
        display: 'flex',
        gap: 16,
        alignItems: 'flex-start'
      }}>
          {([300, 200] as const).flatMap(size => (['standard', 'lux', 'vip', 'vipCoupe'] as const).map(type => <SeatMap key={\`\${type}-\${size}\`} carType={type} size={size} occupied={[3, 4, 17]} defaultSelected={type === 'vipCoupe' ? [5] : [1, 2]} aria-label={\`\${type} \${size}\`} style={{
          flex: 'none'
        }} />))}
        </div>
      </div>
    </div>
}`,...(Ze=(Ge=W.parameters)==null?void 0:Ge.docs)==null?void 0:Ze.source},description:{story:"Figma uz_seat × Size 44 | 32 × State × Back, uz_compartment, uz_table, uz_wc, uz_service, «Диван».",...(Ue=(Xe=W.parameters)==null?void 0:Xe.docs)==null?void 0:Ue.description}}};var Ye,Ke,Je,Qe,et;L.parameters={...L.parameters,docs:{...(Ye=L.parameters)==null?void 0:Ye.docs,source:{originalSource:`{
  name: 'Лимит мест',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const [hint, setHint] = useState<Record<string, string>>({});
    return <div style={{
      display: 'flex',
      gap: 24,
      padding: 16,
      flexWrap: 'wrap',
      background: 'var(--color-bg-sunken-subtle)'
    }}>
        {(['replace', 'block'] as const).map(mode => <div key={mode} style={{
        display: 'grid',
        gap: 4,
        width: 300
      }}>
            <Caption>
              limitBehavior=&quot;{mode}&quot;, maxSelected=2, выбраны 5 и 6
            </Caption>
            <SeatMap aria-label={\`Лимит: \${mode}\`} carType="standard" size={300} maxSelected={2} limitBehavior={mode} defaultSelected={[5, 6]} maxHeight={420} onLimitReached={(_, message) => setHint(h => ({
          ...h,
          [mode]: message
        }))} />
            <span className="im-14-r" style={{
          color: 'var(--color-text-secondary)',
          minHeight: 16
        }} data-testid={\`hint-\${mode}\`}>
              {hint[mode] ?? ''}
            </span>
          </div>)}
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    for (const mode of ['replace', 'block'] as const) {
      const map = canvas.getByRole('group', {
        name: \`Лимит: \${mode}\`
      });
      const m = within(map);
      await userEvent.click(m.getByRole('button', {
        name: 'Место 7, свободно'
      }));
      if (mode === 'replace') {
        await expect(m.getByRole('button', {
          name: 'Место 7, выбрано'
        })).toBeVisible();
        // the oldest (5) let go
        await expect(m.getByRole('button', {
          name: 'Место 5, свободно'
        })).toBeVisible();
        await expect(canvas.getByTestId('hint-replace')).toHaveTextContent('Место 7 выбрано вместо места 5');
      } else {
        await expect(m.getByRole('button', {
          name: 'Место 7, свободно'
        })).toBeVisible();
        await expect(m.getByRole('button', {
          name: 'Место 5, выбрано'
        })).toBeVisible();
        await expect(canvas.getByTestId('hint-block')).toHaveTextContent('Можно выбрать не больше 2 мест');
      }
    }
  }
}`,...(Je=(Ke=L.parameters)==null?void 0:Ke.docs)==null?void 0:Je.source},description:{story:`Лимит мест (число пассажиров). replace: новое место занимает место самого раннего выбранного, прежнее отпускает. block:
выбор не меняется, нажатое место «качает головой». В обоих случаях скринридер слышит причину, а onLimitReached получает текст.`,...(et=(Qe=L.parameters)==null?void 0:Qe.docs)==null?void 0:et.description}}};var tt,at,ut,nt,st;G.parameters={...G.parameters,docs:{...(tt=G.parameters)==null?void 0:tt.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Выбор места',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const car = CARS[0]!;
    const [selected, setSelected] = useState<number[]>([]);
    const [hint, setHint] = useState('');
    const sum = (selected.length * car.som).toLocaleString('ru-RU').replace(/ | /g, ' ');
    return <Phone overlay={<FloatingContainer homeIndicator={<HomeIndicatorMock />} style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0
    }}>
            <FloatingPrice price={\`\${sum} ⃀\`} caption={<span data-testid="caption">{SEAT_SCREEN.seatsCaption(selected.length)}</span>} />
            <Button size={48} disabled={selected.length === 0}>
              Продолжить
            </Button>
          </FloatingContainer>}>
        <div style={{
        padding: '16px 16px 140px',
        display: 'grid',
        gap: 8,
        background: 'var(--color-bg-sunken-subtle)'
      }}>
          {/* the bar is pinned over the scroller: keyboard focus scrolls seats clear of it */}
          <style>{'[data-phone-scroller]{scroll-padding-bottom:140px}'}</style>
          <div style={{
          display: 'grid',
          gap: 2
        }}>
            <SectionTitle size={18}>Выберите места</SectionTitle>
            <span className="im-14-r" style={{
            color: 'var(--color-text-secondary)'
          }}>
              Бишкек — Балыкчы · сб, 20 июн
            </span>
          </div>
          <SectionTitle size={18}>{SEAT_SCREEN.title(car)}</SectionTitle>
          <span className="im-14-r" style={{
          color: 'var(--color-text-secondary)'
        }}>
            Стандарт · 150 ⃀ за место
          </span>
          <SeatMap carType={car.type} occupied={occupiedOf(car)} selected={selected} onSelectedChange={setSelected} maxSelected={SEAT_SCREEN.passengers} onLimitReached={(_, message) => setHint(message)} />
          <span className="im-12-r" style={{
          color: 'var(--color-text-tertiary)',
          minHeight: 14
        }} data-testid="hint">
            {hint}
          </span>
        </div>
      </Phone>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const car = CARS[0]!;
    const free = freeOf(car);
    const [a, b, c] = [free[0]!, free[1]!, free[2]!];
    await userEvent.click(canvas.getByRole('button', {
      name: \`Место \${a}, свободно\`
    }));
    await expect(canvas.getByRole('button', {
      name: \`Место \${a}, выбрано\`
    })).toBeVisible();
    await expect(canvas.getByTestId('caption')).toHaveTextContent('1 место');
    await userEvent.click(canvas.getByRole('button', {
      name: \`Место \${b}, свободно\`
    }));
    await expect(canvas.getByTestId('caption')).toHaveTextContent('2 места');
    // a tap on a selected seat deselects it
    await userEvent.click(canvas.getByRole('button', {
      name: \`Место \${b}, выбрано\`
    }));
    await expect(canvas.getByTestId('caption')).toHaveTextContent('1 место');
    // an occupied seat is disabled
    const occupied = occupiedOf(car)[0]!;
    await expect(canvas.getByRole('button', {
      name: \`Место \${occupied}, занято\`
    })).toHaveAttribute('aria-disabled', 'true');
    // the limit: a, b, c → a is replaced by c
    await userEvent.click(canvas.getByRole('button', {
      name: \`Место \${b}, свободно\`
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: \`Место \${c}, свободно\`
    }));
    await waitFor(() => expect(canvas.getByRole('button', {
      name: \`Место \${a}, свободно\`
    })).toBeVisible());
    await expect(canvas.getByRole('button', {
      name: \`Место \${c}, выбрано\`
    })).toBeVisible();
    await expect(canvas.getByTestId('hint')).toHaveTextContent(\`Место \${c} выбрано вместо места \${a}\`);
    await expect(canvas.getByTestId('caption')).toHaveTextContent('2 места');
  }
}`,...(ut=(at=G.parameters)==null?void 0:at.docs)==null?void 0:ut.source},description:{story:`«Выбор места», Итерация 2 (docs/zhd/08): навбар «Выберите места», шапка «Вагон 3», «Стандарт · 150 ⃀ за место». Два пассажира:
можно выбрать два места, третье занимает место первого. Внизу панель с суммой, подписью «2 места» (только число) и кнопкой.`,...(st=(nt=G.parameters)==null?void 0:nt.docs)==null?void 0:st.description}}};var rt,ot,it,ct,lt;Z.parameters={...Z.parameters,docs:{...(rt=Z.parameters)==null?void 0:rt.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Выбор места, типы вагонов',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const [type, setType] = useState<SeatMapType>('lux');
    const car = CARS.find(c => c.type === type);
    return <Page>
        <SegmentControl items={FLOW_TYPES} value={type} onValueChange={v => setType(v as SeatMapType)} />
        <SeatMap key={type} carType={type} occupied={car ? occupiedOf(car) : []} maxSelected={type === 'vipCoupe' ? 1 : 2} maxHeight={560} aria-label={\`Схема: \${type}\`} />
        <Caption>
          {buildScheme(type).places.length} {type === 'vipCoupe' ? 'купе' : 'мест'} на схеме
        </Caption>
      </Page>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('radio', {
      name: 'VIP-купе'
    }));
    const n = freeOf(CARS.find(c => c.type === 'vipCoupe')!)[0]!;
    const coupe = await canvas.findByRole('button', {
      name: \`Купе \${n}, свободно\`
    });
    await userEvent.click(coupe);
    await expect(canvas.getByRole('button', {
      name: \`Купе \${n}, выбрано\`
    })).toBeVisible();
  }
}`,...(it=(ot=Z.parameters)==null?void 0:ot.docs)==null?void 0:it.source},description:{story:"Остальные типы вагонов из «Мой заказ» (Figma 1488:213395, 1488:213432, 1488:213469): Люкс, VIP, VIP-купе. Места в купе выбираются целиком.",...(lt=(ct=Z.parameters)==null?void 0:ct.docs)==null?void 0:lt.description}}};const Ea=Object.freeze(Object.defineProperty({__proto__:null,CaseSeatPick:G,CaseTypes:Z,Limit:L,Playground:O,States:W,__namedExportsOrder:ca,default:oa},Symbol.toStringTag,{value:"Module"}));export{G as C,L,O as P,Ea as S,W as a,Z as b};
