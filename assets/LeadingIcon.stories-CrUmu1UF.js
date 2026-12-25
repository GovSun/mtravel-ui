import{j as e,r as _}from"./iframe-BiVDFZre.js";import{C as $}from"./Caption-DMdU8AJe.js";import{C as p}from"./Cell-DjO8-LRq.js";import{L as s}from"./LeadingIcon-C40bQqzV.js";import{L as c}from"./places-B2a5X983.js";import{b as i}from"./time-DvQh_lI6.js";import{c as l}from"./general-Bdi2zxZf.js";const m={Часы:e.jsx(i,{}),Пин:e.jsx(c,{}),"Поиск (линейная)":e.jsx(l,{})},O={title:"Components/Leading icon",tags:["status:prod"],component:s,parameters:{design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=168-18687"},layout:"centered"},args:{size:40,background:!0,skeleton:!1,icon:e.jsx(c,{})},argTypes:{size:{control:"inline-radio",options:[32,36,40]},icon:{control:"select",options:Object.keys(m),mapping:m}}},u={},a={name:"Все варианты",parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 56px)",gap:16,alignItems:"center"},children:[32,40].flatMap(n=>[e.jsx(s,{size:n,icon:e.jsx(i,{})},`${n}a`),e.jsx(s,{size:n,background:!0,icon:e.jsx(i,{})},`${n}b`),e.jsx(s,{size:n,background:!0,skeleton:!0},`${n}c`)])})},r={name:"v2 · Размер 36 для строк Cell",tags:["status:changed"],parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"auto repeat(3, 56px)",gap:16,alignItems:"center",justifyItems:"center"},children:[e.jsx("span",{}),["32","36 · v2","40"].map(n=>e.jsx($,{children:n},n)),["Без фона","С фоном","Skeleton"].map(n=>e.jsxs(_.Fragment,{children:[e.jsx("span",{className:"im-12-r",style:{justifySelf:"start"},children:n}),[32,36,40].map(d=>e.jsx(s,{size:d,background:n!=="Без фона",skeleton:n==="Skeleton",icon:e.jsx(i,{}),"data-v2":d===36||void 0},d))]},n))]})},o={name:"Сплошные и линейные иконки",parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"flex",gap:16},children:[e.jsx(s,{size:32,icon:e.jsx(c,{})}),e.jsx(s,{size:32,icon:e.jsx(l,{})}),e.jsx(s,{size:40,background:!0,icon:e.jsx(l,{})})]})},t={name:"Кейсы / Иконка в строках",parameters:{controls:{disable:!0},layout:"fullscreen"},render:()=>e.jsxs("div",{style:{width:393,maxWidth:"100%"},children:[e.jsx(p,{title:"Бишкек",subtitle:"340 предложений · Кыргызстан",icon:e.jsx(c,{}),iconSize:40,divider:!0}),e.jsx(p,{title:"Каракол",icon:e.jsx(i,{}),iconSize:32})]})},M=["Playground","Variants","Size36","SolidAndLinear","CaseInRows"];var g,x,y;u.parameters={...u.parameters,docs:{...(g=u.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(y=(x=u.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var j,S,k,f,C;a.parameters={...a.parameters,docs:{...(j=a.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Все варианты',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 56px)',
    gap: 16,
    alignItems: 'center'
  }}>
      {([32, 40] as const).flatMap(size => [<LeadingIcon key={\`\${size}a\`} size={size} icon={<ClockNineIcon />} />, <LeadingIcon key={\`\${size}b\`} size={size} background icon={<ClockNineIcon />} />, <LeadingIcon key={\`\${size}c\`} size={size} background skeleton />])}
    </div>
}`,...(k=(S=a.parameters)==null?void 0:S.docs)==null?void 0:k.source},description:{story:"Figma 168:18687: Size × Background × Skeleton.",...(C=(f=a.parameters)==null?void 0:f.docs)==null?void 0:C.description}}};var I,b,h,v,z;r.parameters={...r.parameters,docs:{...(I=r.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'v2 · Размер 36 для строк Cell',
  tags: ['status:changed'],
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'auto repeat(3, 56px)',
    gap: 16,
    alignItems: 'center',
    justifyItems: 'center'
  }}>
      <span />
      {['32', '36 · v2', '40'].map(t => <Caption key={t}>{t}</Caption>)}
      {(['Без фона', 'С фоном', 'Skeleton'] as const).map(row => <Fragment key={row}>
          <span className="im-12-r" style={{
        justifySelf: 'start'
      }}>{row}</span>
          {([32, 36, 40] as const).map(size => <LeadingIcon key={size} size={size} background={row !== 'Без фона'} skeleton={row === 'Skeleton'} icon={<ClockNineIcon />} data-v2={size === 36 || undefined} />)}
        </Fragment>)}
    </div>
}`,...(h=(b=r.parameters)==null?void 0:b.docs)==null?void 0:h.source},description:{story:`v2 (22 дек 2026): Size 36 — the icon of a Cell row (Figma Leading = Icon 36): icon 20, padding spacing/sm, tile radius/md,
 skeleton radius 12. Next to the 32 of the product and 40.`,...(z=(v=r.parameters)==null?void 0:v.docs)==null?void 0:z.description}}};var B,L,D,A,E;o.parameters={...o.parameters,docs:{...(B=o.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Сплошные и линейные иконки',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 16
  }}>
      <LeadingIcon size={32} icon={<LocationPinIcon />} />
      <LeadingIcon size={32} icon={<SearchIcon />} />
      <LeadingIcon size={40} background icon={<SearchIcon />} />
    </div>
}`,...(D=(L=o.parameters)==null?void 0:L.docs)==null?void 0:D.source},description:{story:"Solid and linear icons both follow `currentColor`: the linear search icon stays an outline (Field, Search and Select use it at 32).",...(E=(A=o.parameters)==null?void 0:A.docs)==null?void 0:E.description}}};var F,w,N,P,T;t.parameters={...t.parameters,docs:{...(F=t.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Кейсы / Иконка в строках',
  parameters: {
    controls: {
      disable: true
    },
    layout: 'fullscreen'
  },
  render: () => <div style={{
    width: 393,
    maxWidth: '100%'
  }}>
      <Cell title="Бишкек" subtitle="340 предложений · Кыргызстан" icon={<LocationPinIcon />} iconSize={40} divider />
      <Cell title="Каракол" icon={<ClockNineIcon />} iconSize={32} />
    </div>
}`,...(N=(w=t.parameters)==null?void 0:w.docs)==null?void 0:N.source},description:{story:"The icon in a list: a 40 px tile in the row of «Популярные направления» and a bare 32 px icon in a short row.",...(T=(P=t.parameters)==null?void 0:P.docs)==null?void 0:T.description}}};const X=Object.freeze(Object.defineProperty({__proto__:null,CaseInRows:t,Playground:u,Size36:r,SolidAndLinear:o,Variants:a,__namedExportsOrder:M,default:O},Symbol.toStringTag,{value:"Module"}));export{t as C,X as L,u as P,r as S,a as V,o as a};
