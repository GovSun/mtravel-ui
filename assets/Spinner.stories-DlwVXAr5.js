import{j as r}from"./iframe-YIJmw91d.js";import{S as u}from"./Spinner-CaPGPlnp.js";const S={title:"Components/Spinner",tags:["status:new"],component:u,parameters:{design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=75-8"}},args:{size:20},argTypes:{size:{control:{type:"number",min:12,max:64}}}},s={},e={render:()=>r.jsxs("div",{style:{display:"flex",gap:24,alignItems:"center"},children:[r.jsx("span",{style:{color:"var(--color-text-primary)"},children:r.jsx(u,{})}),r.jsx("span",{style:{color:"var(--color-text-accent-primary)"},children:r.jsx(u,{size:32})}),r.jsx("span",{style:{background:"var(--color-base-black-950)",color:"var(--color-icon-inverse-constant-primary)",padding:12,borderRadius:12},children:r.jsx(u,{size:24})})]})},n={render:()=>r.jsxs("div",{style:{display:"flex",gap:12,alignItems:"center",font:"var(--font-im-20-b)",color:"var(--color-text-primary)"},children:[r.jsx(u,{size:24}),"Сканируем изображение"]})},f=["Playground","Colours","WithText"];var o,a,t;s.parameters={...s.parameters,docs:{...(o=s.parameters)==null?void 0:o.docs,source:{originalSource:"{}",...(t=(a=s.parameters)==null?void 0:a.docs)==null?void 0:t.source}}};var i,c,p,l,d;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 24,
    alignItems: 'center'
  }}>
      <span style={{
      color: 'var(--color-text-primary)'
    }}><Spinner /></span>
      <span style={{
      color: 'var(--color-text-accent-primary)'
    }}><Spinner size={32} /></span>
      <span style={{
      background: 'var(--color-base-black-950)',
      color: 'var(--color-icon-inverse-constant-primary)',
      padding: 12,
      borderRadius: 12
    }}>
        <Spinner size={24} />
      </span>
    </div>
}`,...(p=(c=e.parameters)==null?void 0:c.docs)==null?void 0:p.source},description:{story:"Цвет берётся у родителя (`currentColor`).",...(d=(l=e.parameters)==null?void 0:l.docs)==null?void 0:d.description}}};var m,y,g,x,v;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 12,
    alignItems: 'center',
    font: 'var(--font-im-20-b)',
    color: 'var(--color-text-primary)'
  }}>
      <Spinner size={24} />
      Сканируем изображение
    </div>
}`,...(g=(y=n.parameters)==null?void 0:y.docs)==null?void 0:g.source},description:{story:"Рядом с текстом: спиннер декоративный, смысл говорит подпись.",...(v=(x=n.parameters)==null?void 0:x.docs)==null?void 0:v.description}}};const C=Object.freeze(Object.defineProperty({__proto__:null,Colours:e,Playground:s,WithText:n,__namedExportsOrder:f,default:S},Symbol.toStringTag,{value:"Module"}));export{e as C,s as P,C as S,n as W};
