import{r as p,j as u}from"./iframe-BiVDFZre.js";import{D as Au}from"./photos-D1Eacwwu.js";import{C as z}from"./Caption-DMdU8AJe.js";import{C as e,a as c}from"./Cell-DjO8-LRq.js";import{b as o}from"./time-DvQh_lI6.js";import{U as ku,a as Du}from"./people-q1H6PIKT.js";import{F as yu,C as wu}from"./general-Bdi2zxZf.js";import{A as ju}from"./Avatar-C3Sp_9tJ.js";import{L as m}from"./places-B2a5X983.js";import{F as g}from"./FlagIcon-iYuonppm.js";import{S as Fu}from"./SectionTitle-UudQJ9Ex.js";import{C as fu}from"./deprecated-DQSvwQCf.js";const{expect:a,fn:M,userEvent:N,waitFor:_,within:L}=__STORYBOOK_MODULE_TEST__,T="kg",Su=Au.kettik,Iu="https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=47-163",H={none:void 0,Часы:u.jsx(o,{}),Пин:u.jsx(m,{})},zu={title:"Components/Cell",tags:["status:prod"],component:e,parameters:{design:{type:"figma",url:Iu},layout:"fullscreen"},args:{title:"Заголовок",background:!1,skeleton:!1,divider:!1,dividerVariant:"inset",disclosure:!0,onClick:M()},argTypes:{title:{control:"text"},subtitle:{control:"text"},label:{control:"text"},icon:{control:"select",options:Object.keys(H),mapping:H},iconSize:{control:"inline-radio",options:[32,36,40]},dividerVariant:{control:"inline-radio",options:["inset","full"]},disclosure:{control:"boolean"},leading:{control:!1},onClick:{control:!1},forcePressed:{control:!1},centerVariant:{control:"inline-radio",options:[void 0,"title","title-subtitle","label-title"]}},decorators:[s=>u.jsx("div",{style:{width:393,maxWidth:"100%",background:"var(--color-bg-surface)"},children:u.jsx(s,{})})]},P=({children:s,first:n=!1})=>u.jsx("div",{style:{paddingTop:n?0:24},children:u.jsx(Fu,{as:"h3",size:18,children:s})}),E={},b={name:"Нажатие",parameters:{controls:{disable:!0}},render:()=>{const[s,n]=p.useState(!0),[i,t]=p.useState(!1),[r,l]=p.useState(!0);return u.jsxs("div",{style:{display:"grid",gap:24,padding:16,maxWidth:393},children:[u.jsxs("div",{children:[u.jsx(z,{children:"С шевроном, строка на странице: сжимается содержимое"}),u.jsx(e,{title:"Бишкек",subtitle:"340 предложений",icon:u.jsx(m,{}),iconSize:40,disclosure:!0,divider:!0,onClick:()=>{}})]}),u.jsxs("div",{children:[u.jsx(z,{children:"С шевроном, карточка (Background): сжимается вся"}),u.jsx(e,{title:"Иссык-Куль",subtitle:"120 предложений",icon:u.jsx(m,{}),iconSize:40,background:!0,disclosure:!0,onClick:()=>{}})]}),u.jsxs("div",{"data-case":"controls",children:[u.jsx(z,{children:"С контролом: строка стоит, нажимается контрол"}),u.jsx(e,{title:"Уведомления",disclosure:u.jsx(c,{variant:"toggle",checked:s,onCheckedChange:n})}),u.jsx(e,{title:"Трансфер от отеля",disclosure:u.jsx(c,{variant:"checkbox",checked:i,onCheckedChange:t})})]}),u.jsxs("div",{"data-case":"check",children:[u.jsx(z,{children:"С галочкой: строка стоит, появляется галочка"}),u.jsx(e,{title:"Алматы",disclosure:u.jsx(c,{variant:"check",checked:r}),onClick:()=>l(d=>!d)})]})]})}},x={name:"Все варианты",tags:["status:changed"],parameters:{controls:{disable:!0}},render:()=>u.jsx("div",{style:{display:"grid",gap:24},children:[!1,!0].map(s=>u.jsxs("div",{style:{display:"grid",gap:12,padding:s?"0 16px":0},children:[u.jsx(z,{children:s?"Background = True":"Background = False"}),[!1,!0].map(n=>u.jsxs("div",{style:{display:"grid",gap:4},children:[u.jsx(z,{children:n?"State = Shimmer":"State = Default"}),u.jsx(e,{title:"Заголовок",background:s,skeleton:n,disclosure:!0}),u.jsx(e,{title:"Заголовок",icon:u.jsx(o,{}),iconSize:36,background:s,skeleton:n,disclosure:!0}),u.jsx(e,{title:"Заголовок",icon:u.jsx(o,{}),iconSize:40,background:s,skeleton:n,disclosure:!0}),u.jsx(e,{title:"Icon 20: текст в 12 от иконки",icon:u.jsx(o,{}),iconSize:20,background:s,skeleton:n,disclosure:!0}),!n&&u.jsx(e,{title:"Icon full 36: флаг на весь слот",leading:u.jsx(g,{country:T,size:36}),iconSize:36,background:s,disclosure:!0}),!n&&u.jsx(e,{title:"Icon full 40",leading:u.jsx(g,{country:T,size:40}),iconSize:40,background:s,disclosure:!0})]},String(n)))]},String(s)))})},v={name:"Иконка слева: зазор 12 от видимого края",tags:["status:changed"],parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:4},children:[u.jsx(e,{title:"Трансфер",subtitle:"Icon 20",icon:u.jsx(o,{}),iconSize:20,divider:!0}),u.jsx(e,{title:"Кыргызстан",subtitle:"Icon full 36",leading:u.jsx(g,{country:T,size:36}),iconSize:36,divider:!0}),u.jsx(e,{title:"Кыргызстан",subtitle:"Icon full 40",leading:u.jsx(g,{country:T,size:40}),iconSize:40,divider:!0}),u.jsx(e,{title:"Трансфер",subtitle:"Icon 36: иконка 20 в боксе 36",icon:u.jsx(o,{}),iconSize:36,divider:!0})]})},C={name:"В проде · флаг и иконка 32",tags:["!status:changed","status:prod"],parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:12},children:[u.jsxs("div",{style:{display:"grid"},children:[u.jsx(e,{title:"Кыргызстан",subtitle:"Icon full 32",leading:u.jsx(g,{country:T,size:32}),iconSize:32,disclosure:!0,divider:!0}),u.jsx(e,{title:"Казахстан",leading:u.jsx(g,{country:"kz",size:32}),iconSize:32,disclosure:!0})]}),u.jsx("div",{style:{display:"grid"},children:u.jsx(e,{title:"Трансфер",subtitle:"Icon 32",icon:u.jsx(o,{}),iconSize:32,disclosure:!0,divider:!0})}),u.jsx("div",{style:{padding:"0 16px"},children:u.jsx(e,{background:!0,title:"Узбекистан",leading:u.jsx(g,{country:"uz",size:32}),iconSize:32,disclosure:!0})})]})},B={name:"Строки текста",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid"},children:[u.jsx(e,{title:"Заголовок",disclosure:!0}),u.jsx(e,{title:"Бишкек",subtitle:"29 мая · 1 участник",icon:u.jsx(o,{}),iconSize:40,disclosure:!0}),u.jsx(e,{label:"Участники",title:"2 человека",icon:u.jsx(ku,{}),disclosure:!0})]})},h={name:"Разделитель",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:16},children:[u.jsx(e,{title:"Inset",subtitle:"Линия начинается под текстом",icon:u.jsx(m,{}),iconSize:40,divider:!0}),u.jsx(e,{title:"Full",subtitle:"Линия во всю ширину",icon:u.jsx(m,{}),iconSize:40,divider:!0,dividerVariant:"full"}),u.jsx("div",{style:{padding:"0 16px"},children:u.jsx(e,{background:!0,title:"На карточке",subtitle:"Линия divider/border/on-sunken",icon:u.jsx(m,{}),divider:!0})})]})},Pu=[{id:"bishkek",title:"Бишкек",sub:"29 мая · 1 участник"}],V=[{id:"bishkek",title:"Бишкек",sub:"340 предложений · Кыргызстан"},{id:"karakol",title:"Каракол",sub:"340 предложений · Кыргызстан"},{id:"almaty",title:"Алматы",sub:"340 предложений · Казахстан"},{id:"astana",title:"Астана",sub:"340 предложений · Казахстан"},{id:"kok-bel",title:"Кок-Бел",sub:"4 предложения · Кыргызстан"},{id:"ala-archa",title:"Ала-Арча",sub:"12 предложений · Кыргызстан"},{id:"cholpon-ata",title:"Чолпон - Ата",sub:"340 предложений · Кыргызстан"},{id:"samarkand",title:"Самарканд",sub:"340 предложений · Узбекистан"},{id:"tashkent",title:"Ташкент",sub:"12 предложений · Узбекистан"},{id:"bukhara",title:"Бухара",sub:"34 предложения · Узбекистан"}],k={name:"Кейсы · Куда отправимся",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:function(){const[n,i]=p.useState(null);return u.jsxs("div",{"aria-label":"Куда отправимся?",children:[u.jsx(P,{first:!0,children:"Недавно искали"}),Pu.map(t=>u.jsx(e,{title:t.title,subtitle:t.sub,icon:u.jsx(o,{}),iconSize:40,onClick:()=>i(t.title)},t.id)),u.jsx(P,{children:"Популярные направления"}),V.map((t,r)=>u.jsx(e,{title:t.title,subtitle:t.sub,icon:u.jsx(m,{}),iconSize:40,divider:r<V.length-1,onClick:()=>i(t.title)},t.id)),u.jsx("output",{style:{display:"block",padding:16},className:"im-12-r",children:n?`Выбрано: ${n}`:"Ничего не выбрано"})]})}},G=8,A={name:"Кейсы · Участники со счётчиком",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:function(){const[n,i]=p.useState(1),[t,r]=p.useState(0),l=n+t;return u.jsxs("div",{children:[u.jsx(e,{title:"Взрослый",subtitle:"Старше 18 лет",disclosure:u.jsx(c,{variant:"counter",counter:{value:n,onValueChange:i,min:1,max:G-t,incrementLabel:"Добавить взрослого",decrementLabel:"Убрать взрослого"}})}),u.jsx(e,{title:"Ребёнок",subtitle:"До 18 лет",disclosure:u.jsx(c,{variant:"counter",counter:{value:t,onValueChange:r,min:0,max:G-n,incrementLabel:"Добавить ребёнка",decrementLabel:"Убрать ребёнка"}})}),u.jsx("output",{style:{display:"block",padding:16},className:"im-12-r","aria-live":"polite",children:l===G?"Больше 8 человек добавить нельзя":`Участников: ${l}`})]})}},Tu=["Экскурсии","Фотосессии","Походы","Оздоровление","Мастер-классы","Квесты","Экскурсионные туры","Активный отдых","Мероприятия","Красота","Тур","Прогулки","Для детей","Другое"],Ru=["Пешком","На автомобиле","На автобусе"],D={name:"Кейсы · Фильтры",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:function(){const[n,i]=p.useState(new Set(["Экскурсии"])),t=r=>u.jsx(e,{title:r,disclosure:u.jsx(c,{variant:"checkbox",checked:n.has(r),onCheckedChange:l=>i(d=>{const O=new Set(d);return l?O.add(r):O.delete(r),O})})},r);return u.jsxs("div",{children:[u.jsx(P,{first:!0,children:"Вид активности"}),Tu.map(t),u.jsx(P,{children:"Способ передвижения"}),Ru.map(t),u.jsx(e,{title:"Трансфер от отеля",subtitle:"Заберут из отеля и привезут обратно",icon:u.jsx(o,{}),iconSize:32,disclosure:u.jsx(c,{variant:"checkbox",checked:n.has("Трансфер от отеля"),onCheckedChange:r=>i(l=>{const d=new Set(l);return r?d.add("Трансфер от отеля"):d.delete("Трансфер от отеля"),d})})})]})},play:async({canvasElement:s})=>{const n=L(s),i=n.getByRole("checkbox",{name:"Походы"});await a(i).not.toBeChecked(),await N.click(n.getByText("Походы")),await a(i).toBeChecked()}},U={display:"inline-grid",placeItems:"center",width:32,height:32,borderRadius:12,background:"var(--color-icon-accent)",color:"var(--color-icon-inverse-constant-primary)"},y={name:"Кейсы · Детали заказа",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>u.jsxs("div",{children:[u.jsx(P,{first:!0,children:"Детали заказа"}),u.jsx(e,{label:"Участники",title:"2 человека",leading:u.jsx("span",{style:U,children:u.jsx(ku,{})}),divider:!0,disclosure:!0,onClick:()=>{}}),u.jsx(e,{title:"Анна Иванова",subtitle:"+996 (555) 00 00 00",leading:u.jsx("span",{style:U,children:u.jsx(Du,{size:20})}),disclosure:!0,onClick:()=>{}}),u.jsx(P,{children:"Условия возврата"}),u.jsx("div",{style:{padding:"0 16px"},children:u.jsx(e,{background:!0,title:"Правила возврата",subtitle:"Ознакомьтесь перед оплатой",icon:u.jsx(yu,{}),iconSize:40,iconBackground:!1,disclosure:!0,onClick:()=>{}})})]})},w={name:"Тест: тап и клавиатура",args:{title:"Каракол",onClick:M()},play:async({canvasElement:s,args:n})=>{const t=L(s).getByRole("button",{name:/Каракол/});await N.click(t),await a(n.onClick).toHaveBeenCalledTimes(1),t.focus(),await N.keyboard("{Enter}"),await _(()=>a(n.onClick).toHaveBeenCalledTimes(2)),t.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,button:0})),await _(()=>a(t).toHaveAttribute("data-pressed")),t.dispatchEvent(new PointerEvent("pointerup",{bubbles:!0,button:0}))}},j={name:"Тест: disabled доходит до контрола",parameters:{controls:{disable:!0}},render:()=>u.jsx(e,{disabled:!0,title:"Сообщать о снижении цены",disclosure:u.jsx(c,{variant:"toggle"})}),play:async({canvasElement:s})=>{const n=L(s).getByRole("switch",{name:"Сообщать о снижении цены"});await a(n).toBeDisabled()}},F={name:"Тест: свои обработчики и ссылка",parameters:{controls:{disable:!0}},args:{onPointerDown:M()},render:s=>u.jsxs("div",{children:[u.jsx(e,{title:"Каракол",onClick:()=>{},onPointerDown:s.onPointerDown}),u.jsx(e,{title:"Правила сервиса",href:"#rules",target:"_blank"})]}),play:async({canvasElement:s,args:n})=>{const i=L(s),t=i.getByRole("button",{name:/Каракол/});t.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,button:0})),await _(()=>a(t).toHaveAttribute("data-pressed")),await a(n.onPointerDown).toHaveBeenCalledTimes(1),t.dispatchEvent(new PointerEvent("pointerup",{bubbles:!0,button:0}));const r=i.getByRole("link",{name:/Правила сервиса/});await a(r).toHaveAttribute("rel","noopener noreferrer"),await a(t.querySelector("div")).toBeNull()}},f={name:"Кейсы · Организатор",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>u.jsx("div",{style:{padding:"0 16px"},children:u.jsx(e,{background:!0,leading:u.jsx(ju,{src:Su,alt:"",size:40}),title:"Kettik",subtitle:"12 предложений",disclosure:!0,onClick:()=>{}})})},S={name:"Кейсы · Условия возврата",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>u.jsxs("div",{style:{padding:"0 16px"},children:[u.jsx(e,{subCell:!0,leading:u.jsx(R,{}),title:"Отмена за 1 день — вернём от 100% суммы"}),u.jsx(e,{subCell:!0,leading:u.jsx(R,{}),title:"Отмена за 5 день — вернём 20% суммы"})]})},I={name:"Кейсы · Несколько строк (wrap)",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>u.jsxs("div",{style:{padding:"0 8px"},children:[u.jsx(e,{wrap:!0,leading:u.jsx(R,{}),title:"Билеты в вагонах типа «Стандарт» нельзя вернуть или обменять"}),u.jsx(e,{wrap:!0,leading:u.jsx(R,{}),title:"Если не сможете поехать, деньги не вернутся"})]})};function R(){return u.jsxs("span",{style:{position:"relative",display:"inline-flex",width:32,height:32,color:"var(--color-icon-success)"},"aria-hidden":"true",children:[u.jsx(fu,{size:32}),u.jsx(wu,{size:16,style:{position:"absolute",left:8,top:8,color:"var(--color-icon-inverse-primary)"}})]})}const Lu=["Playground","Pressing","Variants","LeadingGap","ProdFlag32","TextLines","Dividers","CasePickDirection","CaseParticipants","CaseFilters","CaseOrderDetails","BehaviourTest","DisabledTest","HandlersTest","CaseOrganiser","CaseReturnRules","CaseWrap"];var W,X,K,Y,$;E.parameters={...E.parameters,docs:{...(W=E.parameters)==null?void 0:W.docs,source:{originalSource:"{}",...(K=(X=E.parameters)==null?void 0:X.docs)==null?void 0:K.source},description:{story:"По умолчанию, как в Figma: один заголовок IM-16 M (16 Medium), без иконки, справа шеврон. Тапни строку: она отзывается сразу, как палец коснулся; подзаголовок, иконку и действие справа включай в Controls.",...($=(Y=E.parameters)==null?void 0:Y.docs)==null?void 0:$.description}}};var q,J,Q,Z,u4;b.parameters={...b.parameters,docs:{...(q=b.parameters)==null?void 0:q.docs,source:{originalSource:`{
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
}`,...(Q=(J=b.parameters)==null?void 0:J.docs)==null?void 0:Q.source},description:{story:`Нажатие. Пружина только у строки с шевроном: зажми её, она сжимается сразу, отпусти, возвращается с небольшим перелётом.
Строки с переключателем и чекбоксом стоят на месте: нажатие показывает сам контрол, его и переключает тап.
Строка с галочкой тоже не двигается, отклик на тап — появление галочки.
Включи в тулбаре Motion → «Замедление ×4», чтобы разглядеть перелёт; «Reduced motion» заменяет сжатие на короткое затемнение.`,...(u4=(Z=b.parameters)==null?void 0:Z.docs)==null?void 0:u4.description}}};var e4,n4,t4,s4,i4;x.parameters={...x.parameters,docs:{...(e4=x.parameters)==null?void 0:e4.docs,source:{originalSource:`{
  name: 'Все варианты',
  tags: ['status:changed'],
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
              <Cell title="Заголовок" icon={<ClockNineIcon />} iconSize={36} background={bg} skeleton={skeleton} disclosure />
              <Cell title="Заголовок" icon={<ClockNineIcon />} iconSize={40} background={bg} skeleton={skeleton} disclosure />
              <Cell title="Icon 20: текст в 12 от иконки" icon={<ClockNineIcon />} iconSize={20} background={bg} skeleton={skeleton} disclosure />
              {!skeleton && <Cell title="Icon full 36: флаг на весь слот" leading={<FlagIcon country={FLAG} size={36} />} iconSize={36} background={bg} disclosure />}
              {!skeleton && <Cell title="Icon full 40" leading={<FlagIcon country={FLAG} size={40} />} iconSize={40} background={bg} disclosure />}
            </div>)}
        </div>)}
    </div>
}`,...(t4=(n4=x.parameters)==null?void 0:n4.docs)==null?void 0:t4.source},description:{story:`The Figma matrix 47:163: Leading None | Icon 36 | Icon 40 × Background × State Default | Shimmer (Sub-cell looks the same).
 v2 (22 дек 2026): the icon row is Icon 36 and the flag row Icon full 36; the product still has 32 — see «В проде · флаг и иконка 32».`,...(i4=(s4=x.parameters)==null?void 0:s4.docs)==null?void 0:i4.description}}};var r4,a4,o4,l4,c4;v.parameters={...v.parameters,docs:{...(r4=v.parameters)==null?void 0:r4.docs,source:{originalSource:`{
  name: 'Иконка слева: зазор 12 от видимого края',
  tags: ['status:changed'],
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
      <Cell title="Кыргызстан" subtitle="Icon full 36" leading={<FlagIcon country={FLAG} size={36} />} iconSize={36} divider />
      <Cell title="Кыргызстан" subtitle="Icon full 40" leading={<FlagIcon country={FLAG} size={40} />} iconSize={40} divider />
      <Cell title="Трансфер" subtitle="Icon 36: иконка 20 в боксе 36" icon={<ClockNineIcon />} iconSize={36} divider />
    </div>
}`,...(o4=(a4=v.parameters)==null?void 0:a4.docs)==null?void 0:o4.source},description:{story:`Leading = Icon 20, Icon 36 and Icon full 36 / 40 (Figma 2026-11-20; icon and flag 36 since 22 дек 2026): 48 from the edge with a
bare 20 px icon, 64 with the 36 slot (icon or flag), 68 with the 40 element. A divider starts under the text.`,...(c4=(l4=v.parameters)==null?void 0:l4.docs)==null?void 0:c4.description}}};var d4,p4,m4,g4,E4;C.parameters={...C.parameters,docs:{...(d4=C.parameters)==null?void 0:d4.docs,source:{originalSource:`{
  name: 'В проде · флаг и иконка 32',
  tags: ['!status:changed', 'status:prod'],
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 12
  }}>
      <div style={{
      display: 'grid'
    }}>
        <Cell title="Кыргызстан" subtitle="Icon full 32" leading={<FlagIcon country={FLAG} size={32} />} iconSize={32} disclosure divider />
        <Cell title="Казахстан" leading={<FlagIcon country="kz" size={32} />} iconSize={32} disclosure />
      </div>
      <div style={{
      display: 'grid'
    }}>
        <Cell title="Трансфер" subtitle="Icon 32" icon={<ClockNineIcon />} iconSize={32} disclosure divider />
      </div>
      <div style={{
      padding: '0 16px'
    }}>
        <Cell background title="Узбекистан" leading={<FlagIcon country="uz" size={32} />} iconSize={32} disclosure />
      </div>
    </div>
}`,...(m4=(p4=C.parameters)==null?void 0:p4.docs)==null?void 0:m4.source},description:{story:"The product version (v1): flag and icon rows at 32 — text at 60 (56 on a card), row 48. Until the product moves to v2.",...(E4=(g4=C.parameters)==null?void 0:g4.docs)==null?void 0:E4.description}}};var b4,x4,v4,C4,B4;B.parameters={...B.parameters,docs:{...(b4=B.parameters)==null?void 0:b4.docs,source:{originalSource:`{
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
}`,...(v4=(x4=B.parameters)==null?void 0:x4.docs)==null?void 0:v4.source},description:{story:"Two text lines: Center Type = Title + Subtitle and Label + Title. The row is 64 high with a 40 px icon.",...(B4=(C4=B.parameters)==null?void 0:C4.docs)==null?void 0:B4.description}}};var h4,k4,A4,D4,y4;h.parameters={...h.parameters,docs:{...(h4=h.parameters)==null?void 0:h4.docs,source:{originalSource:`{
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
}`,...(A4=(k4=h.parameters)==null?void 0:k4.docs)==null?void 0:A4.source},description:{story:"Divider = on: a 1 px line along the bottom edge, Inset starts under the text, Full spans the width. On a card (Background) the line is divider/border/on-sunken.",...(y4=(D4=h.parameters)==null?void 0:D4.docs)==null?void 0:y4.description}}};var w4,j4,F4,f4,S4;k.parameters={...k.parameters,docs:{...(w4=k.parameters)==null?void 0:w4.docs,source:{originalSource:`{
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
}`,...(F4=(j4=k.parameters)==null?void 0:j4.docs)==null?void 0:F4.source},description:{story:"«Куда отправимся?» (Главная 173:12219, «Ничего не выбрано»): the history row and the popular places, Leading icon 40.",...(S4=(f4=k.parameters)==null?void 0:f4.docs)==null?void 0:S4.description}}};var I4,z4,P4,T4,R4;A.parameters={...A.parameters,docs:{...(I4=A.parameters)==null?void 0:I4.docs,source:{originalSource:`{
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
}`,...(P4=(z4=A.parameters)==null?void 0:z4.docs)==null?void 0:P4.source},description:{story:"«Участники» (Редактирование кол-во участников 2254:34769, Детали заказа 1338:107636): two rows with a Counter, 8 people at most together.",...(R4=(T4=A.parameters)==null?void 0:T4.docs)==null?void 0:R4.description}}};var L4,O4,G4,N4,_4;D.parameters={...D.parameters,docs:{...(L4=D.parameters)==null?void 0:L4.docs,source:{originalSource:`{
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
}`,...(G4=(O4=D.parameters)==null?void 0:O4.docs)==null?void 0:G4.source},description:{story:"«Вид активности» и «Способ передвижения» (Результат поиска 189:16224, «Фильтры · скролл»): checkbox rows, the whole row flips its box.",...(_4=(N4=D.parameters)==null?void 0:N4.docs)==null?void 0:_4.description}}};var M4,H4,V4,U4,W4;y.parameters={...y.parameters,docs:{...(M4=y.parameters)==null?void 0:M4.docs,source:{originalSource:`{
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
}`,...(V4=(H4=y.parameters)==null?void 0:H4.docs)==null?void 0:V4.source},description:{story:"«Оформление» (Оформление заказ 1338:107637): participants, contact and the refund rules card.",...(W4=(U4=y.parameters)==null?void 0:U4.docs)==null?void 0:W4.description}}};var X4,K4,Y4,$4,q4;w.parameters={...w.parameters,docs:{...(X4=w.parameters)==null?void 0:X4.docs,source:{originalSource:`{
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
}`,...(Y4=(K4=w.parameters)==null?void 0:K4.docs)==null?void 0:Y4.source},description:{story:"Interaction test: the row is a real button, a tap calls onClick, Enter works.",...(q4=($4=w.parameters)==null?void 0:$4.docs)==null?void 0:q4.description}}};var J4,Q4,Z4,uu,eu;j.parameters={...j.parameters,docs:{...(J4=j.parameters)==null?void 0:J4.docs,source:{originalSource:`{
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
}`,...(Z4=(Q4=j.parameters)==null?void 0:Q4.docs)==null?void 0:Z4.source},description:{story:"The row's own `disabled` reaches the control inside it: the switch on the right goes grey too.",...(eu=(uu=j.parameters)==null?void 0:uu.docs)==null?void 0:eu.description}}};var nu,tu,su,iu,ru;F.parameters={...F.parameters,docs:{...(nu=F.parameters)==null?void 0:nu.docs,source:{originalSource:`{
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
}`,...(su=(tu=F.parameters)==null?void 0:tu.docs)==null?void 0:su.source},description:{story:"Your own pointer handlers still run next to the press feedback, and a link row takes `target` and `rel`.",...(ru=(iu=F.parameters)==null?void 0:iu.docs)==null?void 0:ru.description}}};var au,ou,lu,cu,du;f.parameters={...f.parameters,docs:{...(au=f.parameters)==null?void 0:au.docs,source:{originalSource:`{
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
}`,...(lu=(ou=f.parameters)==null?void 0:ou.docs)==null?void 0:lu.source},description:{story:`Figma 4704:41769 «Организатор» (excursion detail, both variants): one card row with the organiser's logo (Leading icon
40 as a photo avatar), the name and the count of offers, a chevron. The card sits 16 px in from the screen edges.`,...(du=(cu=f.parameters)==null?void 0:cu.docs)==null?void 0:du.description}}};var pu,mu,gu,Eu,bu;S.parameters={...S.parameters,docs:{...(pu=S.parameters)==null?void 0:pu.docs,source:{originalSource:`{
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
}`,...(gu=(mu=S.parameters)==null?void 0:mu.docs)==null?void 0:gu.source},description:{story:`Figma 4704:41774 «Условия возврата» (excursion detail): sub-cells of 32 px, the green disc with a check on the left,
the rule text (IM-16 M title) to the right; no dividers, no chevrons. Figma titles are 15 px in name only (Center
Type «Title 15», main component IM-16 M): kept IM-16 M here.`,...(bu=(Eu=S.parameters)==null?void 0:Eu.docs)==null?void 0:bu.description}}};var xu,vu,Cu,Bu,hu;I.parameters={...I.parameters,docs:{...(xu=I.parameters)==null?void 0:xu.docs,source:{originalSource:`{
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
}`,...(Cu=(vu=I.parameters)==null?void 0:vu.docs)==null?void 0:Cu.source},description:{story:"`wrap`: rules in several lines (Figma «ЖД Поезда» → «Невозвратные билеты»): the icon stays level with the first line.",...(hu=(Bu=I.parameters)==null?void 0:Bu.docs)==null?void 0:hu.description}}};const $u=Object.freeze(Object.defineProperty({__proto__:null,BehaviourTest:w,CaseFilters:D,CaseOrderDetails:y,CaseOrganiser:f,CaseParticipants:A,CasePickDirection:k,CaseReturnRules:S,CaseWrap:I,DisabledTest:j,Dividers:h,HandlersTest:F,LeadingGap:v,Playground:E,Pressing:b,ProdFlag32:C,TextLines:B,Variants:x,__namedExportsOrder:Lu,default:zu},Symbol.toStringTag,{value:"Module"}));export{$u as C,h as D,v as L,E as P,B as T,x as V,C as a,k as b,A as c,D as d,y as e,f,S as g,b as h};
