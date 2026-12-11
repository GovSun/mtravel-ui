import{r as D,j as e}from"./iframe-YIJmw91d.js";import{c as Q}from"./cx-2dOUpm6k.js";import{P as T}from"./Pressable-ClRyiCul.js";import{C as b}from"./Caption-C2s5GTuV.js";import{U as l}from"./people-C7XPdD_A.js";import{R as r}from"./general-C65238YB.js";const z="_root_1hdr1_4",F="_circle_1hdr1_38",q="_icon_1hdr1_57",N="_label_1hdr1_66",c={root:z,circle:F,icon:q,label:N},s=D.forwardRef(function({icon:i,label:E,onPress:d,disabled:a=!1,className:S,style:B,...p},I){return e.jsxs(T,{ref:I,as:p.href&&!a?"a":"button",...p,href:a?void 0:p.href,onClick:R=>{a?R.preventDefault():d==null||d()},pressable:!a,"aria-disabled":a||void 0,className:Q(c.root,S),style:B,"data-state":a?"disabled":"default",children:[e.jsx("span",{className:c.circle,children:e.jsx("span",{className:c.icon,"aria-hidden":"true",children:i})}),e.jsx("span",{className:c.label,children:E})]})});s.__docgenInfo={description:"Quick action (Figma quick_action 1391:78694): a 52 px round button with a 26 px glyph and a label under it,\n104 px wide cell. The whole cell is the target (104 × 74 or more), the button inside is the visual.\nDisabled keeps focus and says `aria-disabled`; it does not call `onPress`. Press: the circle goes to `control/bg/pressed` and shrinks on pointer-down, the label stays. A `button`, or an `<a>` with `href` (a disabled one is always a button).",methods:[],displayName:"QuickAction",props:{icon:{required:!0,tsType:{name:"ReactNode"},description:"Glyph in the circle: any DS icon that draws with `currentColor`. It is scaled to 26 px."},label:{required:!0,tsType:{name:"ReactNode"},description:"Label under the circle, IM-12 S, up to two lines: «Чек», «Мои места». It is also the accessible name."},onPress:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Runs the action (download, receipt, show seats)."},disabled:{required:!1,tsType:{name:"boolean"},description:"Figma State=Disabled (1444:128456): the circle `control/bg/disabled`, the glyph `control/icon/disabled`, the label stays black.\n The action stays in the tab order (`aria-disabled`, not the native `disabled`) so a screen-reader user can find it; the click is blocked.",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""}}};const{expect:U,fn:n,userEvent:O,within:L}=__STORYBOOK_MODULE_TEST__,M={title:"Components/ЖД/QuickAction",tags:["status:new"],component:s,parameters:{layout:"padded",design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-2197"}},args:{icon:e.jsx(r,{}),label:"Чек",onPress:n(),disabled:!1},argTypes:{label:{control:"text"},disabled:{control:"boolean"},icon:{control:!1},onPress:{control:!1},forcePressed:{control:!1}}},o={},t={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 104px)",gap:"8px",alignItems:"start"},children:[e.jsx(b,{children:"Default"}),e.jsx(b,{children:"Нажата"}),e.jsx(b,{children:"Disabled"}),e.jsx(s,{icon:e.jsx(r,{}),label:"Чек",onPress:n()}),e.jsx(s,{icon:e.jsx(r,{}),label:"Чек",onPress:n(),forcePressed:!0}),e.jsx(s,{icon:e.jsx(r,{}),label:"Чек",disabled:!0}),e.jsx(s,{icon:e.jsx(l,{size:26}),label:"Мои места",onPress:n()}),e.jsx(s,{icon:e.jsx(l,{size:26}),label:"Мои места",onPress:n(),forcePressed:!0}),e.jsx(s,{icon:e.jsx(l,{size:26}),label:"Мои места",disabled:!0})]})},u={name:"Кейсы · ЖД — Мой заказ, ряд действий",parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{width:393,maxWidth:"100%",boxSizing:"border-box",padding:16,display:"flex",justifyContent:"space-between",alignItems:"flex-start",background:"var(--color-bg-surface)"},children:[e.jsx(s,{icon:e.jsx(l,{size:26}),label:"Мои места",onPress:n()}),e.jsx(s,{icon:e.jsx(r,{}),label:"Чек",onPress:n()})]}),play:async({canvasElement:m})=>{const i=L(m);await O.click(i.getByRole("button",{name:"Чек"})),await U(i.getAllByRole("button")).toHaveLength(2)}},W=["Playground","States","CaseRow"];var x,f,h;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:"{}",...(h=(f=o.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var g,y,C,j,A;t.parameters={...t.parameters,docs:{...(g=t.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 104px)',
    gap: '8px',
    alignItems: 'start'
  }}>
      <Caption>Default</Caption>
      <Caption>Нажата</Caption>
      <Caption>Disabled</Caption>
      <QuickAction icon={<ReceiptIcon />} label="Чек" onPress={fn()} />
      <QuickAction icon={<ReceiptIcon />} label="Чек" onPress={fn()} forcePressed />
      <QuickAction icon={<ReceiptIcon />} label="Чек" disabled />
      <QuickAction icon={<UsersIcon size={26} />} label="Мои места" onPress={fn()} />
      <QuickAction icon={<UsersIcon size={26} />} label="Мои места" onPress={fn()} forcePressed />
      <QuickAction icon={<UsersIcon size={26} />} label="Мои места" disabled />
    </div>
}`,...(C=(y=t.parameters)==null?void 0:y.docs)==null?void 0:C.source},description:{story:"DS quick_action 2097:2197: State Default | Disabled. Disabled: круг `control/bg/disabled`, подпись остаётся `text/primary` (узел 2097:2202). Плюс нажатие.",...(A=(j=t.parameters)==null?void 0:j.docs)==null?void 0:A.description}}};var v,w,_,k,P;u.parameters={...u.parameters,docs:{...(v=u.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Мой заказ, ряд действий',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    width: 393,
    maxWidth: '100%',
    boxSizing: 'border-box',
    padding: 16,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    background: 'var(--color-bg-surface)'
  }}>
      <QuickAction icon={<UsersIcon size={26} />} label="Мои места" onPress={fn()} />
      <QuickAction icon={<ReceiptIcon />} label="Чек" onPress={fn()} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Чек'
    }));
    await expect(canvas.getAllByRole('button')).toHaveLength(2);
  }
}`,...(_=(w=u.parameters)==null?void 0:w.docs)==null?void 0:_.source},description:{story:"«Мой заказ» (docs/zhd/14): ряд действий. В Итерации 1 только «Чек»; «Мои места» — Итерация 2 у заказа с местами.",...(P=(k=u.parameters)==null?void 0:k.docs)==null?void 0:P.description}}};const Y=Object.freeze(Object.defineProperty({__proto__:null,CaseRow:u,Playground:o,States:t,__namedExportsOrder:W,default:M},Symbol.toStringTag,{value:"Module"}));export{u as C,o as P,Y as Q,t as S};
