import{r as p,j as t}from"./iframe-BiVDFZre.js";import{f as y,a as N}from"./date-DdEVQ3af.js";import{d as Y,e as L,f as $}from"./zhd-search-form-D_9v-dlp.js";import{C as g}from"./Calendar-x-VRoy2t.js";import{B as P}from"./Button-DuVkKSGZ.js";const{expect:e,fn:z,userEvent:o,waitFor:K}=__STORYBOOK_MODULE_TEST__,q="https://www.figma.com/design/RB3kRwjZ9Akvh6n5Ln4M6N/Выходные?node-id=493-33807",G={title:"Components/Calendar",tags:["status:new"],component:g,parameters:{layout:"fullscreen",design:{type:"figma",url:q}},decorators:[u=>t.jsx("div",{style:{width:393,maxWidth:"100%",padding:16,boxSizing:"border-box",background:"var(--color-bg-sunken-subtle)"},children:t.jsx(u,{})})],args:{month:new Date(2025,6,1),months:2,defaultValue:new Date(2025,6,12),onValueChange:z()},argTypes:{month:{control:"date"},min:{control:"date"},max:{control:"date"},isDateDisabled:{control:!1}}},r={},s={name:"Тест: выбор и стрелки",tags:["!autodocs"],play:async({canvas:u,args:a})=>{const n=u.getByRole("button",{name:/среда, 16 июля 2025/});await o.click(n),await e(a.onValueChange).toHaveBeenCalledTimes(1),await e(n).toHaveAttribute("aria-pressed","true"),n.focus(),await o.keyboard("{ArrowRight}"),await e(u.getByRole("button",{name:/четверг, 17 июля 2025/})).toHaveFocus(),await o.keyboard("{ArrowDown}"),await e(u.getByRole("button",{name:/четверг, 24 июля 2025/})).toHaveFocus(),u.getByRole("button",{name:/вторник, 22 июля 2025/}).focus(),await o.keyboard("{ArrowLeft}"),await e(u.getByRole("button",{name:/понедельник, 21 июля 2025/})).toHaveFocus()}},i={name:"Кейс · Выбор даты: кнопка «Выбрать»",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:function(a){const[n,B]=p.useState(new Date(2025,6,12));return t.jsxs("div",{style:{display:"grid",gap:16},children:[t.jsx(g,{...a,defaultValue:void 0,value:n,onValueChange:B}),t.jsx(P,{fullWidth:!0,disabled:!n,"data-testid":"picked",children:n?`Выбрать ${y(n)}`:"Выбрать дату"})]})},play:async({canvas:u})=>{await e(u.getByTestId("picked")).toHaveTextContent("Выбрать 12 июл"),await o.click(u.getByRole("button",{name:/среда, 16 июля 2025/})),await K(()=>e(u.getByTestId("picked")).toHaveTextContent("Выбрать 16 июл"))}},d={name:"Кейсы · ЖД — Главная, туда и обратно",tags:["status:new"],parameters:{controls:{disable:!0},layout:"fullscreen"},globals:{viewport:{value:"mbank393",isRotated:!1}},render:function(){const[a,n]=p.useState({start:null,end:null}),[B,m]=p.useState(!1),{start:l,end:c}=a,V=c?`Выбрать ${N(l,c)}`:"Без обратного билета";return t.jsxs("div",{style:{display:"grid",gap:16,paddingBottom:96},children:[t.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:[t.jsx(w,{label:"Когда",value:l&&y(l,{weekday:!0})}),t.jsx(w,{label:"Обратно",value:c&&y(c,{weekday:!0,from:l})})]}),t.jsx(g,{mode:"range",month:$,min:L,range:a,onRangeChange:M=>{m(!1),n(M)},dayPrice:()=>Y}),l&&t.jsx("div",{"data-testid":"panel",style:{position:"fixed",left:0,right:0,bottom:0,padding:16,background:"var(--color-bg-surface)"},children:t.jsx(P,{fullWidth:!0,"data-testid":"cta",onClick:()=>m(!c),children:V})}),t.jsx("output",{"data-testid":"oneway",hidden:!0,children:B?"one-way":""})]})},play:async({canvas:u})=>{await e(u.queryByTestId("panel")).toBeNull();const a=u.getByRole("button",{name:/четверг, 16 января 2025/});await o.click(a),await e(a).toHaveAttribute("aria-pressed","true"),await e(u.getByTestId("cta")).toHaveTextContent("Без обратного билета"),await o.click(u.getByRole("button",{name:/суббота, 25 января 2025/})),await e(u.getByRole("button",{name:/суббота, 25 января 2025/})).toHaveAttribute("aria-pressed","true"),await e(a.closest('[role="gridcell"]')).toHaveAttribute("aria-selected","true"),await e(u.getByRole("button",{name:/пятница, 17 января 2025, в периоде/})).toBeInTheDocument(),await e(u.getByTestId("cta")).toHaveTextContent("Выбрать 16 — 25 янв"),await o.click(u.getByRole("button",{name:/понедельник, 20 января 2025/})),await e(u.getByRole("button",{name:/суббота, 25 января 2025/})).toHaveAttribute("aria-pressed","false"),await e(u.getByTestId("cta")).toHaveTextContent("Без обратного билета"),await o.click(u.getByTestId("cta")),await e(u.getByTestId("oneway")).toHaveTextContent("one-way")}};function w({label:u,value:a}){return t.jsx("div",{style:{boxSizing:"border-box",minHeight:52,padding:"8px 16px",borderRadius:"var(--radius-lg)",background:"var(--color-bg-surface)",font:"var(--font-im-16-m)",color:a?"var(--control-text-default)":"var(--control-text-tertiary)"},children:a||u})}const U=["Playground","KeyboardTest","Controlled","RoundTripCase"];var E,b,x,v,D;r.parameters={...r.parameters,docs:{...(E=r.parameters)==null?void 0:E.docs,source:{originalSource:"{}",...(x=(b=r.parameters)==null?void 0:b.docs)==null?void 0:x.source},description:{story:"Как в Figma «Выбор даты»: июль и август 2025, выбран 12 июля. Меняйте месяц, количество месяцев и выбор на панели.",...(D=(v=r.parameters)==null?void 0:v.docs)==null?void 0:D.description}}};var f,C,F,A,R;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: 'Тест: выбор и стрелки',
  tags: ['!autodocs'],
  play: async ({
    canvas,
    args
  }) => {
    const day = canvas.getByRole('button', {
      name: /среда, 16 июля 2025/
    });
    await userEvent.click(day);
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await expect(day).toHaveAttribute('aria-pressed', 'true');
    // arrows move between the days: right from Wed 16 → Thu 17, down → Thu 24
    day.focus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('button', {
      name: /четверг, 17 июля 2025/
    })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(canvas.getByRole('button', {
      name: /четверг, 24 июля 2025/
    })).toHaveFocus();
    canvas.getByRole('button', {
      name: /вторник, 22 июля 2025/
    }).focus();
    await userEvent.keyboard('{ArrowLeft}');
    await expect(canvas.getByRole('button', {
      name: /понедельник, 21 июля 2025/
    })).toHaveFocus();
  }
}`,...(F=(C=s.parameters)==null?void 0:C.docs)==null?void 0:F.source},description:{story:"Выбор, стрелки и Tab: вправо и вниз по дням, влево из вторника в понедельник 21 июля.",...(R=(A=s.parameters)==null?void 0:A.docs)==null?void 0:R.description}}};var T,h,k,H,S;i.parameters={...i.parameters,docs:{...(T=i.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Кейс · Выбор даты: кнопка «Выбрать»',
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
  render: function Render(args) {
    const [day, setDay] = useState<Date | null>(new Date(2025, 6, 12));
    return <div style={{
      display: 'grid',
      gap: 16
    }}>
        <Calendar {...args} defaultValue={undefined} value={day} onValueChange={setDay} />
        <Button fullWidth disabled={!day} data-testid="picked">
          {day ? \`Выбрать \${formatDate(day)}\` : 'Выбрать дату'}
        </Button>
      </div>;
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByTestId('picked')).toHaveTextContent('Выбрать 12 июл');
    await userEvent.click(canvas.getByRole('button', {
      name: /среда, 16 июля 2025/
    }));
    await waitFor(() => expect(canvas.getByTestId('picked')).toHaveTextContent('Выбрать 16 июл'));
  }
}`,...(k=(h=i.parameters)==null?void 0:h.docs)==null?void 0:k.source},description:{story:"Figma «Выбор даты» → кнопка внизу: «Выбрать 12 июл». Подпись берётся из выбранного дня (`formatDate`), пока дня нет, кнопка неактивна.",...(S=(H=i.parameters)==null?void 0:H.docs)==null?void 0:S.description}}};var I,_,j,O,W;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Главная, туда и обратно',
  tags: ['status:new'],
  parameters: {
    controls: {
      disable: true
    },
    layout: 'fullscreen'
  },
  globals: {
    viewport: {
      value: 'mbank393',
      isRotated: false
    }
  },
  render: function Render() {
    const [period, setPeriod] = useState<CalendarRange>({
      start: null,
      end: null
    });
    const [oneWay, setOneWay] = useState(false);
    const {
      start,
      end
    } = period;
    const cta = end ? \`Выбрать \${formatDateRange(start!, end)}\` : 'Без обратного билета';
    return <div style={{
      display: 'grid',
      gap: 16,
      paddingBottom: 96
    }}>
        <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 8
      }}>
          <FieldBox label="Когда" value={start && formatDate(start, {
          weekday: true
        })} />
          <FieldBox label="Обратно" value={end && formatDate(end, {
          weekday: true,
          from: start
        })} />
        </div>
        <Calendar mode="range" month={SEARCH_MONTH} min={SEARCH_TODAY} range={period} onRangeChange={next => {
        setOneWay(false);
        setPeriod(next);
      }} dayPrice={() => SEARCH_DAY_PRICE} />
        {start && <div data-testid="panel" style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        padding: 16,
        background: 'var(--color-bg-surface)'
      }}>
            <Button fullWidth data-testid="cta" onClick={() => setOneWay(!end)}>
              {cta}
            </Button>
          </div>}
        <output data-testid="oneway" hidden>
          {oneWay ? 'one-way' : ''}
        </output>
      </div>;
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.queryByTestId('panel')).toBeNull();
    const depart = canvas.getByRole('button', {
      name: /четверг, 16 января 2025/
    });
    await userEvent.click(depart);
    await expect(depart).toHaveAttribute('aria-pressed', 'true');
    await expect(canvas.getByTestId('cta')).toHaveTextContent('Без обратного билета');
    // the period is picked: the day between is in the band, the return is chosen
    await userEvent.click(canvas.getByRole('button', {
      name: /суббота, 25 января 2025/
    }));
    await expect(canvas.getByRole('button', {
      name: /суббота, 25 января 2025/
    })).toHaveAttribute('aria-pressed', 'true');
    await expect(depart.closest('[role="gridcell"]')).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('button', {
      name: /пятница, 17 января 2025, в периоде/
    })).toBeInTheDocument();
    await expect(canvas.getByTestId('cta')).toHaveTextContent('Выбрать 16 — 25 янв');
    // a new tap after a full period starts a new one: the return is cleared
    await userEvent.click(canvas.getByRole('button', {
      name: /понедельник, 20 января 2025/
    }));
    await expect(canvas.getByRole('button', {
      name: /суббота, 25 января 2025/
    })).toHaveAttribute('aria-pressed', 'false');
    await expect(canvas.getByTestId('cta')).toHaveTextContent('Без обратного билета');
    // the one-way button
    await userEvent.click(canvas.getByTestId('cta'));
    await expect(canvas.getByTestId('oneway')).toHaveTextContent('one-way');
  }
}`,...(j=(_=d.parameters)==null?void 0:_.docs)==null?void 0:j.source},description:{story:`Figma «Когда» (2387:11945 и 2387:11955): первый тап — «Когда», второй — «Обратно», дни между ними залиты.
Внизу панель: «Без обратного билета» после одной даты, «Выбрать 16 — 25 янв» после двух. Цена 17 890 под каждым днём.`,...(W=(O=d.parameters)==null?void 0:O.docs)==null?void 0:W.description}}};const e4=Object.freeze(Object.defineProperty({__proto__:null,Controlled:i,KeyboardTest:s,Playground:r,RoundTripCase:d,__namedExportsOrder:U,default:G},Symbol.toStringTag,{value:"Module"}));export{e4 as C,r as P,d as R,i as a};
