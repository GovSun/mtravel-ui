import{r as b,j as e}from"./iframe-BiVDFZre.js";import{P as v}from"./PassengerRow-BXF3VEkD.js";import{C as i}from"./Caption-DMdU8AJe.js";import{C as B}from"./zhd-orders-CHcAiefl.js";const r=b.forwardRef(function({document:s="id",trailing:E="chevron",...I},V){return e.jsx(v,{ref:V,state:"filled",category:"adult",document:s,trailing:E,...I})});r.__docgenInfo={description:`Document card (Figma document_card 2097:2901, page «Cards»): the data line of a passenger with a document, on its own. Trailing is a
chevron (opens the data) or dots (the menu of the close circle). It is the filled row of PassengerRow: the same tile, text, paddings,
tokens and press, so the two components share one implementation.
Texts are edited in the layers: name, document · number (no birth date since 23 дек 2026). A long document line wraps and the card grows.`,methods:[],displayName:"DocumentCard",props:{document:{required:!1,tsType:{name:"Exclude",elements:[{name:"intersection['document']",raw:"PassengerRowProps['document']"},{name:"union",raw:"'none' | undefined",elements:[{name:"literal",value:"'none'"},{name:"undefined"}]}],raw:"Exclude<PassengerRowProps['document'], 'none' | undefined>"},description:"Figma Document: ID-паспорт (`id`), Заграничный паспорт (`foreign`), Свидетельство о рождении (`certificate`). Default `id`.",defaultValue:{value:"'id'",computed:!1}},trailing:{required:!1,tsType:{name:"union",raw:"'chevron' | 'dots'",elements:[{name:"literal",value:"'chevron'"},{name:"literal",value:"'dots'"}]},description:"Figma Trailing. Default `chevron`.",defaultValue:{value:"'chevron'",computed:!1}}}};const{expect:T,fn:u,userEvent:w,within:y}=__STORYBOOK_MODULE_TEST__,O={title:"Components/ЖД/DocumentCard",tags:["status:new"],component:r,parameters:{layout:"fullscreen",design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-2901"}},args:{name:"IVANOV IVAN",document:"id",documentNumber:"ID0000001",trailing:"chevron",onPress:u(),onTrailingPress:u()},argTypes:{document:{control:"inline-radio",options:["id","foreign","certificate"]},trailing:{control:"inline-radio",options:["chevron","dots"]},name:{control:"text"},documentNumber:{control:"text"},onPress:{control:!1},onTrailingPress:{control:!1}}},c=({children:n})=>e.jsx("div",{style:{width:393,maxWidth:"100%",boxSizing:"border-box",padding:16,background:"var(--color-bg-surface)",display:"grid",gap:12},children:n}),a={render:n=>e.jsx(c,{children:e.jsx(r,{...n})})},o={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>e.jsxs(c,{children:[e.jsx(i,{children:"ID-паспорт: Chevron, Dots"}),e.jsx(r,{name:"IVANOV IVAN",document:"id",documentNumber:"ID0000001",onPress:u(),onTrailingPress:u()}),e.jsx(r,{name:"IVANOV IVAN",document:"id",documentNumber:"ID0000001",trailing:"dots",onPress:u(),onTrailingPress:u()}),e.jsx(i,{children:"Заграничный паспорт: Chevron"}),e.jsx(r,{name:"IVANOVA ANNA",document:"foreign",documentNumber:"AN0000002",onPress:u()}),e.jsx(i,{children:"Свидетельство о рождении: Dots"}),e.jsx(r,{name:"IVANOV PETR",document:"certificate",documentNumber:"II‑КБ №000001",trailing:"dots",onPress:u(),onTrailingPress:u()})]})},t={name:"Кейсы · Авиа — Близкий круг, карточки документов",parameters:{controls:{disable:!0}},render:()=>e.jsx(c,{children:B.map(n=>e.jsx(r,{name:n.name,document:n.document==="foreign"?"foreign":n.document,documentNumber:n.documentNumber,trailing:"dots",onPress:u(),onTrailingPress:u()},n.id))}),play:async({canvasElement:n})=>{const s=y(n);await w.click(s.getByRole("button",{name:"Ещё: IVANOV PETR"})),await T(s.getByRole("button",{name:"Ещё: IVANOV PETR"})).toBeInTheDocument()}},S=["Playground","States","CaseCloseCircle"];var d,m,l;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: args => <Screen>
      <DocumentCard {...args} />
    </Screen>
}`,...(l=(m=a.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var p,g,f,C,A;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen>
      <Caption>ID-паспорт: Chevron, Dots</Caption>
      <DocumentCard name="IVANOV IVAN" document="id" documentNumber="ID0000001" onPress={fn()} onTrailingPress={fn()} />
      <DocumentCard name="IVANOV IVAN" document="id" documentNumber="ID0000001" trailing="dots" onPress={fn()} onTrailingPress={fn()} />
      <Caption>Заграничный паспорт: Chevron</Caption>
      <DocumentCard name="IVANOVA ANNA" document="foreign" documentNumber="AN0000002" onPress={fn()} />
      <Caption>Свидетельство о рождении: Dots</Caption>
      <DocumentCard name="IVANOV PETR" document="certificate" documentNumber="II‑КБ №000001" trailing="dots" onPress={fn()} onTrailingPress={fn()} />
    </Screen>
}`,...(f=(g=o.parameters)==null?void 0:g.docs)==null?void 0:f.source},description:{story:"The Figma set 2097:2901: Document × Trailing (Chevron | Dots).",...(A=(C=o.parameters)==null?void 0:C.docs)==null?void 0:A.description}}};var D,h,P,N,x;t.parameters={...t.parameters,docs:{...(D=t.parameters)==null?void 0:D.docs,source:{originalSource:`{
  name: 'Кейсы · Авиа — Близкий круг, карточки документов',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen>
      {CLOSE_CIRCLE.map(p => <DocumentCard key={p.id} name={p.name} document={p.document === 'foreign' ? 'foreign' : p.document} documentNumber={p.documentNumber} trailing="dots" onPress={fn()} onTrailingPress={fn()} />)}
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
}`,...(P=(h=t.parameters)==null?void 0:h.docs)==null?void 0:P.source},description:{story:"Авиа, «Близкий круг»: карточки с тремя точками, меню «Редактировать» и «Удалить» открывает кнопка справа (вымышленные данные).",...(x=(N=t.parameters)==null?void 0:N.docs)==null?void 0:x.description}}};const k=Object.freeze(Object.defineProperty({__proto__:null,CaseCloseCircle:t,Playground:a,States:o,__namedExportsOrder:S,default:O},Symbol.toStringTag,{value:"Module"}));export{t as C,k as D,a as P,o as S};
