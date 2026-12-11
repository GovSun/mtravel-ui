import{r as x,j as e}from"./iframe-YIJmw91d.js";import{c as z}from"./cx-2dOUpm6k.js";import{u as L}from"./usePress-D7v9pq5_.js";import{u as U}from"./useControllableState-C5VqL1f7.js";import{M as J,W as X}from"./people-C7XPdD_A.js";import{C as g}from"./Caption-C2s5GTuV.js";const Y="_root_10fh6_6",Q="_half_10fh6_29",Z="_glyph_10fh6_83",$="_letter_10fh6_88",w={root:Y,half:Q,glyph:Z,letter:$},m=[{value:"male",letter:"М",label:"Мужской",icon:e.jsx(J,{size:20})},{value:"female",letter:"Ж",label:"Женский",icon:e.jsx(X,{size:20})}];function ee({option:a,checked:u,focusable:l,buttonRef:r,onChoose:i,onKey:b}){const f=L(!0);return e.jsxs("button",{ref:r,type:"button",role:"radio","aria-checked":u,"aria-label":a.label,tabIndex:l?0:-1,className:w.half,"data-value":a.value,"data-checked":u||void 0,"data-pressed":f.pressed||void 0,onClick:i,onKeyDown:b,...f.handlers,children:[e.jsx("span",{className:w.glyph,"aria-hidden":"true",children:a.icon}),e.jsx("span",{className:w.letter,"aria-hidden":"true",children:a.letter})]})}const s=x.forwardRef(function({value:u,defaultValue:l=null,onValueChange:r,label:i="Пол",className:b,...f},M){const[C,q]=U(u,l,n=>{n&&(r==null||r(n))}),E=x.useRef([]),K=Math.max(0,m.findIndex(n=>n.value===C)),_=(n,t)=>{var h;const o=m[n];o&&(q(o.value),t&&((h=E.current[n])==null||h.focus()))},W=n=>t=>{const o=t.key==="ArrowRight"||t.key==="ArrowDown"?1:t.key==="ArrowLeft"||t.key==="ArrowUp"?-1:0;if(!o)return;t.preventDefault();const h=(n+o+m.length)%m.length;_(h,!0)};return e.jsx("div",{ref:M,...f,role:"radiogroup","aria-label":i,className:z(w.root,b),"data-state":C??"none",children:m.map((n,t)=>e.jsx(ee,{option:n,checked:C===n.value,focusable:t===K,buttonRef:o=>{E.current[t]=o},onChoose:()=>_(t,!1),onKey:W(t)},n.value))})});s.__docgenInfo={description:"Gender selector (Figma gender_select 2097:2129): two halves М and Ж, each with a travel-bold glyph, on one 52 px track.\nIt is not a SegmentControl: the choice is a 1.5 px accent frame inside the half, not a white thumb, and the glyph is always shown.\nA radiogroup: each half is a `radio` with `aria-checked`; the arrow keys move the choice and the focus (roving tab stop).\nWidth 132 by default (Figma), it stretches in a grid with the date field next to it.",methods:[],displayName:"GenderSelect",props:{value:{required:!1,tsType:{name:"union",raw:"GenderValue | null",elements:[{name:"union",raw:"'male' | 'female'",elements:[{name:"literal",value:"'male'"},{name:"literal",value:"'female'"}]},{name:"null"}]},description:"Chosen gender. Omit for the uncontrolled use. `null` = Не выбран (no half selected)."},defaultValue:{required:!1,tsType:{name:"union",raw:"GenderValue | null",elements:[{name:"union",raw:"'male' | 'female'",elements:[{name:"literal",value:"'male'"},{name:"literal",value:"'female'"}]},{name:"null"}]},description:"Gender chosen first, uncontrolled. Default `null`.",defaultValue:{value:"null",computed:!1}},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: GenderValue) => void",signature:{arguments:[{type:{name:"union",raw:"'male' | 'female'",elements:[{name:"literal",value:"'male'"},{name:"literal",value:"'female'"}]},name:"value"}],return:{name:"void"}}},description:"Called with the new gender on a tap or an arrow key."},label:{required:!1,tsType:{name:"string"},description:"Name of the group for screen readers. Default «Пол».",defaultValue:{value:"'Пол'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};const{expect:v,fn:y,userEvent:S,waitFor:A,within:ae}=__STORYBOOK_MODULE_TEST__,ne={title:"Components/ЖД/GenderSelect",tags:["status:new"],component:s,parameters:{layout:"fullscreen",design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-2129"}},args:{defaultValue:null,label:"Пол",onValueChange:y()},argTypes:{value:{control:"inline-radio",options:[void 0,null,"male","female"]},defaultValue:{control:"inline-radio",options:[null,"male","female"]},label:{control:"text"},onValueChange:{control:!1}}},V=({children:a})=>e.jsx("div",{style:{width:393,maxWidth:"100%",boxSizing:"border-box",padding:16,background:"var(--color-bg-surface)",display:"grid",gap:12},children:a}),p={render:a=>{const[u,l]=x.useState(a.defaultValue??null);return e.jsx(V,{children:e.jsx(s,{...a,value:u,onValueChange:r=>{var i;l(r),(i=a.onValueChange)==null||i.call(a,r)}})})}},c={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>e.jsxs(V,{children:[e.jsx(g,{children:"Мужской"}),e.jsx(s,{value:"male",onValueChange:y()}),e.jsx(g,{children:"Женский"}),e.jsx(s,{value:"female",onValueChange:y()}),e.jsx(g,{children:"Не выбран"}),e.jsx(s,{value:null,onValueChange:y()})]})},d={name:"Кейсы · Авиа — Пол пассажира",parameters:{controls:{disable:!0}},render:()=>{const[a,u]=x.useState(null);return e.jsxs(V,{children:[e.jsx(g,{children:"Пол"}),e.jsx(s,{value:a,onValueChange:u})]})},play:async({canvasElement:a})=>{const u=ae(a),l=u.getByRole("radio",{name:"Мужской"}),r=u.getByRole("radio",{name:"Женский"});await v(l).toHaveAttribute("aria-checked","false"),await S.click(l),await A(()=>v(l).toHaveAttribute("aria-checked","true")),r.focus(),await S.keyboard("{ArrowLeft}"),await A(()=>v(l).toHaveAttribute("aria-checked","true")),await S.keyboard("{ArrowRight}"),await A(()=>v(r).toHaveAttribute("aria-checked","true"))}},te=["Playground","States","CaseAviaGender"];var k,j,B;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: args => {
    const [v, setV] = useState<GenderValue | null>(args.defaultValue ?? null);
    return <Screen>
        <GenderSelect {...args} value={v} onValueChange={next => {
        setV(next);
        args.onValueChange?.(next);
      }} />
      </Screen>;
  }
}`,...(B=(j=p.parameters)==null?void 0:j.docs)==null?void 0:B.source}}};var F,G,D,R,T;c.parameters={...c.parameters,docs:{...(F=c.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen>
      <Caption>Мужской</Caption>
      <GenderSelect value="male" onValueChange={fn()} />
      <Caption>Женский</Caption>
      <GenderSelect value="female" onValueChange={fn()} />
      <Caption>Не выбран</Caption>
      <GenderSelect value={null} onValueChange={fn()} />
    </Screen>
}`,...(D=(G=c.parameters)==null?void 0:G.docs)==null?void 0:D.source},description:{story:"The Figma set 2097:2129: Пол = Мужской | Женский | Не выбран. Plus the press.",...(T=(R=c.parameters)==null?void 0:R.docs)==null?void 0:T.description}}};var O,H,I,N,P;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Кейсы · Авиа — Пол пассажира',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const [v, setV] = useState<GenderValue | null>(null);
    return <Screen>
        <Caption>Пол</Caption>
        <GenderSelect value={v} onValueChange={setV} />
      </Screen>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const male = canvas.getByRole('radio', {
      name: 'Мужской'
    });
    const female = canvas.getByRole('radio', {
      name: 'Женский'
    });
    await expect(male).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(male);
    await waitFor(() => expect(male).toHaveAttribute('aria-checked', 'true'));
    female.focus();
    await userEvent.keyboard('{ArrowLeft}');
    await waitFor(() => expect(male).toHaveAttribute('aria-checked', 'true'));
    await userEvent.keyboard('{ArrowRight}');
    await waitFor(() => expect(female).toHaveAttribute('aria-checked', 'true'));
  }
}`,...(I=(H=d.parameters)==null?void 0:H.docs)==null?void 0:I.source},description:{story:"Авиа, «Пассажиры»: выбор пола в одну строку с полем даты (ширина поля тянется, gender_select 132). Клавиши стрелок меняют выбор.",...(P=(N=d.parameters)==null?void 0:N.docs)==null?void 0:P.description}}};const ce=Object.freeze(Object.defineProperty({__proto__:null,CaseAviaGender:d,Playground:p,States:c,__namedExportsOrder:te,default:ne},Symbol.toStringTag,{value:"Module"}));export{d as C,ce as G,p as P,c as S};
