import{r as p,j as u}from"./iframe-YIJmw91d.js";import{D as Cu}from"./photos-D1Eacwwu.js";import{C as S}from"./Caption-C2s5GTuV.js";import{C as e,a as c}from"./Cell-Djy-G5Dn.js";import{b as o}from"./time-GGLynzOF.js";import{U as gu,a as xu}from"./people-C7XPdD_A.js";import{F as vu,C as Bu}from"./general-C65238YB.js";import{A as hu}from"./Avatar-BgCBB6EH.js";import{L as m}from"./places-lw7y_GkY.js";import{F as P}from"./FlagIcon-BwLn7Ogq.js";import{S as ku}from"./SectionTitle-BDyHwyxS.js";import{C as Du}from"./deprecated-BNOxGbPe.js";const{expect:a,fn:_,userEvent:G,waitFor:N,within:T}=__STORYBOOK_MODULE_TEST__,z="kg",Au=Cu.kettik,wu="https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=47-163",M={none:void 0,Часы:u.jsx(o,{}),Пин:u.jsx(m,{})},yu={title:"Components/Cell",tags:["status:prod"],component:e,parameters:{design:{type:"figma",url:wu},layout:"fullscreen"},args:{title:"Заголовок",background:!1,skeleton:!1,divider:!1,dividerVariant:"inset",disclosure:!0,onClick:_()},argTypes:{title:{control:"text"},subtitle:{control:"text"},label:{control:"text"},icon:{control:"select",options:Object.keys(M),mapping:M},iconSize:{control:"inline-radio",options:[32,40]},dividerVariant:{control:"inline-radio",options:["inset","full"]},disclosure:{control:"boolean"},leading:{control:!1},onClick:{control:!1},forcePressed:{control:!1},centerVariant:{control:"inline-radio",options:[void 0,"title","title-subtitle","label-title"]}},decorators:[s=>u.jsx("div",{style:{width:393,maxWidth:"100%",background:"var(--color-bg-surface)"},children:u.jsx(s,{})})]},I=({children:s,first:n=!1})=>u.jsx("div",{style:{paddingTop:n?0:24},children:u.jsx(ku,{as:"h3",size:18,children:s})}),E={},b={name:"Нажатие",parameters:{controls:{disable:!0}},render:()=>{const[s,n]=p.useState(!0),[i,t]=p.useState(!1),[r,l]=p.useState(!0);return u.jsxs("div",{style:{display:"grid",gap:24,padding:16,maxWidth:393},children:[u.jsxs("div",{children:[u.jsx(S,{children:"С шевроном, строка на странице: сжимается содержимое"}),u.jsx(e,{title:"Бишкек",subtitle:"340 предложений",icon:u.jsx(m,{}),iconSize:40,disclosure:!0,divider:!0,onClick:()=>{}})]}),u.jsxs("div",{children:[u.jsx(S,{children:"С шевроном, карточка (Background): сжимается вся"}),u.jsx(e,{title:"Иссык-Куль",subtitle:"120 предложений",icon:u.jsx(m,{}),iconSize:40,background:!0,disclosure:!0,onClick:()=>{}})]}),u.jsxs("div",{"data-case":"controls",children:[u.jsx(S,{children:"С контролом: строка стоит, нажимается контрол"}),u.jsx(e,{title:"Уведомления",disclosure:u.jsx(c,{variant:"toggle",checked:s,onCheckedChange:n})}),u.jsx(e,{title:"Трансфер от отеля",disclosure:u.jsx(c,{variant:"checkbox",checked:i,onCheckedChange:t})})]}),u.jsxs("div",{"data-case":"check",children:[u.jsx(S,{children:"С галочкой: строка стоит, появляется галочка"}),u.jsx(e,{title:"Алматы",disclosure:u.jsx(c,{variant:"check",checked:r}),onClick:()=>l(d=>!d)})]})]})}},g={name:"Все варианты",parameters:{controls:{disable:!0}},render:()=>u.jsx("div",{style:{display:"grid",gap:24},children:[!1,!0].map(s=>u.jsxs("div",{style:{display:"grid",gap:12,padding:s?"0 16px":0},children:[u.jsx(S,{children:s?"Background = True":"Background = False"}),[!1,!0].map(n=>u.jsxs("div",{style:{display:"grid",gap:4},children:[u.jsx(S,{children:n?"State = Shimmer":"State = Default"}),u.jsx(e,{title:"Заголовок",background:s,skeleton:n,disclosure:!0}),u.jsx(e,{title:"Заголовок",icon:u.jsx(o,{}),iconSize:32,background:s,skeleton:n,disclosure:!0}),u.jsx(e,{title:"Заголовок",icon:u.jsx(o,{}),iconSize:40,background:s,skeleton:n,disclosure:!0}),u.jsx(e,{title:"Icon 20: текст в 12 от иконки",icon:u.jsx(o,{}),iconSize:20,background:s,skeleton:n,disclosure:!0}),!n&&u.jsx(e,{title:"Icon full 32: флаг на весь слот",leading:u.jsx(P,{country:z,size:32}),iconSize:32,background:s,disclosure:!0}),!n&&u.jsx(e,{title:"Icon full 40",leading:u.jsx(P,{country:z,size:40}),iconSize:40,background:s,disclosure:!0})]},String(n)))]},String(s)))})},C={name:"Иконка слева: зазор 12 от видимого края",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:4},children:[u.jsx(e,{title:"Трансфер",subtitle:"Icon 20",icon:u.jsx(o,{}),iconSize:20,divider:!0}),u.jsx(e,{title:"Кыргызстан",subtitle:"Icon full 32",leading:u.jsx(P,{country:z,size:32}),iconSize:32,divider:!0}),u.jsx(e,{title:"Кыргызстан",subtitle:"Icon full 40",leading:u.jsx(P,{country:z,size:40}),iconSize:40,divider:!0}),u.jsx(e,{title:"Для сравнения: Icon 32",subtitle:"иконка 20 в боксе 32",icon:u.jsx(o,{}),iconSize:32,divider:!0})]})},x={name:"Строки текста",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid"},children:[u.jsx(e,{title:"Заголовок",disclosure:!0}),u.jsx(e,{title:"Бишкек",subtitle:"29 мая · 1 участник",icon:u.jsx(o,{}),iconSize:40,disclosure:!0}),u.jsx(e,{label:"Участники",title:"2 человека",icon:u.jsx(gu,{}),disclosure:!0})]})},v={name:"Разделитель",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:16},children:[u.jsx(e,{title:"Inset",subtitle:"Линия начинается под текстом",icon:u.jsx(m,{}),iconSize:40,divider:!0}),u.jsx(e,{title:"Full",subtitle:"Линия во всю ширину",icon:u.jsx(m,{}),iconSize:40,divider:!0,dividerVariant:"full"}),u.jsx("div",{style:{padding:"0 16px"},children:u.jsx(e,{background:!0,title:"На карточке",subtitle:"Линия divider/border/on-sunken",icon:u.jsx(m,{}),divider:!0})})]})},ju=[{id:"bishkek",title:"Бишкек",sub:"29 мая · 1 участник"}],H=[{id:"bishkek",title:"Бишкек",sub:"340 предложений · Кыргызстан"},{id:"karakol",title:"Каракол",sub:"340 предложений · Кыргызстан"},{id:"almaty",title:"Алматы",sub:"340 предложений · Казахстан"},{id:"astana",title:"Астана",sub:"340 предложений · Казахстан"},{id:"kok-bel",title:"Кок-Бел",sub:"4 предложения · Кыргызстан"},{id:"ala-archa",title:"Ала-Арча",sub:"12 предложений · Кыргызстан"},{id:"cholpon-ata",title:"Чолпон - Ата",sub:"340 предложений · Кыргызстан"},{id:"samarkand",title:"Самарканд",sub:"340 предложений · Узбекистан"},{id:"tashkent",title:"Ташкент",sub:"12 предложений · Узбекистан"},{id:"bukhara",title:"Бухара",sub:"34 предложения · Узбекистан"}],B={name:"Кейсы · Куда отправимся",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:function(){const[n,i]=p.useState(null);return u.jsxs("div",{"aria-label":"Куда отправимся?",children:[u.jsx(I,{first:!0,children:"Недавно искали"}),ju.map(t=>u.jsx(e,{title:t.title,subtitle:t.sub,icon:u.jsx(o,{}),iconSize:40,onClick:()=>i(t.title)},t.id)),u.jsx(I,{children:"Популярные направления"}),H.map((t,r)=>u.jsx(e,{title:t.title,subtitle:t.sub,icon:u.jsx(m,{}),iconSize:40,divider:r<H.length-1,onClick:()=>i(t.title)},t.id)),u.jsx("output",{style:{display:"block",padding:16},className:"im-12-r",children:n?`Выбрано: ${n}`:"Ничего не выбрано"})]})}},O=8,h={name:"Кейсы · Участники со счётчиком",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:function(){const[n,i]=p.useState(1),[t,r]=p.useState(0),l=n+t;return u.jsxs("div",{children:[u.jsx(e,{title:"Взрослый",subtitle:"Старше 18 лет",disclosure:u.jsx(c,{variant:"counter",counter:{value:n,onValueChange:i,min:1,max:O-t,incrementLabel:"Добавить взрослого",decrementLabel:"Убрать взрослого"}})}),u.jsx(e,{title:"Ребёнок",subtitle:"До 18 лет",disclosure:u.jsx(c,{variant:"counter",counter:{value:t,onValueChange:r,min:0,max:O-n,incrementLabel:"Добавить ребёнка",decrementLabel:"Убрать ребёнка"}})}),u.jsx("output",{style:{display:"block",padding:16},className:"im-12-r","aria-live":"polite",children:l===O?"Больше 8 человек добавить нельзя":`Участников: ${l}`})]})}},Fu=["Экскурсии","Фотосессии","Походы","Оздоровление","Мастер-классы","Квесты","Экскурсионные туры","Активный отдых","Мероприятия","Красота","Тур","Прогулки","Для детей","Другое"],fu=["Пешком","На автомобиле","На автобусе"],k={name:"Кейсы · Фильтры",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:function(){const[n,i]=p.useState(new Set(["Экскурсии"])),t=r=>u.jsx(e,{title:r,disclosure:u.jsx(c,{variant:"checkbox",checked:n.has(r),onCheckedChange:l=>i(d=>{const L=new Set(d);return l?L.add(r):L.delete(r),L})})},r);return u.jsxs("div",{children:[u.jsx(I,{first:!0,children:"Вид активности"}),Fu.map(t),u.jsx(I,{children:"Способ передвижения"}),fu.map(t),u.jsx(e,{title:"Трансфер от отеля",subtitle:"Заберут из отеля и привезут обратно",icon:u.jsx(o,{}),iconSize:32,disclosure:u.jsx(c,{variant:"checkbox",checked:n.has("Трансфер от отеля"),onCheckedChange:r=>i(l=>{const d=new Set(l);return r?d.add("Трансфер от отеля"):d.delete("Трансфер от отеля"),d})})})]})},play:async({canvasElement:s})=>{const n=T(s),i=n.getByRole("checkbox",{name:"Походы"});await a(i).not.toBeChecked(),await G.click(n.getByText("Походы")),await a(i).toBeChecked()}},V={display:"inline-grid",placeItems:"center",width:32,height:32,borderRadius:12,background:"var(--color-icon-accent)",color:"var(--color-icon-inverse-constant-primary)"},D={name:"Кейсы · Детали заказа",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>u.jsxs("div",{children:[u.jsx(I,{first:!0,children:"Детали заказа"}),u.jsx(e,{label:"Участники",title:"2 человека",leading:u.jsx("span",{style:V,children:u.jsx(gu,{})}),divider:!0,disclosure:!0,onClick:()=>{}}),u.jsx(e,{title:"Анна Иванова",subtitle:"+996 (555) 00 00 00",leading:u.jsx("span",{style:V,children:u.jsx(xu,{size:20})}),disclosure:!0,onClick:()=>{}}),u.jsx(I,{children:"Условия возврата"}),u.jsx("div",{style:{padding:"0 16px"},children:u.jsx(e,{background:!0,title:"Правила возврата",subtitle:"Ознакомьтесь перед оплатой",icon:u.jsx(vu,{}),iconSize:40,iconBackground:!1,disclosure:!0,onClick:()=>{}})})]})},A={name:"Тест: тап и клавиатура",args:{title:"Каракол",onClick:_()},play:async({canvasElement:s,args:n})=>{const t=T(s).getByRole("button",{name:/Каракол/});await G.click(t),await a(n.onClick).toHaveBeenCalledTimes(1),t.focus(),await G.keyboard("{Enter}"),await N(()=>a(n.onClick).toHaveBeenCalledTimes(2)),t.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,button:0})),await N(()=>a(t).toHaveAttribute("data-pressed")),t.dispatchEvent(new PointerEvent("pointerup",{bubbles:!0,button:0}))}},w={name:"Тест: disabled доходит до контрола",parameters:{controls:{disable:!0}},render:()=>u.jsx(e,{disabled:!0,title:"Сообщать о снижении цены",disclosure:u.jsx(c,{variant:"toggle"})}),play:async({canvasElement:s})=>{const n=T(s).getByRole("switch",{name:"Сообщать о снижении цены"});await a(n).toBeDisabled()}},y={name:"Тест: свои обработчики и ссылка",parameters:{controls:{disable:!0}},args:{onPointerDown:_()},render:s=>u.jsxs("div",{children:[u.jsx(e,{title:"Каракол",onClick:()=>{},onPointerDown:s.onPointerDown}),u.jsx(e,{title:"Правила сервиса",href:"#rules",target:"_blank"})]}),play:async({canvasElement:s,args:n})=>{const i=T(s),t=i.getByRole("button",{name:/Каракол/});t.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,button:0})),await N(()=>a(t).toHaveAttribute("data-pressed")),await a(n.onPointerDown).toHaveBeenCalledTimes(1),t.dispatchEvent(new PointerEvent("pointerup",{bubbles:!0,button:0}));const r=i.getByRole("link",{name:/Правила сервиса/});await a(r).toHaveAttribute("rel","noopener noreferrer"),await a(t.querySelector("div")).toBeNull()}},j={name:"Кейсы · Организатор",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>u.jsx("div",{style:{padding:"0 16px"},children:u.jsx(e,{background:!0,leading:u.jsx(hu,{src:Au,alt:"",size:40}),title:"Kettik",subtitle:"12 предложений",disclosure:!0,onClick:()=>{}})})},F={name:"Кейсы · Условия возврата",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>u.jsxs("div",{style:{padding:"0 16px"},children:[u.jsx(e,{subCell:!0,leading:u.jsx(R,{}),title:"Отмена за 1 день — вернём от 100% суммы"}),u.jsx(e,{subCell:!0,leading:u.jsx(R,{}),title:"Отмена за 5 день — вернём 20% суммы"})]})},f={name:"Кейсы · Несколько строк (wrap)",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>u.jsxs("div",{style:{padding:"0 8px"},children:[u.jsx(e,{wrap:!0,leading:u.jsx(R,{}),title:"Билеты в вагонах типа «Стандарт» нельзя вернуть или обменять"}),u.jsx(e,{wrap:!0,leading:u.jsx(R,{}),title:"Если не сможете поехать, деньги не вернутся"})]})};function R(){return u.jsxs("span",{style:{position:"relative",display:"inline-flex",width:32,height:32,color:"var(--color-icon-success)"},"aria-hidden":"true",children:[u.jsx(Du,{size:32}),u.jsx(Bu,{size:16,style:{position:"absolute",left:8,top:8,color:"var(--color-icon-inverse-primary)"}})]})}const Su=["Playground","Pressing","Variants","LeadingGap","TextLines","Dividers","CasePickDirection","CaseParticipants","CaseFilters","CaseOrderDetails","BehaviourTest","DisabledTest","HandlersTest","CaseOrganiser","CaseReturnRules","CaseWrap"];var U,W,X,K,Y;E.parameters={...E.parameters,docs:{...(U=E.parameters)==null?void 0:U.docs,source:{originalSource:"{}",...(X=(W=E.parameters)==null?void 0:W.docs)==null?void 0:X.source},description:{story:"По умолчанию, как в Figma: один заголовок IM-16 M (16 Medium), без иконки, справа шеврон. Тапни строку: она отзывается сразу, как палец коснулся; подзаголовок, иконку и действие справа включай в Controls.",...(Y=(K=E.parameters)==null?void 0:K.docs)==null?void 0:Y.description}}};var $,q,J,Q,Z;b.parameters={...b.parameters,docs:{...($=b.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'Нажатие',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const [on, setOn] = useState(true);
    const [transfer, setTransfer] = useState(false);
    const [picked, setPicked] = useState(true);
    return <div style={{
      display: 'grid',
      gap: 24,
      padding: 16,
      maxWidth: 393
    }}>
        <div>
          <Caption>С шевроном, строка на странице: сжимается содержимое</Caption>
          <Cell title="Бишкек" subtitle="340 предложений" icon={<LocationPinIcon />} iconSize={40} disclosure divider onClick={() => {}} />
        </div>
        <div>
          <Caption>С шевроном, карточка (Background): сжимается вся</Caption>
          <Cell title="Иссык-Куль" subtitle="120 предложений" icon={<LocationPinIcon />} iconSize={40} background disclosure onClick={() => {}} />
        </div>
        <div data-case="controls">
          <Caption>С контролом: строка стоит, нажимается контрол</Caption>
          <Cell title="Уведомления" disclosure={<CellDisclosure variant="toggle" checked={on} onCheckedChange={setOn} />} />
          <Cell title="Трансфер от отеля" disclosure={<CellDisclosure variant="checkbox" checked={transfer} onCheckedChange={setTransfer} />} />
        </div>
        <div data-case="check">
          <Caption>С галочкой: строка стоит, появляется галочка</Caption>
          <Cell title="Алматы" disclosure={<CellDisclosure variant="check" checked={picked} />} onClick={() => setPicked(v => !v)} />
        </div>
      </div>;
  }
}`,...(J=(q=b.parameters)==null?void 0:q.docs)==null?void 0:J.source},description:{story:`Нажатие. Пружина только у строки с шевроном: зажми её, она сжимается сразу, отпусти, возвращается с небольшим перелётом.
Строки с переключателем и чекбоксом стоят на месте: нажатие показывает сам контрол, его и переключает тап.
Строка с галочкой тоже не двигается, отклик на тап — появление галочки.
Включи в тулбаре Motion → «Замедление ×4», чтобы разглядеть перелёт; «Reduced motion» заменяет сжатие на короткое затемнение.`,...(Z=(Q=b.parameters)==null?void 0:Q.docs)==null?void 0:Z.description}}};var u4,e4,n4,t4,s4;g.parameters={...g.parameters,docs:{...(u4=g.parameters)==null?void 0:u4.docs,source:{originalSource:`{
  name: 'Все варианты',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 24
  }}>
      {([false, true] as const).map(bg => <div key={String(bg)} style={{
      display: 'grid',
      gap: 12,
      padding: bg ? '0 16px' : 0
    }}>
          <Caption>{bg ? 'Background = True' : 'Background = False'}</Caption>
          {([false, true] as const).map(skeleton => <div key={String(skeleton)} style={{
        display: 'grid',
        gap: 4
      }}>
              <Caption>{skeleton ? 'State = Shimmer' : 'State = Default'}</Caption>
              <Cell title="Заголовок" background={bg} skeleton={skeleton} disclosure />
              <Cell title="Заголовок" icon={<ClockNineIcon />} iconSize={32} background={bg} skeleton={skeleton} disclosure />
              <Cell title="Заголовок" icon={<ClockNineIcon />} iconSize={40} background={bg} skeleton={skeleton} disclosure />
              <Cell title="Icon 20: текст в 12 от иконки" icon={<ClockNineIcon />} iconSize={20} background={bg} skeleton={skeleton} disclosure />
              {!skeleton && <Cell title="Icon full 32: флаг на весь слот" leading={<FlagIcon country={FLAG} size={32} />} iconSize={32} background={bg} disclosure />}
              {!skeleton && <Cell title="Icon full 40" leading={<FlagIcon country={FLAG} size={40} />} iconSize={40} background={bg} disclosure />}
            </div>)}
        </div>)}
    </div>
}`,...(n4=(e4=g.parameters)==null?void 0:e4.docs)==null?void 0:n4.source},description:{story:"The Figma matrix 47:163: Leading None | Icon 32 | Icon 40 × Background × State Default | Shimmer (Sub-cell looks the same).",...(s4=(t4=g.parameters)==null?void 0:t4.docs)==null?void 0:s4.description}}};var i4,r4,a4,o4,l4;C.parameters={...C.parameters,docs:{...(i4=C.parameters)==null?void 0:i4.docs,source:{originalSource:`{
  name: 'Иконка слева: зазор 12 от видимого края',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 4
  }}>
      <Cell title="Трансфер" subtitle="Icon 20" icon={<ClockNineIcon />} iconSize={20} divider />
      <Cell title="Кыргызстан" subtitle="Icon full 32" leading={<FlagIcon country={FLAG} size={32} />} iconSize={32} divider />
      <Cell title="Кыргызстан" subtitle="Icon full 40" leading={<FlagIcon country={FLAG} size={40} />} iconSize={40} divider />
      <Cell title="Для сравнения: Icon 32" subtitle="иконка 20 в боксе 32" icon={<ClockNineIcon />} iconSize={32} divider />
    </div>
}`,...(a4=(r4=C.parameters)==null?void 0:r4.docs)==null?void 0:a4.source},description:{story:`Leading = Icon 20 and Icon full 32 / 40 (Figma 2026-11-20): the text is always 12 px after what you see — 48 from
the edge with a bare 20 px icon, 60 / 68 with an element on the whole slot. A divider starts under the text.`,...(l4=(o4=C.parameters)==null?void 0:o4.docs)==null?void 0:l4.description}}};var c4,d4,p4,m4,E4;x.parameters={...x.parameters,docs:{...(c4=x.parameters)==null?void 0:c4.docs,source:{originalSource:`{
  name: 'Строки текста',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid'
  }}>
      <Cell title="Заголовок" disclosure />
      <Cell title="Бишкек" subtitle="29 мая · 1 участник" icon={<ClockNineIcon />} iconSize={40} disclosure />
      <Cell label="Участники" title="2 человека" icon={<UsersIcon />} disclosure />
    </div>
}`,...(p4=(d4=x.parameters)==null?void 0:d4.docs)==null?void 0:p4.source},description:{story:"Two text lines: Center Type = Title + Subtitle and Label + Title. The row is 64 high with a 40 px icon.",...(E4=(m4=x.parameters)==null?void 0:m4.docs)==null?void 0:E4.description}}};var b4,g4,C4,x4,v4;v.parameters={...v.parameters,docs:{...(b4=v.parameters)==null?void 0:b4.docs,source:{originalSource:`{
  name: 'Разделитель',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 16
  }}>
      <Cell title="Inset" subtitle="Линия начинается под текстом" icon={<LocationPinIcon />} iconSize={40} divider />
      <Cell title="Full" subtitle="Линия во всю ширину" icon={<LocationPinIcon />} iconSize={40} divider dividerVariant="full" />
      <div style={{
      padding: '0 16px'
    }}>
        <Cell background title="На карточке" subtitle="Линия divider/border/on-sunken" icon={<LocationPinIcon />} divider />
      </div>
    </div>
}`,...(C4=(g4=v.parameters)==null?void 0:g4.docs)==null?void 0:C4.source},description:{story:"Divider = on: a 1 px line along the bottom edge, Inset starts under the text, Full spans the width. On a card (Background) the line is divider/border/on-sunken.",...(v4=(x4=v.parameters)==null?void 0:x4.docs)==null?void 0:v4.description}}};var B4,h4,k4,D4,A4;B.parameters={...B.parameters,docs:{...(B4=B.parameters)==null?void 0:B4.docs,source:{originalSource:`{
  name: 'Кейсы · Куда отправимся',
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
  render: function Render() {
    const [picked, setPicked] = useState<string | null>(null);
    return <div aria-label="Куда отправимся?">
        <Group first>Недавно искали</Group>
        {RECENT.map(r => <Cell key={r.id} title={r.title} subtitle={r.sub} icon={<ClockNineIcon />} iconSize={40} onClick={() => setPicked(r.title)} />)}
        <Group>Популярные направления</Group>
        {POPULAR.map((p, i) => <Cell key={p.id} title={p.title} subtitle={p.sub} icon={<LocationPinIcon />} iconSize={40} divider={i < POPULAR.length - 1} onClick={() => setPicked(p.title)} />)}
        <output style={{
        display: 'block',
        padding: 16
      }} className="im-12-r">
          {picked ? \`Выбрано: \${picked}\` : 'Ничего не выбрано'}
        </output>
      </div>;
  }
}`,...(k4=(h4=B.parameters)==null?void 0:h4.docs)==null?void 0:k4.source},description:{story:"«Куда отправимся?» (Главная 173:12219, «Ничего не выбрано»): the history row and the popular places, Leading icon 40.",...(A4=(D4=B.parameters)==null?void 0:D4.docs)==null?void 0:A4.description}}};var w4,y4,j4,F4,f4;h.parameters={...h.parameters,docs:{...(w4=h.parameters)==null?void 0:w4.docs,source:{originalSource:`{
  name: 'Кейсы · Участники со счётчиком',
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
  render: function Render() {
    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(0);
    const total = adults + children;
    return <div>
        <Cell title="Взрослый" subtitle="Старше 18 лет" disclosure={<CellDisclosure variant="counter" counter={{
        value: adults,
        onValueChange: setAdults,
        min: 1,
        max: MAX_PEOPLE - children,
        incrementLabel: 'Добавить взрослого',
        decrementLabel: 'Убрать взрослого'
      }} />} />
        <Cell title="Ребёнок" subtitle="До 18 лет" disclosure={<CellDisclosure variant="counter" counter={{
        value: children,
        onValueChange: setChildren,
        min: 0,
        max: MAX_PEOPLE - adults,
        incrementLabel: 'Добавить ребёнка',
        decrementLabel: 'Убрать ребёнка'
      }} />} />
        <output style={{
        display: 'block',
        padding: 16
      }} className="im-12-r" aria-live="polite">
          {total === MAX_PEOPLE ? 'Больше 8 человек добавить нельзя' : \`Участников: \${total}\`}
        </output>
      </div>;
  }
}`,...(j4=(y4=h.parameters)==null?void 0:y4.docs)==null?void 0:j4.source},description:{story:"«Участники» (Редактирование кол-во участников 2254:34769, Детали заказа 1338:107636): two rows with a Counter, 8 people at most together.",...(f4=(F4=h.parameters)==null?void 0:F4.docs)==null?void 0:f4.description}}};var S4,I4,P4,z4,R4;k.parameters={...k.parameters,docs:{...(S4=k.parameters)==null?void 0:S4.docs,source:{originalSource:`{
  name: 'Кейсы · Фильтры',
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
  render: function Render() {
    const [on, setOn] = useState<Set<string>>(new Set(['Экскурсии']));
    const row = (f: string) => <Cell key={f} title={f} disclosure={<CellDisclosure variant="checkbox" checked={on.has(f)} onCheckedChange={v => setOn(s => {
      const n = new Set(s);
      if (v) n.add(f);else n.delete(f);
      return n;
    })} />} />;
    return <div>
        <Group first>Вид активности</Group>
        {ACTIVITY.map(row)}
        <Group>Способ передвижения</Group>
        {TRANSPORT.map(row)}
        <Cell title="Трансфер от отеля" subtitle="Заберут из отеля и привезут обратно" icon={<ClockNineIcon />} iconSize={32} disclosure={<CellDisclosure variant="checkbox" checked={on.has('Трансфер от отеля')} onCheckedChange={v => setOn(s => {
        const n = new Set(s);
        if (v) n.add('Трансфер от отеля');else n.delete('Трансфер от отеля');
        return n;
      })} />} />
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const box = canvas.getByRole('checkbox', {
      name: 'Походы'
    });
    await expect(box).not.toBeChecked();
    // a tap on the title text (not on the box) flips it
    await userEvent.click(canvas.getByText('Походы'));
    await expect(box).toBeChecked();
  }
}`,...(P4=(I4=k.parameters)==null?void 0:I4.docs)==null?void 0:P4.source},description:{story:"«Вид активности» и «Способ передвижения» (Результат поиска 189:16224, «Фильтры · скролл»): checkbox rows, the whole row flips its box.",...(R4=(z4=k.parameters)==null?void 0:z4.docs)==null?void 0:R4.description}}};var T4,L4,O4,G4,N4;D.parameters={...D.parameters,docs:{...(T4=D.parameters)==null?void 0:T4.docs,source:{originalSource:`{
  name: 'Кейсы · Детали заказа',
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
  render: () => <div>
      <Group first>Детали заказа</Group>
      <Cell label="Участники" title="2 человека" leading={<span style={tile}>
            <UsersIcon />
          </span>} divider disclosure onClick={() => {}} />
      <Cell title="Анна Иванова" subtitle="+996 (555) 00 00 00" leading={<span style={tile}>
            <UserIcon size={20} />
          </span>} disclosure onClick={() => {}} />
      <Group>Условия возврата</Group>
      <div style={{
      padding: '0 16px'
    }}>
        <Cell background title="Правила возврата" subtitle="Ознакомьтесь перед оплатой" icon={<FileIcon />} iconSize={40} iconBackground={false} disclosure onClick={() => {}} />
      </div>
    </div>
}`,...(O4=(L4=D.parameters)==null?void 0:L4.docs)==null?void 0:O4.source},description:{story:"«Оформление» (Оформление заказ 1338:107637): participants, contact and the refund rules card.",...(N4=(G4=D.parameters)==null?void 0:G4.docs)==null?void 0:N4.description}}};var _4,M4,H4,V4,U4;A.parameters={...A.parameters,docs:{...(_4=A.parameters)==null?void 0:_4.docs,source:{originalSource:`{
  name: 'Тест: тап и клавиатура',
  args: {
    title: 'Каракол',
    onClick: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const row = canvas.getByRole('button', {
      name: /Каракол/
    });
    await userEvent.click(row);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    row.focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(args.onClick).toHaveBeenCalledTimes(2));
    // press look starts on pointer-down, not on release
    row.dispatchEvent(new PointerEvent('pointerdown', {
      bubbles: true,
      button: 0
    }));
    await waitFor(() => expect(row).toHaveAttribute('data-pressed'));
    row.dispatchEvent(new PointerEvent('pointerup', {
      bubbles: true,
      button: 0
    }));
  }
}`,...(H4=(M4=A.parameters)==null?void 0:M4.docs)==null?void 0:H4.source},description:{story:"Interaction test: the row is a real button, a tap calls onClick, Enter works.",...(U4=(V4=A.parameters)==null?void 0:V4.docs)==null?void 0:U4.description}}};var W4,X4,K4,Y4,$4;w.parameters={...w.parameters,docs:{...(W4=w.parameters)==null?void 0:W4.docs,source:{originalSource:`{
  name: 'Тест: disabled доходит до контрола',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Cell disabled title="Сообщать о снижении цены" disclosure={<CellDisclosure variant="toggle" />} />,
  play: async ({
    canvasElement
  }) => {
    const sw = within(canvasElement).getByRole('switch', {
      name: 'Сообщать о снижении цены'
    });
    await expect(sw).toBeDisabled();
  }
}`,...(K4=(X4=w.parameters)==null?void 0:X4.docs)==null?void 0:K4.source},description:{story:"The row's own `disabled` reaches the control inside it: the switch on the right goes grey too.",...($4=(Y4=w.parameters)==null?void 0:Y4.docs)==null?void 0:$4.description}}};var q4,J4,Q4,Z4,uu;y.parameters={...y.parameters,docs:{...(q4=y.parameters)==null?void 0:q4.docs,source:{originalSource:`{
  name: 'Тест: свои обработчики и ссылка',
  parameters: {
    controls: {
      disable: true
    }
  },
  args: {
    onPointerDown: fn()
  },
  render: args => <div>
      <Cell title="Каракол" onClick={() => {}} onPointerDown={args.onPointerDown} />
      <Cell title="Правила сервиса" href="#rules" target="_blank" />
    </div>,
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const row = canvas.getByRole('button', {
      name: /Каракол/
    });
    row.dispatchEvent(new PointerEvent('pointerdown', {
      bubbles: true,
      button: 0
    }));
    await waitFor(() => expect(row).toHaveAttribute('data-pressed'));
    await expect(args.onPointerDown).toHaveBeenCalledTimes(1);
    row.dispatchEvent(new PointerEvent('pointerup', {
      bubbles: true,
      button: 0
    }));
    const link = canvas.getByRole('link', {
      name: /Правила сервиса/
    });
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    // a row that is a button holds only phrasing content
    await expect(row.querySelector('div')).toBeNull();
  }
}`,...(Q4=(J4=y.parameters)==null?void 0:J4.docs)==null?void 0:Q4.source},description:{story:"Your own pointer handlers still run next to the press feedback, and a link row takes `target` and `rel`.",...(uu=(Z4=y.parameters)==null?void 0:Z4.docs)==null?void 0:uu.description}}};var eu,nu,tu,su,iu;j.parameters={...j.parameters,docs:{...(eu=j.parameters)==null?void 0:eu.docs,source:{originalSource:`{
  name: 'Кейсы · Организатор',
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
  render: () => <div style={{
    padding: '0 16px'
  }}>
      <Cell background leading={<Avatar src={ORGANISER_LOGO} alt="" size={40} />} title="Kettik" subtitle="12 предложений" disclosure onClick={() => {}} />
    </div>
}`,...(tu=(nu=j.parameters)==null?void 0:nu.docs)==null?void 0:tu.source},description:{story:`Figma 4704:41769 «Организатор» (excursion detail, both variants): one card row with the organiser's logo (Leading icon
40 as a photo avatar), the name and the count of offers, a chevron. The card sits 16 px in from the screen edges.`,...(iu=(su=j.parameters)==null?void 0:su.docs)==null?void 0:iu.description}}};var ru,au,ou,lu,cu;F.parameters={...F.parameters,docs:{...(ru=F.parameters)==null?void 0:ru.docs,source:{originalSource:`{
  name: 'Кейсы · Условия возврата',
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
  render: () => <div style={{
    padding: '0 16px'
  }}>
      <Cell subCell leading={<DoneDisc />} title="Отмена за 1 день — вернём от 100% суммы" />
      <Cell subCell leading={<DoneDisc />} title="Отмена за 5 день — вернём 20% суммы" />
    </div>
}`,...(ou=(au=F.parameters)==null?void 0:au.docs)==null?void 0:ou.source},description:{story:`Figma 4704:41774 «Условия возврата» (excursion detail): sub-cells of 32 px, the green disc with a check on the left,
the rule text (IM-16 M title) to the right; no dividers, no chevrons. Figma titles are 15 px in name only (Center
Type «Title 15», main component IM-16 M): kept IM-16 M here.`,...(cu=(lu=F.parameters)==null?void 0:lu.docs)==null?void 0:cu.description}}};var du,pu,mu,Eu,bu;f.parameters={...f.parameters,docs:{...(du=f.parameters)==null?void 0:du.docs,source:{originalSource:`{
  name: 'Кейсы · Несколько строк (wrap)',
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
  render: () => <div style={{
    padding: '0 8px'
  }}>
      <Cell wrap leading={<DoneDisc />} title="Билеты в вагонах типа «Стандарт» нельзя вернуть или обменять" />
      <Cell wrap leading={<DoneDisc />} title="Если не сможете поехать, деньги не вернутся" />
    </div>
}`,...(mu=(pu=f.parameters)==null?void 0:pu.docs)==null?void 0:mu.source},description:{story:"`wrap`: rules in several lines (Figma «ЖД Поезда» → «Невозвратные билеты»): the icon stays level with the first line.",...(bu=(Eu=f.parameters)==null?void 0:Eu.docs)==null?void 0:bu.description}}};const Vu=Object.freeze(Object.defineProperty({__proto__:null,BehaviourTest:A,CaseFilters:k,CaseOrderDetails:D,CaseOrganiser:j,CaseParticipants:h,CasePickDirection:B,CaseReturnRules:F,CaseWrap:f,DisabledTest:w,Dividers:v,HandlersTest:y,LeadingGap:C,Playground:E,Pressing:b,TextLines:x,Variants:g,__namedExportsOrder:Su,default:yu},Symbol.toStringTag,{value:"Module"}));export{Vu as C,v as D,C as L,E as P,x as T,g as V,B as a,h as b,k as c,D as d,j as e,F as f,b as g};
