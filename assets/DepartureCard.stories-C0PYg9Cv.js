import{j as e}from"./iframe-YIJmw91d.js";import{C as p}from"./Caption-C2s5GTuV.js";import{F as q}from"./FullWidthFrame-CtxgbQ7P.js";import{D as t,R as L}from"./DepartureCard-D_fxKztC.js";import{S as G}from"./Screen-C7oTYn7Q.js";import{R as s,a as y,b as N}from"./zhd-home-BMA2nJ7p.js";import{S as K}from"./SectionTitle-BDyHwyxS.js";import{P as J}from"./PromoBadge-XevW5OkN.js";const{expect:m,fn:X,userEvent:f,within:Y}=__STORYBOOK_MODULE_TEST__,Q="https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2105-3069",Z={title:"Components/ЖД/DepartureCard",tags:["status:new"],component:t,parameters:{layout:"fullscreen",design:{type:"figma",url:Q}},args:{from:"Бишкек",to:"Балыкчы",departure:"7 мая, 07:45",duration:"4 ч 31 мин",carClass:"Стандарт",price:"от 150 ⃀",image:s,skeleton:!1,onClick:X()},argTypes:{from:{control:"text"},to:{control:"text"},departure:{control:"text"},duration:{control:"text"},carClass:{control:"text"},price:{control:"text"},skeleton:{control:"boolean"},image:{control:!1},badges:{control:!1},onClick:{control:!1},href:{control:!1}}},x=[n=>e.jsx(q,{children:e.jsx("div",{style:{paddingTop:12},children:e.jsx(n,{})})})],g=n=>n.badges.map(a=>e.jsx(J,{type:a},a)),r=({node:n,badges:a,...c})=>c,u={decorators:x,render:n=>e.jsx(t,{...n,badges:e.jsx(J,{type:"morning"})})},o={decorators:x,name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>{const[n,a,c]=y;return e.jsxs("div",{style:{display:"flex",gap:24,flexWrap:"wrap",alignItems:"flex-start"},children:[e.jsxs("div",{style:{display:"grid",gap:8},children:[e.jsx(p,{children:"Default, Утренний"}),e.jsx(t,{...r(n),image:s,badges:g(n),onClick:()=>{}})]}),e.jsxs("div",{style:{display:"grid",gap:8},children:[e.jsx(p,{children:"Default, Вечерний"}),e.jsx(t,{...r(a),image:s,badges:g(a),onClick:()=>{}})]}),e.jsxs("div",{style:{display:"grid",gap:8},children:[e.jsx(p,{children:"Без бейджей"}),e.jsx(t,{...r(c),image:s,onClick:()=>{}})]}),e.jsxs("div",{style:{display:"grid",gap:8},children:[e.jsx(p,{children:"Skeleton"}),e.jsx(t,{...r(n),skeleton:!0})]})]})}},i={name:"Кейсы · ЖД — Главная",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>e.jsxs(G,{style:{gap:12},children:[e.jsx("div",{style:{display:"flex",alignItems:"center",height:48},children:e.jsx(K,{size:20,children:"Ближайшие рейсы"})}),e.jsx(L,{style:{paddingTop:12},children:y.map(n=>e.jsx(t,{...r(n),image:s,badges:g(n),onClick:()=>{}},`${n.node}-${n.to}`))})]}),play:async({canvasElement:n})=>{const a=Y(n);await m(a.getAllByRole("button")).toHaveLength(4),await m(a.getByRole("button",{name:/Бишкек — Токмок/})).toBeInTheDocument()}},l={name:"Кейсы · ЖД — Главная, курортный поезд",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>e.jsxs(G,{style:{gap:12},children:[e.jsx("div",{style:{display:"flex",alignItems:"center",height:48},children:e.jsx(K,{size:20,children:"Ближайшие рейсы"})}),e.jsx(L,{style:{paddingTop:12},children:N.map(n=>e.jsx(t,{...r(n),image:s,badges:g(n),onClick:()=>{}},`${n.node}-${n.carClass}`))})]})},d={decorators:x,name:"Тест: тап и Enter",parameters:{controls:{disable:!0}},args:{onClick:X()},render:n=>e.jsx(t,{...r(y[0]),image:s,onClick:n.onClick}),play:async({canvasElement:n,args:a})=>{const C=Y(n).getByRole("button",{name:/Бишкек — Балыкчы/});await f.click(C),await m(a.onClick).toHaveBeenCalledTimes(1),C.focus(),await f.keyboard("{Enter}"),await m(a.onClick).toHaveBeenCalledTimes(2)}},ee=["Playground","Variants","CaseHome","CaseHomeResort","Interaction"];var b,B,h,v,E;u.parameters={...u.parameters,docs:{...(b=u.parameters)==null?void 0:b.docs,source:{originalSource:`{
  decorators: framed,
  render: args => <DepartureCard {...args} badges={<PromoBadge type="morning" />} />
}`,...(h=(B=u.parameters)==null?void 0:B.docs)==null?void 0:h.source},description:{story:"Тапни по карточке: она слегка уходит вглубь. Бейдж торчит на 9 px над верхней кромкой.",...(E=(v=u.parameters)==null?void 0:v.docs)==null?void 0:E.description}}};var T,O,R,k,w;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
  decorators: framed,
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const [first, second, third] = ROUTES as [RouteCase, RouteCase, RouteCase];
    return <div style={{
      display: 'flex',
      gap: 24,
      flexWrap: 'wrap',
      alignItems: 'flex-start'
    }}>
        <div style={{
        display: 'grid',
        gap: 8
      }}>
          <Caption>Default, Утренний</Caption>
          <DepartureCard {...strip(first)} image={ROUTE_PHOTO} badges={badgesOf(first)} onClick={() => {}} />
        </div>
        <div style={{
        display: 'grid',
        gap: 8
      }}>
          <Caption>Default, Вечерний</Caption>
          <DepartureCard {...strip(second)} image={ROUTE_PHOTO} badges={badgesOf(second)} onClick={() => {}} />
        </div>
        <div style={{
        display: 'grid',
        gap: 8
      }}>
          <Caption>Без бейджей</Caption>
          <DepartureCard {...strip(third)} image={ROUTE_PHOTO} onClick={() => {}} />
        </div>
        <div style={{
        display: 'grid',
        gap: 8
      }}>
          <Caption>Skeleton</Caption>
          <DepartureCard {...strip(first)} skeleton />
        </div>
      </div>;
  }
}`,...(R=(O=o.parameters)==null?void 0:O.docs)==null?void 0:R.source},description:{story:"Default with a morning badge, with an evening badge, without badges, and Skeleton.",...(w=(k=o.parameters)==null?void 0:k.docs)==null?void 0:w.description}}};var D,S,j,_,A;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Главная',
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
    gap: 12
  }}>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      height: 48
    }}>
        <SectionTitle size={20}>Ближайшие рейсы</SectionTitle>
      </div>
      <Row style={{
      paddingTop: 12
    }}>
        {ROUTES.map(r => <DepartureCard key={\`\${r.node}-\${r.to}\`} {...strip(r)} image={ROUTE_PHOTO} badges={badgesOf(r)} onClick={() => {}} />)}
      </Row>
    </Screen>,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getAllByRole('button')).toHaveLength(4);
    await expect(c.getByRole('button', {
      name: /Бишкек — Токмок/
    })).toBeInTheDocument();
  }
}`,...(j=(S=i.parameters)==null?void 0:S.docs)==null?void 0:j.source},description:{story:"«Главная» ЖД, «Ближайшие рейсы», итерация 1: a row of cards, 8 px apart, scrolling sideways.",...(A=(_=i.parameters)==null?void 0:_.docs)==null?void 0:A.description}}};var H,F,P,U,I;l.parameters={...l.parameters,docs:{...(H=l.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Главная, курортный поезд',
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
    gap: 12
  }}>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      height: 48
    }}>
        <SectionTitle size={20}>Ближайшие рейсы</SectionTitle>
      </div>
      <Row style={{
      paddingTop: 12
    }}>
        {ROUTES_RESORT.map(r => <DepartureCard key={\`\${r.node}-\${r.carClass}\`} {...strip(r)} image={ROUTE_PHOTO} badges={badgesOf(r)} onClick={() => {}} />)}
      </Row>
    </Screen>
}`,...(P=(F=l.parameters)==null?void 0:F.docs)==null?void 0:P.source},description:{story:"«Главная» ЖД, итерация 2: the resort train, «Курортный» on the first two cards, the car class in the class row.",...(I=(U=l.parameters)==null?void 0:U.docs)==null?void 0:I.description}}};var $,z,M,V,W;d.parameters={...d.parameters,docs:{...($=d.parameters)==null?void 0:$.docs,source:{originalSource:`{
  decorators: framed,
  name: 'Тест: тап и Enter',
  parameters: {
    controls: {
      disable: true
    }
  },
  args: {
    onClick: fn()
  },
  render: args => <DepartureCard {...strip(ROUTES[0]!)} image={ROUTE_PHOTO} onClick={args.onClick} />,
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    const card = c.getByRole('button', {
      name: /Бишкек — Балыкчы/
    });
    await userEvent.click(card);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    card.focus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  }
}`,...(M=(z=d.parameters)==null?void 0:z.docs)==null?void 0:M.source},description:{story:"Interaction test: a tap and Enter open the card.",...(W=(V=d.parameters)==null?void 0:V.docs)==null?void 0:W.description}}};const le=Object.freeze(Object.defineProperty({__proto__:null,CaseHome:i,CaseHomeResort:l,Interaction:d,Playground:u,Variants:o,__namedExportsOrder:ee,default:Z},Symbol.toStringTag,{value:"Module"}));export{i as C,u as P,le as S,o as V,l as a};
