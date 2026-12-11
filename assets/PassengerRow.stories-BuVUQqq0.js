import{r as L,j as u}from"./iframe-YIJmw91d.js";import{P as a}from"./PassengerRow-DcQbarqT.js";import{C as d}from"./Caption-C2s5GTuV.js";import{C as y,P as H,a as z}from"./zhd-orders-CXSRyZqZ.js";import{S as O}from"./SectionTitle-BDyHwyxS.js";const{expect:o,fn:n,userEvent:p,waitFor:b,within:k}=__STORYBOOK_MODULE_TEST__,G={title:"Components/ЖД/PassengerRow",tags:["status:new"],component:a,parameters:{layout:"fullscreen",design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-1982"}},args:{state:"filled",category:"adult",gender:"male",document:"id",name:"IVANOV IVAN",birthDate:"15 мар 1990",documentNumber:"ID0000001",onPress:n(),onTrailingPress:n(),onFill:n()},argTypes:{state:{control:"select",options:["empty","filled","circle","selected","error"]},category:{control:"inline-radio",options:["adult","child","infant"]},gender:{control:"inline-radio",options:["male","female"]},document:{control:"select",options:["none","id","foreign","certificate"]},trailing:{control:"inline-radio",options:[void 0,"pencil","dots","chevron","none"]},name:{control:"text"},birthDate:{control:"text"},documentNumber:{control:"text"},title:{control:"text"},subtitle:{control:"text"},fillLabel:{control:"text"},detail:{control:"text"},onPress:{control:!1},onTrailingPress:{control:!1},onFill:{control:!1},forcePressed:{control:!1}}},h=({children:e})=>u.jsx("div",{style:{width:393,maxWidth:"100%",boxSizing:"border-box",padding:16,background:"var(--color-bg-surface)",display:"grid",gap:12},children:e}),m={render:e=>u.jsx(h,{children:u.jsx(a,{...e})})},q=[{c:"adult",label:"Взрослый",docs:["id","foreign"],name:"IVANOV IVAN",birth:"15 мар 1990",numbers:{id:"ID0000001",foreign:"AN0000001"}},{c:"child",label:"Ребёнок",docs:["certificate","foreign"],name:"IVANOV PETR",birth:"3 апр 2018",numbers:{certificate:"II‑КБ №000001",foreign:"AC0000003"}},{c:"infant",label:"Младенец",docs:["certificate","foreign"],name:"IVANOVA MARIA",birth:"12 янв 2025",numbers:{certificate:"II‑КБ №000002",foreign:"AC0000004"}}],i={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:12,width:393,maxWidth:"100%",boxSizing:"border-box",padding:16,background:"var(--color-bg-surface)"},children:[q.map(e=>u.jsxs("div",{style:{display:"grid",gap:8},children:[u.jsxs(d,{children:[e.label,": Не заполнен, Ошибка"]}),u.jsx(a,{state:"empty",category:e.c,onFill:n()}),u.jsx(a,{state:"error",category:e.c,onFill:n()}),e.docs.map(t=>u.jsxs("div",{style:{display:"grid",gap:8},children:[u.jsx(d,{children:`${e.label} · ${t}: Заполнен, Близкий круг, Выбран`}),u.jsx(a,{state:"filled",category:e.c,document:t,name:e.name,birthDate:e.birth,documentNumber:e.numbers[t],onPress:n(),onTrailingPress:n()}),u.jsx(a,{state:"circle",category:e.c,document:t,name:e.name,birthDate:e.birth,documentNumber:e.numbers[t],onPress:n(),onTrailingPress:n()}),u.jsx(a,{state:"selected",category:e.c,document:t,name:e.name,birthDate:e.birth,documentNumber:e.numbers[t],onPress:n(),onTrailingPress:n()})]},t))]},e.c)),u.jsx(d,{children:"Пол=Женский · Заполнен"}),u.jsx(a,{state:"filled",gender:"female",name:"IVANOVA ANNA",birthDate:"2 авг 1992",documentNumber:"ID0000002",onPress:n()}),u.jsx(d,{children:"Trailing=Chevron (document_card 2097:2901)"}),u.jsx(a,{state:"filled",trailing:"chevron",name:"IVANOV IVAN",birthDate:"15 мар 1990",documentNumber:"ID0000001",onPress:n()}),u.jsx(d,{children:"Нажата"}),u.jsx(a,{state:"filled",name:"IVANOV IVAN",birthDate:"15 мар 1990",documentNumber:"ID0000001",onPress:n(),forcePressed:!0}),u.jsx(a,{state:"empty",onFill:n(),forcePressed:!0})]})},c={name:"Кейсы · Авиа — Пассажиры",parameters:{controls:{disable:!0}},render:()=>{const[e,t]=L.useState(!1);return u.jsxs(h,{children:[u.jsx(O,{size:18,children:"Пассажиры"}),H.map(r=>u.jsx(a,{state:"filled",category:r.category,gender:r.gender,document:r.document,name:r.name,birthDate:r.birthDate,documentNumber:r.documentNumber,onPress:n(),onTrailingPress:n()},r.id)),z.slice(1).map(r=>u.jsx(a,{state:e?"error":"empty",category:r.category,title:r.title,onFill:n()},r.id)),u.jsx("button",{type:"button",onClick:()=>t(!0),style:{height:44},children:"Продолжить"})]})},play:async({canvasElement:e})=>{const t=k(e);await o(t.getAllByRole("button",{name:/Заполнить/})).toHaveLength(2),await p.click(t.getByRole("button",{name:"Продолжить"})),await b(()=>o(e.querySelectorAll('[data-state="error"]')).toHaveLength(2)),await o(t.getAllByText("Заполните данные")).toHaveLength(2)}},l={name:"Кейсы · Авиа — Близкий круг",parameters:{controls:{disable:!0}},render:()=>{const[e,t]=L.useState([]),r=s=>t(g=>g.includes(s)?g.filter(_=>_!==s):[...g,s]);return u.jsxs(h,{children:[u.jsx(O,{size:18,children:"Близкий круг"}),y.map(s=>u.jsx(a,{state:e.includes(s.id)?"selected":"circle",category:s.category,gender:s.gender,document:s.document,name:s.name,birthDate:s.birthDate,documentNumber:s.documentNumber,onPress:()=>r(s.id),onTrailingPress:n()},s.id))]})},play:async({canvasElement:e})=>{const t=k(e),r=t.getAllByRole("button",{pressed:!1});await o(r).toHaveLength(y.length),await p.click(r[0]),await b(()=>o(t.getAllByRole("button",{pressed:!0})).toHaveLength(1)),await o(e.querySelector('[data-state="selected"]')).toHaveTextContent("IVANOV IVAN"),await p.click(t.getAllByRole("button",{pressed:!0})[0]),await b(()=>o(t.queryAllByRole("button",{pressed:!0})).toHaveLength(0))}},M=["Playground","States","CasePassengers","CaseCloseCircle"];var x,A,E;m.parameters={...m.parameters,docs:{...(x=m.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: args => <Screen>
      <PassengerRow {...args} />
    </Screen>
}`,...(E=(A=m.parameters)==null?void 0:A.docs)==null?void 0:E.source}}};var f,B,P,D,C;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
              <PassengerRow state="filled" category={g.c} document={d} name={g.name} birthDate={g.birth} documentNumber={g.numbers[d]} onPress={fn()} onTrailingPress={fn()} />
              <PassengerRow state="circle" category={g.c} document={d} name={g.name} birthDate={g.birth} documentNumber={g.numbers[d]} onPress={fn()} onTrailingPress={fn()} />
              <PassengerRow state="selected" category={g.c} document={d} name={g.name} birthDate={g.birth} documentNumber={g.numbers[d]} onPress={fn()} onTrailingPress={fn()} />
            </div>)}
        </div>)}
      <Caption>Пол=Женский · Заполнен</Caption>
      <PassengerRow state="filled" gender="female" name="IVANOVA ANNA" birthDate="2 авг 1992" documentNumber="ID0000002" onPress={fn()} />
      <Caption>Trailing=Chevron (document_card 2097:2901)</Caption>
      <PassengerRow state="filled" trailing="chevron" name="IVANOV IVAN" birthDate="15 мар 1990" documentNumber="ID0000001" onPress={fn()} />
      <Caption>Нажата</Caption>
      <PassengerRow state="filled" name="IVANOV IVAN" birthDate="15 мар 1990" documentNumber="ID0000001" onPress={fn()} forcePressed />
      <PassengerRow state="empty" onFill={fn()} forcePressed />
    </div>
}`,...(P=(B=i.parameters)==null?void 0:B.docs)==null?void 0:P.source},description:{story:"The Figma matrix 2097:1982: State × Category × Document (Пол=Мужской). Plus the female glyph and the press.",...(C=(D=i.parameters)==null?void 0:D.docs)==null?void 0:C.description}}};var v,S,w,N,F;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
        {PASSENGERS_FILLED.map(p => <PassengerRow key={p.id} state="filled" category={p.category} gender={p.gender} document={p.document} name={p.name} birthDate={p.birthDate} documentNumber={p.documentNumber} onPress={fn()} onTrailingPress={fn()} />)}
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
}`,...(w=(S=c.parameters)==null?void 0:S.docs)==null?void 0:w.source},description:{story:`«Пассажиры» в Авиа: заполненные строки с карандашом, строки «Заполнить» и строка в ошибке: после «Продолжить» пустые строки
получают подпись «Заполните данные». Данные вымышленные.`,...(F=(N=c.parameters)==null?void 0:N.docs)==null?void 0:F.description}}};var R,I,T,j,V;l.parameters={...l.parameters,docs:{...(R=l.parameters)==null?void 0:R.docs,source:{originalSource:`{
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
        {CLOSE_CIRCLE.map(p => <PassengerRow key={p.id} state={chosen.includes(p.id) ? 'selected' : 'circle'} category={p.category} gender={p.gender} document={p.document} name={p.name} birthDate={p.birthDate} documentNumber={p.documentNumber} onPress={() => toggle(p.id)} onTrailingPress={fn()} />)}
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
}`,...(T=(I=l.parameters)==null?void 0:I.docs)==null?void 0:T.source},description:{story:"Выбор из «Близкого круга» (Авиа, «Добавить пассажира»): тап по строке выбирает пассажира (рамка 1.5 px, aria-pressed), второй тап снимает выбор; три точки — отдельная кнопка.",...(V=(j=l.parameters)==null?void 0:j.docs)==null?void 0:V.description}}};const J=Object.freeze(Object.defineProperty({__proto__:null,CaseCloseCircle:l,CasePassengers:c,Playground:m,States:i,__namedExportsOrder:M,default:G},Symbol.toStringTag,{value:"Module"}));export{c as C,J as P,i as S,m as a,l as b};
