import{j as u,r as w}from"./iframe-YIJmw91d.js";import{T as e,R}from"./RangeSlider-Bn7k_21O.js";import{S as b}from"./SwapNumber-pcwcykL0.js";import{B as d}from"./Button-Bl1F7_F8.js";const V={title:"Components/Tooltip",tags:["status:new"],component:e,parameters:{design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=1271-23"}},args:{children:"81"},argTypes:{children:{control:"text"}}},a={},r={render:()=>u.jsxs("div",{style:{display:"flex",gap:16,alignItems:"flex-end"},children:[u.jsx(e,{children:"7"}),u.jsx(e,{children:"50000"}),u.jsx(e,{children:"81"}),u.jsx(e,{children:"3 000 ⃀"}),u.jsx(e,{children:"50 000 ⃀"})]})},t={render:function(){const[A,i]=w.useState(12500);return u.jsxs("div",{style:{display:"grid",gap:16,justifyItems:"center"},children:[u.jsx(e,{children:u.jsx(b,{value:A,format:s=>`${s.toLocaleString("ru-RU")} ⃀`})}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx(d,{size:40,variant:"secondary",onClick:()=>i(s=>Math.max(0,s-500)),children:"−500"}),u.jsx(d,{size:40,variant:"secondary",onClick:()=>i(s=>s+500),children:"+500"})]})]})}},n={name:"Кейс: сумма над ползунком",parameters:{controls:{disable:!0}},render:()=>u.jsx("div",{style:{width:361,maxWidth:"100%",padding:"56px 0 8px"},children:u.jsx(R,{min:0,max:18e4,step:500,defaultValue:[8e3,64e3],format:o=>`${o.toLocaleString("ru-RU")} ⃀`,"aria-label":"Цена"})})},P=["Playground","Values","Swapping","CasePriceSlider"];var l,p,c;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(c=(p=a.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var m,x,g,y,E;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    alignItems: 'flex-end'
  }}>
      <Tooltip>7</Tooltip>
      <Tooltip>50000</Tooltip>
      <Tooltip>81</Tooltip>
      <Tooltip>3 000 ⃀</Tooltip>
      <Tooltip>50 000 ⃀</Tooltip>
    </div>
}`,...(g=(x=r.parameters)==null?void 0:x.docs)==null?void 0:g.source},description:{story:"Пузырь тянется под значение: 8 px по бокам, высота 28. «50000» — значение из Figma.",...(E=(y=r.parameters)==null?void 0:y.docs)==null?void 0:E.description}}};var C,D,v,B,S;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: function Render() {
    const [v, setV] = useState(12500);
    return <div style={{
      display: 'grid',
      gap: 16,
      justifyItems: 'center'
    }}>
        <Tooltip>
          <SwapNumber value={v} format={x => \`\${x.toLocaleString('ru-RU')} ⃀\`} />
        </Tooltip>
        <div style={{
        display: 'flex',
        gap: 8
      }}>
          <Button size={40} variant="secondary" onClick={() => setV(x => Math.max(0, x - 500))}>
            −500
          </Button>
          <Button size={40} variant="secondary" onClick={() => setV(x => x + 500)}>
            +500
          </Button>
        </div>
      </div>;
  }
}`,...(v=(D=t.parameters)==null?void 0:D.docs)==null?void 0:v.source},description:{story:"Со SwapNumber внутри: сумма досчитывает до нового значения на месте, как над ползунком RangeSlider; цифры моноширинные, пузырь не дрожит.",...(S=(B=t.parameters)==null?void 0:B.docs)==null?void 0:S.description}}};var f,h,j,T,F;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Кейс: сумма над ползунком',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    width: 361,
    maxWidth: '100%',
    padding: '56px 0 8px'
  }}>
      <RangeSlider min={0} max={180000} step={500} defaultValue={[8000, 64000]} format={v => \`\${v.toLocaleString('ru-RU')} ⃀\`} aria-label="Цена" />
    </div>
}`,...(j=(h=n.parameters)==null?void 0:h.docs)==null?void 0:j.source},description:{story:"Кейс: «Цена» в фильтрах. Пузырь стоит над ползунком, пока его держат; сам слайдер двигает его на пружине. Потяни ползунок.",...(F=(T=n.parameters)==null?void 0:T.docs)==null?void 0:F.description}}};const I=Object.freeze(Object.defineProperty({__proto__:null,CasePriceSlider:n,Playground:a,Swapping:t,Values:r,__namedExportsOrder:P,default:V},Symbol.toStringTag,{value:"Module"}));export{n as C,a as P,t as S,I as T,r as V};
