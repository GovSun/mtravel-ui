import{r as ie,j as e}from"./iframe-YIJmw91d.js";import{d as ce}from"./date-DV2FWRgl.js";import{T as de}from"./TrainCoach-Cn3oDyV9.js";import{S as le}from"./zhd-cars-BXvvSuDj.js";import{C as m}from"./Caption-C2s5GTuV.js";import{T as r,b as z,c as U,d as W,e as Y,f as me}from"./zhd-orders-CXSRyZqZ.js";const pe="_root_ff4sb_7",he="_head_ff4sb_21",Te="_main_ff4sb_26",xe="_title_ff4sb_36",Ce="_subtitle_ff4sb_45",_e="_dir_ff4sb_55",fe="_route_ff4sb_60",Ee="_times_ff4sb_66",Be="_time_ff4sb_66",be="_travel_ff4sb_80",ye="_line_ff4sb_88",ve="_travelText_ff4sb_94",Ie="_stations_ff4sb_101",je="_coach_ff4sb_115",Ae="_seatsBlock_ff4sb_130",Se="_classLabel_ff4sb_136",ge="_line2_ff4sb_141",we="_seatsRow_ff4sb_147",De="_seatNums_ff4sb_155",Ne="_seatsCaption_ff4sb_160",ke="_seat_ff4sb_130",Re="_seatIcon_ff4sb_169",u={root:pe,head:he,main:Te,title:xe,subtitle:Ce,dir:_e,route:fe,times:Ee,time:Be,travel:be,line:ye,travelText:ve,stations:Ie,coach:je,seatsBlock:Ae,classLabel:Se,line2:ge,seatsRow:we,seatNums:De,seatsCaption:Ne,seat:ke,seatIcon:Re},Pe={there:"Туда",back:"Обратно"},t=ie.forwardRef(function({direction:s,date:H,route:X,departure:G,arrival:$,duration:J,fromStation:Q,toStation:Z,coachClass:ee="standard",classLabel:ue,seats:T,seatsLine:_,hideCoach:ae=!1,className:te,...se},ne){const x=s?Pe[s]:void 0,re=T!=null&&T.length>0;return e.jsxs("div",{ref:ne,...se,className:[u.root,te].filter(Boolean).join(" "),"data-direction":s??"one-way",children:[e.jsx("div",{className:u.head,children:e.jsxs("div",{className:u.main,children:[e.jsx("span",{className:u.title,children:X}),e.jsxs("span",{className:u.subtitle,children:[x&&e.jsx("span",{className:u.dir,children:x}),x&&" · ",H]})]})}),e.jsxs("div",{className:u.route,children:[e.jsxs("div",{className:u.times,children:[e.jsx("span",{className:u.time,children:G}),e.jsxs("span",{className:u.travel,"aria-hidden":"true",children:[e.jsx("span",{className:u.line}),e.jsx("span",{className:u.travelText,children:ce(J)}),e.jsx("span",{className:u.line})]}),e.jsx("span",{className:u.time,children:$})]}),e.jsxs("div",{className:u.stations,children:[e.jsx("span",{children:Q}),e.jsx("span",{children:Z})]})]}),!ae&&e.jsx("div",{className:u.coach,children:e.jsx(de,{coachClass:ee})}),e.jsxs("div",{className:u.seatsBlock,children:[e.jsx("span",{className:u.classLabel,children:ue}),re?e.jsxs("span",{className:u.seatsRow,children:[e.jsx("span",{className:u.seatsCaption,children:T.length===1?"Место:":"Места:"}),e.jsx("span",{className:u.seatNums,children:T.map((f,oe)=>e.jsxs("span",{className:u.seat,children:[e.jsx("span",{children:f}),e.jsx(le,{size:12,className:u.seatIcon})]},`${f}-${oe}`))})]}):_!=null&&e.jsx("span",{className:u.line2,children:_})]})]})});t.__docgenInfo={description:`Train ticket block of the order flow and «Билеты куплены» (Figma train_order_card 2311:10906; library 2442:35882, 17 instances).
A static card, no disclosure: the header with the direction and date, the route, the times with the travel time between them,
the stations and the CGI coach on the right; under it the class line and the places line. A round trip stacks two of these:
«Туда» above, «Обратно» below (docs/zhd/10, 16). \`data-direction\` on the root.

Built from DS parts: TrainCoach (the picture) and the seat mark (icons). The rest is text on DS type tokens.`,methods:[],displayName:"TrainTicketCard",props:{direction:{required:!1,tsType:{name:"union",raw:"'there' | 'back'",elements:[{name:"literal",value:"'there'"},{name:"literal",value:"'back'"}]},description:"Round trip only: «Туда» above, «Обратно» below. Omit for a one-way ticket."},date:{required:!0,tsType:{name:"ReactNode"},description:"The date of this leg: «сб, 20 июн»."},route:{required:!0,tsType:{name:"ReactNode"},description:"Route: «Бишкек — Токмок». IM-18 S."},departure:{required:!0,tsType:{name:"string"},description:"Departure time: «07:45». IM-24 B."},arrival:{required:!0,tsType:{name:"string"},description:"Arrival time: «09:15». IM-24 B."},duration:{required:!0,tsType:{name:"number"},description:"Travel time in minutes: 90 → «1 ч 30 мин» on the line between the times."},fromStation:{required:!0,tsType:{name:"ReactNode"},description:"Station of departure: «Бишкек-2». IM-14 R, `text/primary`."},toStation:{required:!0,tsType:{name:"ReactNode"},description:"Station of arrival: «Балыкчы-пляж»."},coachClass:{required:!1,tsType:{name:"union",raw:"'vip' | 'lux' | 'standard'",elements:[{name:"literal",value:"'vip'"},{name:"literal",value:"'lux'"},{name:"literal",value:"'standard'"}]},description:"Class of the car, shown in the coach picture: standard, lux, vip (VIP-купе uses vip).",defaultValue:{value:"'standard'",computed:!1}},classLabel:{required:!0,tsType:{name:"ReactNode"},description:"Line 1 under the times, IM-16 M: «Стандарт», «Вагон 9 · Люкс», «VIP-купе»."},seats:{required:!1,tsType:{name:"ReadonlyArray",elements:[{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]}],raw:"ReadonlyArray<string | number>"},description:"Chosen places as numbers, shown as «Места: 12 13» with a seat mark after each number. One number → «Место: 12»."},seatsLine:{required:!1,tsType:{name:"ReactNode"},description:"Line 2 under the class, IM-14 R, when there are no numbered places: «Свободная посадка», «Купе 2 целиком»."},hideCoach:{required:!1,tsType:{name:"boolean"},description:"Hides the coach picture (no coach in the view). Default: shown.",defaultValue:{value:"false",computed:!1}}}};const{expect:l,within:C}=__STORYBOOK_MODULE_TEST__,Fe={title:"Components/ЖД/TrainTicketCard",tags:["status:new"],component:t,parameters:{layout:"fullscreen",design:{type:"figma",url:"https://www.figma.com/design/YN4XIpoMGk09u9ylBtDL3o/ЖД-Поезда?node-id=2311-10906"}},args:{date:r.date,route:r.route,departure:r.departure,arrival:r.arrival,duration:r.duration,fromStation:r.fromStation,toStation:r.toStation,coachClass:"standard",classLabel:"Стандарт",seatsLine:"Свободная посадка"},argTypes:{direction:{control:"inline-radio",options:[void 0,"there","back"]},coachClass:{control:"inline-radio",options:["standard","lux","vip"]},classLabel:{control:"text"},seats:{control:"object"},seatsLine:{control:"text"},route:{control:"text"},date:{control:"text"},departure:{control:"text"},arrival:{control:"text"},duration:{control:"number"},fromStation:{control:"text"},toStation:{control:"text"},hideCoach:{control:"boolean"}}},h=({children:a})=>e.jsx("div",{style:{width:393,maxWidth:"100%",boxSizing:"border-box",padding:16,background:"var(--color-bg-surface)",display:"grid",gap:12},children:a}),n=a=>({direction:a.direction,date:a.date,route:a.route,departure:a.departure,arrival:a.arrival,duration:a.duration,fromStation:a.fromStation,toStation:a.toStation,coachClass:a.coachClass,classLabel:a.classLabel,seats:a.seats,seatsLine:a.seatsLine}),p={render:a=>e.jsx(h,{children:e.jsx(t,{...a})})},o={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>e.jsxs(h,{children:[e.jsx(m,{children:"В одну сторону, Стандарт, свободная посадка"}),e.jsx(t,{...n(r)}),e.jsx(m,{children:"Люкс, два места (Итерация 2)"}),e.jsx(t,{...n(z)}),e.jsx(m,{children:"VIP, три места (Итерация 2)"}),e.jsx(t,{...n(U)}),e.jsx(m,{children:"VIP-купе целиком (Итерация 2)"}),e.jsx(t,{...n(W)}),e.jsx(m,{children:"Без картинки вагона"}),e.jsx(t,{...n(Y),hideCoach:!0})]})},i={name:"Кейсы · ЖД — Мой заказ, в одну сторону",parameters:{controls:{disable:!0}},render:()=>e.jsx(h,{children:e.jsx(t,{...n(r)})}),play:async({canvasElement:a})=>{const s=C(a);await l(s.getByText("Свободная посадка")).toBeInTheDocument(),await l(s.queryByText("Вагон и места")).toBeNull()}},c={name:"Кейсы · ЖД — Мой заказ, вагон и места",parameters:{controls:{disable:!0}},render:()=>e.jsxs(h,{children:[e.jsx(t,{...n(z)}),e.jsx(t,{...n(U)}),e.jsx(t,{...n(W)})]}),play:async({canvasElement:a})=>{const s=C(a);await l(s.getByText("Вагон 9 · Люкс")).toBeInTheDocument(),await l(s.getByText("Купе 2 целиком")).toBeInTheDocument()}},d={name:"Кейсы · ЖД — Билеты куплены, туда и обратно",parameters:{controls:{disable:!0}},render:()=>e.jsxs(h,{children:[e.jsx(t,{...n(Y)}),e.jsx(t,{...n(me)})]}),play:async({canvasElement:a})=>{const s=C(a);await l(s.getByText("Туда")).toBeInTheDocument(),await l(s.getByText("Обратно")).toBeInTheDocument()}},Le=["Playground","States","CaseOrderOneWay","CaseOrderSeats","CaseRoundTrip"];var E,B,b;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: args => <Screen>
      <TrainTicketCard {...args} />
    </Screen>
}`,...(b=(B=p.parameters)==null?void 0:B.docs)==null?void 0:b.source}}};var y,v,I,j,A;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen>
      <Caption>В одну сторону, Стандарт, свободная посадка</Caption>
      <TrainTicketCard {...fromCase(TICKET_ONE_WAY)} />
      <Caption>Люкс, два места (Итерация 2)</Caption>
      <TrainTicketCard {...fromCase(TICKET_LUX)} />
      <Caption>VIP, три места (Итерация 2)</Caption>
      <TrainTicketCard {...fromCase(TICKET_VIP)} />
      <Caption>VIP-купе целиком (Итерация 2)</Caption>
      <TrainTicketCard {...fromCase(TICKET_VIP_COUPE)} />
      <Caption>Без картинки вагона</Caption>
      <TrainTicketCard {...fromCase(TICKET_THERE)} hideCoach />
    </Screen>
}`,...(I=(v=o.parameters)==null?void 0:v.docs)==null?void 0:I.source},description:{story:"Одна сторона, туда и обратно, Люкс с местами, VIP и VIP-купе (docs/zhd/10, 16; Figma 2311:13655).",...(A=(j=o.parameters)==null?void 0:j.docs)==null?void 0:A.description}}};var S,g,w,D,N;i.parameters={...i.parameters,docs:{...(S=i.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Мой заказ, в одну сторону',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen>
      <TrainTicketCard {...fromCase(TICKET_ONE_WAY)} />
    </Screen>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Свободная посадка')).toBeInTheDocument();
    await expect(canvas.queryByText('Вагон и места')).toBeNull();
  }
}`,...(w=(g=i.parameters)==null?void 0:g.docs)==null?void 0:w.source},description:{story:"«Мой заказ» (docs/zhd/14): одна сторона, Стандарт пригородный, «Свободная посадка», без строки мест.",...(N=(D=i.parameters)==null?void 0:D.docs)==null?void 0:N.description}}};var k,R,P,F,L;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Мой заказ, вагон и места',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen>
      <TrainTicketCard {...fromCase(TICKET_LUX)} />
      <TrainTicketCard {...fromCase(TICKET_VIP)} />
      <TrainTicketCard {...fromCase(TICKET_VIP_COUPE)} />
    </Screen>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Вагон 9 · Люкс')).toBeInTheDocument();
    await expect(canvas.getByText('Купе 2 целиком')).toBeInTheDocument();
  }
}`,...(P=(R=c.parameters)==null?void 0:R.docs)==null?void 0:P.source},description:{story:"«Мой заказ» с местами (docs/zhd/10, 14; Итерация 2): Люкс «Места: 12 13», VIP «Места: 5 6 7», VIP-купе «Купе 2 целиком».",...(L=(F=c.parameters)==null?void 0:F.docs)==null?void 0:L.description}}};var O,K,V,q,M;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Билеты куплены, туда и обратно',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen>
      <TrainTicketCard {...fromCase(TICKET_THERE)} />
      <TrainTicketCard {...fromCase(TICKET_BACK)} />
    </Screen>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Туда')).toBeInTheDocument();
    await expect(canvas.getByText('Обратно')).toBeInTheDocument();
  }
}`,...(V=(K=d.parameters)==null?void 0:K.docs)==null?void 0:V.source},description:{story:"«Билеты куплены» (docs/zhd/16): туда и обратно, две карточки «Туда · сб, 20 июн» и «Обратно · чт, 25 июн».",...(M=(q=d.parameters)==null?void 0:q.docs)==null?void 0:M.description}}};const Ue=Object.freeze(Object.defineProperty({__proto__:null,CaseOrderOneWay:i,CaseOrderSeats:c,CaseRoundTrip:d,Playground:p,States:o,__namedExportsOrder:Le,default:Fe},Symbol.toStringTag,{value:"Module"}));export{i as C,p as P,o as S,Ue as T,c as a,d as b};
