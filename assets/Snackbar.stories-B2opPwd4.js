import{j as t,r as s}from"./iframe-YIJmw91d.js";import{c as Xe}from"./cx-2dOUpm6k.js";import{P as it}from"./PillButton-BdlBb2xv.js";import{S as ct}from"./Svg-D60_yklm.js";import{C as Je,H as lt}from"./paths-BjPgyxdS.js";import{r as dt}from"./index-BEKgqzmM.js";import{r as pt}from"./motion-C-Q-avtg.js";import{B as $}from"./Button-Bl1F7_F8.js";import{L as ft}from"./LikeButton-y5efEhuG.js";const Q=({children:e,...n})=>t.jsx(ct,{size:24,...n,children:e}),Qe=e=>t.jsx(Q,{...e,children:t.jsx("path",{d:lt,fill:"var(--control-icon-favorite)"})}),mt="M17 4C20.2 4 21 6.667 21 8C21 9.2286 20.7218 10.3952 20.2646 11.4844C19.702 11.3324 19.1107 11.25 18.5 11.25C14.7721 11.25 11.75 14.2721 11.75 18C11.75 18.6867 11.8533 19.3493 12.0439 19.9736C12.0149 19.9903 12.0003 19.9999 12 20C11.9938 19.9965 3 14.9976 3 8C3 6.667 3.80001 4 7 4C10.2 4 12 6.667 12 8C12 6.667 13.8 4 17 4Z",et=e=>t.jsxs(Q,{...e,children:[t.jsx("path",{d:mt,fill:"var(--control-icon-favorite)"}),t.jsx("circle",{cx:"18.5",cy:"18",r:"5.25",fill:"var(--control-icon-favorite)"}),t.jsx("path",{d:"M16.7 16.2L20.3 19.8M20.3 16.2L16.7 19.8",stroke:"var(--control-icon-inverse)",strokeWidth:"1.35",strokeLinecap:"round",strokeLinejoin:"round"})]}),tt=e=>t.jsxs(Q,{...e,children:[t.jsx("path",{d:Je,fill:"var(--color-icon-success)"}),t.jsx("path",{d:"M16.7348 9.67829C17.1094 9.27246 17.0841 8.6398 16.6783 8.2652C16.2725 7.8906 15.6398 7.9159 15.2652 8.32172L10.4615 13.5257L8.73481 11.6551C8.3602 11.2492 7.72755 11.2239 7.32172 11.5985C6.9159 11.9731 6.8906 12.6058 7.2652 13.0116L9.72674 15.6783C9.91605 15.8834 10.1824 16 10.4615 16C10.7406 16 11.007 15.8834 11.1963 15.6783L16.7348 9.67829Z",fill:"var(--control-icon-inverse)"})]}),nt=({fill:e,...n})=>t.jsxs(Q,{...n,children:[t.jsx("path",{d:Je,fill:e}),t.jsx("path",{d:"M12 7C11.264 7 10.686 7.65 10.756 8.4L11.25 12.55C11.265 12.7393 11.3503 12.9161 11.4891 13.0456C11.6279 13.1752 11.8101 13.2481 12 13.25C12.1899 13.2481 12.3721 13.1752 12.5109 13.0456C12.6497 12.9161 12.735 12.7393 12.75 12.55L13.244 8.4C13.313 7.649 12.736 7 12 7Z",fill:"var(--control-icon-inverse)"}),t.jsx("path",{d:"M12.8839 16.6339C13.1183 16.3995 13.25 16.0815 13.25 15.75C13.25 15.4185 13.1183 15.1005 12.8839 14.8661C12.6495 14.6317 12.3315 14.5 12 14.5C11.6685 14.5 11.3505 14.6317 11.1161 14.8661C10.8817 15.1005 10.75 15.4185 10.75 15.75C10.75 16.0815 10.8817 16.3995 11.1161 16.6339C11.3505 16.8683 11.6685 17 12 17C12.3315 17 12.6495 16.8683 12.8839 16.6339Z",fill:"var(--control-icon-inverse)"})]}),ut=e=>t.jsx(nt,{fill:"var(--color-icon-error)",...e}),at=e=>t.jsx(nt,{fill:"var(--color-icon-info)",...e});Qe.__docgenInfo={description:"",methods:[],displayName:"FavouriteAddedIcon"};et.__docgenInfo={description:"",methods:[],displayName:"FavouriteRemovedIcon"};tt.__docgenInfo={description:"",methods:[],displayName:"SuccessIcon"};ut.__docgenInfo={description:"",methods:[],displayName:"ErrorIcon"};at.__docgenInfo={description:"",methods:[],displayName:"InfoIcon"};const ht="_snackbar_vszz0_6",vt="_icon_vszz0_32",bt="_text_vszz0_45",gt="_title_vszz0_54",xt="_subtitle_vszz0_63",yt="_action_vszz0_73",wt="_host_vszz0_78",Et="_list_vszz0_94",kt="_toast_vszz0_102",w={snackbar:ht,icon:vt,text:bt,title:gt,subtitle:xt,action:yt,host:wt,list:Et,toast:kt},St={favourite:t.jsx(Qe,{}),unfavourite:t.jsx(et,{}),success:t.jsx(tt,{}),error:t.jsx(ut,{}),info:t.jsx(at,{})},A=s.forwardRef(function({title:n,subtitle:u,tone:o="success",icon:h,action:p,onAction:c,className:_,...F},g){return t.jsxs("div",{ref:g,className:Xe(w.snackbar,_),"data-tone":o,...F,children:[t.jsx("span",{className:w.icon,children:h??St[o]}),t.jsxs("span",{className:w.text,children:[t.jsx("span",{className:w.title,children:n}),u&&t.jsx("span",{className:w.subtitle,children:u})]}),p&&t.jsx(it,{variant:"white",className:w.action,onClick:()=>{var d;(d=p.onClick)==null||d.call(p),c==null||c()},children:p.label})]})});A.__docgenInfo={description:`Snackbar (Figma «Snackbar new» 1068:6441): a 48 px dark glass pill — tone icon, title, optional subtitle and
a white action pill. This is the static look; SnackbarHost + snackbar() show, stack and dismiss it.`,methods:[],displayName:"Snackbar",props:{title:{required:!0,tsType:{name:"ReactNode"},description:""},subtitle:{required:!1,tsType:{name:"ReactNode"},description:"Second line, IM-12 R (Figma «Subtitle»)."},tone:{required:!1,tsType:{name:"union",raw:"'favourite' | 'unfavourite' | 'success' | 'error' | 'info'",elements:[{name:"literal",value:"'favourite'"},{name:"literal",value:"'unfavourite'"},{name:"literal",value:"'success'"},{name:"literal",value:"'error'"},{name:"literal",value:"'info'"}]},description:"Figma State: Add favourite → favourite, Delete favourite → unfavourite, Sucess, Error, Info.",defaultValue:{value:"'success'",computed:!1}},icon:{required:!1,tsType:{name:"ReactNode"},description:"Own 24 px icon instead of the tone icon."},action:{required:!1,tsType:{name:"signature",type:"object",raw:`{
  /** Text of the white pill on the right, e.g. «Вернуть», «Открыть». */
  label: string;
  /** Called on tap; the snackbar closes afterwards. */
  onClick?: () => void;
}`,signature:{properties:[{key:"label",value:{name:"string",required:!0},description:"Text of the white pill on the right, e.g. «Вернуть», «Открыть»."},{key:"onClick",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1},description:"Called on tap; the snackbar closes afterwards."}]}},description:"White pill on the right (Figma «Disclouser»: a Pill button Type=white)."},onAction:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Called after the action, the host uses it to close the snackbar."}}};let b=[],Ct=0;const ae=new Set,ee=()=>ae.forEach(e=>e());function l(e){const n=++Ct;return b=[{...e,id:n,host:e.host??"default",removed:!1,swiped:!1},...b],ee(),n}l.dismiss=(e,n={})=>{let u=!1;b=b.map(o=>!(e!==void 0?o.id===e:n.host===void 0||o.host===n.host)||o.removed?o:(u=!0,{...o,removed:!0,swiped:!!n.swiped})),u&&ee()};l.clear=e=>{const n=e===void 0?[]:b.filter(u=>u.host!==e);n.length!==b.length&&(b=n,ee())};function Bt(e){const n=b.filter(u=>u.id!==e);n.length!==b.length&&(b=n,ee())}const Dt=e=>(ae.add(e),()=>ae.delete(e)),ie=()=>b;function jt(e){const n=s.useSyncExternalStore(Dt,ie,ie);return s.useMemo(()=>n.filter(u=>u.host===e),[n,e])}const Tt={duration:400,lifetime:4e3,gap:14,expandedGap:8,scaleStep:.05,visible:3,swipeDistance:45,swipeVelocity:.11,reduce:!1};function At(e){const n=pt(e),u=(o,h)=>{const p=parseFloat(n.value(o,String(h)));return Number.isFinite(p)?p:h};return{duration:n.duration("--snackbar-motion-duration",400),lifetime:n.time("--snackbar-lifetime",4e3),gap:n.length("--snackbar-motion-gap",14),expandedGap:n.length("--snackbar-motion-expanded-gap",8),scaleStep:u("--snackbar-motion-scale-step",.05),visible:Math.max(1,Math.round(u("--snackbar-motion-visible",3))),swipeDistance:n.length("--snackbar-motion-swipe-distance",45),swipeVelocity:u("--snackbar-motion-swipe-velocity",.11),reduce:n.reduce}}function _t(){const[e,n]=s.useState(typeof document<"u"&&document.hidden);return s.useEffect(()=>{const u=()=>n(document.hidden);return document.addEventListener("visibilitychange",u),()=>document.removeEventListener("visibilitychange",u)},[]),e}const se=s.forwardRef(function({id:n="default",strategy:u="fixed",top:o,expand:h=!1,className:p,style:c,..._},F){const g=jt(n),d=s.useRef(null),[x,ne]=s.useState(Tt),[I,E]=s.useState({}),[T,R]=s.useState(!1),[y,W]=s.useState(!1),[V,k]=s.useState(!1),[K,S]=s.useState(!1),Z=_t(),C=g.filter(a=>!a.removed),B=C.length;s.useLayoutEffect(()=>{d.current&&ne(At(d.current))},[g.length]),s.useEffect(()=>{if(!y)return;const a=v=>{d.current&&!d.current.contains(v.target)&&W(!1)};return document.addEventListener("pointerdown",a,!0),()=>document.removeEventListener("pointerdown",a,!0)},[y]),s.useEffect(()=>{B<=1&&W(!1)},[B]);const Y=h||(T||y)&&B>1,X=T||y||V||Z||K,r=s.useCallback(a=>{k(a),!a&&d.current&&!d.current.matches(":hover")&&R(!1)},[]),i=s.useCallback((a,v)=>{E(D=>D[a]===v?D:{...D,[a]:v})},[]);s.useEffect(()=>{E(a=>{const v=new Set(g.map(j=>j.id)),D=Object.keys(a).map(Number);return D.every(j=>v.has(j))?a:Object.fromEntries(D.filter(j=>v.has(j)).map(j=>[j,a[j]]))})},[g]);const f=a=>I[a.id]??48,m=C[0]?f(C[0]):48,ue=C.slice(0,x.visible),ot=B?Y?ue.reduce((a,v)=>a+f(v),0)+x.expandedGap*(ue.length-1):m+x.gap*(ue.length-1):0,re=new Map;C.reduce((a,v,D)=>(re.set(v.id,a+D*x.expandedGap),a+f(v)),0);const oe=t.jsx("section",{"aria-label":"Уведомления",..._,ref:F,className:Xe(w.host,p),"data-strategy":u,"data-snackbar-host":"",style:o?{"--_top":o,...c}:c,children:t.jsx("ol",{ref:d,className:w.list,"data-expanded":Y||void 0,style:{height:ot},onPointerEnter:a=>a.pointerType==="mouse"&&R(!0),onPointerLeave:a=>a.pointerType==="mouse"&&!V&&R(!1),onPointerDown:a=>a.pointerType!=="mouse"&&B>1&&W(!0),onFocus:()=>S(!0),onBlur:a=>{a.currentTarget.contains(a.relatedTarget)||S(!1)},"aria-live":"polite","aria-relevant":"additions text",children:g.map(a=>t.jsx(Ft,{item:a,index:C.indexOf(a),count:B,offset:re.get(a.id)??0,frontHeight:m,expanded:Y,motion:x,paused:X,onHeight:i,onDragging:r},a.id))})});return u==="fixed"&&typeof document<"u"?dt.createPortal(oe,document.body):oe});function Ft({item:e,index:n,count:u,offset:o,frontHeight:h,expanded:p,motion:c,paused:_,onHeight:F,onDragging:g}){const d=s.useRef(null),[x,ne]=s.useState(!1),I=s.useRef({y:"0px",front:!0}),E=s.useRef(null),T=s.useRef(e.duration??c.lifetime),R=s.useRef(!1);s.useLayoutEffect(()=>{var m;const r=(m=d.current)==null?void 0:m.firstElementChild;if(!r)return;const i=()=>F(e.id,r.offsetHeight);i();const f=new ResizeObserver(i);return f.observe(r),()=>f.disconnect()},[e.id,F]),s.useEffect(()=>{const r=requestAnimationFrame(()=>ne(!0));return()=>cancelAnimationFrame(r)},[]),s.useEffect(()=>{if(R.current||(T.current=e.duration??c.lifetime),e.removed||_||!x||!Number.isFinite(T.current))return;R.current=!0;const r=Date.now(),i=window.setTimeout(()=>l.dismiss(e.id),Math.max(0,T.current));return()=>{window.clearTimeout(i),T.current-=Date.now()-r}},[e.id,e.removed,_,x,e.duration,c.lifetime]),s.useEffect(()=>{if(!e.removed)return;const r=window.setTimeout(()=>Bt(e.id),c.duration+50);return()=>window.clearTimeout(r)},[e.id,e.removed,c.duration]);const y=n===0,W=!y&&n>0,V=n>=0&&n<c.visible;let k="0px",K=1,S=1;if(!x)k=c.reduce?"0px":"-100%",S=0;else if(e.removed)k=c.reduce?I.current.y:I.current.front||e.swiped?"-100%":I.current.y,S=0;else if(p)k=`${o}px`,S=V?1:0;else{const r=Math.min(n,c.visible-1);k=`${r*c.gap}px`,K=1-r*c.scaleStep,S=V?1:0}!e.removed&&x&&(I.current={y:k,front:y});const Z=!p&&W,C={transform:`translateY(${k}) scale(${K})`,opacity:S,zIndex:n>=0?u-n:0,height:Z?h:void 0},B=r=>{E.current||e.removed||r.button!==0||r.target.closest("button")||!y&&!p||(E.current={pointer:r.pointerId,startY:r.clientY,t:performance.now(),dy:0,moved:!1},r.currentTarget.setPointerCapture(r.pointerId),g(!0))},Y=r=>{const i=E.current,f=d.current;if(!i||!f||r.pointerId!==i.pointer)return;const m=r.clientY-i.startY;!i.moved&&Math.abs(m)<4||(i.moved=!0,i.dy=m<=0?m:m/(1.5+m/20),f.style.transition="none",f.style.translate=`0 ${i.dy}px`)},X=r=>{const i=E.current,f=d.current;if(i&&r.pointerId!==i.pointer||(E.current=null,g(!1),!i||!f||!i.moved))return;const m=Math.abs(i.dy)/Math.max(1,performance.now()-i.t);if(f.style.transition="",i.dy<=-c.swipeDistance||i.dy<0&&m>c.swipeVelocity){l.dismiss(e.id,{swiped:!0});return}f.style.translate="0 0"};return t.jsx("li",{ref:d,className:w.toast,"data-front":y||void 0,"data-behind":Z||void 0,"data-removed":e.removed||void 0,"data-swiped":e.swiped||void 0,style:C,onPointerDown:B,onPointerMove:Y,onPointerUp:X,onPointerCancel:X,children:t.jsx(A,{title:e.title,subtitle:e.subtitle,tone:e.tone,icon:e.icon,action:e.action,onAction:()=>l.dismiss(e.id),role:e.tone==="error"?"alert":void 0,"aria-atomic":"true"})})}se.__docgenInfo={description:`Where snackbars appear: put it once on the screen, then call snackbar() from anywhere.

The Sonner model (Emil Kowalski, «Building a toast component»), mirrored to the top:
- a new snackbar slides in from above (translateY(-100%) → 0) in 400 ms with CSS ease;
- collapsed, the ones behind peek out 14 px lower each and 5% smaller, all as tall as the front one,
  their content hidden; three are visible, the rest wait behind;
- hover (mouse) or a tap (touch) expands the stack: each one moves to the sum of the heights above it
  plus 8 px gaps; gaps are filled so the hover is not lost between them; a tap outside collapses it;
- transitions, not keyframes, so adding several quickly retargets smoothly;
- swipe up to dismiss: 45 px, or any flick faster than 0.11 px/ms; dragging down meets friction;
- 4 s lifetime, paused while expanded, while a finger is on it and while the tab is hidden.`,methods:[],displayName:"SnackbarHost",props:{id:{required:!1,tsType:{name:"string"},description:"Host id, matches snackbar({ host }). Default 'default'. (Not the DOM id.)",defaultValue:{value:"'default'",computed:!1}},strategy:{required:!1,tsType:{name:"union",raw:"'fixed' | 'absolute'",elements:[{name:"literal",value:"'fixed'"},{name:"literal",value:"'absolute'"}]},description:"'fixed' to the viewport (the app) or 'absolute' inside a positioned parent (a screen mock-up).",defaultValue:{value:"'fixed'",computed:!1}},top:{required:!1,tsType:{name:"string"},description:"Distance from the top. Default: safe area + spacing/md (12, as in Figma)."},expand:{required:!1,tsType:{name:"boolean"},description:"Keep the stack expanded (Sonner «expand»).",defaultValue:{value:"false",computed:!1}}}};const{expect:U,userEvent:ce,waitFor:le,within:J}=__STORYBOOK_MODULE_TEST__,It={title:"Components/Snackbar",tags:["status:prod"],component:A,parameters:{design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=1068-6441"}},args:{title:"Добавлено в избранное",tone:"favourite",subtitle:"",action:{label:"Открыть"}},argTypes:{tone:{control:"inline-radio",options:["favourite","unfavourite","success","error","info"]},title:{control:"text"},subtitle:{control:"text"},icon:{control:!1},onAction:{control:!1}}},st="linear-gradient(160deg, #f6d365 0%, #fda085 30%, #4a7fb5 65%, #1f3b57 100%)",Rt=({children:e})=>t.jsx("span",{className:"im-12-r",style:{color:"var(--color-text-secondary)"},children:e}),N={render:e=>t.jsxs("div",{style:{position:"relative",display:"grid",placeItems:"center",width:393,maxWidth:"100%",height:240,overflow:"hidden",borderRadius:24,background:"var(--color-bg-page)",boxShadow:"inset 0 0 0 1px var(--color-border-default)"},children:[t.jsx($,{onClick:()=>{var n;return l({host:"playground",tone:e.tone,title:e.title,subtitle:e.subtitle||void 0,icon:e.icon,action:(n=e.action)!=null&&n.label?e.action:void 0})},children:"Показать снекбар"}),t.jsx(se,{id:"playground",strategy:"absolute",top:"12px"})]})},Nt=[{tone:"favourite",title:"Добавлено в избранное",action:"Открыть"},{tone:"unfavourite",title:"Удалено из избранного",action:"Отменить"},{tone:"success",title:"Номер заказа скопирован",action:"Готово"},{tone:"error",title:"Неправильно введён код",action:"Повторить"},{tone:"info",title:"Обратите внимание",action:"Подробнее"}],z={name:"Все состояния",parameters:{layout:"fullscreen",controls:{disable:!0}},render:()=>t.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 330px), 393px))",gap:16,padding:16,boxSizing:"border-box",maxWidth:"100%"},"data-testid":"states",children:[{name:"Над белым экраном (bg/page)",bg:"var(--color-bg-page)"},{name:"Над обложкой",bg:st}].map(e=>t.jsxs("div",{"data-surface":"",style:{display:"grid",gap:12,padding:16,borderRadius:24,background:e.bg,boxShadow:"inset 0 0 0 1px var(--color-border-default)"},children:[t.jsx(Rt,{children:e.name}),Nt.map(n=>t.jsx(A,{tone:n.tone,title:n.title,action:{label:n.action}},n.tone)),t.jsx(A,{tone:"favourite",title:"Добавлено в избранное",subtitle:"Бишкек: неочевидный и невероятный",action:{label:"Открыть"}}),t.jsx(A,{tone:"success",title:"Номер заказа скопирован"})]},e.name))})},L={name:"Тест: плашка не шире контейнера",parameters:{layout:"fullscreen",controls:{disable:!0}},render:()=>t.jsx("div",{style:{display:"grid",padding:16,boxSizing:"border-box",width:361,maxWidth:"100%"},children:t.jsx(A,{tone:"favourite",title:"Добавлено в избранное",subtitle:"Бишкек: неочевидный и невероятный маршрут на два дня",action:{label:"Открыть"},"data-testid":"pill"})}),play:async({canvasElement:e})=>{const n=J(e).getByTestId("pill"),u=n.parentElement;await U(n.getBoundingClientRect().width).toBeLessThanOrEqual(u.getBoundingClientRect().width-32+.5)}};function te({children:e,dark:n,host:u}){return t.jsxs("div",{style:{position:"relative",width:393,height:852,maxWidth:"100%",overflow:"hidden",borderRadius:40,background:"var(--color-bg-page)",boxShadow:"0 0 0 1px var(--color-border-default)"},children:[t.jsx("div",{className:"im-16-sb",style:{position:"absolute",top:14,left:32,zIndex:60,color:n?"var(--color-text-inverse-constant-primary)":"var(--color-text-primary)"},children:"9:41"}),e,t.jsx(se,{id:u,strategy:"absolute",top:"56px"})]})}const G="Бишкек: неочевидный и невероятный";function zt(e,n,u,o){l(n?{host:e,tone:"favourite",title:"Добавлено в избранное",subtitle:u}:{host:e,tone:"unfavourite",title:"Удалено из избранного",subtitle:u,action:{label:"Отменить",onClick:o}})}function Lt(){const[e,n]=s.useState(!1),u="detail";return t.jsxs(te,{dark:!0,host:u,children:[t.jsx("div",{style:{height:520,background:st,position:"relative"},children:t.jsx("div",{style:{position:"absolute",bottom:16,right:16,borderRadius:999,background:"var(--control-bg-overlay-default)"},children:t.jsx(ft,{liked:e,name:G,onLikedChange:o=>{n(o),zt(u,o,G,()=>n(!0))}})})}),t.jsx("div",{style:{padding:16,display:"grid",gap:8},children:t.jsx("span",{className:"im-24-b",style:{color:"var(--color-text-primary)"},children:G})})]})}const M={name:"Кейсы · Детальная, избранное",parameters:{layout:"fullscreen",controls:{disable:!0}},render:()=>t.jsx(Lt,{})};function Mt({host:e}){return s.useEffect(()=>(l({host:e,tone:"info",title:"Обратите внимание",subtitle:"Сбор группы в 08:45",duration:1/0}),l({host:e,tone:"success",title:"Номер заказа скопирован",duration:1/0}),l({host:e,tone:"unfavourite",title:"Удалено из избранного",action:{label:"Отменить"},duration:1/0}),l({host:e,tone:"favourite",title:"Добавлено в избранное",subtitle:G,duration:1/0}),()=>l.clear(e)),[e]),t.jsx(te,{host:e,children:t.jsx("span",{})})}function rt({host:e}){return t.jsx(te,{host:e,children:t.jsxs("div",{style:{position:"absolute",left:16,right:16,bottom:40,display:"grid",gap:8},children:[t.jsx($,{fullWidth:!0,onClick:()=>l({host:e,tone:"favourite",title:"Добавлено в избранное",subtitle:G,action:{label:"Открыть"}}),children:"Добавить в избранное"}),t.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8},children:[t.jsx($,{variant:"secondary",size:44,onClick:()=>l({host:e,tone:"success",title:"Номер заказа скопирован"}),children:"Успех"}),t.jsx($,{variant:"secondary",size:44,onClick:()=>l({host:e,tone:"error",title:"Неправильно введён код",action:{label:"Повторить"}}),children:"Ошибка"}),t.jsx($,{variant:"secondary",size:44,onClick:()=>l({host:e,tone:"info",title:"Обратите внимание",subtitle:"Сбор группы в 08:45"}),children:"Инфо"})]})]})})}const H={name:"Тест: показ кнопкой",parameters:{layout:"fullscreen",controls:{disable:!0}},render:()=>t.jsx(rt,{host:"buttons"})},O={name:"Тест: стопка и раскрытие",parameters:{layout:"fullscreen",controls:{disable:!0}},render:()=>t.jsx(Mt,{host:"stack"})},q={name:"Тест: показать и закрыть",parameters:{layout:"fullscreen",controls:{disable:!0}},render:()=>t.jsx(rt,{host:"test"}),play:async({canvasElement:e})=>{const n=J(e);await ce.click(n.getByRole("button",{name:"Добавить в избранное"}));const u=e.querySelector('ol[aria-live="polite"]');await U(u).toBeTruthy();const o=await le(()=>{const h=u.querySelector("li");if(!h)throw new Error("no snackbar yet");return h});await U(o).toHaveTextContent("Добавлено в избранное"),await ce.click(J(o).getByRole("button",{name:"Открыть"})),await le(()=>U(u.querySelector("li")).toBeNull(),{timeout:2e3})}};function Ht({host:e}){return s.useEffect(()=>(l({host:e,tone:"error",title:"Место 12 уже купили — выберите другое",duration:1/0}),()=>l.clear(e)),[e]),t.jsx(te,{host:e,children:t.jsxs("div",{style:{padding:"100px 16px 16px",display:"grid",gap:8},children:[t.jsx("span",{className:"im-16-sb",children:"Выберите места"}),t.jsx("span",{className:"im-14-r",style:{color:"var(--color-text-secondary)"},children:"Вагон 3 · Стандарт · 150 ⃀ за место"})]})})}const P={name:"Кейсы · ЖД — Выбор места, место занято",tags:["status:new"],parameters:{layout:"fullscreen",controls:{disable:!0}},render:()=>t.jsx(Ht,{host:"seat-taken"}),play:async({canvasElement:e})=>{const n=J(e);await U(await n.findByText("Место 12 уже купили — выберите другое")).toBeInTheDocument()}},Ot=["Playground","AllStates","FitsContainerTest","OverCoverCase","ButtonsTest","StackTest","ShowTest","SeatTakenCase"];var de,pe,fe,me,he;N.parameters={...N.parameters,docs:{...(de=N.parameters)==null?void 0:de.docs,source:{originalSource:`{
  render: args => <div style={{
    position: 'relative',
    display: 'grid',
    placeItems: 'center',
    width: 393,
    maxWidth: '100%',
    height: 240,
    overflow: 'hidden',
    borderRadius: 24,
    background: 'var(--color-bg-page)',
    boxShadow: 'inset 0 0 0 1px var(--color-border-default)'
  }}>
      <Button onClick={() => snackbar({
      host: 'playground',
      tone: args.tone,
      title: args.title,
      subtitle: args.subtitle || undefined,
      icon: args.icon,
      action: args.action?.label ? args.action : undefined
    })}>
        Показать снекбар
      </Button>
      <SnackbarHost id="playground" strategy="absolute" top="12px" />
    </div>
}`,...(fe=(pe=N.parameters)==null?void 0:pe.docs)==null?void 0:fe.source},description:{story:"Our Button in the middle shows a snackbar with the props from the table; it slides in at the top of the frame.",...(he=(me=N.parameters)==null?void 0:me.docs)==null?void 0:he.description}}};var ve,be,ge,xe,ye;z.parameters={...z.parameters,docs:{...(ve=z.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 330px), 393px))',
    gap: 16,
    padding: 16,
    boxSizing: 'border-box',
    maxWidth: '100%'
  }} data-testid="states">
      {[{
      name: 'Над белым экраном (bg/page)',
      bg: 'var(--color-bg-page)'
    }, {
      name: 'Над обложкой',
      bg: PHOTO
    }].map(surface => <div key={surface.name} data-surface="" style={{
      display: 'grid',
      gap: 12,
      padding: 16,
      borderRadius: 24,
      background: surface.bg,
      boxShadow: 'inset 0 0 0 1px var(--color-border-default)'
    }}>
          <Caption>{surface.name}</Caption>
          {STATES.map(s => <Snackbar key={s.tone} tone={s.tone} title={s.title} action={{
        label: s.action
      }} />)}
          <Snackbar tone="favourite" title="Добавлено в избранное" subtitle="Бишкек: неочевидный и невероятный" action={{
        label: 'Открыть'
      }} />
          <Snackbar tone="success" title="Номер заказа скопирован" />
        </div>)}
    </div>
}`,...(ge=(be=z.parameters)==null?void 0:be.docs)==null?void 0:ge.source},description:{story:"Figma states over a white screen and over a cover photo: with an action, with a subtitle, plain.",...(ye=(xe=z.parameters)==null?void 0:xe.docs)==null?void 0:ye.description}}};var we,Ee,ke,Se,Ce;L.parameters={...L.parameters,docs:{...(we=L.parameters)==null?void 0:we.docs,source:{originalSource:`{
  name: 'Тест: плашка не шире контейнера',
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    padding: 16,
    boxSizing: 'border-box',
    width: 361,
    maxWidth: '100%'
  }}>
      <Snackbar tone="favourite" title="Добавлено в избранное" subtitle="Бишкек: неочевидный и невероятный маршрут на два дня" action={{
      label: 'Открыть'
    }} data-testid="pill" />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const pill = within(canvasElement).getByTestId('pill');
    const parent = pill.parentElement!;
    await expect(pill.getBoundingClientRect().width).toBeLessThanOrEqual(parent.getBoundingClientRect().width - 32 + 0.5);
  }
}`,...(ke=(Ee=L.parameters)==null?void 0:Ee.docs)==null?void 0:ke.source},description:{story:"A long subtitle (nowrap) must be cut with an ellipsis, not widen the pill past its container.",...(Ce=(Se=L.parameters)==null?void 0:Se.docs)==null?void 0:Ce.description}}};var Be,De,je,Te,Ae;M.parameters={...M.parameters,docs:{...(Be=M.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  name: 'Кейсы · Детальная, избранное',
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true
    }
  },
  render: () => <DetailScreen />
}`,...(je=(De=M.parameters)==null?void 0:De.docs)==null?void 0:je.source},description:{story:`Figma «Добавить в избранное» (230:17164) и «Удалить из избранного» (3124:185417): плашка сверху под Appbar, поверх обложки
«Бишкек: неочевидный и невероятный». Добавление без кнопки, удаление с «Отменить». Тап по сердцу на обложке.`,...(Ae=(Te=M.parameters)==null?void 0:Te.docs)==null?void 0:Ae.description}}};var _e,Fe,Ie,Re,Ne;H.parameters={...H.parameters,docs:{...(_e=H.parameters)==null?void 0:_e.docs,source:{originalSource:`{
  name: 'Тест: показ кнопкой',
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true
    }
  },
  render: () => <ButtonsScreen host="buttons" />
}`,...(Ie=(Fe=H.parameters)==null?void 0:Fe.docs)==null?void 0:Ie.source},description:{story:"Test: our Button shows snackbars, the stack grows; press several times, they leave one by one after 4 s. Not a design case.",...(Ne=(Re=H.parameters)==null?void 0:Re.docs)==null?void 0:Ne.description}}};var ze,Le,Me,He,Oe;O.parameters={...O.parameters,docs:{...(ze=O.parameters)==null?void 0:ze.docs,source:{originalSource:`{
  name: 'Тест: стопка и раскрытие',
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true
    }
  },
  render: () => <StackScreen host="stack" />
}`,...(Me=(Le=O.parameters)==null?void 0:Le.docs)==null?void 0:Me.source},description:{story:"Test: four snackbars at once (they stay): the collapsed stack, hover / tap to expand, swipe up to close. Not a design case.",...(Oe=(He=O.parameters)==null?void 0:He.docs)==null?void 0:Oe.description}}};var qe,Pe,We,Ve,Ye;q.parameters={...q.parameters,docs:{...(qe=q.parameters)==null?void 0:qe.docs,source:{originalSource:`{
  name: 'Тест: показать и закрыть',
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true
    }
  },
  render: () => <ButtonsScreen host="test" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Добавить в избранное'
    }));
    // the list is the live region (polite), the snackbar is added to it
    const region = canvasElement.querySelector('ol[aria-live="polite"]') as HTMLElement;
    await expect(region).toBeTruthy();
    const item = await waitFor(() => {
      const li = region.querySelector('li');
      if (!li) throw new Error('no snackbar yet');
      return li as HTMLElement;
    });
    await expect(item).toHaveTextContent('Добавлено в избранное');
    await userEvent.click(within(item).getByRole('button', {
      name: 'Открыть'
    }));
    await waitFor(() => expect(region.querySelector('li')).toBeNull(), {
      timeout: 2000
    });
  }
}`,...(We=(Pe=q.parameters)==null?void 0:Pe.docs)==null?void 0:We.source},description:{story:"Interaction test: a tap shows it as a status, the action closes it, Escape-free.",...(Ye=(Ve=q.parameters)==null?void 0:Ve.docs)==null?void 0:Ye.description}}};var $e,Ue,Ge,Ke,Ze;P.parameters={...P.parameters,docs:{...($e=P.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Выбор места, место занято',
  tags: ['status:new'],
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true
    }
  },
  render: () => <SeatScreen host="seat-taken" />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // the pill slides in from the top: it is in the DOM at once, its visibility comes after the enter motion
    await expect(await canvas.findByText('Место 12 уже купили — выберите другое')).toBeInTheDocument();
  }
}`,...(Ge=(Ue=P.parameters)==null?void 0:Ue.docs)==null?void 0:Ge.source},description:{story:`Кейс ЖД «Выбор места», Итерация 2 (docs/zhd/08, «Снекбар «Место занято»»): тёмный снекбар с красной иконкой ошибки сверху,
поверх навбара. Текст из документа: «Место 12 уже купили — выберите другое» (в макете было «Место 14»; доки важнее).`,...(Ze=(Ke=P.parameters)==null?void 0:Ke.docs)==null?void 0:Ze.description}}};const Zt=Object.freeze(Object.defineProperty({__proto__:null,AllStates:z,ButtonsTest:H,FitsContainerTest:L,OverCoverCase:M,Playground:N,SeatTakenCase:P,ShowTest:q,StackTest:O,__namedExportsOrder:Ot,default:It},Symbol.toStringTag,{value:"Module"}));export{z as A,M as O,N as P,Zt as S};
