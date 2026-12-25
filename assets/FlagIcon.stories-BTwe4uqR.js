import{j as s,r as k}from"./iframe-BiVDFZre.js";import{C as b}from"./Caption-DMdU8AJe.js";import{C as w}from"./home-DrwxFFwg.js";import{F as a}from"./FlagIcon-iYuonppm.js";const{expect:o,within:E}=__STORYBOOK_MODULE_TEST__,T={title:"Components/FlagIcon",tags:["status:prod"],component:a,parameters:{design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=614-10997"},layout:"centered"},args:{country:"kg",size:40,aspect:"1:1"},argTypes:{country:{control:"inline-radio",options:["kg","kz","uz","ru","tj","tr"]},size:{control:"inline-radio",options:[32,36,40]},aspect:{control:"inline-radio",options:["1:1","4:3"]},src:{control:!1}}},i={},t={name:"Все варианты",parameters:{controls:{disable:!0}},render:()=>s.jsxs("div",{style:{display:"grid",gridTemplateColumns:"auto repeat(4, 48px)",gap:16,alignItems:"center",justifyItems:"center"},children:[s.jsx("span",{}),["32 · 1:1","32 · 4:3","40 · 1:1","40 · 4:3"].map(e=>s.jsx(b,{children:e},e)),["kg","kz","uz","ru","tj","tr"].map(e=>s.jsx(_,{country:e},e))]})};function _({country:e}){return s.jsxs(s.Fragment,{children:[s.jsx("span",{className:"im-12-r",children:e.toUpperCase()}),s.jsx(a,{country:e,size:32,aspect:"1:1",label:e}),s.jsx(a,{country:e,size:32,aspect:"4:3",label:e}),s.jsx(a,{country:e,size:40,aspect:"1:1",label:e}),s.jsx(a,{country:e,size:40,aspect:"4:3",label:e})]})}const n={name:"v2 · Флаг 36 для строк Cell",tags:["status:changed"],parameters:{controls:{disable:!0}},render:()=>s.jsxs("div",{style:{display:"grid",gridTemplateColumns:"auto repeat(3, 48px)",gap:16,alignItems:"center",justifyItems:"center"},children:[s.jsx("span",{}),["32","36 · v2","40"].map(e=>s.jsx(b,{children:e},e)),["kg","kz","uz"].map(e=>s.jsxs(k.Fragment,{children:[s.jsx("span",{className:"im-12-r",children:e.toUpperCase()}),s.jsx(a,{country:e,size:32}),s.jsx(a,{country:e,size:36,"data-v2":""}),s.jsx(a,{country:e,size:40})]},e))]})},r={name:"Кейсы · Флаги городов на главной",parameters:{controls:{disable:!0}},decorators:[e=>s.jsx("div",{style:{width:393,maxWidth:"100%"},children:s.jsx(e,{})})],render:()=>s.jsx("div",{style:{display:"grid",gap:16,padding:"16px",boxSizing:"border-box"},children:w.map(e=>s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[s.jsx(a,{country:e.flag,size:32}),s.jsx("span",{className:"im-14-b",children:e.title}),s.jsx("span",{className:"im-12-r",children:e.subtitle})]},e.title))}),play:async({canvasElement:e})=>{const I=e.querySelectorAll("img");await o(I.length).toBe(5),await o(E(e).queryAllByRole("img").length).toBe(0)}},D=["Playground","Variants","Size36","CaseCityFlags"];var l,u,c;i.parameters={...i.parameters,docs:{...(l=i.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(c=(u=i.parameters)==null?void 0:u.docs)==null?void 0:c.source}}};var p,d,m,g,y;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Все варианты',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'auto repeat(4, 48px)',
    gap: 16,
    alignItems: 'center',
    justifyItems: 'center'
  }}>
      <span />
      {['32 · 1:1', '32 · 4:3', '40 · 1:1', '40 · 4:3'].map(t => <Caption key={t}>{t}</Caption>)}
      {(['kg', 'kz', 'uz', 'ru', 'tj', 'tr'] as const).map(c => <FlagRow key={c} country={c} />)}
    </div>
}`,...(m=(d=t.parameters)==null?void 0:d.docs)==null?void 0:m.source},description:{story:"Figma 614:10997: Size 32 | 40 × Aspect ratio 1:1 | 4:3, for the three flags of the DS set.",...(y=(g=t.parameters)==null?void 0:g.docs)==null?void 0:y.description}}};var x,h,j,z,f;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: 'v2 · Флаг 36 для строк Cell',
  tags: ['status:changed'],
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'auto repeat(3, 48px)',
    gap: 16,
    alignItems: 'center',
    justifyItems: 'center'
  }}>
      <span />
      {['32', '36 · v2', '40'].map(t => <Caption key={t}>{t}</Caption>)}
      {(['kg', 'kz', 'uz'] as const).map(c => <Fragment key={c}>
          <span className="im-12-r">{c.toUpperCase()}</span>
          <FlagIcon country={c} size={32} />
          <FlagIcon country={c} size={36} data-v2="" />
          <FlagIcon country={c} size={40} />
        </Fragment>)}
    </div>
}`,...(j=(h=n.parameters)==null?void 0:h.docs)==null?void 0:j.source},description:{story:"v2 (22 дек 2026, Figma 614:10997 Size=36px): the flag of a Cell row is 36, only 1:1. 32 and 40 did not change.",...(f=(z=n.parameters)==null?void 0:z.docs)==null?void 0:f.description}}};var v,B,C,F,S;r.parameters={...r.parameters,docs:{...(v=r.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Кейсы · Флаги городов на главной',
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <div style={{
    width: 393,
    maxWidth: '100%'
  }}><Story /></div>],
  render: () => <div style={{
    display: 'grid',
    gap: 16,
    padding: '16px',
    boxSizing: 'border-box'
  }}>
      {CITIES.map(c => <div key={c.title} style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }}>
          <FlagIcon country={c.flag} size={32} />
          <span className="im-14-b">{c.title}</span>
          <span className="im-12-r">{c.subtitle}</span>
        </div>)}
    </div>,
  play: async ({
    canvasElement
  }) => {
    const imgs = canvasElement.querySelectorAll('img');
    await expect(imgs.length).toBe(5);
    await expect(within(canvasElement).queryAllByRole('img').length).toBe(0); // decorative: the title names the country
  }
}`,...(C=(B=r.parameters)==null?void 0:B.docs)==null?void 0:C.source},description:{story:`The flags of the home «Популярные направления» (Figma 4687:46152): the city cards carry the flag of the country, kg four times, uz once.
 On the card the flag is 24 px in its own corner (the card sets the size); here the DS sizes 32 and 40 are shown.`,...(S=(F=r.parameters)==null?void 0:F.docs)==null?void 0:S.description}}};const P=Object.freeze(Object.defineProperty({__proto__:null,CaseCityFlags:r,Playground:i,Size36:n,Variants:t,__namedExportsOrder:D,default:T},Symbol.toStringTag,{value:"Module"}));export{r as C,P as F,i as P,n as S,t as V};
