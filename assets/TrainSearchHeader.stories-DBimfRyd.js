import{r as B,j as e}from"./iframe-YIJmw91d.js";import{C as S}from"./Caption-C2s5GTuV.js";import{F as re}from"./figma-BZstJmpc.js";import{Z as oe}from"./zhd-search-BSuTvVeo.js";import{H as p,a as t,b as ie}from"./zhd-classes-C0ykCtvn.js";import{c as le}from"./cx-2dOUpm6k.js";import{a as ce,f as de,p as me}from"./date-DV2FWRgl.js";import{A as pe,a as D,b as ge}from"./Appbar-2Cy9yw1r.js";import{A as he,C as Be}from"./arrows-DXedNShu.js";import{M as Ae}from"./mtravel-mark-DacIUcNu.js";import{T as be}from"./TrainClassTile-BsudmkM-.js";const ye="_root_tcxc7_6",Se="_classes_tcxc7_27",fe="_navButton_tcxc7_54",Ee="_summary_tcxc7_62",d={root:ye,classes:Se,navButton:fe,summary:Ee};function xe(a,u,n){return`${u!==void 0?ce(a,u):de(a)} · ${n} ${me(n,["пассажир","пассажира","пассажиров"])}`}const r=B.forwardRef(function({route:u,from:n,to:f,passengers:K,background:E="gradient",classes:g,selectedClasses:A=[],onSelectedClassesChange:b,onBack:J,onSort:Q,onOpenSearch:X,className:ee,...ue},ae){const x=E==="white",v=g?40:36,C=xe(n,f,K),w=new Set(A),se=s=>{const ne=w.has(s)?A.filter(te=>te!==s):[...A,s];b==null||b(ne)};return e.jsxs("div",{ref:ae,...ue,className:le(d.root,ee),"data-background":E,"data-classes":g?"on":"off",children:[e.jsx(pe,{variant:"filter-search",surface:x?"solid":"cover",left:e.jsx(D,{className:d.navButton,size:v,icon:e.jsx(Be,{direction:"left",size:24}),label:"Назад",onClick:J}),center:e.jsx("div",{className:d.summary,children:e.jsx(ge,{icon:e.jsx(Ae,{size:24}),title:u,subtitle:C,onClick:X,"aria-label":`${u}, ${C}. Изменить поиск`})}),right:e.jsx(D,{className:d.navButton,size:v,icon:e.jsx(he,{size:24}),label:"Сортировка",onClick:Q})}),g?e.jsx("div",{className:d.classes,role:"group","aria-label":"Классы вагонов",children:g.map(s=>e.jsx(be,{"data-class-id":s.id,mode:"toggle",tone:x?"white":"gradient",title:s.title,seats:s.seats,soldOut:s.soldOut,selected:!s.soldOut&&w.has(s.id),onSelectedChange:()=>se(s.id)},s.id))}):null]})});r.__docgenInfo={description:"TrainSearchHeader (Figma «Шапка · результаты» 2097:2770, Классы × Фон): the search header of the train results. The DS Appbar\n(`filter-search`) with «Назад», the search pill «Бишкек — Балыкчы» with the date and passengers, and «Сортировка» (⇅). Under the bar,\nwith `classes`, a row of TrainClassTile toggles (docs 05 iteration 2). Фон Градиент sits on the Appbar cover, Белый on the solid bar.\n`ref` and the rest go to the root `<div>` (the Appbar inside is the only `<header>` banner).",methods:[],displayName:"TrainSearchHeader",props:{route:{required:!0,tsType:{name:"string"},description:"Route of the search: «Бишкек — Балыкчы»."},from:{required:!0,tsType:{name:"union",raw:"Date | string | number",elements:[{name:"Date"},{name:"string"},{name:"number"}]},description:"Start date. The subtitle shows it as «20 июн» (no weekday)."},to:{required:!1,tsType:{name:"union",raw:"Date | string | number",elements:[{name:"Date"},{name:"string"},{name:"number"}]},description:"End date: a period or a round trip. The subtitle shows the range «20 — 25 июн»."},passengers:{required:!0,tsType:{name:"number"},description:"Number of passengers: «2 пассажира»."},background:{required:!1,tsType:{name:"union",raw:"'gradient' | 'white'",elements:[{name:"literal",value:"'gradient'"},{name:"literal",value:"'white'"}]},description:"Figma Фон. Default `gradient`.",defaultValue:{value:"'gradient'",computed:!1}},classes:{required:!1,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
  id: string;
  /** «Стандарт», «Люкс», «VIP», «VIP-купе». */
  title: string;
  /** «214 мест», «37 мест», «2 купе». Sold out shows «Мест нет» when nothing is given. */
  seats?: ReactNode;
  soldOut?: boolean;
}`,signature:{properties:[{key:"id",value:{name:"string",required:!0}},{key:"title",value:{name:"string",required:!0},description:"«Стандарт», «Люкс», «VIP», «VIP-купе»."},{key:"seats",value:{name:"ReactNode",required:!1},description:"«214 мест», «37 мест», «2 купе». Sold out shows «Мест нет» when nothing is given."},{key:"soldOut",value:{name:"boolean",required:!1}}]}}],raw:"TrainSearchHeaderClass[]"},description:`Figma Классы=Вкл: the row of class tiles under the bar (docs 05, iteration 2). Leave it out for Классы=Выкл (iteration 1,
no tiles). An empty array draws an empty row.`},selectedClasses:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"The ids of the chosen classes. The tiles are toggles (several can be chosen, docs 05); none chosen means every class is listed.",defaultValue:{value:"[]",computed:!1}},onSelectedClassesChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(ids: string[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"string"}],raw:"string[]"},name:"ids"}],return:{name:"void"}}},description:"Called with the new list of chosen ids when a tile is pressed."},onBack:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"The «Назад» button."},onSort:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"The ⇅ button: opens «Сортировка»."},onOpenSearch:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"A tap on the search pill: opens «Изменить поиск»."}}};const{expect:m,fn:y,userEvent:F,within:Z}=__STORYBOOK_MODULE_TEST__,ve={title:"Components/ЖД/TrainSearchHeader",tags:["status:new"],component:r,parameters:{layout:"fullscreen",design:{type:"figma",url:re("2097-2770")}},args:{route:t.route,from:t.from,to:t.to,passengers:t.passengers,background:"gradient",classes:p,selectedClasses:[],onBack:y(),onSort:y(),onOpenSearch:y()},argTypes:{route:{control:"text"},from:{control:"date"},to:{control:"date"},passengers:{control:"number"},background:{control:"inline-radio",options:["gradient","white"]},classes:{control:!1},selectedClasses:{control:!1},onSelectedClassesChange:{control:!1},onBack:{control:!1},onSort:{control:!1},onOpenSearch:{control:!1}}},o={render:a=>{const[u,n]=B.useState(a.selectedClasses??[]);return e.jsx(r,{...a,selectedClasses:u,onSelectedClassesChange:n,style:{maxWidth:393}})}},h={width:"100%",maxWidth:393,boxSizing:"border-box",background:"var(--color-bg-surface)"},i={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>{const a=[{label:"Градиент · Классы выкл",background:"gradient",classes:void 0},{label:"Градиент · Классы вкл",background:"gradient",classes:p},{label:"Белый · Классы выкл",background:"white",classes:void 0},{label:"Белый · Классы вкл",background:"white",classes:p}];return e.jsx("div",{style:{display:"grid",gap:16,gridTemplateColumns:"minmax(0, 393px)"},children:a.map(u=>e.jsxs("div",{style:{display:"grid",gap:4},children:[e.jsx(S,{children:u.label}),e.jsx("div",{style:h,children:e.jsx(r,{...t,background:u.background,classes:u.classes})})]},u.label))})}},l={name:"Кейсы · ЖД — Результаты поиска",parameters:{controls:{disable:!0}},render:()=>{const[a,u]=B.useState([]);return e.jsxs("div",{style:{display:"grid",gap:16,width:"100%",maxWidth:393},children:[e.jsx(S,{children:"Итерация 1 · Классы выкл"}),e.jsx("div",{style:h,children:e.jsx(r,{...ie,background:"gradient",onBack:()=>{},onSort:()=>{},onOpenSearch:()=>{}})}),e.jsx(S,{children:"Итерация 2 · курортный поезд, классы вкл"}),e.jsx("div",{style:h,children:e.jsx(r,{...t,background:"gradient",classes:p,selectedClasses:a,onSelectedClassesChange:u,onBack:()=>{},onSort:()=>{},onOpenSearch:()=>{}})})]})},play:async({canvasElement:a})=>{const u=Z(a),n=u.getByRole("button",{name:/Люкс/});await F.click(n),await m(n).toHaveAttribute("aria-pressed","true"),await F.click(n),await m(n).toHaveAttribute("aria-pressed","false"),await m(u.getByRole("button",{name:/VIP-купе/})).toBeDisabled()}},c={name:"Кейсы · ЖД — Изменить поиск",parameters:{controls:{disable:!0},design:{type:"figma",url:oe("2382-9912")}},render:()=>{const[a,u]=B.useState([]);return e.jsx("div",{style:h,children:e.jsx(r,{...t,background:"gradient",classes:p,selectedClasses:a,onSelectedClassesChange:u,onBack:()=>{},onSort:()=>{},onOpenSearch:()=>{}})})},play:async({canvasElement:a})=>{const u=Z(a);await m(u.getByRole("button",{name:/Изменить поиск/})).toHaveTextContent("2 пассажира"),await m(u.getByRole("button",{name:/VIP-купе/})).toBeDisabled()}},Ce=["Playground","Variants","CaseResults","CaseChangeSearch"];var k,T,_,H,R;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: (args: TrainSearchHeaderProps) => {
    const [ids, setIds] = useState<string[]>(args.selectedClasses ?? []);
    return <TrainSearchHeader {...args} selectedClasses={ids} onSelectedClassesChange={setIds} style={{
      maxWidth: 393
    }} />;
  }
}`,...(_=(T=o.parameters)==null?void 0:T.docs)==null?void 0:_.source},description:{story:"Шапка с плитками классов (Классы=Вкл). Плитки переключаются, распроданный VIP-купе не нажимается.",...(R=(H=o.parameters)==null?void 0:H.docs)==null?void 0:R.description}}};var j,I,O,q,P;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const cases = [{
      label: 'Градиент · Классы выкл',
      background: 'gradient' as const,
      classes: undefined
    }, {
      label: 'Градиент · Классы вкл',
      background: 'gradient' as const,
      classes: HEADER_CLASSES
    }, {
      label: 'Белый · Классы выкл',
      background: 'white' as const,
      classes: undefined
    }, {
      label: 'Белый · Классы вкл',
      background: 'white' as const,
      classes: HEADER_CLASSES
    }];
    return <div style={{
      display: 'grid',
      gap: 16,
      gridTemplateColumns: 'minmax(0, 393px)'
    }}>
        {cases.map(c => <div key={c.label} style={{
        display: 'grid',
        gap: 4
      }}>
            <Caption>{c.label}</Caption>
            <div style={frame}>
              <TrainSearchHeader {...HEADER_SEARCH} background={c.background} classes={c.classes} />
            </div>
          </div>)}
      </div>;
  }
}`,...(O=(I=i.parameters)==null?void 0:I.docs)==null?void 0:O.source},description:{story:"Figma 2097:2770: Классы Выкл | Вкл × Фон Градиент | Белый, на одной ширине 393.",...(P=(q=i.parameters)==null?void 0:q.docs)==null?void 0:P.description}}};var V,N,z,M,L;l.parameters={...l.parameters,docs:{...(V=l.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Результаты поиска',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const [ids, setIds] = useState<string[]>([]);
    return <div style={{
      display: 'grid',
      gap: 16,
      width: '100%',
      maxWidth: 393
    }}>
        <Caption>Итерация 1 · Классы выкл</Caption>
        <div style={frame}>
          <TrainSearchHeader {...HEADER_SEARCH_ONE_DAY} background="gradient" onBack={() => {}} onSort={() => {}} onOpenSearch={() => {}} />
        </div>
        <Caption>Итерация 2 · курортный поезд, классы вкл</Caption>
        <div style={frame}>
          <TrainSearchHeader {...HEADER_SEARCH} background="gradient" classes={HEADER_CLASSES} selectedClasses={ids} onSelectedClassesChange={setIds} onBack={() => {}} onSort={() => {}} onOpenSearch={() => {}} />
        </div>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const lux = c.getByRole('button', {
      name: /Люкс/
    });
    await userEvent.click(lux);
    await expect(lux).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(lux);
    await expect(lux).toHaveAttribute('aria-pressed', 'false');
    await expect(c.getByRole('button', {
      name: /VIP-купе/
    })).toBeDisabled();
  }
}`,...(z=(N=l.parameters)==null?void 0:N.docs)==null?void 0:z.source},description:{story:`«Результаты поиска» (docs 05). Итерация 1: Классы=Выкл, без плиток. Итерация 2: курортный поезд, плитки классов как фильтр
(мультивыбор, пустой выбор = все классы). Тап по плитке выбирает класс, список карточек дальше не в этом кейсе.`,...(L=(M=l.parameters)==null?void 0:M.docs)==null?void 0:L.description}}};var W,$,G,U,Y;c.parameters={...c.parameters,docs:{...(W=c.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Изменить поиск',
  parameters: {
    controls: {
      disable: true
    },
    design: {
      type: 'figma',
      url: ZHD_FIGMA('2382-9912')
    }
  },
  render: () => {
    const [ids, setIds] = useState<string[]>([]);
    return <div style={frame}>
        <TrainSearchHeader {...HEADER_SEARCH} background="gradient" classes={HEADER_CLASSES} selectedClasses={ids} onSelectedClassesChange={setIds} onBack={() => {}} onSort={() => {}} onOpenSearch={() => {}} />
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole('button', {
      name: /Изменить поиск/
    })).toHaveTextContent('2 пассажира');
    await expect(c.getByRole('button', {
      name: /VIP-купе/
    })).toBeDisabled();
  }
}`,...(G=($=c.parameters)==null?void 0:$.docs)==null?void 0:G.source},description:{story:`«Изменить поиск» (Figma 2382:9912, Классы=Вкл, Градиент): шапка на экране изменения поиска. Период 20 — 25 июн,
2 пассажира, VIP-купе распродан.`,...(Y=(U=c.parameters)==null?void 0:U.docs)==null?void 0:Y.description}}};const qe=Object.freeze(Object.defineProperty({__proto__:null,CaseChangeSearch:c,CaseResults:l,Playground:o,Variants:i,__namedExportsOrder:Ce,default:ve},Symbol.toStringTag,{value:"Module"}));export{l as C,o as P,qe as S,i as V,c as a};
