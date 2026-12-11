import{r as o4,j as o}from"./iframe-YIJmw91d.js";import{P as v,a as b}from"./ProductTabs-CEGlPuYh.js";import{a as d4}from"./general-C65238YB.js";const{expect:a,fn:B4,userEvent:i,waitFor:p4,within:s}=__STORYBOOK_MODULE_TEST__,w4={title:"Components/ProductTabs",tags:["status:new"],component:v,parameters:{design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=1005-6901"},layout:"fullscreen"},args:{defaultValue:"train",iconSet:"v2",onValueChange:B4()},argTypes:{kinds:{control:"check",options:["avia","tour","hotel","excursions","weekend","train"]},iconSet:{control:"inline-radio",options:["v2","v1"]},activation:{control:"inline-radio",options:["auto","manual"]},value:{control:!1},children:{control:!1},panels:{control:!1},inset:{control:"number"}}},r4="radial-gradient(620px 460px at 102px 56px, #2e91fb 0%, #8954f3 100%)";function g({children:e,width:u=393,pad:t="24px 0 16px"}){const n={width:u,maxWidth:"100%",padding:t,boxSizing:"border-box",background:r4};return o.jsx("div",{style:n,children:e})}const s4=e=>o.jsx(g,{children:o.jsx(e,{})}),x=e=>s(e).getAllByRole("tab"),i4=e=>x(e).map(u=>u.getAttribute("aria-selected")==="true");async function E(e,u){const t=s(e),n=t.getByRole("tablist"),r=t.getByRole("tab",{name:u}),y=()=>Math.max(0,Math.min(r.offsetLeft-(n.clientWidth-r.offsetWidth)/2,n.scrollWidth-n.clientWidth));await p4(()=>a(Math.abs(n.scrollLeft-y())).toBeLessThanOrEqual(1),{timeout:4e3})}async function l4(e){var n;const u=s(e);await i.click(u.getByRole("tab",{name:"Поезда"})),await a(u.getByRole("tab",{name:"Поезда"})).toHaveAttribute("aria-selected","true"),(n=e.ownerDocument.activeElement)==null||n.blur(),await E(e,"Поезда");const t=u.getByRole("tablist");await a(Math.abs(t.scrollLeft-(t.scrollWidth-t.clientWidth))).toBeLessThanOrEqual(1)}const l={decorators:[s4],play:async({canvasElement:e,args:u})=>{const t=s(e);await a(t.getByRole("tablist",{name:"Что ищем"})).toBeInTheDocument(),await a(t.getByRole("tab",{name:"Поезда"})).toHaveAttribute("aria-selected","true"),await i.click(t.getByRole("tab",{name:"Отели"})),await a(t.getByRole("tab",{name:"Отели"})).toHaveAttribute("aria-selected","true"),await a(t.getByRole("tab",{name:"Поезда"})).toHaveAttribute("aria-selected","false"),await a(u.onValueChange).toHaveBeenLastCalledWith("hotel"),await E(e,"Отели"),await l4(e)}},h4=["avia","tour","hotel","excursions","train"],b4=["avia","tour","hotel","weekend","excursions"],m={flex:"none",width:84};function c4({kinds:e,iconSet:u}){return o.jsxs("div",{style:{display:"grid",gap:16,overflowX:"auto",padding:"0 12px"},children:[[!1,!0].map(t=>o.jsx("div",{"data-row":t?"selected":"default",style:{display:"flex",width:"max-content",margin:"0 auto"},children:e.map(n=>o.jsx(b,{kind:n,iconSet:u,selected:t,style:m},n))},String(t))),o.jsxs("div",{"data-row":"press",style:{display:"flex",width:"max-content",margin:"0 auto"},children:[o.jsx(b,{kind:"train",iconSet:u,forcePressed:!0,style:m}),o.jsx(b,{kind:"train",iconSet:u,selected:!0,forcePressed:!0,style:m}),o.jsx(b,{kind:"train",iconSet:u,disabled:!0,style:m})]})]})}const c={name:"Все состояния",parameters:{controls:{disable:!0}},decorators:[e=>o.jsx(g,{width:460,children:o.jsx(e,{})})],render:()=>o.jsx(c4,{kinds:h4,iconSet:"v2"}),play:async({canvasElement:e})=>{const u=s(e).getAllByRole("button");await a(u).toHaveLength(13),await a(u.slice(0,5).map(t=>t.textContent)).toEqual(["Авиабилеты","Туры","Отели","Выходные","Поезда"]),await a(u.slice(5,10).every(t=>t.getAttribute("aria-pressed")==="true")).toBe(!0),await a(u[12]).toBeDisabled()}},d={name:"Все состояния · Icons v1",parameters:{controls:{disable:!0}},decorators:[e=>o.jsx(g,{width:460,children:o.jsx(e,{})})],render:()=>o.jsx(c4,{kinds:b4,iconSet:"v1"}),play:async({canvasElement:e})=>{const u=s(e).getAllByRole("button");await a(u).toHaveLength(13),await a(u.slice(0,5).map(n=>n.textContent)).toEqual(["Авиабилеты","Туры","Отели","Выходные","Выходные"]);const t=n=>{var r;return(r=n.querySelector("svg"))==null?void 0:r.getAttribute("data-glyph")};await a(u.slice(0,5).map(t)).toEqual(["avia-v1","tour-v1","hotel-v1","weekend-v1","excursions-v1"]),await a(u.every(n=>n.dataset.icons==="v1")).toBe(!0),await a(u.slice(5,10).every(n=>n.getAttribute("aria-pressed")==="true")).toBe(!0),await a(t(u[10])).toBe("train-v2"),await a(u[12]).toBeDisabled()}};function f({width:e}){return o.jsx("div",{"data-width":e,children:o.jsx(g,{width:`min(${e}px, 100%)`,pad:"16px 0",children:o.jsx(v,{defaultValue:"train","aria-label":`Что ищем, ${e}`})})})}const B={name:"Пять продуктов · 393, 360, 320",parameters:{controls:{disable:!0}},render:()=>o.jsxs("div",{style:{display:"grid",gap:16,justifyItems:"stretch"},children:[o.jsx(f,{width:393}),o.jsx(f,{width:360}),o.jsx(f,{width:320})]}),play:async({canvasElement:e})=>{const u=s(e).getAllByRole("tablist");await a(u).toHaveLength(3);for(const n of u)await a(x(n).map(r=>r.textContent)).toEqual(["Авиабилеты","Туры","Отели","Выходные","Поезда"]),await a(n.scrollWidth).toBeGreaterThan(n.clientWidth),await a(Math.abs(n.scrollLeft-(n.scrollWidth-n.clientWidth))).toBeLessThanOrEqual(1),await a(n.getBoundingClientRect().right).toBeLessThanOrEqual(e.ownerDocument.documentElement.clientWidth+.5);const t=e.ownerDocument.documentElement;await a(t.scrollWidth).toBeLessThanOrEqual(t.clientWidth)}},p={name:"Клавиатура",decorators:[s4],parameters:{controls:{disable:!0}},play:async({canvasElement:e})=>{const u=x(e);await i.tab(),await a(u[4]).toHaveFocus(),await i.keyboard("{ArrowRight}"),await a(u[0]).toHaveFocus(),await a(u[0]).toHaveAttribute("aria-selected","true"),await i.keyboard("{End}"),await a(u[4]).toHaveFocus(),await i.keyboard("{ArrowLeft}{ArrowLeft}"),await a(u[2]).toHaveFocus(),await a(i4(e)).toEqual([!1,!1,!0,!1,!1]),await i.keyboard("{Home}"),await a(u[0]).toHaveFocus(),await a(u.filter(y=>y.tabIndex===0)).toHaveLength(1),await E(e,"Авиабилеты");const t=s(e).getByRole("tablist");await a(t.scrollLeft).toBeLessThanOrEqual(1);const[n,r]=[t.getBoundingClientRect(),u[0].getBoundingClientRect()];await a(r.left>=n.left-.5&&r.right<=n.right+.5).toBe(!0)}},w={name:"Кейсы · ЖД: поиск поездов",parameters:{controls:{disable:!0}},render:function(u){const[t,n]=o4.useState("train");return o.jsxs("div",{"data-case":"zhd",style:{position:"relative",width:393,maxWidth:"100%",height:260,overflow:"hidden",background:r4},children:[o.jsx("div",{"aria-hidden":"true",style:{position:"absolute",top:56,left:16,color:"var(--control-icon-inverse)",lineHeight:0},children:o.jsx(d4,{size:24})}),o.jsx("div",{style:{position:"absolute",top:110,left:0,right:0},children:o.jsx(v,{...u,value:t,onValueChange:n,"aria-label":"Что ищем"})}),o.jsx("div",{style:{position:"absolute",top:210,left:0,right:0,bottom:0,background:"var(--color-bg-page)",borderRadius:"var(--radius-xl) var(--radius-xl) 0 0"}})]})},play:async({canvasElement:e})=>{const u=s(e),t=u.getByRole("tablist",{name:"Что ищем"});await a(u.getByRole("tab",{name:"Поезда"})).toHaveAttribute("aria-selected","true"),await a(Math.abs(t.scrollLeft-(t.scrollWidth-t.clientWidth))).toBeLessThanOrEqual(1),await i.click(u.getByRole("tab",{name:"Туры"})),await a(u.getByRole("tab",{name:"Туры"})).toHaveAttribute("aria-selected","true"),await a(i4(e)).toEqual([!1,!0,!1,!1,!1]),await E(e,"Туры"),await a(t.scrollLeft).toBeLessThan(t.scrollWidth-t.clientWidth-1),await l4(e)}},h={name:"Кейсы · Старая главная: четыре продукта, Icons v1",parameters:{controls:{disable:!0}},render:function(u){const[t,n]=o4.useState("weekend");return o.jsx("div",{style:{width:393,maxWidth:"100%",background:"var(--color-bg-surface)"},children:o.jsx("div",{style:{height:185,padding:"110px 0 0",boxSizing:"border-box",background:"linear-gradient(180deg, var(--color-base-vertical-excursions-start), var(--color-base-vertical-excursions-end))"},children:o.jsx(v,{...u,iconSet:"v1",value:t,onValueChange:n,"aria-label":"Что ищем"})})})},play:async({canvasElement:e})=>{const u=s(e);await a(x(e).map(t=>t.textContent)).toEqual(["Авиабилеты","Туры","Отели","Выходные"]),await i.click(u.getByRole("tab",{name:"Туры"})),await a(u.getByRole("tab",{name:"Туры"})).toHaveAttribute("aria-selected","true")}},m4=["Playground","States","StatesV1","FiveProducts","Keyboard","CaseZhdSearch","CaseHome"];var A,F,D,R,H;l.parameters={...l.parameters,docs:{...(A=l.parameters)==null?void 0:A.docs,source:{originalSource:`{
  decorators: [onHeader],
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    // the default name is «Что ищем», not «Разделы» of the Tab bar on the same screen
    await expect(c.getByRole('tablist', {
      name: 'Что ищем'
    })).toBeInTheDocument();
    await expect(c.getByRole('tab', {
      name: 'Поезда'
    })).toHaveAttribute('aria-selected', 'true');
    await userEvent.click(c.getByRole('tab', {
      name: 'Отели'
    }));
    await expect(c.getByRole('tab', {
      name: 'Отели'
    })).toHaveAttribute('aria-selected', 'true');
    await expect(c.getByRole('tab', {
      name: 'Поезда'
    })).toHaveAttribute('aria-selected', 'false');
    await expect(args.onValueChange).toHaveBeenLastCalledWith('hotel');
    await settledOn(canvasElement, 'Отели'); // the tapped product comes to the centre of the row
    await backToTrain(canvasElement);
  }
}`,...(D=(F=l.parameters)==null?void 0:F.docs)==null?void 0:D.source},description:{story:"Тапни продукт: плитка заливается белым, значок вырезается из неё. Стрелки ← → переключают с клавиатуры.",...(H=(R=l.parameters)==null?void 0:R.docs)==null?void 0:H.description}}};var C,k,L,T,S;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Header width={460}>{<Story />}</Header>],
  render: () => <Matrix kinds={V2} iconSet="v2" />,
  play: async ({
    canvasElement
  }) => {
    const all = within(canvasElement).getAllByRole('button');
    await expect(all).toHaveLength(13);
    await expect(all.slice(0, 5).map(b => b.textContent)).toEqual(['Авиабилеты', 'Туры', 'Отели', 'Выходные', 'Поезда']);
    await expect(all.slice(5, 10).every(b => b.getAttribute('aria-pressed') === 'true')).toBe(true);
    await expect(all[12]).toBeDisabled();
  }
}`,...(L=(k=c.parameters)==null?void 0:k.docs)==null?void 0:L.source},description:{story:`Figma 1005:6901, Icons=v2 (1812:187 … 1812:263): Type × Selected?. Пять продуктов: Авиабилеты, Туры, Отели, Выходные
(Type=Excursions), Поезда. Ниже: нажатие без выбора и с выбором, недоступный.`,...(S=(T=c.parameters)==null?void 0:T.docs)==null?void 0:S.description}}};var j,W,q,O,V;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Все состояния · Icons v1',
  parameters: {
    controls: {
      disable: true
    }
  },
  decorators: [Story => <Header width={460}>{<Story />}</Header>],
  render: () => <Matrix kinds={V1} iconSet="v1" />,
  play: async ({
    canvasElement
  }) => {
    const all = within(canvasElement).getAllByRole('button');
    await expect(all).toHaveLength(13);
    await expect(all.slice(0, 5).map(b => b.textContent)).toEqual(['Авиабилеты', 'Туры', 'Отели', 'Выходные', 'Выходные']);
    const glyph = (b: HTMLElement) => b.querySelector('svg')?.getAttribute('data-glyph');
    await expect(all.slice(0, 5).map(glyph)).toEqual(['avia-v1', 'tour-v1', 'hotel-v1', 'weekend-v1', 'excursions-v1']);
    await expect(all.every(b => b.dataset.icons === 'v1')).toBe(true);
    await expect(all.slice(5, 10).every(b => b.getAttribute('aria-pressed') === 'true')).toBe(true);
    await expect(glyph(all[10])).toBe('train-v2'); // v1 has no Train: the v2 glyph
    await expect(all[12]).toBeDisabled();
  }
}`,...(q=(W=d.parameters)==null?void 0:W.docs)==null?void 0:q.source},description:{story:"Первый набор значков (Figma Icons=v1). В v1 нет «Поездов»: `train` рисует значок v2. Выходные и Экскурсии в Figma оба «Выходные».",...(V=(O=d.parameters)==null?void 0:O.docs)==null?void 0:V.description}}};var P,_,M,I,z;B.parameters={...B.parameters,docs:{...(P=B.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Пять продуктов · 393, 360, 320',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 16,
    justifyItems: 'stretch'
  }}>
      <Row width={393} />
      <Row width={360} />
      <Row width={320} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const rows = within(canvasElement).getAllByRole('tablist');
    await expect(rows).toHaveLength(3);
    for (const row of rows) {
      await expect(tabs(row).map(t => t.textContent)).toEqual(['Авиабилеты', 'Туры', 'Отели', 'Выходные', 'Поезда']);
      // the chosen product is brought into view: «Поезда» is last, so the row is scrolled to its end
      await expect(row.scrollWidth).toBeGreaterThan(row.clientWidth);
      await expect(Math.abs(row.scrollLeft - (row.scrollWidth - row.clientWidth))).toBeLessThanOrEqual(1);
      await expect(row.getBoundingClientRect().right).toBeLessThanOrEqual(canvasElement.ownerDocument.documentElement.clientWidth + 0.5);
    }
    // the page itself never scrolls sideways
    const doc = canvasElement.ownerDocument.documentElement;
    await expect(doc.scrollWidth).toBeLessThanOrEqual(doc.clientWidth);
  }
}`,...(M=(_=B.parameters)==null?void 0:_.docs)==null?void 0:M.source},description:{story:`Ряд из пяти продуктов на трёх ширинах. Как на всех экранах ЖД (Figma 704:76961): таб 86, отступ 12, ряд прокручивается,
выбранные «Поезда» в конце, «Авиабилеты» срезаны краем экрана — подсказка, что ряд листается.`,...(z=(I=B.parameters)==null?void 0:I.docs)==null?void 0:z.description}}};var G,K,Z,U,X;p.parameters={...p.parameters,docs:{...(G=p.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Клавиатура',
  decorators: [onHeader],
  parameters: {
    controls: {
      disable: true
    }
  },
  play: async ({
    canvasElement
  }) => {
    const t = tabs(canvasElement);
    await userEvent.tab();
    await expect(t[4]).toHaveFocus(); // в ряд входим на выбранном продукте («Поезда»)
    await userEvent.keyboard('{ArrowRight}');
    await expect(t[0]).toHaveFocus(); // по кругу
    await expect(t[0]).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{End}');
    await expect(t[4]).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}{ArrowLeft}');
    await expect(t[2]).toHaveFocus();
    await expect(selectedOf(canvasElement)).toEqual([false, false, true, false, false]);
    await userEvent.keyboard('{Home}');
    await expect(t[0]).toHaveFocus();
    await expect(t.filter(x => x.tabIndex === 0)).toHaveLength(1); // одна остановка Tab на весь ряд
    // быстрые нажатия не обрывают прокрутку: ряд доезжает до начала, «Авиабилеты» видны целиком
    await settledOn(canvasElement, 'Авиабилеты');
    const row = within(canvasElement).getByRole('tablist');
    await expect(row.scrollLeft).toBeLessThanOrEqual(1);
    const [r, a] = [row.getBoundingClientRect(), t[0].getBoundingClientRect()];
    await expect(a.left >= r.left - 0.5 && a.right <= r.right + 0.5).toBe(true);
  }
}`,...(Z=(K=p.parameters)==null?void 0:K.docs)==null?void 0:Z.source},description:{story:"Клавиатура: стрелки двигают выбор по кругу, Home и End прыгают к краям.",...(X=(U=p.parameters)==null?void 0:U.docs)==null?void 0:X.description}}};var $,J,Y,N,Q;w.parameters={...w.parameters,docs:{...($=w.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД: поиск поездов',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render(args) {
    const [v, setV] = useState('train');
    return <div data-case="zhd" style={{
      position: 'relative',
      width: 393,
      maxWidth: '100%',
      height: 260,
      overflow: 'hidden',
      background: ZHD_HEADER_BG
    }}>
        <div aria-hidden="true" style={{
        position: 'absolute',
        top: 44 + 12,
        left: 16,
        color: 'var(--control-icon-inverse)',
        lineHeight: 0
      }}>
          <CloseIcon size={24} />
        </div>
        <div style={{
        position: 'absolute',
        top: 110,
        left: 0,
        right: 0
      }}>
          <ProductTabs {...args} value={v} onValueChange={setV} aria-label="Что ищем" />
        </div>
        <div style={{
        position: 'absolute',
        top: 210,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'var(--color-bg-page)',
        borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0'
      }} />
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const row = c.getByRole('tablist', {
      name: 'Что ищем'
    });
    await expect(c.getByRole('tab', {
      name: 'Поезда'
    })).toHaveAttribute('aria-selected', 'true');
    await expect(Math.abs(row.scrollLeft - (row.scrollWidth - row.clientWidth))).toBeLessThanOrEqual(1);
    await userEvent.click(c.getByRole('tab', {
      name: 'Туры'
    }));
    await expect(c.getByRole('tab', {
      name: 'Туры'
    })).toHaveAttribute('aria-selected', 'true');
    await expect(selectedOf(canvasElement)).toEqual([false, true, false, false, false]);
    // «Туры» are brought to the centre: the row scrolls back towards the start
    await settledOn(canvasElement, 'Туры');
    await expect(row.scrollLeft).toBeLessThan(row.scrollWidth - row.clientWidth - 1);
    // the canvas ends as Figma 704:76910: Поезда chosen, the row at its end, no focus ring
    await backToTrain(canvasElement);
  }
}`,...(Y=(J=w.parameters)==null?void 0:J.docs)==null?void 0:Y.source},description:{story:`ЖД, «Поиск · пустая форма» (Figma 704:76910, ряд 704:76961 на y 110): пять продуктов, выбраны «Поезда». Шапка — градиент
экрана, сверху статус-бар 44 и тулбар 50 (крестик; логотип Mtravel в DS нет, здесь его нет), ниже белый лист с радиусом 24.
Тот же ряд на всех 16 экранах поиска ЖД.`,...(Q=(N=w.parameters)==null?void 0:N.docs)==null?void 0:Q.description}}};var u4,e4,t4,a4,n4;h.parameters={...h.parameters,docs:{...(u4=h.parameters)==null?void 0:u4.docs,source:{originalSource:`{
  name: 'Кейсы · Старая главная: четыре продукта, Icons v1',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render(args) {
    const [v, setV] = useState('weekend');
    return <div style={{
      width: 393,
      maxWidth: '100%',
      background: 'var(--color-bg-surface)'
    }}>
        <div style={{
        height: 185,
        padding: '110px 0 0',
        boxSizing: 'border-box',
        background: 'linear-gradient(180deg, var(--color-base-vertical-excursions-start), var(--color-base-vertical-excursions-end))'
      }}>
          <ProductTabs {...args} iconSet="v1" value={v} onValueChange={setV} aria-label="Что ищем" />
        </div>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(tabs(canvasElement).map(t => t.textContent)).toEqual(['Авиабилеты', 'Туры', 'Отели', 'Выходные']);
    await userEvent.click(c.getByRole('tab', {
      name: 'Туры'
    }));
    await expect(c.getByRole('tab', {
      name: 'Туры'
    })).toHaveAttribute('aria-selected', 'true');
  }
}`,...(t4=(e4=h.parameters)==null?void 0:e4.docs)==null?void 0:t4.source},description:{story:`Старая главная (Figma 4687:46211, «Products row» на y 110): четыре продукта со значками v1 — Авиабилеты, Туры, Отели,
Выходные, по 92.25 при отступах 12. Выбраны «Выходные»; тап по «Туры» в тесте меняет выбор.`,...(n4=(a4=h.parameters)==null?void 0:a4.docs)==null?void 0:n4.description}}};const E4=Object.freeze(Object.defineProperty({__proto__:null,CaseHome:h,CaseZhdSearch:w,FiveProducts:B,Keyboard:p,Playground:l,States:c,StatesV1:d,__namedExportsOrder:m4,default:w4},Symbol.toStringTag,{value:"Module"}));export{w as C,B as F,E4 as P,c as S,l as a,d as b,h as c};
