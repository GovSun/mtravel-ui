import{j as u}from"./iframe-BiVDFZre.js";import{C as m}from"./Caption-DMdU8AJe.js";import{P as e}from"./PillButton-p01kAQiV.js";import{a as u4}from"./places-B2a5X983.js";import{b as t}from"./general-Bdi2zxZf.js";const{expect:v,fn:h,userEvent:n4,within:Q}=__STORYBOOK_MODULE_TEST__,e4="https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=1492-366",a4={title:"Components/Pill Button",tags:["status:prod"],component:e,parameters:{design:{type:"figma",url:e4},layout:"centered"},args:{variant:"white",size:14,children:"Все",chevron:!1},argTypes:{variant:{control:"inline-radio",options:["link","white","overlay","accent"]},size:{control:"inline-radio",options:[16,14,12]},children:{control:"text"},chevron:{control:"boolean"},iconLeft:{control:!1},iconRight:{control:!1},forcePressed:{control:!1}},render:n=>u.jsx(p,{variant:n.variant??"link",children:u.jsx(e,{...n})})},t4="linear-gradient(160deg, #f6d365 0%, #fda085 30%, #4a7fb5 65%, #1f3b57 100%)",i4={link:{background:"var(--color-bg-page)"},white:{background:"var(--color-bg-sunken-subtle)"},overlay:{background:t4},accent:{background:"var(--color-bg-sunken-subtle)"}};function p({variant:n,children:a}){return u.jsx("div",{style:{...i4[n],padding:16,borderRadius:16,display:"flex",flexWrap:"wrap",gap:12,alignItems:"center"},children:a})}const i={},r={name:"Варианты",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:16},children:[["link","white","overlay","accent"].map(n=>u.jsxs("div",{style:{display:"grid",gap:6},children:[u.jsx(m,{children:`Type=${n}`}),u.jsxs(p,{variant:n,children:[u.jsx(e,{variant:n,children:"Все"}),u.jsx(e,{variant:n,chevron:!0,children:"Все"}),u.jsx(e,{variant:n,iconLeft:u.jsx(t,{variant:"solid",size:12}),children:"Изменить"}),u.jsx(e,{variant:n,iconRight:u.jsx(t,{variant:"solid",size:12}),children:"Изменить"}),u.jsx(e,{variant:n,iconLeft:u.jsx(t,{variant:"solid",size:12}),iconRight:u.jsx(t,{variant:"solid",size:12}),chevron:!0,children:"Все"})]})]},n)),u.jsxs("div",{style:{display:"grid",gap:6},children:[u.jsx(m,{children:"Size=12 · white, overlay, accent (22 px, IM-12 S)"}),["white","overlay","accent"].map(n=>u.jsxs(p,{variant:n,children:[u.jsx(e,{variant:n,size:12,children:"Все"}),u.jsx(e,{variant:n,size:12,chevron:!0,children:"Все"}),u.jsx(e,{variant:n,size:12,iconLeft:u.jsx(t,{variant:"solid",size:12}),children:"Заполнить"})]},n))]})]})},s={name:"v2 · Size 16",tags:["status:changed"],parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:6},children:[u.jsx(m,{children:"Size=16 · link, white, overlay, accent (28 px, IM-16 - Button)"}),["link","white","overlay","accent"].map(n=>u.jsxs(p,{variant:n,children:[u.jsx(e,{variant:n,size:16,"data-v2":"",children:"Все"}),u.jsx(e,{variant:n,size:16,chevron:!0,children:"Все"}),u.jsx(e,{variant:n,size:16,iconLeft:u.jsx(t,{variant:"solid",size:16}),children:"Заполнить"}),u.jsx(e,{variant:n,size:14,children:"Все"})]},n))]})},o={name:"Тест: нажатие",args:{variant:"white",children:"Изменить",onClick:h()},render:n=>u.jsxs(p,{variant:n.variant??"link",children:[u.jsx(e,{...n}),u.jsx(e,{variant:n.variant,forcePressed:!0,onClick:()=>{},children:"Нажатая"})]}),play:async({canvasElement:n,args:a})=>{const g=Q(n),Z=g.getByRole("button",{name:"Изменить"});await n4.click(Z),await v(a.onClick).toHaveBeenCalledTimes(1),await v(g.getByRole("button",{name:"Нажатая"})).toHaveAttribute("data-pressed")}},c={name:"Тест: без обработчика",args:{variant:"link",children:"Все"},play:async({canvasElement:n})=>{const a=Q(n);await v(a.queryByRole("button")).toBeNull(),await v(a.getByText("Все").closest("span[data-variant]")).not.toHaveAttribute("data-interactive")}},l={name:"Кейсы / Маршрут на карте",args:{variant:"overlay",children:"Построить маршрут",iconRight:u.jsx(u4,{}),onClick:h()},parameters:{controls:{disable:!0}}},d={name:"Кейсы / «Изменить» на карточке",args:{variant:"white",children:"Изменить",onClick:h()},parameters:{controls:{disable:!0}}},r4=["Playground","Variants","Size16","ClickTest","StaticTest","CaseRoute","CaseEdit"];var y,B,x,C,f;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:"{}",...(x=(B=i.parameters)==null?void 0:B.docs)==null?void 0:x.source},description:{story:"Тип, текст и шеврон в панели Controls.",...(f=(C=i.parameters)==null?void 0:C.docs)==null?void 0:f.description}}};var E,P,b,j,k;r.parameters={...r.parameters,docs:{...(E=r.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Варианты',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 16
  }}>
      {(['link', 'white', 'overlay', 'accent'] as const).map(variant => <div key={variant} style={{
      display: 'grid',
      gap: 6
    }}>
          <Caption>{\`Type=\${variant}\`}</Caption>
          <Surface variant={variant}>
            <PillButton variant={variant}>Все</PillButton>
            <PillButton variant={variant} chevron>
              Все
            </PillButton>
            <PillButton variant={variant} iconLeft={<CircleIcon variant="solid" size={12} />}>
              Изменить
            </PillButton>
            <PillButton variant={variant} iconRight={<CircleIcon variant="solid" size={12} />}>
              Изменить
            </PillButton>
            <PillButton variant={variant} iconLeft={<CircleIcon variant="solid" size={12} />} iconRight={<CircleIcon variant="solid" size={12} />} chevron>
              Все
            </PillButton>
          </Surface>
        </div>)}
      <div style={{
      display: 'grid',
      gap: 6
    }}>
        <Caption>Size=12 · white, overlay, accent (22 px, IM-12 S)</Caption>
        {(['white', 'overlay', 'accent'] as const).map(variant => <Surface key={variant} variant={variant}>
            <PillButton variant={variant} size={12}>Все</PillButton>
            <PillButton variant={variant} size={12} chevron>Все</PillButton>
            <PillButton variant={variant} size={12} iconLeft={<CircleIcon variant="solid" size={12} />}>Заполнить</PillButton>
          </Surface>)}
      </div>
    </div>
}`,...(b=(P=r.parameters)==null?void 0:P.docs)==null?void 0:b.source},description:{story:"The Figma set 1492:366: Type link | white | overlay | accent × Icon left × Icon right × Show chevron, then Size 12.",...(k=(j=r.parameters)==null?void 0:j.docs)==null?void 0:k.description}}};var z,S,w,A,D;s.parameters={...s.parameters,docs:{...(z=s.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'v2 · Size 16',
  tags: ['status:changed'],
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 6
  }}>
      <Caption>Size=16 · link, white, overlay, accent (28 px, IM-16 - Button)</Caption>
      {(['link', 'white', 'overlay', 'accent'] as const).map(variant => <Surface key={variant} variant={variant}>
          <PillButton variant={variant} size={16} data-v2="">Все</PillButton>
          <PillButton variant={variant} size={16} chevron>Все</PillButton>
          <PillButton variant={variant} size={16} iconLeft={<CircleIcon variant="solid" size={16} />}>Заполнить</PillButton>
          <PillButton variant={variant} size={14}>Все</PillButton>
        </Surface>)}
    </div>
}`,...(w=(S=s.parameters)==null?void 0:S.docs)==null?void 0:w.source},description:{story:"v2 (23 дек 2026): Size 16 — IM-16 - Button, 28 high, padding 4 / 12, icons and chevron 16 (Figma 2265:1096). Not in the product yet.",...(D=(A=s.parameters)==null?void 0:A.docs)==null?void 0:D.description}}};var F,R,T,I,_;o.parameters={...o.parameters,docs:{...(F=o.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'Тест: нажатие',
  args: {
    variant: 'white',
    children: 'Изменить',
    onClick: fn()
  },
  render: args => <Surface variant={args.variant ?? 'link'}>
      <PillButton {...args} />
      <PillButton variant={args.variant} forcePressed onClick={() => {}}>
        Нажатая
      </PillButton>
    </Surface>,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', {
      name: 'Изменить'
    });
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(canvas.getByRole('button', {
      name: 'Нажатая'
    })).toHaveAttribute('data-pressed');
  }
}`,...(T=(R=o.parameters)==null?void 0:R.docs)==null?void 0:T.source},description:{story:"With `onClick` the pill is a `<button>`: it shrinks under the finger and gets the event. Pressed look forced on the right.",...(_=(I=o.parameters)==null?void 0:I.docs)==null?void 0:_.description}}};var L,M,O,H,V;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Тест: без обработчика',
  args: {
    variant: 'link',
    children: 'Все'
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole('button')).toBeNull();
    await expect(canvas.getByText('Все').closest('span[data-variant]')).not.toHaveAttribute('data-interactive');
  }
}`,...(O=(M=c.parameters)==null?void 0:M.docs)==null?void 0:O.source},description:{story:"Без обработчика это просто текст внутри нажимаемой строки или карточки: не кнопка.",...(V=(H=c.parameters)==null?void 0:H.docs)==null?void 0:V.description}}};var N,U,W,q,G;l.parameters={...l.parameters,docs:{...(N=l.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: 'Кейсы / Маршрут на карте',
  args: {
    variant: 'overlay',
    children: 'Построить маршрут',
    iconRight: <LocationArrowIcon />,
    onClick: fn()
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(W=(U=l.parameters)==null?void 0:U.docs)==null?void 0:W.source},description:{story:"«Построить маршрут» на карте карточки места: стекло, иконка-стрелка справа (Figma card_location 1493:6243).",...(G=(q=l.parameters)==null?void 0:q.docs)==null?void 0:G.description}}};var K,$,J,X,Y;d.parameters={...d.parameters,docs:{...(K=d.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: 'Кейсы / «Изменить» на карточке',
  args: {
    variant: 'white',
    children: 'Изменить',
    onClick: fn()
  },
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...(J=($=d.parameters)==null?void 0:$.docs)==null?void 0:J.source},description:{story:"«Изменить» в строке на серой карточке оформления: белая таблетка (Figma Disclosure Type=pill).",...(Y=(X=d.parameters)==null?void 0:X.docs)==null?void 0:Y.description}}};const p4=Object.freeze(Object.defineProperty({__proto__:null,CaseEdit:d,CaseRoute:l,ClickTest:o,Playground:i,Size16:s,StaticTest:c,Variants:r,__namedExportsOrder:r4,default:a4},Symbol.toStringTag,{value:"Module"}));export{o as C,p4 as P,s as S,r as V,i as a,l as b,d as c};
