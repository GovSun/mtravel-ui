import{j as a}from"./iframe-YIJmw91d.js";import{f as t,a as o,b as N,c as r,d as u,e as m,g as s,h as D,p as b}from"./date-DV2FWRgl.js";const{expect:e}=__STORYBOOK_MODULE_TEST__,j={title:"Foundations/Даты и время",tags:["status:prod"],parameters:{layout:"padded"}},d=new Date(2026,10,17),l=new Date(2026,6,5,18,0),v=[{call:"formatDate(d)",result:t(l),where:"Плашка поиска, «Недавно искали», нижняя плашка даты, списки заказов, график платежей M+"},{call:"formatDate(d, { weekday: true })",result:t(l,{weekday:!0}),where:"Поле «Когда» (Select), подзаголовок «Дата и время»"},{call:"formatDate(d, { weekday: true, time: true })",result:t(l,{weekday:!0,time:!0}),where:"Бейдж слота, подзаголовок «Место встречи», «Мои заказы»"},{call:"formatDateRange(a, b)",result:`${o(new Date(2027,0,16),new Date(2027,0,25))} · ${o(new Date(2026,11,16),new Date(2027,0,25),{now:new Date(2026,11,1)})}`,where:"Период в поиске"},{call:"formatDate(d, { year: true })",result:t(new Date(2027,11,5),{year:!0}),where:"Дата не в текущем году"},{call:"formatTime(d)",result:N(new Date(2026,6,5,8,5)),where:"Время слота, чипсы времени"},{call:"formatDuration(3, 'hour')",result:`${r(3,"hour")} · ${r(2,"day")} · ${r(2.5,"hour")}`,where:"Длительность экскурсии: атрибут, факт"},{call:"formatTravelTime(271)",result:`${u(271)} · ${u(120)} · ${u(46)}`,where:"Точное время в пути: поезд, перелёт"},{call:"formatTimeRange(a, b)",result:`${m(new Date(2026,6,5,8,15),new Date(2026,6,5,8,17))} · ${m(new Date(2026,6,5,9,0),new Date(2026,6,5,18,0),{phrase:!0})}`,where:"Стоянка на станции; часы работы"},{call:"formatTimer(852)",result:s(852),where:"Таймер оплаты: «Ожидает оплаты · 14:12»"},{call:"formatDurationRange(2, 3, 'hour')",result:`${D(2,3,"hour")} · ${D(2,3,"day")}`,where:"Длительность «от и до»"}],n={padding:"8px 12px",borderBottom:"1px solid var(--color-border-default)",textAlign:"left",verticalAlign:"top"},w={name:"Форматы",render:()=>a.jsxs("table",{className:"im-14-r",style:{borderCollapse:"collapse",width:"100%",color:"var(--color-text-primary)"},children:[a.jsx("thead",{children:a.jsxs("tr",{className:"im-14-b",children:[a.jsx("th",{style:n,children:"Вызов"}),a.jsx("th",{style:n,children:"Результат"}),a.jsx("th",{style:n,children:"Где"})]})}),a.jsx("tbody",{children:v.map(c=>a.jsxs("tr",{children:[a.jsx("td",{style:n,children:a.jsx("code",{children:c.call})}),a.jsx("td",{style:{...n,whiteSpace:"nowrap"},className:"im-16-m",children:c.result}),a.jsx("td",{style:{...n,color:"var(--color-text-secondary)"},children:c.where})]},c.call))})]})},i={name:"Тест: форматы",render:()=>a.jsx("p",{className:"im-14-r",children:"Проверка форматов дат: результат в панели Interactions."}),play:async()=>{await e(t(l)).toBe("5 июл"),await e(t(l,{weekday:!0})).toBe("вс, 5 июл"),await e(t(l,{weekday:!0,time:!0})).toBe("вс, 5 июл, 18:00"),await e(t(new Date(2026,4,29))).toBe("29 мая"),await e(t(new Date(2026,10,21))).toBe("21 ноя"),await e(t(new Date(2027,11,5),{year:!0})).toBe("5 дек 2027"),await e(t(new Date(2027,11,5),{year:"auto",now:d})).toBe("5 дек 2027"),await e(t(new Date(2026,11,5),{year:"auto",now:d})).toBe("5 дек"),await e(o(new Date(2027,0,16),new Date(2027,0,25))).toBe("16 — 25 янв"),await e(o(new Date(2026,11,16),new Date(2027,0,25))).toBe("16 дек 2026 — 25 янв 2027"),await e(o(new Date(2026,10,16),new Date(2026,11,2))).toBe("16 ноя — 2 дек"),await e(N(new Date(2026,6,5,8,5))).toBe("08:05"),await e(r(3,"hour")).toBe("3 часа"),await e(r(1,"day")).toBe("1 день"),await e(r(5,"day")).toBe("5 дней"),await e(r(2.5,"hour")).toBe("2,5 часа"),await e(r(1.5,"hour")).toBe("1,5 часа"),await e(u(271)).toBe("4 ч 31 мин"),await e(u(120)).toBe("2 ч"),await e(u(46)).toBe("46 мин"),await e(m(new Date(2026,6,5,8,15),new Date(2026,6,5,8,17))).toBe("08:15 — 08:17"),await e(m(new Date(2026,6,5,9,0),new Date(2026,6,5,18,0),{phrase:!0})).toBe("с 09:00 до 18:00"),await e(s(852)).toBe("14:12"),await e(s(5)).toBe("00:05"),await e(o(new Date(2026,5,20),new Date(2026,5,20))).toBe("20 июн"),await e(()=>o(new Date(2026,5,25),new Date(2026,5,20))).toThrow(RangeError),await e(()=>u(NaN)).toThrow(RangeError),await e(()=>u(-1)).toThrow(RangeError),await e(()=>s(NaN)).toThrow(RangeError),await e(()=>s(-5)).toThrow(RangeError),await e(r(21,"hour")).toBe("21 час"),await e(D(3,2,"hour")).toBe("2 — 3 часа"),await e(D(2,5,"day")).toBe("2 — 5 дней"),await e(b(12,["участник","участника","участников"])).toBe("участников"),await e(t("2026-07-05T18:00:00",{weekday:!0})).toBe("вс, 5 июл"),await e(()=>t("не дата")).toThrow(RangeError)}},O=["Formats","FormatTest"];var p,h,B,f,x;w.parameters={...w.parameters,docs:{...(p=w.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(B=(h=w.parameters)==null?void 0:h.docs)==null?void 0:B.source},description:{story:"Every format on one date (вс, 5 июл 2026, 18:00), and where each one goes.",...(x=(f=w.parameters)==null?void 0:f.docs)==null?void 0:x.description}}};var y,T,g,E,R;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
    await expect(formatDate(new Date(2027, 11, 5), {
      year: 'auto',
      now: NOW
    })).toBe('5 дек 2027');
    await expect(formatDate(new Date(2026, 11, 5), {
      year: 'auto',
      now: NOW
    })).toBe('5 дек');
    await expect(formatDateRange(new Date(2027, 0, 16), new Date(2027, 0, 25))).toBe('16 — 25 янв');
    await expect(formatDateRange(new Date(2026, 11, 16), new Date(2027, 0, 25))).toBe('16 дек 2026 — 25 янв 2027');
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
}`,...(g=(T=i.parameters)==null?void 0:T.docs)==null?void 0:g.source},description:{story:"Asserts every format and rule on fixed dates.",...(R=(E=i.parameters)==null?void 0:E.docs)==null?void 0:R.description}}};const F=Object.freeze(Object.defineProperty({__proto__:null,FormatTest:i,Formats:w,__namedExportsOrder:O,default:j},Symbol.toStringTag,{value:"Module"}));export{F as D,w as F,i as a};
