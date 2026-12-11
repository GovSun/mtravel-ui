import{r as de,j as e}from"./iframe-YIJmw91d.js";import{F as Q}from"./figma-BZstJmpc.js";import{F as pe}from"./FullWidthFrame-CtxgbQ7P.js";import{S as X}from"./Screen-C7oTYn7Q.js";import{c as me,H as ge}from"./zhd-home-BMA2nJ7p.js";import{H as t}from"./HistoryCard-Dypedy_7.js";import{S as $}from"./SectionTitle-BDyHwyxS.js";import{c as xe}from"./cx-2dOUpm6k.js";import{P as ye}from"./Pressable-ClRyiCul.js";import{b as Be}from"./time-GGLynzOF.js";const fe="_root_1iupd_6",Ce="_icon_1iupd_59",he="_info_1iupd_64",ve="_title_1iupd_69",Ee="_subtitle_1iupd_70",d={root:fe,icon:Ce,info:he,title:ve,subtitle:Ee},ee=de.forwardRef(function({title:s,subtitle:c,icon:te,href:x,target:se,rel:ne,download:ae,hrefLang:re,onClick:y,className:ie,...oe},le){const ce=!!x||!!y;return e.jsxs(ye,{ref:le,...oe,href:x,target:se,rel:ne,download:ae,hrefLang:re,onClick:y,className:xe(d.root,ie),"data-interactive":ce||void 0,children:[e.jsx("span",{className:d.icon,"aria-hidden":"true",children:te??e.jsx(Be,{size:20})}),e.jsxs("span",{className:d.info,children:[e.jsx("span",{className:d.title,children:s}),c&&e.jsx("span",{className:d.subtitle,children:c})]})]})});ee.__docgenInfo={description:`The horizontal chip of «Выходные» (44 px high, one subtitle line), kept as it is in the product.
@deprecated v1 — the version in «Выходные». Use HistoryCard.`,methods:[],displayName:"HistoryCardV1",props:{title:{required:!0,tsType:{name:"string"},description:"What was searched, «Казахстан». One line."},subtitle:{required:!1,tsType:{name:"string"},description:"«29 мая · 1 участник». One line."},icon:{required:!1,tsType:{name:"ReactNode"},description:"A 20 px Solid icon. Default is a clock."}}};const{expect:g,fn:Ae,userEvent:B,within:ke}=__STORYBOOK_MODULE_TEST__,be={title:"Components/HistoryCard",tags:["status:changed"],component:t,parameters:{layout:"fullscreen",design:{type:"figma",url:Q("1208-5450")}},args:{title:"Бишкек — Балыкчы",date:"20 июн",passengers:"2 пассажира",onClick:Ae()},argTypes:{title:{control:"text"},date:{control:"text"},passengers:{control:"text"},icon:{control:!1},onClick:{control:!1},href:{control:!1}}},m=[u=>e.jsx(pe,{children:e.jsx(u,{})})],n={decorators:m},a={decorators:m,name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsx(t,{title:"Бишкек — Балыкчы",date:"20 июн",passengers:"2 пассажира",onClick:()=>{}}),e.jsx(t,{title:"Бишкек — Балыкчы",date:"20 июн",onClick:()=>{}}),e.jsx(t,{title:"Бишкек — Балыкчы",onClick:()=>{}})]})},r={decorators:m,name:"Длинные тексты",parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsx(t,{title:"Бишкек — Балыкчы",date:"29 мая",passengers:"5 пассажиров",onClick:()=>{}}),e.jsx(t,{title:"Каракол, Иссык-Куль и окрестности, долгое название",date:"29 мая — 2 июн",passengers:"4 участника",onClick:()=>{}})]})},ue={display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:8,padding:"0 16px"},p={name:"Кейсы · ЖД — Главная, недавно искали",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>e.jsx(X,{style:{gap:0,paddingTop:16},children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsx("div",{style:{padding:"0 16px"},children:e.jsx($,{size:16,children:"Продолжить поиск"})}),e.jsx("div",{style:ue,children:ge.map((u,s)=>e.jsx(t,{title:u.title,date:u.date,passengers:u.passengers,onClick:()=>{}},s))})]})})},i={name:"Кейсы · Выходные — Главная",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>e.jsx(X,{style:{gap:0,paddingTop:16},children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsx("div",{style:{padding:"0 16px"},children:e.jsx($,{size:16,children:"Продолжить поиск"})}),e.jsx("div",{style:ue,children:me.map(u=>e.jsx(t,{title:u.title,date:u.date,passengers:u.passengers,onClick:()=>{}},u.title))})]})})},o={name:"В проде · v1",tags:["!status:changed","status:prod"],parameters:{layout:"fullscreen",design:{type:"figma",url:Q("1208-5450")}},decorators:m,render:()=>e.jsx(ee,{title:"Казахстан",subtitle:"29 мая · 1 участник",onClick:()=>{}})},l={decorators:m,name:"Тест: тап и Enter",parameters:{controls:{disable:!0}},play:async({canvasElement:u,args:s})=>{const c=ke(u);await B.click(c.getByRole("button",{name:/Бишкек — Балыкчы/})),await g(s.onClick).toHaveBeenCalledTimes(1),await g(s.onClick).toHaveBeenLastCalledWith(g.objectContaining({type:"click"})),c.getByRole("button",{name:/Бишкек — Балыкчы/}).focus(),await B.keyboard("{Enter}"),await g(s.onClick).toHaveBeenCalledTimes(2)}},De=["Playground","States","Lengths","CaseZhd","CaseWeekend","ProdV1","Interaction"];var f,C,h,v,E;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  decorators: framed
}`,...(h=(C=n.parameters)==null?void 0:C.docs)==null?void 0:h.source},description:{story:"Тапни по карточке: фон темнеет, она слегка уходит вглубь.",...(E=(v=n.parameters)==null?void 0:v.docs)==null?void 0:E.description}}};var A,k,b,D,j;a.parameters={...a.parameters,docs:{...(A=a.parameters)==null?void 0:A.docs,source:{originalSource:`{
  decorators: framed,
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap',
    alignItems: 'flex-start'
  }}>
      <HistoryCard title="Бишкек — Балыкчы" date="20 июн" passengers="2 пассажира" onClick={() => {}} />
      <HistoryCard title="Бишкек — Балыкчы" date="20 июн" onClick={() => {}} />
      <HistoryCard title="Бишкек — Балыкчы" onClick={() => {}} />
    </div>
}`,...(b=(k=a.parameters)==null?void 0:k.docs)==null?void 0:b.source},description:{story:"Title, date and passengers can each be left out: the card shrinks to its lines (72, 88, 104 high).",...(j=(D=a.parameters)==null?void 0:D.docs)==null?void 0:j.description}}};var _,S,T,H,F;r.parameters={...r.parameters,docs:{...(_=r.parameters)==null?void 0:_.docs,source:{originalSource:`{
  decorators: framed,
  name: 'Длинные тексты',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap',
    alignItems: 'flex-start'
  }}>
      <HistoryCard title="Бишкек — Балыкчы" date="29 мая" passengers="5 пассажиров" onClick={() => {}} />
      <HistoryCard title="Каракол, Иссык-Куль и окрестности, долгое название" date="29 мая — 2 июн" passengers="4 участника" onClick={() => {}} />
    </div>
}`,...(T=(S=r.parameters)==null?void 0:S.docs)==null?void 0:T.source},description:{story:"One line each: a long title is cut with an ellipsis.",...(F=(H=r.parameters)==null?void 0:H.docs)==null?void 0:F.description}}};var w,R,I;p.parameters={...p.parameters,docs:{...(w=p.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Главная, недавно искали',
  parameters: {
    controls: {
      disable: true
    }
  },
  globals: {
    viewport: {
      value: 'mbank393',
      isRotated: false
    }
  },
  render: () => <Screen style={{
    gap: 0,
    paddingTop: 16
  }}>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }}>
        <div style={{
        padding: '0 16px'
      }}>
          <SectionTitle size={16}>Продолжить поиск</SectionTitle>
        </div>
        <div style={recentGrid}>
          {HISTORY_ZHD.map((h, i) => <HistoryCard key={i} title={h.title} date={h.date} passengers={h.passengers} onClick={() => {}} />)}
        </div>
      </div>
    </Screen>
}`,...(I=(R=p.parameters)==null?void 0:R.docs)==null?void 0:I.source}}};var O,W,N,P,z;i.parameters={...i.parameters,docs:{...(O=i.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Кейсы · Выходные — Главная',
  parameters: {
    controls: {
      disable: true
    }
  },
  globals: {
    viewport: {
      value: 'mbank393',
      isRotated: false
    }
  },
  render: () => <Screen style={{
    gap: 0,
    paddingTop: 16
  }}>
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }}>
        <div style={{
        padding: '0 16px'
      }}>
          <SectionTitle size={16}>Продолжить поиск</SectionTitle>
        </div>
        <div style={recentGrid}>
          {HISTORY_WEEKEND.map(h => <HistoryCard key={h.title} title={h.title} date={h.date} passengers={h.passengers} onClick={() => {}} />)}
        </div>
      </div>
    </Screen>
}`,...(N=(W=i.parameters)==null?void 0:W.docs)==null?void 0:N.source},description:{story:"«Продолжить поиск» on «Выходные» (Figma 4687:46123): the same card, the word «участник».",...(z=(P=i.parameters)==null?void 0:P.docs)==null?void 0:z.description}}};var L,V,G,Y,K;o.parameters={...o.parameters,docs:{...(L=o.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'В проде · v1',
  tags: ['!status:changed', 'status:prod'],
  parameters: {
    layout: 'fullscreen',
    design: {
      type: 'figma',
      url: FIGMA('1208-5450')
    }
  },
  decorators: framed,
  render: () => <HistoryCardV1 title="Казахстан" subtitle="29 мая · 1 участник" onClick={() => {}} />
}`,...(G=(V=o.parameters)==null?void 0:V.docs)==null?void 0:G.source},description:{story:"The product version of «Выходные» as it is now: the 44 px chip with «29 мая · 1 участник». Kept until «Выходные» moves to v2.",...(K=(Y=o.parameters)==null?void 0:Y.docs)==null?void 0:K.description}}};var M,Z,q,U,J;l.parameters={...l.parameters,docs:{...(M=l.parameters)==null?void 0:M.docs,source:{originalSource:`{
  decorators: framed,
  name: 'Тест: тап и Enter',
  parameters: {
    controls: {
      disable: true
    }
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', {
      name: /Бишкек — Балыкчы/
    }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(args.onClick).toHaveBeenLastCalledWith(expect.objectContaining({
      type: 'click'
    }));
    c.getByRole('button', {
      name: /Бишкек — Балыкчы/
    }).focus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  }
}`,...(q=(Z=l.parameters)==null?void 0:Z.docs)==null?void 0:q.source},description:{story:"Interaction test: a tap and Enter repeat the search.",...(J=(U=l.parameters)==null?void 0:U.docs)==null?void 0:J.description}}};const We=Object.freeze(Object.defineProperty({__proto__:null,CaseWeekend:i,CaseZhd:p,Interaction:l,Lengths:r,Playground:n,ProdV1:o,States:a,__namedExportsOrder:De,default:be},Symbol.toStringTag,{value:"Module"}));export{p as C,r as L,n as P,We as S,a,i as b};
