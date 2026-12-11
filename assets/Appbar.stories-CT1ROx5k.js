import{j as u,r as F}from"./iframe-YIJmw91d.js";import{a as U4,p as q4}from"./date-DV2FWRgl.js";import{S as O,a as G4,b as K4,c as Q4}from"./zhd-search-form-D_9v-dlp.js";import{H as V4}from"./paths-BjPgyxdS.js";import{a as X4}from"./stack-ala-archa-CZCiGT1X.js";import{A as r,a as n,b as C}from"./Appbar-2Cy9yw1r.js";import{u as Y4}from"./useScrolledPast-CmXpaJC2.js";import{S as a,P as k,a as z,H as I,K as Z4}from"./Phone-Bzvtlp3G.js";import{S as L}from"./Search-Ct9-6ne7.js";import{C as v,A as P}from"./arrows-DXedNShu.js";import{F as H}from"./FloatingContainer-1ptVLCCO.js";import{B as D}from"./Button-Bl1F7_F8.js";import{F as J4}from"./FloatingFilter-P66hNxsJ.js";import{C as u0}from"./time-GGLynzOF.js";import{a as e0}from"./people-C7XPdD_A.js";import{S as M}from"./general-C65238YB.js";import{C as R}from"./Chip-Cq4ev-FB.js";const{expect:c,fn:N,userEvent:W,waitFor:$}=__STORYBOOK_MODULE_TEST__,t0={title:"Components/Appbar",tags:["status:prod"],component:r,parameters:{design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=104-130"}},args:{surface:"cover",title:"Заголовок",titleOnCover:!0,align:"center",rightIcons:2},argTypes:{surface:{control:"inline-radio",options:["cover","solid"]},align:{control:"inline-radio",options:["center","left"]},rightIcons:{control:"inline-radio",options:[2,1]},subtitle:{control:"text"},left:{control:!1},right:{control:!1},statusBar:{control:!1}}};function $4({filled:e}){return u.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",children:u.jsx("path",{d:V4,stroke:e?"var(--control-icon-favorite)":"currentColor",fill:e?"var(--control-icon-favorite)":"none",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}const p=()=>u.jsx(n,{icon:u.jsx(v,{direction:"left",size:24}),label:"Назад",bold:!0});function _(){const[e,t]=F.useState(!1);return u.jsxs(u.Fragment,{children:[u.jsx(n,{icon:u.jsx(M,{}),label:"Поделиться"}),u.jsx(n,{icon:u.jsx($4,{filled:e}),label:"В избранное","aria-pressed":e,onClick:()=>t(o=>!o)})]})}const m={parameters:{layout:"fullscreen"},render:e=>u.jsx("div",{style:{margin:16,width:393,maxWidth:"calc(100% - 32px)",background:"var(--color-bg-accent)",borderRadius:24,overflow:"hidden"},children:u.jsx(r,{...e,left:u.jsx(p,{}),right:e.rightIcons===1?u.jsx(n,{icon:u.jsx(M,{}),label:"Поделиться"}):u.jsx(_,{}),statusBar:u.jsx(a,{}),style:{"--appbar-safe-top":"54px"}})})},x={name:"Все состояния",parameters:{controls:{disable:!0},layout:"fullscreen"},render:()=>u.jsx("div",{style:{display:"grid",gap:16,padding:16,boxSizing:"border-box",maxWidth:"100%",background:"var(--color-bg-accent)",borderRadius:24,gridTemplateColumns:"repeat(auto-fill, minmax(min(100%, 320px), 393px))"},children:["solid","cover"].map(e=>[void 0,"Подзаголовок"].map(t=>u.jsx(r,{surface:e,title:"Заголовок",subtitle:t,left:u.jsx(p,{}),right:u.jsx(_,{}),statusBar:u.jsx(a,{}),style:{"--appbar-safe-top":"54px"}},`${e}${t??""}`)))})},i={"--appbar-safe-top":"54px"},U=({size:e=40})=>u.jsx(n,{size:e,icon:u.jsx(M,{}),label:"Поделиться"}),r0="Озеро Иссык-Куль и ущелье Григорьевское",h={name:"Выравнивание и одна кнопка справа",parameters:{controls:{disable:!0},layout:"fullscreen"},render:()=>{const e=[{label:"Align=Center · Right icons=2",props:{right:u.jsx(l,{})}},{label:"Align=Center · Right icons=1",props:{rightIcons:1,right:u.jsx(U,{})}},{label:"Align=Left · две кнопки",props:{align:"left",right:u.jsx(l,{})}},{label:"Align=Left · одна кнопка",props:{align:"left",right:u.jsx(U,{})}},{label:"Align=Left · без «Назад» и кнопок",props:{align:"left",left:null,right:null}}];return u.jsxs("div",{style:{display:"grid",gap:16,padding:16,boxSizing:"border-box",maxWidth:"100%",background:"var(--color-bg-accent)",borderRadius:24,gridTemplateColumns:"repeat(auto-fill, minmax(min(100%, 320px), 393px))"},children:[e.flatMap(({label:t,props:o})=>["solid","cover"].map(s=>u.jsxs("div",{"data-case":t,"data-surface-case":s,children:[u.jsx("p",{style:{margin:"0 0 6px",font:"var(--font-im-12-r)",color:"var(--color-text-inverse-constant-primary)"},children:`${t} · ${s}`}),u.jsx(r,{surface:s,title:r0,subtitle:"29 мая · 2 участника",left:u.jsx(p,{}),statusBar:u.jsx(a,{}),style:i,...o})]},t+s))),u.jsxs("div",{"data-case":"search-left",children:[u.jsx("p",{style:{margin:"0 0 6px",font:"var(--font-im-12-r)",color:"var(--color-text-inverse-constant-primary)"},children:"Type=Search · Align=Left"}),u.jsx(r,{variant:"search",align:"left",surface:"solid",title:"Куда отправимся?",left:u.jsx(n,{size:40,icon:u.jsx(v,{direction:"left",size:24}),label:"Назад",bold:!0}),right:u.jsx(l,{size:36}),bottom:u.jsx(L,{placeholder:"Поиск"}),statusBar:u.jsx(a,{}),style:i})]})]})}},a0=()=>u.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:[u.jsx("path",{d:"M2 5h7M13 5h1M2 11h1M7 11h7",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"}),u.jsx("circle",{cx:"11",cy:"5",r:"1.6",stroke:"currentColor",strokeWidth:"2"}),u.jsx("circle",{cx:"5",cy:"11",r:"1.6",stroke:"currentColor",strokeWidth:"2"})]}),w=()=>u.jsx(n,{size:36,icon:u.jsx(v,{direction:"left",size:24}),label:"Назад",bold:!0}),l=({size:e=40})=>u.jsxs(u.Fragment,{children:[u.jsx(n,{size:e,icon:u.jsx(M,{}),label:"Поделиться"}),u.jsx(n,{size:e,icon:u.jsx($4,{filled:!1}),label:"В избранное"})]}),b={name:"Типы: Default, Search, Filter, Filter search",parameters:{controls:{disable:!0},layout:"fullscreen"},render:()=>u.jsxs("div",{style:{display:"grid",gap:16,padding:16,boxSizing:"border-box",maxWidth:"100%",background:"var(--color-bg-accent)",borderRadius:24,gridTemplateColumns:"repeat(auto-fill, minmax(min(100%, 320px), 393px))"},children:[u.jsx(r,{variant:"default",surface:"solid",title:"Заголовок",left:u.jsx(p,{}),right:u.jsx(l,{}),statusBar:u.jsx(a,{}),style:i}),u.jsx(r,{variant:"default",surface:"cover",title:"Заголовок",left:u.jsx(p,{}),right:u.jsx(l,{}),statusBar:u.jsx(a,{}),style:i}),u.jsx(r,{variant:"search",surface:"solid",title:"Заголовок",left:u.jsx(n,{size:40,icon:u.jsx(v,{direction:"left",size:24}),label:"Назад",bold:!0}),right:u.jsx(l,{size:36}),bottom:u.jsx(L,{placeholder:"Поиск"}),statusBar:u.jsx(a,{}),style:i}),["solid","cover"].map(e=>u.jsx(r,{variant:"filter",surface:e,left:u.jsx(w,{}),center:u.jsx(C,{title:"Бишкек",subtitle:"29 мая · 1 участник"}),right:u.jsx(l,{}),statusBar:u.jsx(a,{}),style:i},`f${e}`)),["solid","cover"].map(e=>u.jsx(r,{variant:"filter-search",surface:e,left:u.jsx(w,{}),center:u.jsx(C,{title:"Бишкек — Москва",subtitle:"29 мая — 2 июн · 1 пассажир"}),right:u.jsx(n,{size:36,icon:u.jsx(P,{}),label:"Поменять направление"}),statusBar:u.jsx(a,{}),style:i},`fs${e}`))]})},g={name:"Шапки продуктов",parameters:{controls:{disable:!0},layout:"fullscreen"},render:()=>u.jsx("div",{style:{display:"grid",gap:16,padding:16,boxSizing:"border-box",maxWidth:"100%",background:"var(--color-bg-surface)",borderRadius:24,gridTemplateColumns:"repeat(auto-fill, minmax(min(100%, 320px), 393px))"},children:["avia","excursions","tour","hotel"].map(e=>u.jsx(r,{variant:"filter-search",product:e,surface:"cover",left:u.jsx(w,{}),center:u.jsx(C,{title:"Бишкек — Москва",subtitle:"29 мая — 2 июн · 1 пассажир"}),right:e==="excursions"?u.jsx(n,{size:36,icon:u.jsx(P,{}),label:"Поменять направление"}):void 0,bottom:e==="excursions"?u.jsxs(u.Fragment,{children:[u.jsx(R,{"aria-label":"Все фильтры",icon:u.jsx(a0,{})}),u.jsx(R,{trailing:"chevron",children:"Вид активности"}),u.jsx(R,{trailing:"chevron",children:"Формат"}),u.jsx(R,{trailing:"chevron",children:"Длительность"})]}):void 0,statusBar:u.jsx(a,{}),style:i},e))})},f={name:"Кейс: поиск «Куда отправимся?»",parameters:{controls:{disable:!0},layout:"fullscreen"},render:function(){const[t,o]=F.useState("А"),s=[["Алматы","340 предложений · Казахстан"],["Астана","53 предложения · Казахстан"],["Ала-Арча","12 предложений · Казахстан"]];return u.jsx(k,{overlay:u.jsxs(u.Fragment,{children:[u.jsx(r,{variant:"search",surface:"solid",title:"Куда отправимся?",left:u.jsx(n,{size:40,icon:u.jsx(v,{direction:"left",size:24}),label:"Назад",bold:!0}),bottom:u.jsx(L,{value:t,onValueChange:o,placeholder:"Город или место"}),statusBar:u.jsx(a,{}),style:{position:"absolute",top:0,left:0,right:0}}),u.jsx(H,{layout:"column",keyboard:u.jsx(Z4,{}),style:{position:"absolute",left:0,right:0,bottom:0,"--floating-container-safe-bottom":"0px"},children:u.jsx(D,{size:52,fullWidth:!0,children:"Готово"})})]}),children:u.jsxs("div",{style:{paddingTop:z.statusBar+64+56},children:[u.jsx("p",{className:"im-14-s",style:{margin:0,padding:"12px 16px 8px"},children:"Результаты поиска"}),s.map(([j,T])=>u.jsxs("div",{style:{padding:"10px 16px",borderBottom:"1px solid var(--color-border-default)"},children:[u.jsx("p",{className:"im-14-m",style:{margin:0},children:j}),u.jsx("p",{className:"im-12-r",style:{margin:"2px 0 0",color:"var(--color-text-tertiary)"},children:T})]},j))]})})}},B={name:"Кейс: каталог со сводкой поиска",parameters:{controls:{disable:!0},layout:"fullscreen"},render:()=>u.jsx(k,{overlay:u.jsxs(u.Fragment,{children:[u.jsx(r,{variant:"filter",surface:"solid",left:u.jsx(w,{}),center:u.jsx(C,{title:"Бишкек",subtitle:"29 мая · 1 участник"}),right:u.jsx(l,{}),statusBar:u.jsx(a,{}),style:{position:"absolute",top:0,left:0,right:0}}),u.jsx(H,{layout:"row",filter:u.jsx(J4,{items:[{label:"29 июл",icon:u.jsx(u0,{size:14})},{label:"1 участник",icon:u.jsx(e0,{size:14})}]}),homeIndicator:u.jsx(I,{}),style:{position:"absolute",left:0,right:0,bottom:0},children:u.jsx(D,{size:48,children:"Выбрать дату"})})]}),children:u.jsxs("div",{style:{paddingTop:z.statusBar+64},children:[u.jsx(d,{title:"Подборка",children:S}),u.jsx("div",{style:{height:240}})]})})},q=N(),G=N(),n0=N(),E={name:"Кейсы · ЖД — Результаты, поиск в шапке (Итерация 1)",tags:["status:new"],parameters:{controls:{disable:!0},layout:"fullscreen",design:{type:"figma",url:"https://www.figma.com/design/YN4XIpoMGk09u9ylBtDL3o/ЖД?node-id=2403-12743"}},render:()=>u.jsx(k,{overlay:u.jsx(r,{variant:"filter-search",surface:"solid",left:u.jsx(n,{size:36,icon:u.jsx(v,{direction:"left",size:24}),label:"Назад",bold:!0,onClick:G}),center:u.jsx(C,{title:G4,subtitle:`${U4(Q4,K4)} · ${O} ${q4(O,["пассажир","пассажира","пассажиров"])}`,onClick:q}),right:u.jsx(n,{size:36,icon:u.jsx(P,{}),label:"Поменять направление",onClick:n0}),statusBar:u.jsx(a,{}),style:{position:"absolute",top:0,left:0,right:0}}),children:u.jsx("div",{style:{paddingTop:z.statusBar+64}})}),play:async({canvas:e})=>{var t;await W.click(e.getByRole("button",{name:/Бишкек — Балыкчы/})),await c(q).toHaveBeenCalledTimes(1),await W.click(e.getByRole("button",{name:"Назад"})),(t=document.activeElement)==null||t.blur(),await c(G).toHaveBeenCalledTimes(1)}},d=({title:e,children:t})=>u.jsxs("section",{style:{padding:"24px 16px 0"},children:[u.jsx("h2",{className:"im-20-b",style:{margin:"0 0 8px"},children:e}),u.jsx("div",{className:"im-16-r",style:{color:"var(--color-text-secondary)"},children:t})]}),S="Поднимемся по ущелью Ала-Арча к водопаду Ак-Сай: тропа идёт вдоль реки через еловый лес, а с перевала видно пик Корона. Гид расскажет, как образовались ледники и почему здесь так много эдельвейсов.",y={name:"Детали: с обложкой",parameters:{controls:{disable:!0},layout:"fullscreen"},render:function(){const t=F.useRef(null),o=F.useRef(null),s=F.useRef(null),{past:j,ready:T}=Y4(s,o,{root:t});return u.jsxs(k,{ref:t,overlay:u.jsxs(u.Fragment,{children:[u.jsx(r,{ref:o,surface:j?"solid":"cover",instant:!T,title:"Ущелье Ала-Арча и водопад Ак-Сай",titleOnCover:!1,left:u.jsx(p,{}),right:u.jsx(_,{}),statusBar:u.jsx(a,{}),style:{position:"absolute",top:0,left:0,right:0}}),u.jsxs(H,{visible:j,instant:!T,homeIndicator:u.jsx(I,{}),style:{position:"absolute",left:0,right:0,bottom:0},children:[u.jsxs("div",{style:{flex:"0 1 auto",display:"grid"},children:[u.jsx("span",{className:"im-20-b",children:"2 900 ⃀"}),u.jsx("span",{className:"im-12-r",style:{color:"var(--color-text-tertiary)"},children:"за человека"})]}),u.jsx(D,{size:48,style:{flex:"0 0 auto"},children:"Выбрать дату"})]})]}),children:[u.jsx("div",{style:{position:"relative",height:420,background:`url(${X4}) center / cover`},children:u.jsxs("div",{style:{position:"absolute",left:16,right:16,bottom:24,color:"white"},children:[u.jsx("p",{className:"im-24-b",style:{margin:0},children:"Ущелье Ала-Арча и водопад Ак-Сай"}),u.jsx("p",{className:"im-14-r",style:{margin:"4px 0 16px",opacity:.9},children:"Бишкек · 6 часов · группа до 12 человек"}),u.jsx(D,{size:48,fullWidth:!0,children:"Выбрать дату"})]})}),u.jsx("div",{ref:s,style:{height:1}}),u.jsx(d,{title:"Что вас ждёт",children:S}),u.jsx(d,{title:"Маршрут",children:S}),u.jsx(d,{title:"Что взять с собой",children:S}),u.jsx(d,{title:"Место встречи",children:S}),u.jsx("div",{style:{height:520}})]})},play:async({canvasElement:e})=>{const t=e.querySelector("header");await c(t).toHaveAttribute("data-surface","cover");const o=e.querySelector("[data-phone-scroller]");o.scrollTop=500;const s=t.parentElement.querySelector("[data-layout]");await $(()=>c(t).toHaveAttribute("data-surface","solid"),{timeout:4e3}),await c(s).toHaveAttribute("data-visible"),o.scrollTop=0,await $(()=>c(t).toHaveAttribute("data-surface","cover"),{timeout:4e3}),await c(s).not.toHaveAttribute("data-visible")}},s0=[["Экскурсия","Ущелье Ала-Арча и водопад Ак-Сай"],["Дата","пт, 29 мая, 09:00"],["Участники","2 взрослых"],["Место встречи","Бишкек, площадь Ала-Тоо"],["Гид","Айгерим Асанова"]],A={name:"Заказ: без обложки, оплата",parameters:{controls:{disable:!0},layout:"fullscreen"},render:()=>u.jsx(k,{overlay:u.jsxs(u.Fragment,{children:[u.jsx(r,{surface:"solid",title:"Заказ №482113",subtitle:"Ожидает оплаты",left:u.jsx(p,{}),statusBar:u.jsx(a,{}),style:{position:"absolute",top:0,left:0,right:0}}),u.jsx(H,{layout:"column",bottomText:"Нажимая «Оплатить», вы соглашаетесь с правилами сервиса MTravel",homeIndicator:u.jsx(I,{}),style:{position:"absolute",left:0,right:0,bottom:0},children:u.jsx(D,{size:48,fullWidth:!0,children:"Оплатить 5 800 ⃀"})})]}),children:u.jsxs("div",{style:{paddingTop:z.statusBar+64},children:[s0.map(([e,t])=>u.jsxs("div",{style:{padding:"12px 16px",borderBottom:"1px solid var(--color-border-default)"},children:[u.jsx("p",{className:"im-14-r",style:{margin:0,color:"var(--color-text-tertiary)"},children:e}),u.jsx("p",{className:"im-16-m",style:{margin:"2px 0 0"},children:t})]},e)),u.jsx(d,{title:"Итого",children:"2 × 2 900 ⃀ = 5 800 ⃀. Оплата картой МБанка или в рассрочку через M+."}),u.jsx(d,{title:"Отмена",children:"Бесплатная отмена за 24 часа до начала. Деньги вернутся на карту за 1 — 3 дня."}),u.jsx("div",{style:{height:200}})]})})},o0=["Playground","States","AlignAndIcons","Types","Products","CaseSearch","CaseFilter","ZhdResultsSearchCase","DetailsWithCover","OrderPayment"];var K,Q,V,X,Y;m.parameters={...m.parameters,docs:{...(K=m.parameters)==null?void 0:K.docs,source:{originalSource:`{
  parameters: {
    layout: 'fullscreen'
  },
  render: args => <div style={{
    margin: 16,
    width: 393,
    maxWidth: 'calc(100% - 32px)',
    background: 'var(--color-bg-accent)',
    borderRadius: 24,
    overflow: 'hidden'
  }}>
      <Appbar {...args} left={<Back />} right={args.rightIcons === 1 ? <AppbarButton icon={<ShareIcon />} label="Поделиться" /> : <Actions />} statusBar={<StatusBarMock />} style={{
      ['--appbar-safe-top' as string]: '54px'
    }} />
    </div>
}`,...(V=(Q=m.parameters)==null?void 0:Q.docs)==null?void 0:V.source},description:{story:"A bar on a blue header, like the Figma page. Switch «surface»: the bar morphs between the two looks.",...(Y=(X=m.parameters)==null?void 0:X.docs)==null?void 0:Y.description}}};var Z,J,u4,e4,t4;x.parameters={...x.parameters,docs:{...(Z=x.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'fullscreen'
  },
  render: () => <div style={{
    display: 'grid',
    gap: 16,
    padding: 16,
    boxSizing: 'border-box',
    maxWidth: '100%',
    background: 'var(--color-bg-accent)',
    borderRadius: 24,
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 393px))'
  }}>
      {(['solid', 'cover'] as const).map(surface => [undefined, 'Подзаголовок'].map(subtitle => <Appbar key={\`\${surface}\${subtitle ?? ''}\`} surface={surface} title="Заголовок" subtitle={subtitle} left={<Back />} right={<Actions />} statusBar={<StatusBarMock />} style={{
      ['--appbar-safe-top' as string]: '54px'
    }} />))}
    </div>
}`,...(u4=(J=x.parameters)==null?void 0:J.docs)==null?void 0:u4.source},description:{story:"The Figma matrix 104:130 (Type Default): Scroll False | True × Show subtitle.",...(t4=(e4=x.parameters)==null?void 0:e4.docs)==null?void 0:t4.description}}};var r4,a4,n4,s4,o4;h.parameters={...h.parameters,docs:{...(r4=h.parameters)==null?void 0:r4.docs,source:{originalSource:`{
  name: 'Выравнивание и одна кнопка справа',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'fullscreen'
  },
  render: () => {
    const rows: {
      label: string;
      props: Partial<AppbarProps>;
    }[] = [{
      label: 'Align=Center · Right icons=2',
      props: {
        right: <ShareHeart />
      }
    }, {
      label: 'Align=Center · Right icons=1',
      props: {
        rightIcons: 1,
        right: <Share />
      }
    }, {
      label: 'Align=Left · две кнопки',
      props: {
        align: 'left',
        right: <ShareHeart />
      }
    }, {
      label: 'Align=Left · одна кнопка',
      props: {
        align: 'left',
        right: <Share />
      }
    }, {
      label: 'Align=Left · без «Назад» и кнопок',
      props: {
        align: 'left',
        left: null,
        right: null
      }
    }];
    return <div style={{
      display: 'grid',
      gap: 16,
      padding: 16,
      boxSizing: 'border-box',
      maxWidth: '100%',
      background: 'var(--color-bg-accent)',
      borderRadius: 24,
      gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 393px))'
    }}>
        {rows.flatMap(({
        label,
        props
      }) => (['solid', 'cover'] as const).map(surface => <div key={label + surface} data-case={label} data-surface-case={surface}>
              <p style={{
          margin: '0 0 6px',
          font: 'var(--font-im-12-r)',
          color: 'var(--color-text-inverse-constant-primary)'
        }}>{\`\${label} · \${surface}\`}</p>
              <Appbar surface={surface} title={LONG_TITLE} subtitle="29 мая · 2 участника" left={<Back />} statusBar={<StatusBarMock />} style={SAFE} {...props} />
            </div>))}
        <div data-case="search-left">
          <p style={{
          margin: '0 0 6px',
          font: 'var(--font-im-12-r)',
          color: 'var(--color-text-inverse-constant-primary)'
        }}>Type=Search · Align=Left</p>
          <Appbar variant="search" align="left" surface="solid" title="Куда отправимся?" left={<AppbarButton size={40} icon={<ChevronIcon direction="left" size={24} />} label="Назад" bold />} right={<ShareHeart size={36} />} bottom={<Search placeholder="Поиск" />} statusBar={<StatusBarMock />} style={SAFE} />
        </div>
      </div>;
  }
}`,...(n4=(a4=h.parameters)==null?void 0:a4.docs)==null?void 0:n4.source},description:{story:`Figma Right icons = 2 | 1 and Align = Center | Left, on the white bar and over the cover. Centred: with one right
button the zones shrink to 56 and a long title gets 80 px more. Left: the title follows the back button.`,...(o4=(s4=h.parameters)==null?void 0:s4.docs)==null?void 0:o4.description}}};var i4,l4,c4,d4,p4;b.parameters={...b.parameters,docs:{...(i4=b.parameters)==null?void 0:i4.docs,source:{originalSource:`{
  name: 'Типы: Default, Search, Filter, Filter search',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'fullscreen'
  },
  render: () => <div style={{
    display: 'grid',
    gap: 16,
    padding: 16,
    boxSizing: 'border-box',
    maxWidth: '100%',
    background: 'var(--color-bg-accent)',
    borderRadius: 24,
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 393px))'
  }}>
      <Appbar variant="default" surface="solid" title="Заголовок" left={<Back />} right={<ShareHeart />} statusBar={<StatusBarMock />} style={SAFE} />
      <Appbar variant="default" surface="cover" title="Заголовок" left={<Back />} right={<ShareHeart />} statusBar={<StatusBarMock />} style={SAFE} />
      <Appbar variant="search" surface="solid" title="Заголовок" left={<AppbarButton size={40} icon={<ChevronIcon direction="left" size={24} />} label="Назад" bold />} right={<ShareHeart size={36} />} bottom={<Search placeholder="Поиск" />} statusBar={<StatusBarMock />} style={SAFE} />
      {(['solid', 'cover'] as const).map(surface => <Appbar key={\`f\${surface}\`} variant="filter" surface={surface} left={<BackSmall />} center={<AppbarSummary title="Бишкек" subtitle="29 мая · 1 участник" />} right={<ShareHeart />} statusBar={<StatusBarMock />} style={SAFE} />)}
      {(['solid', 'cover'] as const).map(surface => <Appbar key={\`fs\${surface}\`} variant="filter-search" surface={surface} left={<BackSmall />} center={<AppbarSummary title="Бишкек — Москва" subtitle="29 мая — 2 июн · 1 пассажир" />} right={<AppbarButton size={36} icon={<ArrowsUpDownIcon />} label="Поменять направление" />} statusBar={<StatusBarMock />} style={SAFE} />)}
    </div>
}`,...(c4=(l4=b.parameters)==null?void 0:l4.docs)==null?void 0:c4.source},description:{story:"Figma Type: Default, Search, Filter, Filter search — on the white bar (Scroll) and over the cover.",...(p4=(d4=b.parameters)==null?void 0:d4.docs)==null?void 0:p4.description}}};var m4,x4,h4,b4,g4;g.parameters={...g.parameters,docs:{...(m4=g.parameters)==null?void 0:m4.docs,source:{originalSource:`{
  name: 'Шапки продуктов',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'fullscreen'
  },
  render: () => <div style={{
    display: 'grid',
    gap: 16,
    padding: 16,
    boxSizing: 'border-box',
    maxWidth: '100%',
    background: 'var(--color-bg-surface)',
    borderRadius: 24,
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 393px))'
  }}>
      {(['avia', 'excursions', 'tour', 'hotel'] as const).map(product => <Appbar key={product} variant="filter-search" product={product} surface="cover" left={<BackSmall />} center={<AppbarSummary title="Бишкек — Москва" subtitle="29 мая — 2 июн · 1 пассажир" />} right={product === 'excursions' ? <AppbarButton size={36} icon={<ArrowsUpDownIcon />} label="Поменять направление" /> : undefined} bottom={product === 'excursions' ? <>
                <Chip aria-label="Все фильтры" icon={<SlidersIcon />} />
                <Chip trailing="chevron">Вид активности</Chip>
                <Chip trailing="chevron">Формат</Chip>
                <Chip trailing="chevron">Длительность</Chip>
              </> : undefined} statusBar={<StatusBarMock />} style={SAFE} />)}
    </div>
}`,...(h4=(x4=g.parameters)==null?void 0:x4.docs)==null?void 0:h4.source},description:{story:"Figma Appbar_type 807:5817: the header of each product, a gradient under the status bar. «Выходные» (`excursions`) carry a row of chips.",...(g4=(b4=g.parameters)==null?void 0:b4.docs)==null?void 0:g4.description}}};var f4,B4,E4,y4,A4;f.parameters={...f.parameters,docs:{...(f4=f.parameters)==null?void 0:f4.docs,source:{originalSource:`{
  name: 'Кейс: поиск «Куда отправимся?»',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'fullscreen'
  },
  render: function Render() {
    const [q, setQ] = useState('А');
    const places = [['Алматы', '340 предложений · Казахстан'], ['Астана', '53 предложения · Казахстан'], ['Ала-Арча', '12 предложений · Казахстан']];
    return <Phone overlay={<>
            <Appbar variant="search" surface="solid" title="Куда отправимся?" left={<AppbarButton size={40} icon={<ChevronIcon direction="left" size={24} />} label="Назад" bold />} bottom={<Search value={q} onValueChange={setQ} placeholder="Город или место" />} statusBar={<StatusBarMock />} style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0
      }} />
            <FloatingContainer layout="column" keyboard={<KeyboardMock />} style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        ['--floating-container-safe-bottom' as string]: '0px'
      }}>
              <Button size={52} fullWidth>
                Готово
              </Button>
            </FloatingContainer>
          </>}>
        <div style={{
        paddingTop: PHONE.statusBar + 64 + 56
      }}>
          <p className="im-14-s" style={{
          margin: 0,
          padding: '12px 16px 8px'
        }}>
            Результаты поиска
          </p>
          {places.map(([name, meta]) => <div key={name} style={{
          padding: '10px 16px',
          borderBottom: '1px solid var(--color-border-default)'
        }}>
              <p className="im-14-m" style={{
            margin: 0
          }}>
                {name}
              </p>
              <p className="im-12-r" style={{
            margin: '2px 0 0',
            color: 'var(--color-text-tertiary)'
          }}>
                {meta}
              </p>
            </div>)}
        </div>
      </Phone>;
  }
}`,...(E4=(B4=f.parameters)==null?void 0:B4.docs)==null?void 0:E4.source},description:{story:"Поиск «Куда отправимся?»: белая шапка с полем под заголовком, ниже результаты, снизу панель «Готово» над клавиатурой.",...(A4=(y4=f.parameters)==null?void 0:y4.docs)==null?void 0:A4.description}}};var v4,j4,S4,F4,C4;B.parameters={...B.parameters,docs:{...(v4=B.parameters)==null?void 0:v4.docs,source:{originalSource:`{
  name: 'Кейс: каталог со сводкой поиска',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'fullscreen'
  },
  render: () => <Phone overlay={<>
          <Appbar variant="filter" surface="solid" left={<BackSmall />} center={<AppbarSummary title="Бишкек" subtitle="29 мая · 1 участник" />} right={<ShareHeart />} statusBar={<StatusBarMock />} style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0
    }} />
          <FloatingContainer layout="row" filter={<FloatingFilter items={[{
      label: '29 июл',
      icon: <CalendarIcon size={14} />
    }, {
      label: '1 участник',
      icon: <UserIcon size={14} />
    }]} />} homeIndicator={<HomeIndicatorMock />} style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0
    }}>
            <Button size={48}>Выбрать дату</Button>
          </FloatingContainer>
        </>}>
      <div style={{
      paddingTop: PHONE.statusBar + 64
    }}>
        <Section title="Подборка">{LOREM}</Section>
        <div style={{
        height: 240
      }} />
      </div>
    </Phone>
}`,...(S4=(j4=B.parameters)==null?void 0:j4.docs)==null?void 0:S4.source},description:{story:"Выходные: результаты поиска — шапка со сводкой «Бишкек, 29 мая · 1 участник» вместо заголовка.",...(C4=(F4=B.parameters)==null?void 0:F4.docs)==null?void 0:C4.description}}};var D4,k4,T4,R4,w4;E.parameters={...E.parameters,docs:{...(D4=E.parameters)==null?void 0:D4.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Результаты, поиск в шапке (Итерация 1)',
  tags: ['status:new'],
  parameters: {
    controls: {
      disable: true
    },
    layout: 'fullscreen',
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/YN4XIpoMGk09u9ylBtDL3o/ЖД?node-id=2403-12743'
    }
  },
  render: () => <Phone overlay={<Appbar variant="filter-search" surface="solid" left={<AppbarButton size={36} icon={<ChevronIcon direction="left" size={24} />} label="Назад" bold onClick={onBackTap} />} center={<AppbarSummary title={SEARCH_ROUTE} subtitle={\`\${formatDateRange(SEARCH_RESULTS_DEPART, SEARCH_RESULTS_RETURN)} · \${SEARCH_RESULTS_PASSENGERS} \${pluralize(SEARCH_RESULTS_PASSENGERS, ['пассажир', 'пассажира', 'пассажиров'])}\`} onClick={onSearchTap} />} right={<AppbarButton size={36} icon={<ArrowsUpDownIcon />} label="Поменять направление" onClick={onSwapTap} />} statusBar={<StatusBarMock />} style={{
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0
  }} />}>
      <div style={{
      paddingTop: PHONE.statusBar + 64
    }} />
    </Phone>,
  play: async ({
    canvas
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: /Бишкек — Балыкчы/
    }));
    await expect(onSearchTap).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Назад'
    }));
    // leave no focus behind: the ring must not show on load
    (document.activeElement as HTMLElement | null)?.blur();
    await expect(onBackTap).toHaveBeenCalledTimes(1);
  }
}`,...(T4=(k4=E.parameters)==null?void 0:k4.docs)==null?void 0:T4.source},description:{story:`Figma ЖД «Результаты», Итерация 1 (2403:12743, инстанс Appbar в 2254:7502): белая шапка с поиском. Назад, пилюля
«Бишкек — Балыкчы» / «20 — 25 июн · 2 пассажира» и один правый значок. Тап по пилюле открывает «Изменить поиск».
Белый фон — \`surface="solid"\`, как в Figma (Scroll=False). В Appbar.mdx прозрачная шапка описана как Scroll=False;
это расхождение перечислено на странице.`,...(w4=(R4=E.parameters)==null?void 0:R4.docs)==null?void 0:w4.description}}};var z4,H4,M4,I4,L4;y.parameters={...y.parameters,docs:{...(z4=y.parameters)==null?void 0:z4.docs,source:{originalSource:`{
  name: 'Детали: с обложкой',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'fullscreen'
  },
  render: function Render() {
    const scroller = useRef<HTMLDivElement>(null);
    const appbar = useRef<HTMLElement>(null);
    const coverEnd = useRef<HTMLDivElement>(null);
    const {
      past,
      ready
    } = useScrolledPast(coverEnd, appbar, {
      root: scroller
    });
    return <Phone ref={scroller} overlay={<>
            <Appbar ref={appbar} surface={past ? 'solid' : 'cover'} instant={!ready} title="Ущелье Ала-Арча и водопад Ак-Сай" titleOnCover={false} left={<Back />} right={<Actions />} statusBar={<StatusBarMock />} style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0
      }} />
            <FloatingContainer visible={past} instant={!ready} homeIndicator={<HomeIndicatorMock />} style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0
      }}>
              <div style={{
          flex: '0 1 auto',
          display: 'grid'
        }}>
                <span className="im-20-b">2 900 ⃀</span>
                <span className="im-12-r" style={{
            color: 'var(--color-text-tertiary)'
          }}>
                  за человека
                </span>
              </div>
              <Button size={48} style={{
          flex: '0 0 auto'
        }}>
                Выбрать дату
              </Button>
            </FloatingContainer>
          </>}>
        <div style={{
        position: 'relative',
        height: 420,
        background: \`url(\${photo}) center / cover\`
      }}>
          <div style={{
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 24,
          color: 'white'
        }}>
            <p className="im-24-b" style={{
            margin: 0
          }}>
              Ущелье Ала-Арча и водопад Ак-Сай
            </p>
            <p className="im-14-r" style={{
            margin: '4px 0 16px',
            opacity: 0.9
          }}>
              Бишкек · 6 часов · группа до 12 человек
            </p>
            <Button size={48} fullWidth>
              Выбрать дату
            </Button>
          </div>
        </div>
        <div ref={coverEnd} style={{
        height: 1
      }} />
        <Section title="Что вас ждёт">{LOREM}</Section>
        <Section title="Маршрут">{LOREM}</Section>
        <Section title="Что взять с собой">{LOREM}</Section>
        <Section title="Место встречи">{LOREM}</Section>
        <div style={{
        height: 520
      }} />
      </Phone>;
  },
  play: async ({
    canvasElement
  }) => {
    const header = canvasElement.querySelector('header')!;
    await expect(header).toHaveAttribute('data-surface', 'cover');
    const scroller = canvasElement.querySelector<HTMLElement>('[data-phone-scroller]')!;
    scroller.scrollTop = 500;
    // one threshold: the white bar and the bottom bar flip together
    const bar = header.parentElement!.querySelector('[data-layout]')!;
    await waitFor(() => expect(header).toHaveAttribute('data-surface', 'solid'), {
      timeout: 4000
    });
    await expect(bar).toHaveAttribute('data-visible');
    scroller.scrollTop = 0;
    await waitFor(() => expect(header).toHaveAttribute('data-surface', 'cover'), {
      timeout: 4000
    });
    await expect(bar).not.toHaveAttribute('data-visible');
  }
}`,...(M4=(H4=y.parameters)==null?void 0:H4.docs)==null?void 0:M4.source},description:{story:`Детали экскурсии: обложка, над ней прозрачная шапка со стеклянными кнопками. Прокрути: как только низ обложки
уходит под шапку, она становится белой, а снизу выезжает панель с ценой и кнопкой — в один и тот же момент.`,...(L4=(I4=y.parameters)==null?void 0:I4.docs)==null?void 0:L4.description}}};var P4,N4,_4,O4,W4;A.parameters={...A.parameters,docs:{...(P4=A.parameters)==null?void 0:P4.docs,source:{originalSource:`{
  name: 'Заказ: без обложки, оплата',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'fullscreen'
  },
  render: () => <Phone overlay={<>
          <Appbar surface="solid" title="Заказ №482113" subtitle="Ожидает оплаты" left={<Back />} statusBar={<StatusBarMock />} style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0
    }} />
          <FloatingContainer layout="column" bottomText="Нажимая «Оплатить», вы соглашаетесь с правилами сервиса MTravel" homeIndicator={<HomeIndicatorMock />} style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0
    }}>
            <Button size={48} fullWidth>
              Оплатить 5 800 ⃀
            </Button>
          </FloatingContainer>
        </>}>
      <div style={{
      paddingTop: PHONE.statusBar + 64
    }}>
        {ROWS.map(([k, v]) => <div key={k} style={{
        padding: '12px 16px',
        borderBottom: '1px solid var(--color-border-default)'
      }}>
            <p className="im-14-r" style={{
          margin: 0,
          color: 'var(--color-text-tertiary)'
        }}>
              {k}
            </p>
            <p className="im-16-m" style={{
          margin: '2px 0 0'
        }}>
              {v}
            </p>
          </div>)}
        <Section title="Итого">2 × 2 900 ⃀ = 5 800 ⃀. Оплата картой МБанка или в рассрочку через M+.</Section>
        <Section title="Отмена">Бесплатная отмена за 24 часа до начала. Деньги вернутся на карту за 1 — 3 дня.</Section>
        <div style={{
        height: 200
      }} />
      </div>
    </Phone>
}`,...(_4=(N4=A.parameters)==null?void 0:N4.docs)==null?void 0:_4.source},description:{story:`Заказ и оплата: обложки нет, поэтому шапка сразу белая с заголовком, а панель «Оплатить» видна всегда —
это главное действие экрана, и прятать его незачем.`,...(W4=(O4=A.parameters)==null?void 0:O4.docs)==null?void 0:W4.description}}};const S0=Object.freeze(Object.defineProperty({__proto__:null,AlignAndIcons:h,CaseFilter:B,CaseSearch:f,DetailsWithCover:y,OrderPayment:A,Playground:m,Products:g,States:x,Types:b,ZhdResultsSearchCase:E,__namedExportsOrder:o0,default:t0},Symbol.toStringTag,{value:"Module"}));export{S0 as A,f as C,y as D,A as O,m as P,x as S,b as T,E as Z,h as a,g as b,B as c};
