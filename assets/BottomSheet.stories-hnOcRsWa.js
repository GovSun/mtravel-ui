import{j as u,r as l}from"./iframe-YIJmw91d.js";import{B as k}from"./BottomSheet-DgJy2auP.js";import{S as t0}from"./SectionTitle-BDyHwyxS.js";import{C as I}from"./Cell-Djy-G5Dn.js";import{B as c}from"./Button-Bl1F7_F8.js";import{C as r0}from"./Checkbox-YMfeFQPp.js";import{F as a0}from"./Field-D7eSjFhC.js";import{C as n0}from"./Counter-BcDe33EO.js";const{expect:a,fn:s0,userEvent:T,waitFor:f,within:v}=__STORYBOOK_MODULE_TEST__,o0={title:"Components/BottomSheet",tags:["status:prod"],component:k,parameters:{layout:"fullscreen",docs:{story:{inline:!1,iframeHeight:700}},design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=162-687"}},args:{header:"left",title:"Заголовок",description:"Описание",showHandle:!0,showClose:!0,topBar:!0,dismissible:!0,withPrimary:!0,withSecondary:!0},argTypes:{header:{control:"inline-radio",options:["none","left","center"]},title:{control:"text"},description:{control:"text"},open:{control:!1},defaultOpen:{control:!1},onOpenChange:{control:!1},primaryAction:{control:!1},secondaryAction:{control:!1},footer:{control:!1},initialFocus:{control:!1},children:{control:!1}}};function O({children:t}){return u.jsx("main",{style:{display:"grid",placeItems:"center",minHeight:"100dvh",padding:"var(--spacing-lg)",boxSizing:"border-box",background:"var(--color-bg-surface)"},children:t})}const d=({height:t=160,label:e="Слот: вставьте свой контент"})=>u.jsx("div",{className:"im-16-r",style:{display:"grid",placeItems:"center",height:t,margin:0,borderRadius:"var(--radius-xl)",background:"var(--color-bg-sunken-subtle)",color:"var(--color-text-tertiary)"},children:e});function o({startOpen:t=!1,children:e,...r}){const[n,i]=l.useState(t);return u.jsxs(O,{children:[u.jsx(c,{onClick:()=>i(!0),"aria-haspopup":"dialog",children:"Открыть шторку"}),u.jsx(k,{...r,open:n,onOpenChange:i,children:e})]})}const m={name:"Песочница",render:({withPrimary:t,withSecondary:e,...r})=>u.jsx(o,{...r,primaryAction:t?{label:"Основная кнопка"}:void 0,secondaryAction:e?{label:"Вторичная кнопка"}:void 0,children:u.jsx("div",{style:{padding:"0 var(--spacing-lg)"},children:u.jsx(d,{})})})},N=(t,e)=>({parameters:{controls:{disable:!0}},render:()=>u.jsx(o,{startOpen:!0,header:t,title:e?"Заголовок":void 0,description:e?"Описание":void 0,"aria-label":"Шторка без заголовка",primaryAction:{label:"Основная кнопка"},secondaryAction:{label:"Вторичная кнопка"},children:u.jsx("div",{style:{padding:"0 var(--spacing-lg)"},children:u.jsx(d,{})})})}),E={name:"Header: None",...N("none",!1)},g={name:"Header: Top left",...N("left",!0)},B={name:"Header: Top center",...N("center",!0)},y={name:"Header: None без Top bar",parameters:{controls:{disable:!0}},render:()=>u.jsx(o,{startOpen:!0,header:"none",topBar:!1,"aria-label":"Как работает сканирование?",primaryAction:{label:"Понятно"},children:u.jsx("div",{style:{padding:"0 var(--spacing-lg)"},children:u.jsx(t0,{as:"h2",size:20,subtitle:"Наведите камеру на документ, мы автоматически заполним данные пассажира",children:"Как работает сканирование?"})})})},A={name:"Кейс · Оформление: условия возврата",parameters:{controls:{disable:!0}},render:()=>u.jsxs(o,{startOpen:!0,header:"left",title:"Условия возврата",primaryAction:{label:"Понятно"},children:[u.jsx(I,{title:"Отмена за 1 день — вернём от 100% суммы",divider:!0}),u.jsx(I,{title:"Отмена за 5 день — вернём 20% суммы"})]})},x={name:"Тест: длинный контент",parameters:{controls:{disable:!0}},render:()=>u.jsx(o,{startOpen:!0,header:"left",title:"Условия отмены",description:"Обновлено 9 ноя",primaryAction:{label:"Понятно"},children:u.jsx("ol",{style:{margin:0,padding:"0 var(--spacing-lg) var(--spacing-lg) 36px"},children:Array.from({length:40},(t,e)=>u.jsxs("li",{className:"im-16-r",style:{padding:"6px 0",color:"var(--color-text-primary)"},children:["Пункт ",e+1,". Бесплатная отмена за 24 часа до начала, после этого возвращается половина суммы."]},e))})})},h={name:"Тест: иллюстрация 148 px",parameters:{controls:{disable:!0}},render:()=>u.jsx(o,{startOpen:!0,title:"Иллюстрация",description:"Слот для картинки",illustration:u.jsx("div",{"aria-hidden":"true",style:{width:148,height:148,borderRadius:"var(--radius-xl)",background:"var(--color-bg-sunken-muted)"}}),primaryAction:{label:"Понятно"},children:u.jsx("div",{style:{padding:"0 var(--spacing-lg)"},children:u.jsx(d,{height:80})})})};function i0(){const[t,e]=l.useState(!0),[r,n]=l.useState(1),[i,s]=l.useState(0),p=(R,j,$4,u0,e0)=>u.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px var(--spacing-lg)"},children:[u.jsxs("div",{children:[u.jsx("p",{className:"im-16-m",style:{margin:0},children:R}),u.jsx("p",{className:"im-14-r",style:{margin:"2px 0 0",color:"var(--color-text-tertiary)"},children:j})]}),u.jsx(n0,{value:$4,onValueChange:u0,min:e0,max:9,"aria-label":R})]});return u.jsxs(O,{children:[u.jsx(c,{onClick:()=>e(!0),children:"1 участник"}),u.jsxs(k,{open:t,onOpenChange:e,header:"left",title:"Участники",footer:u.jsxs("div",{style:{display:"flex",gap:"var(--spacing-sm)"},children:[u.jsx(c,{variant:"secondary",size:48,fullWidth:!0,onClick:()=>(n(1),s(0)),children:"Сбросить"}),u.jsx(c,{size:48,fullWidth:!0,onClick:()=>e(!1),children:"Готово"})]}),children:[p("Взрослый","Старше 18 лет",r,n,1),p("Ребёнок","До 18 лет",i,s,0)]})]})}const b={name:"Кейс · Главная: участники",parameters:{controls:{disable:!0}},render:()=>u.jsx(i0,{})},l0=["Проживание","Питание","Бассейн и СПА","Гид","Подъёмник","Инструктор","Экипировка","Фото и видео","Аренда авто"];function c0(){const[t,e]=l.useState(!0),[r,n]=l.useState(new Set(["Гид"])),i=(s,p)=>n(R=>{const j=new Set(R);return p?j.add(s):j.delete(s),j});return u.jsxs(O,{children:[u.jsx(c,{onClick:()=>e(!0),children:"Удобства"}),u.jsx(k,{open:t,onOpenChange:e,header:"left",title:"Удобства",footer:u.jsxs("div",{style:{display:"flex",gap:"var(--spacing-sm)"},children:[u.jsx(c,{variant:"secondary",size:48,fullWidth:!0,onClick:()=>n(new Set),children:"Сбросить"}),u.jsx(c,{size:48,fullWidth:!0,onClick:()=>e(!1),children:"Применить"})]}),children:u.jsx("div",{style:{display:"grid",gap:4,padding:"0 var(--spacing-lg)"},children:l0.map(s=>u.jsx(r0,{size:24,checked:r.has(s),onCheckedChange:p=>i(s,p),style:{minHeight:44},children:s},s))})})]})}const D={name:"Кейс · Фильтры: Удобства",parameters:{controls:{disable:!0}},render:()=>u.jsx(c0,{})};function d0(){const[t,e]=l.useState(!0),[r,n]=l.useState("");return u.jsxs(O,{children:[u.jsx(c,{onClick:()=>e(!0),children:"Откуда"}),u.jsx(k,{open:t,onOpenChange:e,header:"left",title:"Город",primaryAction:{label:"Готово",onClick:()=>e(!1)},children:u.jsx("div",{style:{padding:"0 var(--spacing-lg)"},children:u.jsx(a0,{label:"Город",value:r,onValueChange:n,autoComplete:"off",enterKeyHint:"done"})})})]})}const F={name:"Тест: поле и клавиатура",parameters:{controls:{disable:!0}},render:()=>u.jsx(d0,{})},C={name:"Не закрывается жестом",parameters:{controls:{disable:!0}},render:()=>u.jsx(o,{startOpen:!0,dismissible:!1,title:"Подтвердите",description:"Свайп, фон и Escape отключены",primaryAction:{label:"Подтвердить"},children:u.jsx("div",{style:{padding:"0 var(--spacing-lg)"},children:u.jsx(d,{height:120})})})},Z4=()=>v(document.body).queryByRole("dialog"),w={name:"Тест: ✕ закрывает, фокус возвращается",parameters:{controls:{disable:!0}},render:()=>u.jsx(o,{title:"Заголовок",primaryAction:{label:"Основная кнопка",onClick:s0()},children:u.jsx(d,{})}),play:async({canvasElement:t})=>{const e=v(t).getByRole("button",{name:"Открыть шторку"});await T.click(e);const r=v(document.body);await f(()=>a(r.getByRole("dialog",{name:"Заголовок"})).toBeInTheDocument()),await a(r.getByRole("dialog")).toHaveAttribute("aria-modal","true"),await f(()=>a(r.getByRole("dialog")).toHaveFocus()),await T.click(r.getByRole("button",{name:"Закрыть"})),await f(()=>a(Z4()).toBeNull(),{timeout:3e3}),await a(e).toHaveFocus()}},H={name:"Тест: Escape закрывает, Tab не уходит из шторки",parameters:{controls:{disable:!0}},render:()=>u.jsx(o,{title:"Заголовок",primaryAction:{label:"Основная кнопка"},secondaryAction:{label:"Вторичная кнопка"},children:u.jsx(d,{})}),play:async({canvasElement:t})=>{const e=v(t).getByRole("button",{name:"Открыть шторку"});await T.click(e);const r=v(document.body);await f(()=>a(r.getByRole("dialog")).toHaveFocus());const n=r.getByRole("dialog");for(let i=0;i<6;i++)await T.tab(),await a(n.contains(document.activeElement)).toBe(!0);await T.keyboard("{Escape}"),await f(()=>a(Z4()).toBeNull(),{timeout:3e3}),await a(e).toHaveFocus()}},S={name:"Тест: ref и data-* на диалоге",parameters:{controls:{disable:!0}},render:()=>u.jsx(o,{startOpen:!0,title:"Заголовок","data-testid":"sheet",style:{"--probe":"1"},children:u.jsx(d,{height:80})}),play:async()=>{const t=v(document.body);await f(()=>a(t.getByTestId("sheet")).toBeInTheDocument()),await a(t.getByTestId("sheet")).toHaveAttribute("role","dialog"),await a(t.getByTestId("sheet").style.getPropertyValue("--probe")).toBe("1")}},p0=["Playground","HeaderNone","HeaderLeft","HeaderCenter","HeaderNoneNoTopBar","ReturnPolicyCase","LongContent","WithIllustration","CaseParticipants","CaseFilters","FieldTest","NotDismissible","TestCloseButton","TestEscape","TestRefAndRest"];var P,_,V,z,W;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Песочница',
  render: ({
    withPrimary,
    withSecondary,
    ...args
  }) => <Harness {...args} primaryAction={withPrimary ? {
    label: 'Основная кнопка'
  } : undefined} secondaryAction={withSecondary ? {
    label: 'Вторичная кнопка'
  } : undefined}>
      <div style={{
      padding: '0 var(--spacing-lg)'
    }}>
        <Slot />
      </div>
    </Harness>
}`,...(V=(_=m.parameters)==null?void 0:_.docs)==null?void 0:V.source},description:{story:`Попробуйте: потяните за ручку или заголовок вниз, бросьте шторку, потяните вверх (резинка), схватите шторку во время
анимации. Тап по фону, ✕ и Escape тоже закрывают. Скорость и Reduced motion переключаются в тулбаре «Motion».`,...(W=(z=m.parameters)==null?void 0:z.docs)==null?void 0:W.description}}};var M,L,K,G,U;E.parameters={...E.parameters,docs:{...(M=E.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Header: None',
  ...figmaVariant('none', false)
}`,...(K=(L=E.parameters)==null?void 0:L.docs)==null?void 0:K.source},description:{story:"Figma Header = None: ✕ 36 px (иконка 24) и 24-пиксельная полоса «Top bar», контент ниже.",...(U=(G=E.parameters)==null?void 0:G.docs)==null?void 0:U.description}}};var q,J,X,Y,Q;g.parameters={...g.parameters,docs:{...(q=g.parameters)==null?void 0:q.docs,source:{originalSource:`{
  name: 'Header: Top left',
  ...figmaVariant('left', true)
}`,...(X=(J=g.parameters)==null?void 0:J.docs)==null?void 0:X.source},description:{story:"Figma Header = Top left: ✕ 36 px (иконка 24), заголовок IM-24 B и описание IM-16 R слева.",...(Q=(Y=g.parameters)==null?void 0:Y.docs)==null?void 0:Q.description}}};var Z,$,u4,e4,t4;B.parameters={...B.parameters,docs:{...(Z=B.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: 'Header: Top center',
  ...figmaVariant('center', true)
}`,...(u4=($=B.parameters)==null?void 0:$.docs)==null?void 0:u4.source},description:{story:"Figma Header = Top center: заголовок по центру.",...(t4=(e4=B.parameters)==null?void 0:e4.docs)==null?void 0:t4.description}}};var r4,a4,n4,s4,o4;y.parameters={...y.parameters,docs:{...(r4=y.parameters)==null?void 0:r4.docs,source:{originalSource:`{
  name: 'Header: None без Top bar',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Harness startOpen header="none" topBar={false} aria-label="Как работает сканирование?" primaryAction={{
    label: 'Понятно'
  }}>
      <div style={{
      padding: '0 var(--spacing-lg)'
    }}>
        <SectionTitle as="h2" size={20} subtitle="Наведите камеру на документ, мы автоматически заполним данные пассажира">
          Как работает сканирование?
        </SectionTitle>
      </div>
    </Harness>
}`,...(n4=(a4=y.parameters)==null?void 0:a4.docs)==null?void 0:n4.source},description:{story:"Header = None без слоя Top bar (`topBar={false}`): заголовок в слоте стоит на 12 px ниже ручки, ✕ перекрывает угол.\nТак сделаны шторки ЖД «Как работает сканирование» (1488:205645) и «Не удалось считать данные» (1488:205547).",...(o4=(s4=y.parameters)==null?void 0:s4.docs)==null?void 0:o4.description}}};var i4,l4,c4,d4,p4;A.parameters={...A.parameters,docs:{...(i4=A.parameters)==null?void 0:i4.docs,source:{originalSource:`{
  name: 'Кейс · Оформление: условия возврата',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Harness startOpen header="left" title="Условия возврата" primaryAction={{
    label: 'Понятно'
  }}>
      <Cell title="Отмена за 1 день — вернём от 100% суммы" divider />
      <Cell title="Отмена за 5 день — вернём 20% суммы" />
    </Harness>
}`,...(c4=(l4=A.parameters)==null?void 0:l4.docs)==null?void 0:c4.source},description:{story:`Figma «Оформление заказа» → шторка «Условия возврата» (1705:214334): заголовок слева, две строки условий и «Понятно» внизу.
Текст строк взят из макета.`,...(p4=(d4=A.parameters)==null?void 0:d4.docs)==null?void 0:p4.description}}};var m4,E4,g4,B4,y4;x.parameters={...x.parameters,docs:{...(m4=x.parameters)==null?void 0:m4.docs,source:{originalSource:`{
  name: 'Тест: длинный контент',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Harness startOpen header="left" title="Условия отмены" description="Обновлено 9 ноя" primaryAction={{
    label: 'Понятно'
  }}>
      <ol style={{
      margin: 0,
      padding: '0 var(--spacing-lg) var(--spacing-lg) 36px'
    }}>
        {Array.from({
        length: 40
      }, (_, i) => <li key={i} className="im-16-r" style={{
        padding: '6px 0',
        color: 'var(--color-text-primary)'
      }}>
            Пункт {i + 1}. Бесплатная отмена за 24 часа до начала, после этого возвращается половина суммы.
          </li>)}
      </ol>
    </Harness>
}`,...(g4=(E4=x.parameters)==null?void 0:E4.docs)==null?void 0:g4.source},description:{story:"Тест прокрутки: контент выше экрана, шапка и кнопки на месте. Не кейс дизайна.",...(y4=(B4=x.parameters)==null?void 0:B4.docs)==null?void 0:y4.description}}};var A4,x4,h4,b4,D4;h.parameters={...h.parameters,docs:{...(A4=h.parameters)==null?void 0:A4.docs,source:{originalSource:`{
  name: 'Тест: иллюстрация 148 px',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Harness startOpen title="Иллюстрация" description="Слот для картинки" illustration={<div aria-hidden="true" style={{
    width: 148,
    height: 148,
    borderRadius: 'var(--radius-xl)',
    background: 'var(--color-bg-sunken-muted)'
  }} />} primaryAction={{
    label: 'Понятно'
  }}>
      <div style={{
      padding: '0 var(--spacing-lg)'
    }}>
        <Slot height={80} />
      </div>
    </Harness>
}`,...(h4=(x4=h.parameters)==null?void 0:x4.docs)==null?void 0:h4.source},description:{story:"Тест слота иллюстрации: Figma IMG 148 px между ручкой и заголовком. Не кейс дизайна.",...(D4=(b4=h.parameters)==null?void 0:b4.docs)==null?void 0:D4.description}}};var F4,C4,f4,v4,j4;b.parameters={...b.parameters,docs:{...(F4=b.parameters)==null?void 0:F4.docs,source:{originalSource:`{
  name: 'Кейс · Главная: участники',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <ParticipantsDemo />
}`,...(f4=(C4=b.parameters)==null?void 0:C4.docs)==null?void 0:f4.source},description:{story:`Figma «Главная» → «Редактирование кол-во участников» (2254:34769); та же шторка на «Оформлении» (1338:110029).
«Взрослый — старше 18 лет» (от 1), «Ребёнок — до 18 лет» (от 0), внизу «Сбросить» и «Готово».`,...(j4=(v4=b.parameters)==null?void 0:v4.docs)==null?void 0:j4.description}}};var w4,H4,S4,T4,k4;D.parameters={...D.parameters,docs:{...(w4=D.parameters)==null?void 0:w4.docs,source:{originalSource:`{
  name: 'Кейс · Фильтры: Удобства',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <FiltersDemo />
}`,...(S4=(H4=D.parameters)==null?void 0:H4.docs)==null?void 0:S4.source},description:{story:"Figma «Результаты» → «Фильтрация», шторка «Удобства» (638:2975): список Checkbox, внизу «Сбросить» и «Применить».",...(k4=(T4=D.parameters)==null?void 0:T4.docs)==null?void 0:k4.description}}};var R4,O4,N4,I4,P4;F.parameters={...F.parameters,docs:{...(R4=F.parameters)==null?void 0:R4.docs,source:{originalSource:`{
  name: 'Тест: поле и клавиатура',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <FieldDemo />
}`,...(N4=(O4=F.parameters)==null?void 0:O4.docs)==null?void 0:N4.source},description:{story:"Test fixture, not a design case: a field inside the sheet. When the on-screen keyboard opens, the sheet and its footer\nlift above it (`--keyboard-inset` from `visualViewport`); scripts/check-sheet-sync.mjs fakes the keyboard on it.",...(P4=(I4=F.parameters)==null?void 0:I4.docs)==null?void 0:P4.description}}};var _4,V4,z4,W4,M4;C.parameters={...C.parameters,docs:{...(_4=C.parameters)==null?void 0:_4.docs,source:{originalSource:`{
  name: 'Не закрывается жестом',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Harness startOpen dismissible={false} title="Подтвердите" description="Свайп, фон и Escape отключены" primaryAction={{
    label: 'Подтвердить'
  }}>
      <div style={{
      padding: '0 var(--spacing-lg)'
    }}>
        <Slot height={120} />
      </div>
    </Harness>
}`,...(z4=(V4=C.parameters)==null?void 0:V4.docs)==null?void 0:z4.source},description:{story:"Закрыть нельзя ни свайпом, ни фоном, ни Escape: шторка упирается и возвращается. ✕ и кнопки работают.",...(M4=(W4=C.parameters)==null?void 0:W4.docs)==null?void 0:M4.description}}};var L4,K4,G4;w.parameters={...w.parameters,docs:{...(L4=w.parameters)==null?void 0:L4.docs,source:{originalSource:`{
  name: 'Тест: ✕ закрывает, фокус возвращается',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Harness title="Заголовок" primaryAction={{
    label: 'Основная кнопка',
    onClick: fn()
  }}>
      <Slot />
    </Harness>,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Открыть шторку'
    });
    await userEvent.click(trigger);
    const body = within(document.body);
    await waitFor(() => expect(body.getByRole('dialog', {
      name: 'Заголовок'
    })).toBeInTheDocument());
    await expect(body.getByRole('dialog')).toHaveAttribute('aria-modal', 'true');
    await waitFor(() => expect(body.getByRole('dialog')).toHaveFocus());
    await userEvent.click(body.getByRole('button', {
      name: 'Закрыть'
    }));
    await waitFor(() => expect(dialog()).toBeNull(), {
      timeout: 3000
    });
    await expect(trigger).toHaveFocus();
  }
}`,...(G4=(K4=w.parameters)==null?void 0:K4.docs)==null?void 0:G4.source}}};var U4,q4,J4;H.parameters={...H.parameters,docs:{...(U4=H.parameters)==null?void 0:U4.docs,source:{originalSource:`{
  name: 'Тест: Escape закрывает, Tab не уходит из шторки',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Harness title="Заголовок" primaryAction={{
    label: 'Основная кнопка'
  }} secondaryAction={{
    label: 'Вторичная кнопка'
  }}>
      <Slot />
    </Harness>,
  play: async ({
    canvasElement
  }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Открыть шторку'
    });
    await userEvent.click(trigger);
    const body = within(document.body);
    await waitFor(() => expect(body.getByRole('dialog')).toHaveFocus());
    const sheet = body.getByRole('dialog');
    for (let i = 0; i < 6; i++) {
      await userEvent.tab();
      await expect(sheet.contains(document.activeElement)).toBe(true);
    }
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog()).toBeNull(), {
      timeout: 3000
    });
    await expect(trigger).toHaveFocus();
  }
}`,...(J4=(q4=H.parameters)==null?void 0:q4.docs)==null?void 0:J4.source}}};var X4,Y4,Q4;S.parameters={...S.parameters,docs:{...(X4=S.parameters)==null?void 0:X4.docs,source:{originalSource:`{
  name: 'Тест: ref и data-* на диалоге',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Harness startOpen title="Заголовок" data-testid="sheet" style={{
    ['--probe' as string]: '1'
  }}>
      <Slot height={80} />
    </Harness>,
  play: async () => {
    const body = within(document.body);
    await waitFor(() => expect(body.getByTestId('sheet')).toBeInTheDocument());
    await expect(body.getByTestId('sheet')).toHaveAttribute('role', 'dialog');
    await expect(body.getByTestId('sheet').style.getPropertyValue('--probe')).toBe('1');
  }
}`,...(Q4=(Y4=S.parameters)==null?void 0:Y4.docs)==null?void 0:Q4.source}}};const b0=Object.freeze(Object.defineProperty({__proto__:null,CaseFilters:D,CaseParticipants:b,FieldTest:F,HeaderCenter:B,HeaderLeft:g,HeaderNone:E,HeaderNoneNoTopBar:y,LongContent:x,NotDismissible:C,Playground:m,ReturnPolicyCase:A,TestCloseButton:w,TestEscape:H,TestRefAndRest:S,WithIllustration:h,__namedExportsOrder:p0,default:o0},Symbol.toStringTag,{value:"Module"}));export{b as C,E as H,x as L,C as N,m as P,A as R,b0 as S,h as W,g as a,B as b,y as c,D as d};
