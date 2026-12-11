import{r as V,j as e}from"./iframe-YIJmw91d.js";import{P as v}from"./PassengerRow-DcQbarqT.js";import{C as i}from"./Caption-C2s5GTuV.js";import{C as B}from"./zhd-orders-CXSRyZqZ.js";const t=V.forwardRef(function({document:s="id",trailing:N="chevron",...E},I){return e.jsx(v,{ref:I,state:"filled",category:"adult",document:s,trailing:N,...E})});t.__docgenInfo={description:`Document card (Figma document_card 2097:2901, page «Cards»): the data line of a passenger with a document, on its own. Trailing is a
chevron (opens the data) or dots (the menu of the close circle). It is the filled row of PassengerRow: the same tile, text, paddings,
tokens and press, so the two components share one implementation.
Texts are edited in the layers: name, birth date, document · number. A long document line wraps and the card grows.`,methods:[],displayName:"DocumentCard",props:{document:{required:!1,tsType:{name:"Exclude",elements:[{name:"intersection['document']",raw:"PassengerRowProps['document']"},{name:"union",raw:"'none' | undefined",elements:[{name:"literal",value:"'none'"},{name:"undefined"}]}],raw:"Exclude<PassengerRowProps['document'], 'none' | undefined>"},description:"Figma Document: ID-паспорт (`id`), Заграничный паспорт (`foreign`), Свидетельство о рождении (`certificate`). Default `id`.",defaultValue:{value:"'id'",computed:!1}},trailing:{required:!1,tsType:{name:"union",raw:"'chevron' | 'dots'",elements:[{name:"literal",value:"'chevron'"},{name:"literal",value:"'dots'"}]},description:"Figma Trailing. Default `chevron`.",defaultValue:{value:"'chevron'",computed:!1}}}};const{expect:T,fn:u,userEvent:w,within:y}=__STORYBOOK_MODULE_TEST__,O={title:"Components/ЖД/DocumentCard",tags:["status:new"],component:t,parameters:{layout:"fullscreen",design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-2901"}},args:{name:"IVANOV IVAN",birthDate:"15 мар 1990",document:"id",documentNumber:"ID0000001",trailing:"chevron",onPress:u(),onTrailingPress:u()},argTypes:{document:{control:"inline-radio",options:["id","foreign","certificate"]},trailing:{control:"inline-radio",options:["chevron","dots"]},name:{control:"text"},birthDate:{control:"text"},documentNumber:{control:"text"},onPress:{control:!1},onTrailingPress:{control:!1}}},c=({children:n})=>e.jsx("div",{style:{width:393,maxWidth:"100%",boxSizing:"border-box",padding:16,background:"var(--color-bg-surface)",display:"grid",gap:12},children:n}),a={render:n=>e.jsx(c,{children:e.jsx(t,{...n})})},r={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>e.jsxs(c,{children:[e.jsx(i,{children:"ID-паспорт: Chevron, Dots"}),e.jsx(t,{name:"IVANOV IVAN",birthDate:"15 мар 1990",document:"id",documentNumber:"ID0000001",onPress:u(),onTrailingPress:u()}),e.jsx(t,{name:"IVANOV IVAN",birthDate:"15 мар 1990",document:"id",documentNumber:"ID0000001",trailing:"dots",onPress:u(),onTrailingPress:u()}),e.jsx(i,{children:"Заграничный паспорт: Chevron"}),e.jsx(t,{name:"IVANOVA ANNA",birthDate:"2 авг 1992",document:"foreign",documentNumber:"AN0000002",onPress:u()}),e.jsx(i,{children:"Свидетельство о рождении: Dots"}),e.jsx(t,{name:"IVANOV PETR",birthDate:"3 апр 2018",document:"certificate",documentNumber:"II‑КБ №000001",trailing:"dots",onPress:u(),onTrailingPress:u()})]})},o={name:"Кейсы · Авиа — Близкий круг, карточки документов",parameters:{controls:{disable:!0}},render:()=>e.jsx(c,{children:B.map(n=>e.jsx(t,{name:n.name,birthDate:n.birthDate,document:n.document==="foreign"?"foreign":n.document,documentNumber:n.documentNumber,trailing:"dots",onPress:u(),onTrailingPress:u()},n.id))}),play:async({canvasElement:n})=>{const s=y(n);await w.click(s.getByRole("button",{name:"Ещё: IVANOV PETR"})),await T(s.getByRole("button",{name:"Ещё: IVANOV PETR"})).toBeInTheDocument()}},S=["Playground","States","CaseCloseCircle"];var d,m,l;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: args => <Screen>
      <DocumentCard {...args} />
    </Screen>
}`,...(l=(m=a.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var p,g,D,f,h;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen>
      <Caption>ID-паспорт: Chevron, Dots</Caption>
      <DocumentCard name="IVANOV IVAN" birthDate="15 мар 1990" document="id" documentNumber="ID0000001" onPress={fn()} onTrailingPress={fn()} />
      <DocumentCard name="IVANOV IVAN" birthDate="15 мар 1990" document="id" documentNumber="ID0000001" trailing="dots" onPress={fn()} onTrailingPress={fn()} />
      <Caption>Заграничный паспорт: Chevron</Caption>
      <DocumentCard name="IVANOVA ANNA" birthDate="2 авг 1992" document="foreign" documentNumber="AN0000002" onPress={fn()} />
      <Caption>Свидетельство о рождении: Dots</Caption>
      <DocumentCard name="IVANOV PETR" birthDate="3 апр 2018" document="certificate" documentNumber="II‑КБ №000001" trailing="dots" onPress={fn()} onTrailingPress={fn()} />
    </Screen>
}`,...(D=(g=r.parameters)==null?void 0:g.docs)==null?void 0:D.source},description:{story:"The Figma set 2097:2901: Document × Trailing (Chevron | Dots).",...(h=(f=r.parameters)==null?void 0:f.docs)==null?void 0:h.description}}};var C,b,A,P,x;o.parameters={...o.parameters,docs:{...(C=o.parameters)==null?void 0:C.docs,source:{originalSource:`{
  name: 'Кейсы · Авиа — Близкий круг, карточки документов',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen>
      {CLOSE_CIRCLE.map(p => <DocumentCard key={p.id} name={p.name} birthDate={p.birthDate} document={p.document === 'foreign' ? 'foreign' : p.document} documentNumber={p.documentNumber} trailing="dots" onPress={fn()} onTrailingPress={fn()} />)}
    </Screen>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Ещё: IVANOV PETR'
    }));
    await expect(canvas.getByRole('button', {
      name: 'Ещё: IVANOV PETR'
    })).toBeInTheDocument();
  }
}`,...(A=(b=o.parameters)==null?void 0:b.docs)==null?void 0:A.source},description:{story:"Авиа, «Близкий круг»: карточки с тремя точками, меню «Редактировать» и «Удалить» открывает кнопка справа (вымышленные данные).",...(x=(P=o.parameters)==null?void 0:P.docs)==null?void 0:x.description}}};const k=Object.freeze(Object.defineProperty({__proto__:null,CaseCloseCircle:o,Playground:a,States:r,__namedExportsOrder:S,default:O},Symbol.toStringTag,{value:"Module"}));export{o as C,k as D,a as P,r as S};
