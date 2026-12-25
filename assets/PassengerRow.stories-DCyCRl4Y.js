import{r as L,j as u}from"./iframe-BiVDFZre.js";import{P as s}from"./PassengerRow-BXF3VEkD.js";import{C as d}from"./Caption-DMdU8AJe.js";import{C as A,P as H,a as z}from"./zhd-orders-CHcAiefl.js";import{S as O}from"./SectionTitle-UudQJ9Ex.js";const{expect:o,fn:t,userEvent:p,waitFor:y,within:k}=__STORYBOOK_MODULE_TEST__,G={title:"Components/ЖД/PassengerRow",tags:["status:new"],component:s,parameters:{layout:"fullscreen",design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-1982"}},args:{state:"filled",category:"adult",gender:"male",document:"id",name:"IVANOV IVAN",documentNumber:"ID0000001",onPress:t(),onTrailingPress:t(),onFill:t()},argTypes:{state:{control:"select",options:["empty","filled","circle","selected","error"]},category:{control:"inline-radio",options:["adult","child","infant"]},gender:{control:"inline-radio",options:["male","female"]},document:{control:"select",options:["none","id","foreign","certificate"]},trailing:{control:"inline-radio",options:[void 0,"pencil","dots","chevron","none"]},name:{control:"text"},documentNumber:{control:"text"},title:{control:"text"},subtitle:{control:"text"},fillLabel:{control:"text"},onPress:{control:!1},onTrailingPress:{control:!1},onFill:{control:!1},forcePressed:{control:!1}}},b=({children:e})=>u.jsx("div",{style:{width:393,maxWidth:"100%",boxSizing:"border-box",padding:16,background:"var(--color-bg-surface)",display:"grid",gap:12},children:e}),m={render:e=>u.jsx(b,{children:u.jsx(s,{...e})})},q=[{c:"adult",label:"Взрослый",docs:["id","foreign"],name:"IVANOV IVAN",numbers:{id:"ID0000001",foreign:"AN0000001"}},{c:"child",label:"Ребёнок",docs:["certificate","foreign"],name:"IVANOV PETR",numbers:{certificate:"II‑КБ №000001",foreign:"AC0000003"}},{c:"infant",label:"Младенец",docs:["certificate","foreign"],name:"IVANOVA MARIA",numbers:{certificate:"II‑КБ №000002",foreign:"AC0000004"}}],c={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:12,width:393,maxWidth:"100%",boxSizing:"border-box",padding:16,background:"var(--color-bg-surface)"},children:[q.map(e=>u.jsxs("div",{style:{display:"grid",gap:8},children:[u.jsxs(d,{children:[e.label,": Не заполнен, Ошибка"]}),u.jsx(s,{state:"empty",category:e.c,onFill:t()}),u.jsx(s,{state:"error",category:e.c,onFill:t()}),e.docs.map(n=>u.jsxs("div",{style:{display:"grid",gap:8},children:[u.jsx(d,{children:`${e.label} · ${n}: Заполнен, Близкий круг, Выбран`}),u.jsx(s,{state:"filled",category:e.c,document:n,name:e.name,documentNumber:e.numbers[n],onPress:t(),onTrailingPress:t()}),u.jsx(s,{state:"circle",category:e.c,document:n,name:e.name,documentNumber:e.numbers[n],onPress:t(),onTrailingPress:t()}),u.jsx(s,{state:"selected",category:e.c,document:n,name:e.name,documentNumber:e.numbers[n],onPress:t(),onTrailingPress:t()})]},n))]},e.c)),u.jsx(d,{children:"Пол=Женский · Заполнен"}),u.jsx(s,{state:"filled",gender:"female",name:"IVANOVA ANNA",documentNumber:"ID0000002",onPress:t()}),u.jsx(d,{children:"Trailing=Chevron (document_card 2097:2901)"}),u.jsx(s,{state:"filled",trailing:"chevron",name:"IVANOV IVAN",documentNumber:"ID0000001",onPress:t()}),u.jsx(d,{children:"Нажата"}),u.jsx(s,{state:"filled",name:"IVANOV IVAN",documentNumber:"ID0000001",onPress:t(),forcePressed:!0}),u.jsx(s,{state:"empty",onFill:t(),forcePressed:!0})]})},i={name:"Кейсы · Авиа — Пассажиры",parameters:{controls:{disable:!0}},render:()=>{const[e,n]=L.useState(!1);return u.jsxs(b,{children:[u.jsx(O,{size:18,children:"Пассажиры"}),H.map(r=>u.jsx(s,{state:"filled",category:r.category,gender:r.gender,document:r.document,name:r.name,documentNumber:r.documentNumber,onPress:t(),onTrailingPress:t()},r.id)),z.slice(1).map(r=>u.jsx(s,{state:e?"error":"empty",category:r.category,title:r.title,onFill:t()},r.id)),u.jsx("button",{type:"button",onClick:()=>n(!0),style:{height:44},children:"Продолжить"})]})},play:async({canvasElement:e})=>{const n=k(e);await o(n.getAllByRole("button",{name:/Заполнить/})).toHaveLength(2),await p.click(n.getByRole("button",{name:"Продолжить"})),await y(()=>o(e.querySelectorAll('[data-state="error"]')).toHaveLength(2)),await o(n.getAllByText("Заполните данные")).toHaveLength(2)}},l={name:"Кейсы · Авиа — Близкий круг",parameters:{controls:{disable:!0}},render:()=>{const[e,n]=L.useState([]),r=a=>n(g=>g.includes(a)?g.filter(_=>_!==a):[...g,a]);return u.jsxs(b,{children:[u.jsx(O,{size:18,children:"Близкий круг"}),A.map(a=>u.jsx(s,{state:e.includes(a.id)?"selected":"circle",category:a.category,gender:a.gender,document:a.document,name:a.name,documentNumber:a.documentNumber,onPress:()=>r(a.id),onTrailingPress:t()},a.id))]})},play:async({canvasElement:e})=>{const n=k(e),r=n.getAllByRole("button",{pressed:!1});await o(r).toHaveLength(A.length),await p.click(r[0]),await y(()=>o(n.getAllByRole("button",{pressed:!0})).toHaveLength(1)),await o(e.querySelector('[data-state="selected"]')).toHaveTextContent("IVANOV IVAN"),await p.click(n.getAllByRole("button",{pressed:!0})[0]),await y(()=>o(n.queryAllByRole("button",{pressed:!0})).toHaveLength(0))}},M=["Playground","States","CasePassengers","CaseCloseCircle"];var x,E,f;m.parameters={...m.parameters,docs:{...(x=m.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: args => <Screen>
      <PassengerRow {...args} />
    </Screen>
}`,...(f=(E=m.parameters)==null?void 0:E.docs)==null?void 0:f.source}}};var B,P,h,C,v;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 12,
    width: 393,
    maxWidth: '100%',
    boxSizing: 'border-box',
    padding: 16,
    background: 'var(--color-bg-surface)'
  }}>
      {CATEGORIES.map(g => <div key={g.c} style={{
      display: 'grid',
      gap: 8
    }}>
          <Caption>{g.label}: Не заполнен, Ошибка</Caption>
          <PassengerRow state="empty" category={g.c} onFill={fn()} />
          <PassengerRow state="error" category={g.c} onFill={fn()} />
          {g.docs.map(d => <div key={d} style={{
        display: 'grid',
        gap: 8
      }}>
              <Caption>{\`\${g.label} · \${d}: Заполнен, Близкий круг, Выбран\`}</Caption>
              <PassengerRow state="filled" category={g.c} document={d} name={g.name} documentNumber={g.numbers[d]} onPress={fn()} onTrailingPress={fn()} />
              <PassengerRow state="circle" category={g.c} document={d} name={g.name} documentNumber={g.numbers[d]} onPress={fn()} onTrailingPress={fn()} />
              <PassengerRow state="selected" category={g.c} document={d} name={g.name} documentNumber={g.numbers[d]} onPress={fn()} onTrailingPress={fn()} />
            </div>)}
        </div>)}
      <Caption>Пол=Женский · Заполнен</Caption>
      <PassengerRow state="filled" gender="female" name="IVANOVA ANNA" documentNumber="ID0000002" onPress={fn()} />
      <Caption>Trailing=Chevron (document_card 2097:2901)</Caption>
      <PassengerRow state="filled" trailing="chevron" name="IVANOV IVAN" documentNumber="ID0000001" onPress={fn()} />
      <Caption>Нажата</Caption>
      <PassengerRow state="filled" name="IVANOV IVAN" documentNumber="ID0000001" onPress={fn()} forcePressed />
      <PassengerRow state="empty" onFill={fn()} forcePressed />
    </div>
}`,...(h=(P=c.parameters)==null?void 0:P.docs)==null?void 0:h.source},description:{story:"The Figma matrix 2097:1982: State × Category × Document (Пол=Мужской). Plus the female glyph and the press.",...(v=(C=c.parameters)==null?void 0:C.docs)==null?void 0:v.description}}};var S,w,N,F,D;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Кейсы · Авиа — Пассажиры',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const [checked, setChecked] = useState(false);
    return <Screen>
        <SectionTitle size={18}>Пассажиры</SectionTitle>
        {PASSENGERS_FILLED.map(p => <PassengerRow key={p.id} state="filled" category={p.category} gender={p.gender} document={p.document} name={p.name} documentNumber={p.documentNumber} onPress={fn()} onTrailingPress={fn()} />)}
        {PASSENGERS_EMPTY.slice(1).map(p => <PassengerRow key={p.id} state={checked ? 'error' : 'empty'} category={p.category} title={p.title} onFill={fn()} />)}
        <button type="button" onClick={() => setChecked(true)} style={{
        height: 44
      }}>
          Продолжить
        </button>
      </Screen>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('button', {
      name: /Заполнить/
    })).toHaveLength(2);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Продолжить'
    }));
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-state="error"]')).toHaveLength(2));
    await expect(canvas.getAllByText('Заполните данные')).toHaveLength(2);
  }
}`,...(N=(w=i.parameters)==null?void 0:w.docs)==null?void 0:N.source},description:{story:`«Пассажиры» в Авиа: заполненные строки с карандашом, строки «Заполнить» и строка в ошибке: после «Продолжить» пустые строки
получают подпись «Заполните данные». Данные вымышленные.`,...(D=(F=i.parameters)==null?void 0:F.docs)==null?void 0:D.description}}};var R,I,T,j,V;l.parameters={...l.parameters,docs:{...(R=l.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Кейсы · Авиа — Близкий круг',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const [chosen, setChosen] = useState<string[]>([]);
    const toggle = (id: string) => setChosen(c => c.includes(id) ? c.filter(x => x !== id) : [...c, id]);
    return <Screen>
        <SectionTitle size={18}>Близкий круг</SectionTitle>
        {CLOSE_CIRCLE.map(p => <PassengerRow key={p.id} state={chosen.includes(p.id) ? 'selected' : 'circle'} category={p.category} gender={p.gender} document={p.document} name={p.name} documentNumber={p.documentNumber} onPress={() => toggle(p.id)} onTrailingPress={fn()} />)}
      </Screen>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const rows = canvas.getAllByRole('button', {
      pressed: false
    });
    await expect(rows).toHaveLength(CLOSE_CIRCLE.length);
    await userEvent.click(rows[0]!);
    await waitFor(() => expect(canvas.getAllByRole('button', {
      pressed: true
    })).toHaveLength(1));
    await expect(canvasElement.querySelector('[data-state="selected"]')).toHaveTextContent('IVANOV IVAN');
    await userEvent.click(canvas.getAllByRole('button', {
      pressed: true
    })[0]!);
    await waitFor(() => expect(canvas.queryAllByRole('button', {
      pressed: true
    })).toHaveLength(0));
  }
}`,...(T=(I=l.parameters)==null?void 0:I.docs)==null?void 0:T.source},description:{story:"Выбор из «Близкого круга» (Авиа, «Добавить пассажира»): тап по строке выбирает пассажира (рамка 1.5 px, aria-pressed), второй тап снимает выбор; три точки — отдельная кнопка.",...(V=(j=l.parameters)==null?void 0:j.docs)==null?void 0:V.description}}};const J=Object.freeze(Object.defineProperty({__proto__:null,CaseCloseCircle:l,CasePassengers:i,Playground:m,States:c,__namedExportsOrder:M,default:G},Symbol.toStringTag,{value:"Module"}));export{i as C,J as P,c as S,m as a,l as b};
