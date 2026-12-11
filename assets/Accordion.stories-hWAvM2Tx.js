import{j as u,r as B4}from"./iframe-YIJmw91d.js";import{C as D}from"./Caption-C2s5GTuV.js";import{A as n}from"./Accordion-6LBy5TjC.js";import{C as o,a as v}from"./Cell-Djy-G5Dn.js";import{F as v4,M as D4,H as y4,C as F4}from"./places-lw7y_GkY.js";import{C as f4,a as y}from"./general-C65238YB.js";import{U as j4}from"./people-C7XPdD_A.js";const{expect:a,fn:C4,userEvent:F,waitFor:b4,within:O4}=__STORYBOOK_MODULE_TEST__,w4="https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=1516-273",g="Полный возврат, если отменить за 24 часа до начала. Позже вернём 50% стоимости.",S4={title:"Components/Accordion",tags:["status:new"],component:n,parameters:{design:{type:"figma",url:w4},layout:"fullscreen"},args:{title:"Правила возврата",subtitle:void 0,size:20,chevron:"end",type:"text",defaultOpen:!0,divider:!1,disabled:!1,children:g,onOpenChange:C4()},argTypes:{size:{control:"inline-radio",options:[24,20,18,16]},chevron:{control:"inline-radio",options:["end","inline"]},type:{control:"inline-radio",options:["text","cells"]},children:{control:"text"},open:{control:!1},iconLeft:{control:!1},forcePressed:{control:!1}},decorators:[e=>u.jsx("div",{style:{maxWidth:393,background:"var(--color-bg-page)"},children:u.jsx(e,{})})]},c={},g4=[{icon:u.jsx(y4,{}),title:"Трансфер от отеля"},{icon:u.jsx(F4,{}),title:"Фотосъёмка на маршруте"},{icon:u.jsx(j4,{}),title:"Гид на русском"}],k4=()=>u.jsx(u.Fragment,{children:g4.map(e=>u.jsx(o,{title:e.title,icon:e.icon},e.title))}),l={name:"Варианты",parameters:{controls:{disable:!0}},render:()=>u.jsx("div",{style:{display:"grid",gap:24,padding:"16px 0"},children:["end","inline"].map(e=>u.jsxs("div",{style:{display:"grid",gap:4},children:[u.jsx("div",{style:{paddingInline:16},children:u.jsx(D,{children:`Chevron=${e} · Type=text, закрыт и открыт`})}),u.jsx(n,{title:"Правила возврата",chevron:e,children:g}),u.jsx(n,{title:"Правила возврата",chevron:e,defaultOpen:!0,children:g}),u.jsx("div",{style:{paddingInline:16,marginTop:8},children:u.jsx(D,{children:"Type=cells, открыт: шапка — строка Cell, шеврон всегда у края"})}),u.jsx(n,{title:"Что включено",chevron:e,type:"cells",defaultOpen:!0,children:u.jsx(k4,{})})]},e))})},f=[{q:"Можно ли вернуть билет?",a:g},{q:"Что взять с собой?",a:"Удобную обувь, воду и ветровку: в горах прохладно даже летом."},{q:"Можно ли с детьми и с собакой на экскурсию в горы на целый день?",a:"С детьми от 6 лет — да. С собакой — по договорённости с гидом, напишите ему после оплаты."},{q:"Как найти гида на месте?",a:"Гид встретит у входа в Филармонию за 10 минут до начала, у него будет табличка MTravel."}],p={name:"Кейсы / Частые вопросы",parameters:{controls:{disable:!0}},render:()=>u.jsx("div",{style:{padding:"8px 0"},children:f.map((e,t)=>u.jsx(n,{title:e.q,size:18,divider:t<f.length-1,defaultOpen:t===0,children:e.a},e.q))})},E={name:"Кейсы / Открыт только один",parameters:{controls:{disable:!0}},render:function(){const[t,r]=B4.useState("Программа"),i=[{id:"Программа",text:"Сбор в 08:00, дорога 2 часа, подъём к озеру, обед и обратная дорога к 19:00."},{id:"Место встречи",text:"Площадь Ала-Тоо, у памятника Манасу. Автобус белый, на стекле табличка MTravel."},{id:"Что взять с собой",text:"Удобную обувь, воду и ветровку."}];return u.jsx("div",{style:{padding:"8px 0"},children:i.map((s,d)=>u.jsx(n,{title:s.id,divider:d<i.length-1,open:t===s.id,onOpenChange:h=>r(h?s.id:null),children:s.text},s.id))})}},m={name:"Кейсы / Что включено",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{padding:"8px 0"},children:[u.jsx(n,{title:"Что включено",subtitle:"3 пункта",chevron:"inline",type:"cells",defaultOpen:!0,children:g4.map(e=>u.jsx(o,{title:e.title,icon:u.jsx(f4,{})},e.title))}),u.jsxs(n,{title:"Что не включено",subtitle:"2 пункта",chevron:"inline",type:"cells",children:[u.jsx(o,{title:"Обед",icon:u.jsx(y,{})}),u.jsx(o,{title:"Входные билеты в парк",icon:u.jsx(y,{})})]})]})},A={name:"Кейсы / Фильтры",parameters:{controls:{disable:!0}},render:function(){const[t,r]=B4.useState({"2 — 4 часа":!0}),i=["До 2 часов","2 — 4 часа","4 — 6 часов","Больше 6 часов"],s=Object.values(t).filter(Boolean).length;return u.jsxs("div",{style:{padding:"8px 0"},children:[u.jsx(n,{title:"Длительность",size:18,subtitle:s?`Выбрано: ${s}`:"Любая",type:"cells",defaultOpen:!0,divider:!0,children:i.map(d=>u.jsx(o,{title:d,disclosure:u.jsx(v,{variant:"checkbox",checked:!!t[d],onCheckedChange:h=>r(h4=>({...h4,[d]:h}))})},d))}),u.jsxs(n,{title:"Формат",size:18,subtitle:"Любой",type:"cells",children:[u.jsx(o,{title:"Пешком",icon:u.jsx(v4,{}),disclosure:u.jsx(v,{variant:"checkbox"})}),u.jsx(o,{title:"В горы",icon:u.jsx(D4,{}),disclosure:u.jsx(v,{variant:"checkbox"})})]})]})}},x={name:"Размеры",parameters:{controls:{disable:!0}},render:()=>u.jsx("div",{style:{display:"grid",gap:4,padding:"8px 0"},children:[24,20,18,16].map(e=>u.jsx(n,{title:`Заголовок ${e}`,size:e,divider:!0,defaultOpen:e===24,children:g},e))})},B={name:"Крайние случаи",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{padding:"8px 0"},children:[u.jsxs(n,{title:"Можно ли отменить бронь, если поездку перенесли из-за погоды, и что будет с предоплатой за трансфер из аэропорта",divider:!0,defaultOpen:!0,children:[u.jsx("p",{style:{margin:0},children:"Если гид переносит поездку из-за погоды, бронь переносится бесплатно на ближайшую дату."}),u.jsx("p",{style:{margin:"8px 0 0"},children:"Если новая дата не подходит, вернём полную стоимость, включая трансфер, в течение 3 дней."})]}),u.jsx(n,{title:"Скидка по промокоду",chevron:"inline",divider:!0,children:"Промокод действует на первую поездку."}),u.jsx(n,{title:"Документы появятся после оплаты",disabled:!0,children:"Ваучер и чек придут на почту."})]})},C={name:"Тест: поведение",args:{title:"Как найти гида на месте?",defaultOpen:!1,children:void 0,onOpenChange:C4()},render:e=>u.jsxs(n,{...e,children:[u.jsx("p",{style:{margin:0},children:"Гид встретит у входа."}),u.jsx("a",{href:"#guide",children:"Показать на карте"})]}),play:async({canvasElement:e,args:t})=>{const r=O4(e),i=r.getByRole("button",{name:/Как найти гида/});await a(i).toHaveAttribute("aria-expanded","false"),await a(r.getByText("Показать на карте",{selector:"a"})).not.toBeVisible(),await F.click(i),await a(i).toHaveAttribute("aria-expanded","true"),await a(t.onOpenChange).toHaveBeenLastCalledWith(!0),await b4(()=>a(r.getByText("Показать на карте",{selector:"a"})).toBeVisible()),await a(r.getByRole("region",{name:/Как найти гида/})).toBeInTheDocument(),i.focus(),await F.keyboard("{Enter}"),await a(i).toHaveAttribute("aria-expanded","false"),await a(t.onOpenChange).toHaveBeenLastCalledWith(!1)}},I4=["Playground","Variants","CaseFaq","CaseSingleOpen","CaseIncluded","CaseFilters","Sizes","Edges","BehaviourTest"];var j,b,O,w,S;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:"{}",...(O=(b=c.parameters)==null?void 0:b.docs)==null?void 0:O.source},description:{story:"Нажми на заголовок: контент раскрывается и сворачивается, шеврон поворачивается.",...(S=(w=c.parameters)==null?void 0:w.docs)==null?void 0:S.description}}};var k,I,T,R,z;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Варианты',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 24,
    padding: '16px 0'
  }}>
      {(['end', 'inline'] as const).map(chevron => <div key={chevron} style={{
      display: 'grid',
      gap: 4
    }}>
          <div style={{
        paddingInline: 16
      }}><Caption>{\`Chevron=\${chevron} · Type=text, закрыт и открыт\`}</Caption></div>
          <Accordion title="Правила возврата" chevron={chevron}>{ANSWER}</Accordion>
          <Accordion title="Правила возврата" chevron={chevron} defaultOpen>{ANSWER}</Accordion>
          <div style={{
        paddingInline: 16,
        marginTop: 8
      }}><Caption>{\`Type=cells, открыт: шапка — строка Cell, шеврон всегда у края\`}</Caption></div>
          <Accordion title="Что включено" chevron={chevron} type="cells" defaultOpen>
            <Rows />
          </Accordion>
        </div>)}
    </div>
}`,...(T=(I=l.parameters)==null?void 0:I.docs)==null?void 0:T.source},description:{story:"Figma matrix: Type text | cells × Chevron end | inline, closed and open.",...(z=(R=l.parameters)==null?void 0:R.docs)==null?void 0:z.description}}};var H,W,_,q,M;p.parameters={...p.parameters,docs:{...(H=p.parameters)==null?void 0:H.docs,source:{originalSource:`{
  name: 'Кейсы / Частые вопросы',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    padding: '8px 0'
  }}>
      {FAQ.map((f, i) => <Accordion key={f.q} title={f.q} size={18} divider={i < FAQ.length - 1} defaultOpen={i === 0}>
          {f.a}
        </Accordion>)}
    </div>
}`,...(_=(W=p.parameters)==null?void 0:W.docs)==null?void 0:_.source},description:{story:"Частые вопросы на детальной странице: список с разделителями, открыто может быть несколько. Длинный вопрос переносится на вторую строку.",...(M=(q=p.parameters)==null?void 0:q.docs)==null?void 0:M.description}}};var P,V,L,$,N;E.parameters={...E.parameters,docs:{...(P=E.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Кейсы / Открыт только один',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render() {
    const [openId, setOpenId] = useState<string | null>('Программа');
    const items = [{
      id: 'Программа',
      text: 'Сбор в 08:00, дорога 2 часа, подъём к озеру, обед и обратная дорога к 19:00.'
    }, {
      id: 'Место встречи',
      text: 'Площадь Ала-Тоо, у памятника Манасу. Автобус белый, на стекле табличка MTravel.'
    }, {
      id: 'Что взять с собой',
      text: 'Удобную обувь, воду и ветровку.'
    }];
    return <div style={{
      padding: '8px 0'
    }}>
        {items.map((it, i) => <Accordion key={it.id} title={it.id} divider={i < items.length - 1} open={openId === it.id} onOpenChange={o => setOpenId(o ? it.id : null)}>
            {it.text}
          </Accordion>)}
      </div>;
  }
}`,...(L=(V=E.parameters)==null?void 0:V.docs)==null?void 0:L.source},description:{story:"Одновременно открыт один: страница хранит, какой открыт, и закрывает остальные.",...(N=($=E.parameters)==null?void 0:$.docs)==null?void 0:N.description}}};var U,Q,G,K,J;m.parameters={...m.parameters,docs:{...(U=m.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Кейсы / Что включено',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    padding: '8px 0'
  }}>
      <Accordion title="Что включено" subtitle="3 пункта" chevron="inline" type="cells" defaultOpen>
        {ROWS.map(r => <Cell key={r.title} title={r.title} icon={<CheckIcon />} />)}
      </Accordion>
      <Accordion title="Что не включено" subtitle="2 пункта" chevron="inline" type="cells">
        <Cell title="Обед" icon={<CloseIcon />} />
        <Cell title="Входные билеты в парк" icon={<CloseIcon />} />
      </Accordion>
    </div>
}`,...(G=(Q=m.parameters)==null?void 0:Q.docs)==null?void 0:G.source},description:{story:'«Что включено» на детальной: строки Cell с иконками; шапка у type="cells" — тоже строка Cell с подписью-счётчиком.',...(J=(K=m.parameters)==null?void 0:K.docs)==null?void 0:J.description}}};var X,Y,Z,u4,e4;A.parameters={...A.parameters,docs:{...(X=A.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Кейсы / Фильтры',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render() {
    const [picked, setPicked] = useState<Record<string, boolean>>({
      '2 — 4 часа': true
    });
    const opts = ['До 2 часов', '2 — 4 часа', '4 — 6 часов', 'Больше 6 часов'];
    const n = Object.values(picked).filter(Boolean).length;
    return <div style={{
      padding: '8px 0'
    }}>
        <Accordion title="Длительность" size={18} subtitle={n ? \`Выбрано: \${n}\` : 'Любая'} type="cells" defaultOpen divider>
          {opts.map(o => <Cell key={o} title={o} disclosure={<CellDisclosure variant="checkbox" checked={!!picked[o]} onCheckedChange={c => setPicked(p => ({
          ...p,
          [o]: c
        }))} />} />)}
        </Accordion>
        <Accordion title="Формат" size={18} subtitle="Любой" type="cells">
          <Cell title="Пешком" icon={<FootIcon />} disclosure={<CellDisclosure variant="checkbox" />} />
          <Cell title="В горы" icon={<MountainIcon />} disclosure={<CellDisclosure variant="checkbox" />} />
        </Accordion>
      </div>;
  }
}`,...(Z=(Y=A.parameters)==null?void 0:Y.docs)==null?void 0:Z.source},description:{story:"Фильтры: внутри строки с чекбоксами, тап по строке переключает чекбокс и не закрывает аккордеон.",...(e4=(u4=A.parameters)==null?void 0:u4.docs)==null?void 0:e4.description}}};var n4,t4,i4,r4,s4;x.parameters={...x.parameters,docs:{...(n4=x.parameters)==null?void 0:n4.docs,source:{originalSource:`{
  name: 'Размеры',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 4,
    padding: '8px 0'
  }}>
      {([24, 20, 18, 16] as const).map(s => <Accordion key={s} title={\`Заголовок \${s}\`} size={s} divider defaultOpen={s === 24}>
          {ANSWER}
        </Accordion>)}
    </div>
}`,...(i4=(t4=x.parameters)==null?void 0:t4.docs)==null?void 0:i4.source},description:{story:"Размеры шапки, как у SectionTitle: 24, 20, 18, 16 (в Figma 24, 20, 17, 15).",...(s4=(r4=x.parameters)==null?void 0:r4.docs)==null?void 0:s4.description}}};var a4,o4,d4,c4,l4;B.parameters={...B.parameters,docs:{...(a4=B.parameters)==null?void 0:a4.docs,source:{originalSource:`{
  name: 'Крайние случаи',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    padding: '8px 0'
  }}>
      <Accordion title="Можно ли отменить бронь, если поездку перенесли из-за погоды, и что будет с предоплатой за трансфер из аэропорта" divider defaultOpen>
        <p style={{
        margin: 0
      }}>Если гид переносит поездку из-за погоды, бронь переносится бесплатно на ближайшую дату.</p>
        <p style={{
        margin: '8px 0 0'
      }}>Если новая дата не подходит, вернём полную стоимость, включая трансфер, в течение 3 дней.</p>
      </Accordion>
      <Accordion title="Скидка по промокоду" chevron="inline" divider>Промокод действует на первую поездку.</Accordion>
      <Accordion title="Документы появятся после оплаты" disabled>Ваучер и чек придут на почту.</Accordion>
    </div>
}`,...(d4=(o4=B.parameters)==null?void 0:o4.docs)==null?void 0:d4.source},description:{story:"Края: заголовок длиннее двух строк получает многоточие, длинный ответ из нескольких абзацев, недоступный аккордеон.",...(l4=(c4=B.parameters)==null?void 0:c4.docs)==null?void 0:l4.description}}};var p4,E4,m4,A4,x4;C.parameters={...C.parameters,docs:{...(p4=C.parameters)==null?void 0:p4.docs,source:{originalSource:`{
  name: 'Тест: поведение',
  args: {
    title: 'Как найти гида на месте?',
    defaultOpen: false,
    children: undefined,
    onOpenChange: fn()
  },
  render: args => <Accordion {...args}>
      <p style={{
      margin: 0
    }}>Гид встретит у входа.</p>
      <a href="#guide">Показать на карте</a>
    </Accordion>,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const header = canvas.getByRole('button', {
      name: /Как найти гида/
    });
    await expect(header).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.getByText('Показать на карте', {
      selector: 'a'
    })).not.toBeVisible();
    await userEvent.click(header);
    await expect(header).toHaveAttribute('aria-expanded', 'true');
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(true);
    await waitFor(() => expect(canvas.getByText('Показать на карте', {
      selector: 'a'
    })).toBeVisible());
    await expect(canvas.getByRole('region', {
      name: /Как найти гида/
    })).toBeInTheDocument();
    header.focus();
    await userEvent.keyboard('{Enter}');
    await expect(header).toHaveAttribute('aria-expanded', 'false');
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
  }
}`,...(m4=(E4=C.parameters)==null?void 0:E4.docs)==null?void 0:m4.source},description:{story:"Interaction test: the header is a real button with aria-expanded; closed content cannot be focused; Enter toggles.",...(x4=(A4=C.parameters)==null?void 0:A4.docs)==null?void 0:x4.description}}};const M4=Object.freeze(Object.defineProperty({__proto__:null,BehaviourTest:C,CaseFaq:p,CaseFilters:A,CaseIncluded:m,CaseSingleOpen:E,Edges:B,Playground:c,Sizes:x,Variants:l,__namedExportsOrder:I4,default:S4},Symbol.toStringTag,{value:"Module"}));export{M4 as A,p as C,B as E,c as P,x as S,l as V,E as a,m as b,A as c};
