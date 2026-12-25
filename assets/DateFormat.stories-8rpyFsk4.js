import{j as a}from"./iframe-BiVDFZre.js";import{f as t,a as r,b as A,c as u,d as n,e as D,g as c,h as d,p as b}from"./date-DdEVQ3af.js";const{expect:e}=__STORYBOOK_MODULE_TEST__,F={title:"Foundations/Даты и время",tags:["status:prod"],parameters:{layout:"padded"}},p=new Date(2026,11,28),o=new Date(2027,0,9),s=new Date(2026,6,5,18,0),C=[{call:"formatDate(d)",result:t(s),where:"Плашка поиска, «Недавно искали», нижняя плашка даты, списки заказов, график платежей M+"},{call:"formatDate(d, { weekday: true })",result:t(s,{weekday:!0}),where:"Поле «Когда» (Select), подзаголовок «Дата и время»"},{call:"formatDate(d, { weekday: true, time: true })",result:t(s,{weekday:!0,time:!0}),where:"Бейдж слота, подзаголовок «Место встречи», «Мои заказы»"},{call:"formatDateRange(a, b)",result:`${r(new Date(2027,0,16),new Date(2027,0,25))} · ${r(p,o)}`,where:"Период в поиске; год — только через Новый год"},{call:"formatDate(back, { weekday: true, from })",result:`${t(new Date(2027,0,23),{weekday:!0,from:o})} · ${t(o,{weekday:!0,from:p})}`,where:"Поле «Обратно»: в одном году · через Новый год"},{call:"formatDate(d, { year: true })",result:t(new Date(1992,2,14),{year:!0}),where:"Дата рождения, документы: год всегда"},{call:"formatTime(d)",result:A(new Date(2026,6,5,8,5)),where:"Время слота, чипсы времени"},{call:"formatDuration(3, 'hour')",result:`${u(3,"hour")} · ${u(2,"day")} · ${u(2.5,"hour")}`,where:"Длительность экскурсии: атрибут, факт"},{call:"formatTravelTime(271)",result:`${n(271)} · ${n(120)} · ${n(46)}`,where:"Точное время в пути: поезд, перелёт"},{call:"formatTimeRange(a, b)",result:`${D(new Date(2026,6,5,8,15),new Date(2026,6,5,8,17))} · ${D(new Date(2026,6,5,9,0),new Date(2026,6,5,18,0),{phrase:!0})}`,where:"Стоянка на станции; часы работы"},{call:"formatTimer(852)",result:c(852),where:"Таймер оплаты: «Ожидает оплаты · 14:12»"},{call:"formatDurationRange(2, 3, 'hour')",result:`${d(2,3,"hour")} · ${d(2,3,"day")}`,where:"Длительность «от и до»"}],w={padding:"8px 12px",borderBottom:"1px solid var(--color-border-default)",textAlign:"left",verticalAlign:"top"},i={name:"Форматы",render:()=>a.jsxs("table",{className:"im-14-r",style:{borderCollapse:"collapse",width:"100%",color:"var(--color-text-primary)"},children:[a.jsx("thead",{children:a.jsxs("tr",{className:"im-14-b",children:[a.jsx("th",{style:w,children:"Вызов"}),a.jsx("th",{style:w,children:"Результат"}),a.jsx("th",{style:w,children:"Где"})]})}),a.jsx("tbody",{children:C.map(m=>a.jsxs("tr",{children:[a.jsx("td",{style:w,children:a.jsx("code",{children:m.call})}),a.jsx("td",{style:{...w,whiteSpace:"nowrap"},className:"im-16-m",children:m.result}),a.jsx("td",{style:{...w,color:"var(--color-text-secondary)"},children:m.where})]},m.call))})]})},l={name:"Тест: форматы",render:()=>a.jsx("p",{className:"im-14-r",children:"Проверка форматов дат: результат в панели Interactions."}),play:async()=>{await e(t(s)).toBe("5 июл"),await e(t(s,{weekday:!0})).toBe("вс, 5 июл"),await e(t(s,{weekday:!0,time:!0})).toBe("вс, 5 июл, 18:00"),await e(t(new Date(2026,4,29))).toBe("29 мая"),await e(t(new Date(2026,10,21))).toBe("21 ноя"),await e(t(new Date(2027,11,5),{year:!0})).toBe("5 дек 2027"),await e(t(o,{weekday:!0})).toBe("сб, 9 янв"),await e(t(o,{weekday:!0,from:p})).toBe("сб, 9 янв 2027"),await e(t(o,{weekday:!0,from:null})).toBe("сб, 9 янв"),await e(t(new Date(2027,0,23),{weekday:!0,from:o})).toBe("сб, 23 янв"),await e(r(p,o)).toBe("28 дек — 9 янв 2027"),await e(r(o,new Date(2027,0,23))).toBe("9 — 23 янв"),await e(r(new Date(2027,0,16),new Date(2027,0,25))).toBe("16 — 25 янв"),await e(r(new Date(2026,11,16),new Date(2027,0,25))).toBe("16 дек — 25 янв 2027"),await e(r(new Date(2026,10,16),new Date(2026,11,2))).toBe("16 ноя — 2 дек"),await e(A(new Date(2026,6,5,8,5))).toBe("08:05"),await e(u(3,"hour")).toBe("3 часа"),await e(u(1,"day")).toBe("1 день"),await e(u(5,"day")).toBe("5 дней"),await e(u(2.5,"hour")).toBe("2,5 часа"),await e(u(1.5,"hour")).toBe("1,5 часа"),await e(n(271)).toBe("4 ч 31 мин"),await e(n(120)).toBe("2 ч"),await e(n(46)).toBe("46 мин"),await e(D(new Date(2026,6,5,8,15),new Date(2026,6,5,8,17))).toBe("08:15 — 08:17"),await e(D(new Date(2026,6,5,9,0),new Date(2026,6,5,18,0),{phrase:!0})).toBe("с 09:00 до 18:00"),await e(c(852)).toBe("14:12"),await e(c(5)).toBe("00:05"),await e(r(new Date(2026,5,20),new Date(2026,5,20))).toBe("20 июн"),await e(()=>r(new Date(2026,5,25),new Date(2026,5,20))).toThrow(RangeError),await e(()=>n(NaN)).toThrow(RangeError),await e(()=>n(-1)).toThrow(RangeError),await e(()=>c(NaN)).toThrow(RangeError),await e(()=>c(-5)).toThrow(RangeError),await e(u(21,"hour")).toBe("21 час"),await e(d(3,2,"hour")).toBe("2 — 3 часа"),await e(d(2,5,"day")).toBe("2 — 5 дней"),await e(b(12,["участник","участника","участников"])).toBe("участников"),await e(t("2026-07-05T18:00:00",{weekday:!0})).toBe("вс, 5 июл"),await e(()=>t("не дата")).toThrow(RangeError)}},j=["Formats","FormatTest"];var B,f,h,y,x;i.parameters={...i.parameters,docs:{...(B=i.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: 'Форматы',
  render: () => <table className="im-14-r" style={{
    borderCollapse: 'collapse',
    width: '100%',
    color: 'var(--color-text-primary)'
  }}>
      <thead>
        <tr className="im-14-b">
          <th style={cell}>Вызов</th>
          <th style={cell}>Результат</th>
          <th style={cell}>Где</th>
        </tr>
      </thead>
      <tbody>
        {ROWS.map(r => <tr key={r.call}>
            <td style={cell}>
              <code>{r.call}</code>
            </td>
            <td style={{
          ...cell,
          whiteSpace: 'nowrap'
        }} className="im-16-m">
              {r.result}
            </td>
            <td style={{
          ...cell,
          color: 'var(--color-text-secondary)'
        }}>{r.where}</td>
          </tr>)}
      </tbody>
    </table>
}`,...(h=(f=i.parameters)==null?void 0:f.docs)==null?void 0:h.source},description:{story:"Every format on one date (вс, 5 июл 2026, 18:00), and where each one goes.",...(x=(y=i.parameters)==null?void 0:y.docs)==null?void 0:x.description}}};var T,g,E,R,k;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  name: 'Тест: форматы',
  render: () => <p className="im-14-r">Проверка форматов дат: результат в панели Interactions.</p>,
  play: async () => {
    await expect(formatDate(SLOT)).toBe('5 июл');
    await expect(formatDate(SLOT, {
      weekday: true
    })).toBe('вс, 5 июл');
    await expect(formatDate(SLOT, {
      weekday: true,
      time: true
    })).toBe('вс, 5 июл, 18:00');
    await expect(formatDate(new Date(2026, 4, 29))).toBe('29 мая');
    await expect(formatDate(new Date(2026, 10, 21))).toBe('21 ноя');
    await expect(formatDate(new Date(2027, 11, 5), {
      year: true
    })).toBe('5 дек 2027');
    // the year: only for a trip across New Year, once, at its end
    await expect(formatDate(BACK, {
      weekday: true
    })).toBe('сб, 9 янв');
    await expect(formatDate(BACK, {
      weekday: true,
      from: DEPART
    })).toBe('сб, 9 янв 2027');
    await expect(formatDate(BACK, {
      weekday: true,
      from: null
    })).toBe('сб, 9 янв');
    await expect(formatDate(new Date(2027, 0, 23), {
      weekday: true,
      from: BACK
    })).toBe('сб, 23 янв');
    await expect(formatDateRange(DEPART, BACK)).toBe('28 дек — 9 янв 2027');
    await expect(formatDateRange(BACK, new Date(2027, 0, 23))).toBe('9 — 23 янв');
    await expect(formatDateRange(new Date(2027, 0, 16), new Date(2027, 0, 25))).toBe('16 — 25 янв');
    await expect(formatDateRange(new Date(2026, 11, 16), new Date(2027, 0, 25))).toBe('16 дек — 25 янв 2027');
    await expect(formatDateRange(new Date(2026, 10, 16), new Date(2026, 11, 2))).toBe('16 ноя — 2 дек');
    await expect(formatTime(new Date(2026, 6, 5, 8, 5))).toBe('08:05');
    await expect(formatDuration(3, 'hour')).toBe('3 часа');
    await expect(formatDuration(1, 'day')).toBe('1 день');
    await expect(formatDuration(5, 'day')).toBe('5 дней');
    await expect(formatDuration(2.5, 'hour')).toBe('2,5 часа');
    await expect(formatDuration(1.5, 'hour')).toBe('1,5 часа');
    await expect(formatTravelTime(271)).toBe('4 ч 31 мин');
    await expect(formatTravelTime(120)).toBe('2 ч');
    await expect(formatTravelTime(46)).toBe('46 мин');
    await expect(formatTimeRange(new Date(2026, 6, 5, 8, 15), new Date(2026, 6, 5, 8, 17))).toBe('08:15 — 08:17');
    await expect(formatTimeRange(new Date(2026, 6, 5, 9, 0), new Date(2026, 6, 5, 18, 0), {
      phrase: true
    })).toBe('с 09:00 до 18:00');
    await expect(formatTimer(852)).toBe('14:12');
    await expect(formatTimer(5)).toBe('00:05');
    await expect(formatDateRange(new Date(2026, 5, 20), new Date(2026, 5, 20))).toBe('20 июн');
    await expect(() => formatDateRange(new Date(2026, 5, 25), new Date(2026, 5, 20))).toThrow(RangeError);
    await expect(() => formatTravelTime(NaN)).toThrow(RangeError);
    await expect(() => formatTravelTime(-1)).toThrow(RangeError);
    await expect(() => formatTimer(NaN)).toThrow(RangeError);
    await expect(() => formatTimer(-5)).toThrow(RangeError);
    await expect(formatDuration(21, 'hour')).toBe('21 час');
    await expect(formatDurationRange(3, 2, 'hour')).toBe('2 — 3 часа');
    await expect(formatDurationRange(2, 5, 'day')).toBe('2 — 5 дней');
    await expect(pluralize(12, ['участник', 'участника', 'участников'])).toBe('участников');
    await expect(formatDate('2026-07-05T18:00:00', {
      weekday: true
    })).toBe('вс, 5 июл');
    await expect(() => formatDate('не дата')).toThrow(RangeError);
  }
}`,...(E=(g=l.parameters)==null?void 0:g.docs)==null?void 0:E.source},description:{story:"Asserts every format and rule on fixed dates.",...(k=(R=l.parameters)==null?void 0:R.docs)==null?void 0:k.description}}};const S=Object.freeze(Object.defineProperty({__proto__:null,FormatTest:l,Formats:i,__namedExportsOrder:j,default:F},Symbol.toStringTag,{value:"Module"}));export{S as D,i as F,l as a};
