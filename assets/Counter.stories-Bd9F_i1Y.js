import{r as d,j as e}from"./iframe-YIJmw91d.js";import{p as oe}from"./date-DV2FWRgl.js";import{g as f,h as le}from"./zhd-search-form-D_9v-dlp.js";import{C as b}from"./Counter-BcDe33EO.js";import{B as ne}from"./Button-Bl1F7_F8.js";import{B as se}from"./BottomSheet-DgJy2auP.js";const{expect:t,fn:de,userEvent:l,waitFor:ce,within:w}=__STORYBOOK_MODULE_TEST__,pe={title:"Components/Counter",tags:["status:prod"],component:b,parameters:{design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=535-137"}},args:{defaultValue:1,min:0,max:9,step:1,disabled:!1,autoRepeat:!0,"aria-label":"Взрослые",onValueChange:de()},argTypes:{value:{control:!1},max:{control:{type:"number"}}}},c={},p={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{style:{display:"flex",gap:24,flexWrap:"wrap",justifyContent:"center"},children:[{label:"Default",props:{defaultValue:24,min:0,max:99}},{label:"Min",props:{defaultValue:0,min:0,max:99}},{label:"Max",props:{defaultValue:24,min:0,max:24}},{label:"Disabled",props:{defaultValue:24,disabled:!0}}].map(({label:a,props:u})=>e.jsxs("figure",{style:{margin:0,display:"grid",justifyItems:"center",gap:8},children:[e.jsx(b,{"aria-label":a,...u}),e.jsx("figcaption",{className:"im-14-r",style:{color:"var(--color-text-tertiary)"},children:a})]},a))})},m={args:{defaultValue:98,min:0,max:120,"aria-label":"Количество"}},g={name:"Кейсы · Выходные — Главная, участники",parameters:{layout:"fullscreen",controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:function(){const[u,s]=d.useState(!0),[n,r]=d.useState(1),[o,v]=d.useState(0),h=[{id:"adult",title:"Взрослый",caption:"Старше 18 лет",value:n,set:r,min:1},{id:"kid",title:"Ребёнок",caption:"До 18 лет",value:o,set:v,min:0}];return e.jsxs("div",{style:{padding:16},children:[e.jsxs(ne,{variant:"secondary",onClick:()=>s(!0),children:[n+o," участник"]}),e.jsx(se,{open:u,onOpenChange:s,header:"left",title:"Участники",primaryAction:{label:"Готово",onClick:()=>s(!1)},secondaryAction:{label:"Сбросить",onClick:()=>{r(1),v(0)}},children:e.jsx("ul",{style:{display:"grid",gap:8,margin:0,padding:"0 16px 16px",listStyle:"none"},children:h.map(i=>e.jsxs("li",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",minHeight:56},children:[e.jsxs("div",{style:{display:"grid",gap:2},children:[e.jsx("span",{className:"im-16-m",children:i.title}),e.jsx("span",{className:"im-14-r",style:{color:"var(--color-text-secondary)"},children:i.caption})]}),e.jsx(b,{"aria-label":i.title,decrementLabel:`Убрать: ${i.title.toLowerCase()}`,incrementLabel:`Добавить: ${i.title.toLowerCase()}`,value:i.value,onValueChange:i.set,min:i.min,max:9})]},i.id))})})]})}},B={name:"Кейсы · ЖД — Главная, пассажиры",tags:["status:new"],parameters:{layout:"fullscreen",controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:function(){const[u,s]=d.useState(!0),[n,r]=d.useState({adult:1,child:0,infant:0}),o=n.adult+n.child+n.infant,v={adult:f-n.child,child:f-n.adult,infant:n.adult},h=()=>r({adult:1,child:0,infant:0});return e.jsxs("div",{style:{padding:16},children:[e.jsx(ne,{variant:"secondary",onClick:()=>s(!0),"data-testid":"passengers-field",children:`${o} ${oe(o,["пассажир","пассажира","пассажиров"])}`}),e.jsx(se,{open:u,onOpenChange:s,header:"left",title:"Пассажиры",primaryAction:{label:"Готово",onClick:()=>s(!1)},secondaryAction:{label:"Сбросить",onClick:h},children:e.jsx("ul",{"data-testid":"rows",style:{display:"grid",gap:8,margin:0,padding:"0 16px 16px",listStyle:"none"},children:le.map(i=>e.jsxs("li",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",minHeight:56},children:[e.jsxs("div",{style:{display:"grid",gap:2},children:[e.jsx("span",{className:"im-16-m",children:i.title}),e.jsx("span",{className:"im-14-r",style:{color:"var(--color-text-secondary)"},children:i.caption})]}),e.jsx(b,{"aria-label":i.title,decrementLabel:`Убрать: ${i.title.toLowerCase()}`,incrementLabel:`Добавить: ${i.title.toLowerCase()}`,value:n[i.kind],onValueChange:ie=>r(re=>({...re,[i.kind]:ie})),min:i.min,max:v[i.kind]})]},i.kind))})})]})},play:async()=>{const a=w(document.body),u=n=>a.getByRole("button",{name:`Добавить: ${n}`}),s=n=>a.getByRole("button",{name:`Убрать: ${n}`});await t(s("взрослый")).toHaveAttribute("aria-disabled","true"),await t(s("ребёнок")).toHaveAttribute("aria-disabled","true");for(let n=0;n<5;n++)await l.click(u("ребёнок"));await t(a.getByRole("group",{name:"Ребёнок"})).toHaveAttribute("data-state","max"),await t(u("ребёнок")).toHaveAttribute("aria-disabled","true"),await t(u("взрослый")).toHaveAttribute("aria-disabled","true"),await l.click(u("младенец")),await t(u("младенец")).toHaveAttribute("aria-disabled","true"),await t(a.getByTestId("passengers-field")).toHaveTextContent("7 пассажиров"),await l.click(a.getByRole("button",{name:"Сбросить"})),await t(a.getByRole("group",{name:"Взрослый"})).toHaveAttribute("data-state","min"),await t(a.getByRole("group",{name:"Ребёнок"})).toHaveAttribute("data-state","min"),await t(a.getByRole("button",{name:"Готово"})).toBeInTheDocument(),await l.click(a.getByRole("button",{name:"Готово"})),await ce(()=>t(a.getByTestId("passengers-field")).toHaveTextContent("1 пассажир"))}},y={name:"Тест: лимиты и клавиатура",args:{defaultValue:1,min:1,max:3,"aria-label":"Тест"},play:async({canvasElement:a,args:u})=>{const s=w(a),n=s.getByRole("button",{name:"Уменьшить"}),r=s.getByRole("button",{name:"Увеличить"}),o=s.getByRole("group",{name:"Тест"});await t(o).toHaveAttribute("data-state","min"),await t(n).toHaveAttribute("aria-disabled","true"),await l.click(r),await l.click(r),await t(u.onValueChange).toHaveBeenLastCalledWith(3),await t(o).toHaveAttribute("data-state","max"),await t(r).toHaveAttribute("aria-disabled","true"),await t(r).toHaveFocus(),await l.click(r),await t(u.onValueChange).toHaveBeenCalledTimes(2),await l.keyboard("{ArrowDown}"),await t(u.onValueChange).toHaveBeenLastCalledWith(2),await l.keyboard("{Home}"),await t(u.onValueChange).toHaveBeenLastCalledWith(1),await l.keyboard("{End}"),await t(u.onValueChange).toHaveBeenLastCalledWith(3)}},x={name:"Тест: ref и атрибуты корня",parameters:{controls:{disable:!0}},render:function(u){const s=d.useRef(null),[n,r]=d.useState("no");return e.jsxs("div",{children:[e.jsx(b,{...u,ref:s,id:"guests","data-testid":"guests",style:{outline:"1px dashed transparent"},onValueChange:()=>{var o;return r(((o=s.current)==null?void 0:o.id)==="guests"?"yes":"wrong")}}),e.jsx("output",{"data-testid":"ref-ok",children:n})]})},play:async({canvasElement:a})=>{const u=w(a),s=u.getByTestId("guests");await t(s).toHaveAttribute("role","group"),await t(s).toHaveStyle({outlineStyle:"dashed"}),await l.click(u.getByRole("button",{name:"Увеличить"})),await t(u.getByTestId("ref-ok")).toHaveTextContent("yes")}},me=["Playground","States","MultiDigit","ParticipantsSheetCase","PassengersHomeCase","LimitsTest","RootPropsTest"];var C,E,A,k,H;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:"{}",...(A=(E=c.parameters)==null?void 0:E.docs)==null?void 0:A.source},description:{story:"Tap, hold, use the arrow keys. Change min / max / step on the right.",...(H=(k=c.parameters)==null?void 0:k.docs)==null?void 0:H.description}}};var S,R,D,j,T;p.parameters={...p.parameters,docs:{...(S=p.parameters)==null?void 0:S.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 24,
    flexWrap: 'wrap',
    justifyContent: 'center'
  }}>
      {[{
      label: 'Default',
      props: {
        defaultValue: 24,
        min: 0,
        max: 99
      }
    }, {
      label: 'Min',
      props: {
        defaultValue: 0,
        min: 0,
        max: 99
      }
    }, {
      label: 'Max',
      props: {
        defaultValue: 24,
        min: 0,
        max: 24
      }
    }, {
      label: 'Disabled',
      props: {
        defaultValue: 24,
        disabled: true
      }
    }].map(({
      label,
      props
    }) => <figure key={label} style={{
      margin: 0,
      display: 'grid',
      justifyItems: 'center',
      gap: 8
    }}>
          <Counter aria-label={label} {...props} />
          <figcaption className="im-14-r" style={{
        color: 'var(--color-text-tertiary)'
      }}>
            {label}
          </figcaption>
        </figure>)}
    </div>
}`,...(D=(R=p.parameters)==null?void 0:R.docs)==null?void 0:D.source},description:{story:"The four Figma states of 535:137 side by side. Each one is live.",...(T=(j=p.parameters)==null?void 0:j.docs)==null?void 0:T.description}}};var V,L,I,O,F;m.parameters={...m.parameters,docs:{...(V=m.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    defaultValue: 98,
    min: 0,
    max: 120,
    'aria-label': 'Количество'
  }
}`,...(I=(L=m.parameters)==null?void 0:L.docs)==null?void 0:I.source},description:{story:"9 → 10 and 99 → 100: only the digits that change roll, the width follows smoothly.",...(F=(O=m.parameters)==null?void 0:O.docs)==null?void 0:F.description}}};var _,$,P,M,N;g.parameters={...g.parameters,docs:{...(_=g.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'Кейсы · Выходные — Главная, участники',
  parameters: {
    layout: 'fullscreen',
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
  render: function Render() {
    const [open, setOpen] = useState(true);
    const [adults, setAdults] = useState(1);
    const [kids, setKids] = useState(0);
    const rows = [{
      id: 'adult',
      title: 'Взрослый',
      caption: 'Старше 18 лет',
      value: adults,
      set: setAdults,
      min: 1
    }, {
      id: 'kid',
      title: 'Ребёнок',
      caption: 'До 18 лет',
      value: kids,
      set: setKids,
      min: 0
    }];
    return <div style={{
      padding: 16
    }}>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          {adults + kids} участник
        </Button>
        <BottomSheet open={open} onOpenChange={setOpen} header="left" title="Участники" primaryAction={{
        label: 'Готово',
        onClick: () => setOpen(false)
      }} secondaryAction={{
        label: 'Сбросить',
        onClick: () => {
          setAdults(1);
          setKids(0);
        }
      }}>
          <ul style={{
          display: 'grid',
          gap: 8,
          margin: 0,
          padding: '0 16px 16px',
          listStyle: 'none'
        }}>
            {rows.map(r => <li key={r.id} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: 56
          }}>
                <div style={{
              display: 'grid',
              gap: 2
            }}>
                  <span className="im-16-m">{r.title}</span>
                  <span className="im-14-r" style={{
                color: 'var(--color-text-secondary)'
              }}>
                    {r.caption}
                  </span>
                </div>
                <Counter aria-label={r.title} decrementLabel={\`Убрать: \${r.title.toLowerCase()}\`} incrementLabel={\`Добавить: \${r.title.toLowerCase()}\`} value={r.value} onValueChange={r.set} min={r.min} max={9} />
              </li>)}
          </ul>
        </BottomSheet>
      </div>;
  }
}`,...(P=($=g.parameters)==null?void 0:$.docs)==null?void 0:P.source},description:{story:`Figma «Главная» → «Редактирование кол-во участников» (2254:34769); та же шторка на «Оформлении» (1338:110029).
«Взрослый — старше 18 лет» (от 1), «Ребёнок — до 18 лет» (от 0), внизу «Сбросить» и «Готово».`,...(N=(M=g.parameters)==null?void 0:M.docs)==null?void 0:N.description}}};var W,K,z,G,U;B.parameters={...B.parameters,docs:{...(W=B.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Главная, пассажиры',
  tags: ['status:new'],
  parameters: {
    layout: 'fullscreen',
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
  render: function Render() {
    const [open, setOpen] = useState(true);
    const [counts, setCounts] = useState<Record<PassengerKind, number>>({
      adult: 1,
      child: 0,
      infant: 0
    });
    const total = counts.adult + counts.child + counts.infant;
    // the limits of the docs: seated passengers together up to 6, one infant per adult
    const max: Record<PassengerKind, number> = {
      adult: SEATED_LIMIT - counts.child,
      child: SEATED_LIMIT - counts.adult,
      infant: counts.adult
    };
    const reset = () => setCounts({
      adult: 1,
      child: 0,
      infant: 0
    });
    return <div style={{
      padding: 16
    }}>
        <Button variant="secondary" onClick={() => setOpen(true)} data-testid="passengers-field">
          {\`\${total} \${pluralize(total, ['пассажир', 'пассажира', 'пассажиров'])}\`}
        </Button>
        <BottomSheet open={open} onOpenChange={setOpen} header="left" title="Пассажиры" primaryAction={{
        label: 'Готово',
        onClick: () => setOpen(false)
      }} secondaryAction={{
        label: 'Сбросить',
        onClick: reset
      }}>
          <ul data-testid="rows" style={{
          display: 'grid',
          gap: 8,
          margin: 0,
          padding: '0 16px 16px',
          listStyle: 'none'
        }}>
            {SEARCH_PASSENGERS.map(p => <li key={p.kind} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: 56
          }}>
                <div style={{
              display: 'grid',
              gap: 2
            }}>
                  <span className="im-16-m">{p.title}</span>
                  <span className="im-14-r" style={{
                color: 'var(--color-text-secondary)'
              }}>
                    {p.caption}
                  </span>
                </div>
                <Counter aria-label={p.title} decrementLabel={\`Убрать: \${p.title.toLowerCase()}\`} incrementLabel={\`Добавить: \${p.title.toLowerCase()}\`} value={counts[p.kind]} onValueChange={v => setCounts(c => ({
              ...c,
              [p.kind]: v
            }))} min={p.min} max={max[p.kind]} />
              </li>)}
          </ul>
        </BottomSheet>
      </div>;
  },
  play: async () => {
    const screen = within(document.body);
    const add = (name: string) => screen.getByRole('button', {
      name: \`Добавить: \${name}\`
    });
    const minus = (name: string) => screen.getByRole('button', {
      name: \`Убрать: \${name}\`
    });
    // «Взрослый» starts at 1: «−» is off
    await expect(minus('взрослый')).toHaveAttribute('aria-disabled', 'true');
    await expect(minus('ребёнок')).toHaveAttribute('aria-disabled', 'true');
    // a child: the adults and children together stop at 6 — five children with one adult
    for (let i = 0; i < 5; i++) await userEvent.click(add('ребёнок'));
    await expect(screen.getByRole('group', {
      name: 'Ребёнок'
    })).toHaveAttribute('data-state', 'max');
    await expect(add('ребёнок')).toHaveAttribute('aria-disabled', 'true');
    await expect(add('взрослый')).toHaveAttribute('aria-disabled', 'true');
    // an infant: one per adult
    await userEvent.click(add('младенец'));
    await expect(add('младенец')).toHaveAttribute('aria-disabled', 'true');
    await expect(screen.getByTestId('passengers-field')).toHaveTextContent('7 пассажиров');
    // «Сбросить» brings 1 / 0 / 0 back and keeps the sheet open
    await userEvent.click(screen.getByRole('button', {
      name: 'Сбросить'
    }));
    await expect(screen.getByRole('group', {
      name: 'Взрослый'
    })).toHaveAttribute('data-state', 'min');
    await expect(screen.getByRole('group', {
      name: 'Ребёнок'
    })).toHaveAttribute('data-state', 'min');
    await expect(screen.getByRole('button', {
      name: 'Готово'
    })).toBeInTheDocument();
    // «Готово» closes the sheet and writes the count
    await userEvent.click(screen.getByRole('button', {
      name: 'Готово'
    }));
    await waitFor(() => expect(screen.getByTestId('passengers-field')).toHaveTextContent('1 пассажир'));
  }
}`,...(z=(K=B.parameters)==null?void 0:K.docs)==null?void 0:z.source},description:{story:`Figma «Главная» → «Пассажиры» (docs/zhd/04): три строки, «Взрослый» от 1, «Ребёнок» и «Младенец» от 0. Взрослые и
дети вместе не больше 6 (места АСУ КТЖ), младенцев не больше взрослых. «Сбросить» оставляет шторку открытой,
«Готово» закрывает и пишет число в поле.`,...(U=(G=B.parameters)==null?void 0:G.docs)==null?void 0:U.description}}};var J,X,Y,q,Q;y.parameters={...y.parameters,docs:{...(J=y.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Тест: лимиты и клавиатура',
  args: {
    defaultValue: 1,
    min: 1,
    max: 3,
    'aria-label': 'Тест'
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const minus = canvas.getByRole('button', {
      name: 'Уменьшить'
    });
    const plus = canvas.getByRole('button', {
      name: 'Увеличить'
    });
    const group = canvas.getByRole('group', {
      name: 'Тест'
    });
    await expect(group).toHaveAttribute('data-state', 'min');
    await expect(minus).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(plus);
    await userEvent.click(plus);
    await expect(args.onValueChange).toHaveBeenLastCalledWith(3);
    await expect(group).toHaveAttribute('data-state', 'max');
    await expect(plus).toHaveAttribute('aria-disabled', 'true');
    // At the limit the button keeps focus, so a keyboard user is not thrown to <body>.
    await expect(plus).toHaveFocus();
    await userEvent.click(plus);
    await expect(args.onValueChange).toHaveBeenCalledTimes(2);
    await userEvent.keyboard('{ArrowDown}');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(2);
    await userEvent.keyboard('{Home}');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(1);
    await userEvent.keyboard('{End}');
    await expect(args.onValueChange).toHaveBeenLastCalledWith(3);
  }
}`,...(Y=(X=y.parameters)==null?void 0:X.docs)==null?void 0:Y.source},description:{story:"Interaction test: limits, keyboard and focus. Runs in the «Interactions» panel.",...(Q=(q=y.parameters)==null?void 0:q.docs)==null?void 0:Q.description}}};var Z,ee,te,ue,ae;x.parameters={...x.parameters,docs:{...(Z=x.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: 'Тест: ref и атрибуты корня',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render(args) {
    const ref = useRef<HTMLDivElement>(null);
    const [ok, setOk] = useState('no');
    return <div>
        <Counter {...args} ref={ref} id="guests" data-testid="guests" style={{
        outline: '1px dashed transparent'
      }} onValueChange={() => setOk(ref.current?.id === 'guests' ? 'yes' : 'wrong')} />
        <output data-testid="ref-ok">{ok}</output>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const group = canvas.getByTestId('guests');
    await expect(group).toHaveAttribute('role', 'group');
    await expect(group).toHaveStyle({
      outlineStyle: 'dashed'
    });
    await userEvent.click(canvas.getByRole('button', {
      name: 'Увеличить'
    }));
    await expect(canvas.getByTestId('ref-ok')).toHaveTextContent('yes');
  }
}`,...(te=(ee=x.parameters)==null?void 0:ee.docs)==null?void 0:te.source},description:{story:"Interaction test: `ref`, `id`, `data-*` and `style` reach the root; `onValueChange` is the callback name.",...(ae=(ue=x.parameters)==null?void 0:ue.docs)==null?void 0:ae.description}}};const he=Object.freeze(Object.defineProperty({__proto__:null,LimitsTest:y,MultiDigit:m,ParticipantsSheetCase:g,PassengersHomeCase:B,Playground:c,RootPropsTest:x,States:p,__namedExportsOrder:me,default:pe},Symbol.toStringTag,{value:"Module"}));export{he as C,c as P,p as S,g as a,B as b};
