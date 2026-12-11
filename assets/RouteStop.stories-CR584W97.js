import{j as u}from"./iframe-YIJmw91d.js";import{R as e}from"./RouteStop-DD1Cmku8.js";import{C as r}from"./Caption-C2s5GTuV.js";import{S as R}from"./zhd-orders-CXSRyZqZ.js";const g={title:"Components/ЖД/RouteStop",tags:["status:new"],component:e,parameters:{layout:"fullscreen",design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-2163"}},args:{type:"stop",time:"08:15",timeTo:"08:17",caption:"2 мин",station:"Кант",stationRef:"Бишкек-2"},argTypes:{type:{control:"inline-radio",options:["departure","stop","arrival"]},time:{control:"text"},timeTo:{control:"text"},caption:{control:"text"},station:{control:"text"},stationRef:{control:"text"}}},a=({children:t})=>u.jsx("div",{style:{width:393,maxWidth:"100%",boxSizing:"border-box",padding:16,background:"var(--color-bg-surface)"},children:t}),s={render:t=>u.jsx(a,{children:u.jsx(e,{...t})})},o={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>u.jsxs(a,{children:[u.jsx(r,{children:"Отправление, Остановка, Прибытие подряд"}),u.jsx(e,{type:"departure",time:"07:45",caption:"сб, 20 июн",station:"Бишкек",stationRef:"Бишкек-2"}),u.jsx(e,{type:"stop",time:"08:15",timeTo:"08:17",caption:"2 мин",station:"Кант",stationRef:"Бишкек-2"}),u.jsx(e,{type:"arrival",time:"12:16",caption:"сб, 20 июн",station:"Балыкчы",stationRef:"Балыкчы-пляж"}),u.jsx("div",{style:{height:12}}),u.jsx(r,{children:"Без строки вокзала"}),u.jsx(e,{type:"stop",time:"08:44",timeTo:"08:46",caption:"2 мин",station:"Ивановка"})]})},n={name:"Кейсы · ЖД — Результаты, маршрут поезда",parameters:{controls:{disable:!0}},render:()=>u.jsx(a,{children:R.map(t=>u.jsx(e,{type:t.type,time:t.time,timeTo:t.timeTo,caption:t.caption,station:t.station,stationRef:t.stationRef},t.id))})},f=["Playground","States","CaseRoute"];var i,p,c;s.parameters={...s.parameters,docs:{...(i=s.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: args => <Screen>
      <RouteStop {...args} />
    </Screen>
}`,...(c=(p=s.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};var m,d,l,B,x;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen>
      <Caption>Отправление, Остановка, Прибытие подряд</Caption>
      <RouteStop type="departure" time="07:45" caption="сб, 20 июн" station="Бишкек" stationRef="Бишкек-2" />
      <RouteStop type="stop" time="08:15" timeTo="08:17" caption="2 мин" station="Кант" stationRef="Бишкек-2" />
      <RouteStop type="arrival" time="12:16" caption="сб, 20 июн" station="Балыкчы" stationRef="Балыкчы-пляж" />
      <div style={{
      height: 12
    }} />
      <Caption>Без строки вокзала</Caption>
      <RouteStop type="stop" time="08:44" timeTo="08:46" caption="2 мин" station="Ивановка" />
    </Screen>
}`,...(l=(d=o.parameters)==null?void 0:d.docs)==null?void 0:l.source},description:{story:"Figma Type: Отправление, Остановка, Прибытие (DS 2097:2163). Прибытие (2097:2186): точка закрашена, нижней линии и нижних отступов нет, высота 39.",...(x=(B=o.parameters)==null?void 0:B.docs)==null?void 0:x.description}}};var E,S,D,y,A;n.parameters={...n.parameters,docs:{...(E=n.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Результаты, маршрут поезда',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen>
      {STOPS.map(s => <RouteStop key={s.id} type={s.type} time={s.time} timeTo={s.timeTo} caption={s.caption} station={s.station} stationRef={s.stationRef} />)}
    </Screen>
}`,...(D=(S=n.parameters)==null?void 0:S.docs)==null?void 0:D.source},description:{story:`«Маршрут поезда» (docs/zhd/05, лист на «Результатах»): Отправление, три Остановки и Прибытие, линия идёт сквозь строки.
Q-13: в docs/zhd/14 этого листа на «Мой заказ» нет, поэтому кейс переименован и привязан к «Результатам».`,...(A=(y=n.parameters)==null?void 0:y.docs)==null?void 0:A.description}}};const h=Object.freeze(Object.defineProperty({__proto__:null,CaseRoute:n,Playground:s,States:o,__namedExportsOrder:f,default:g},Symbol.toStringTag,{value:"Module"}));export{n as C,s as P,h as R,o as S};
