import{r as E4,j as u}from"./iframe-YIJmw91d.js";import{c as y4}from"./cx-2dOUpm6k.js";import{P as b4}from"./Pressable-ClRyiCul.js";import{B as D4}from"./Badge-CzN5uU_X.js";import{S as N4}from"./SectionTitle-BDyHwyxS.js";import{a as M4}from"./time-GGLynzOF.js";import{b as w4,a as T4}from"./places-lw7y_GkY.js";import{P as k4}from"./PillButton-BdlBb2xv.js";import{F as F4}from"./FactPlate-BIYNY7_C.js";const S4="_root_s7c45_9",R4="_map_s7c45_19",L4="_empty_s7c45_25",P4="_halo_s7c45_31",q4="_pin_s7c45_42",H4="_plate_s7c45_54",V4="_content_s7c45_90",$4="_fade_s7c45_95",W4="_cell_s7c45_99",I4="_timeRow_s7c45_105",z4="_name_s7c45_110",O4="_address_s7c45_115",U4="_heading_s7c45_130",K4="_mapWrap_s7c45_140",G4="_mapCard_s7c45_144",J4="_mapTap_s7c45_151",X4="_route_s7c45_185",Y4="_place_s7c45_191",Q4="_placeName_s7c45_200",Z4="_placeAddress_s7c45_213",uu="_hours_s7c45_224",eu="_hoursIcon_s7c45_236",e={root:S4,map:R4,empty:L4,halo:P4,pin:q4,plate:H4,content:V4,fade:$4,cell:W4,timeRow:I4,name:z4,address:O4,heading:U4,mapWrap:K4,mapCard:G4,mapTap:J4,route:X4,place:Y4,placeName:Q4,placeAddress:Z4,hours:uu,hoursIcon:eu},r=E4.forwardRef(function({variant:t="card",name:o,address:c,hours:d,hoursLabel:D="Часы работы",time:l,heading:p="Место встречи",map:N,plate:m,routeLabel:w="Построить маршрут",onRouteClick:A,routeHref:T,onMapClick:k,mapLabel:M="Открыть карту",className:F,style:E,...y},R){const L=y4(e.root,F);return t==="card"?u.jsxs("div",{ref:R,className:L,style:E,"data-variant":"card",...y,children:[u.jsx("div",{className:e.map,children:N??u.jsx("span",{className:e.empty})}),u.jsx(P,{}),m&&u.jsx("div",{className:e.plate,children:m}),u.jsxs("div",{className:e.content,children:[u.jsx("div",{className:e.fade,"aria-hidden":"true"}),u.jsxs("div",{className:e.cell,children:[l&&u.jsx("div",{className:e.timeRow,children:u.jsx(D4,{size:24,variant:"dark",children:l})}),u.jsx("span",{className:e.name,children:o}),c&&u.jsx("span",{className:e.address,children:c})]})]})]}):u.jsxs("section",{ref:R,className:L,style:E,"data-variant":"section","aria-label":p,...y,children:[u.jsx("header",{className:e.heading,"data-time":l?"":void 0,children:u.jsx(N4,{as:"h3",size:20,subtitle:l,children:p})}),u.jsx("div",{className:e.mapWrap,children:u.jsxs("div",{className:e.mapCard,children:[u.jsx("div",{className:e.map,children:N??u.jsx("span",{className:e.empty})}),u.jsx(P,{}),k&&u.jsx(b4,{as:"button",className:e.mapTap,"aria-label":M,onClick:k}),m&&u.jsx("div",{className:e.plate,children:m}),(A||T)&&u.jsx(au,{label:w,onClick:A,href:T})]})}),u.jsxs("div",{className:e.place,children:[u.jsx("span",{className:e.placeName,children:o}),c&&u.jsx("span",{className:e.placeAddress,children:c}),d&&u.jsxs("span",{className:e.hours,children:[u.jsx("span",{children:D}),u.jsx("span",{"aria-hidden":"true",children:"·"}),u.jsx(M4,{size:14,className:e.hoursIcon,"aria-hidden":"true"}),u.jsx("span",{children:d})]})]})]})});function P(){return u.jsxs(u.Fragment,{children:[u.jsx("span",{className:e.halo,"aria-hidden":"true"}),u.jsx(w4,{className:e.pin})]})}function au({label:n,onClick:t,href:o}){return u.jsx(k4,{variant:"overlay",className:e.route,href:o,onClick:t,iconRight:u.jsx(T4,{}),children:n})}r.__docgenInfo={description:"Meeting point / venue card (Figma card_location 996:5593).\n\n`card` (Default): a map card, 20 px radius, grey frame; the place is written on white under the map (the name, then\nthe address), with an optional dark time Badge. `section` («Место встречи», «Адрес»): a 48 px heading, 8 px, the map\ncard with the pin and a «Построить маршрут» pill in its corner, then the name, the address and, if given, the working\nhours.\n\nThe map is a slot: the component draws the pin, the halo and the frame, the map itself comes from outside.\n`ref`, `className`, `style` and the rest of the attributes go to the root (`<div>` for `card`, `<section>` for `section`).",methods:[],displayName:"LocationCard",props:{variant:{required:!1,tsType:{name:"union",raw:"'card' | 'section'",elements:[{name:"literal",value:"'card'"},{name:"literal",value:"'section'"}]},description:"Figma Property 1: `card` (Default) or `section` («Место встречи», «Адрес»: set `heading`).",defaultValue:{value:"'card'",computed:!1}},name:{required:!0,tsType:{name:"string"},description:"Name of the place: «Филармония им. Т. Сатылганова». IM-16 M."},address:{required:!1,tsType:{name:"string"},description:"Under the name: «Кыргызстан, Бишкек». IM-14 R, `control/text/tertiary`."},hours:{required:!1,tsType:{name:"string"},description:"`section`: working hours, the row «Часы работы · 🕒 с 09:00 до 18:00» under the address (Figma «Часы работы» on,\ntext «Время работы»). Leave it out and the row is hidden."},hoursLabel:{required:!1,tsType:{name:"string"},description:"`section`: the label in front of the hours. Default «Часы работы».",defaultValue:{value:"'Часы работы'",computed:!1}},time:{required:!1,tsType:{name:"string"},description:"When. In `card` it is the dark badge over the address (Figma «Time badge»); in `section` it is the grey line under\nthe heading (Figma «Time»): «вс, 17 дек, 18:00»."},heading:{required:!1,tsType:{name:"string"},description:"Heading of `section`: «Место встречи» (default) or «Адрес».",defaultValue:{value:"'Место встречи'",computed:!1}},map:{required:!1,tsType:{name:"ReactNode"},description:"The map. A slot: put the real map or a static picture here. Default: the grey placeholder with the pin only."},plate:{required:!1,tsType:{name:"ReactNode"},description:"A fact plate on the map, top left (the DS FactPlate: month, day, time). Hidden in every Figma variant."},routeLabel:{required:!1,tsType:{name:"string"},description:"`section`: the label of the «route» pill. Default «Построить маршрут».",defaultValue:{value:"'Построить маршрут'",computed:!1}},onRouteClick:{required:!1,tsType:{name:"MouseEventHandler",elements:[{name:"HTMLElement"}],raw:"MouseEventHandler<HTMLElement>"},description:"`section`: the route pill. Appears when there is an action. A link with `routeHref`, otherwise a button."},routeHref:{required:!1,tsType:{name:"string"},description:""},onMapClick:{required:!1,tsType:{name:"MouseEventHandler",elements:[{name:"HTMLElement"}],raw:"MouseEventHandler<HTMLElement>"},description:"`section`: a tap on the map itself (the product also opens the route from the map)."},mapLabel:{required:!1,tsType:{name:"string"},description:"Accessible name of the map tap target. Default «Открыть карту».",defaultValue:{value:"'Открыть карту'",computed:!1}}}};const nu="_root_u4bu1_8",tu="_map_u4bu1_18",su="_empty_u4bu1_24",ru="_halo_u4bu1_30",iu="_pin_u4bu1_41",ou="_plate_u4bu1_53",cu="_content_u4bu1_89",du="_fade_u4bu1_94",lu="_cell_u4bu1_98",pu="_timeRow_u4bu1_104",mu="_address_u4bu1_108",hu="_name_u4bu1_113",xu="_heading_u4bu1_128",Bu="_mapWrap_u4bu1_137",fu="_mapCard_u4bu1_141",gu="_mapTap_u4bu1_148",Cu="_route_u4bu1_182",_u="_place_u4bu1_188",vu="_placeName_u4bu1_196",ju="_placeAddress_u4bu1_209",a={root:nu,map:tu,empty:su,halo:ru,pin:iu,plate:ou,content:cu,fade:du,cell:lu,timeRow:pu,address:mu,name:hu,heading:xu,mapWrap:Bu,mapCard:fu,mapTap:gu,route:Cu,place:_u,placeName:vu,placeAddress:ju},S=E4.forwardRef(function({variant:t="card",name:o,address:c,time:d,heading:D="Место встречи",map:l,plate:p,routeLabel:N="Построить маршрут",onRouteClick:m,routeHref:w,onMapClick:A,mapLabel:T="Открыть карту",className:k,style:M,...F},E){const y=y4(a.root,k);return t==="card"?u.jsxs("div",{ref:E,className:y,style:M,"data-variant":"card",...F,children:[u.jsx("div",{className:a.map,children:l??u.jsx("span",{className:a.empty})}),u.jsx(q,{}),p&&u.jsx("div",{className:a.plate,children:p}),u.jsxs("div",{className:a.content,children:[u.jsx("div",{className:a.fade,"aria-hidden":"true"}),u.jsxs("div",{className:a.cell,children:[d&&u.jsx("div",{className:a.timeRow,children:u.jsx(D4,{size:24,variant:"dark",children:d})}),c&&u.jsx("span",{className:a.address,children:c}),u.jsx("span",{className:a.name,children:o})]})]})]}):u.jsxs("section",{ref:E,className:y,style:M,"data-variant":"section","aria-label":D,...F,children:[u.jsx("header",{className:a.heading,"data-time":d?"":void 0,children:u.jsx(N4,{as:"h3",size:20,subtitle:d,children:D})}),u.jsx("div",{className:a.mapWrap,children:u.jsxs("div",{className:a.mapCard,children:[u.jsx("div",{className:a.map,children:l??u.jsx("span",{className:a.empty})}),u.jsx(q,{}),A&&u.jsx(b4,{as:"button",className:a.mapTap,"aria-label":T,onClick:A}),p&&u.jsx("div",{className:a.plate,children:p}),(m||w)&&u.jsx(Au,{label:N,onClick:m,href:w})]})}),u.jsxs("div",{className:a.place,children:[u.jsx("span",{className:a.placeName,children:o}),c&&u.jsx("span",{className:a.placeAddress,children:c})]})]})});function q(){return u.jsxs(u.Fragment,{children:[u.jsx("span",{className:a.halo,"aria-hidden":"true"}),u.jsx(w4,{className:a.pin})]})}function Au({label:n,onClick:t,href:o}){return u.jsx(k4,{variant:"overlay",className:a.route,href:o,onClick:t,iconRight:u.jsx(T4,{}),children:n})}S.__docgenInfo={description:"Meeting point / venue card, the version in «Выходные» (card_location as it was before 2026-11-26): Property 1 = 2 with «Место встречи»,\nno working hours. Kept for the product.\n@deprecated v1 — the version in «Выходные». Use LocationCard.\n\n`card` (Default): a map card, 20 px radius, grey frame; the place is written on white under the map, with an optional\ndark time Badge. `section` (2): a 48 px heading «Место встречи», the map card with the pin and a «Построить маршрут»\npill in its corner, and the name of the place under it.\n\nThe map is a slot: the component draws the pin, the halo and the frame, the map itself comes from outside.\n`ref`, `className`, `style` and the rest of the attributes go to the root (`<div>` for `card`, `<section>` for `section`).",methods:[],displayName:"LocationCardV1",props:{variant:{required:!1,tsType:{name:"union",raw:"'card' | 'section'",elements:[{name:"literal",value:"'card'"},{name:"literal",value:"'section'"}]},description:"Figma Property 1: `card` (Default) or `section` (2).",defaultValue:{value:"'card'",computed:!1}},name:{required:!0,tsType:{name:"string"},description:"Name of the place: «Филармония им. Т. Сатылганова»."},address:{required:!1,tsType:{name:"string"},description:"Under or over the name: «Кыргызстан, Бишкек»."},time:{required:!1,tsType:{name:"string"},description:"When. In `card` it is the dark badge over the address (Figma «Time badge»); in `section` it is the grey line under\nthe heading (Figma «Time»): «вс, 17 дек, 18:00»."},heading:{required:!1,tsType:{name:"string"},description:"Heading of `section`. Default «Место встречи».",defaultValue:{value:"'Место встречи'",computed:!1}},map:{required:!1,tsType:{name:"ReactNode"},description:"The map. A slot: put the real map or a static picture here. Default: the grey placeholder with the pin only."},plate:{required:!1,tsType:{name:"ReactNode"},description:"A fact plate on the map, top left (the DS FactPlate: month, day, time). Hidden in every Figma variant."},routeLabel:{required:!1,tsType:{name:"string"},description:"`section`: the label of the «route» pill. Default «Построить маршрут».",defaultValue:{value:"'Построить маршрут'",computed:!1}},onRouteClick:{required:!1,tsType:{name:"MouseEventHandler",elements:[{name:"HTMLElement"}],raw:"MouseEventHandler<HTMLElement>"},description:"`section`: the route pill. Appears when there is an action. A link with `routeHref`, otherwise a button."},routeHref:{required:!1,tsType:{name:"string"},description:""},onMapClick:{required:!1,tsType:{name:"MouseEventHandler",elements:[{name:"HTMLElement"}],raw:"MouseEventHandler<HTMLElement>"},description:"`section`: a tap on the map itself (the product also opens the route from the map)."},mapLabel:{required:!1,tsType:{name:"string"},description:"Accessible name of the map tap target. Default «Открыть карту».",defaultValue:{value:"'Открыть карту'",computed:!1}}}};const Eu=""+new URL("map-bishkek-BBdnyBoE.png",import.meta.url).href;function s({className:n,style:t}){return u.jsx("img",{className:n,style:{display:"block",width:"100%",height:"100%",objectFit:"cover",...t},src:Eu,alt:"",draggable:!1})}s.__docgenInfo={description:"Map placeholder for stories and docs: a still picture of central Bishkek, as in Figma «Карта-заглушка».\nNot a map: no gestures, no tiles. The product puts a real map in the `map` slot of LocationCard.",methods:[],displayName:"MapStub",props:{className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""}}};const{expect:yu,fn:i,userEvent:H,within:bu}=__STORYBOOK_MODULE_TEST__,Du={title:"Components/LocationCard",tags:["status:changed"],component:r,parameters:{layout:"fullscreen",design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=996-5593"}},args:{variant:"section",name:"Филармония им. Т. Сатылганова",address:"Кыргызстан, Бишкек",heading:"Место встречи",routeLabel:"Построить маршрут",map:u.jsx(s,{}),onRouteClick:i()},argTypes:{variant:{control:"inline-radio",options:["card","section"]},name:{control:"text"},address:{control:"text"},hours:{control:"text"},hoursLabel:{control:"text"},time:{control:"text"},heading:{control:"text"},routeLabel:{control:"text"},map:{control:!1},plate:{control:!1},onRouteClick:{control:!1},onMapClick:{control:!1}}},j=({children:n,pad:t=16})=>u.jsx("div",{style:{width:393,maxWidth:"100%",boxSizing:"border-box",padding:t,background:"var(--color-bg-surface)"},children:n}),h=({children:n})=>u.jsx("span",{className:"im-12-r",style:{color:"var(--color-text-tertiary)"},children:n}),b={render:n=>u.jsx("div",{style:{width:393,maxWidth:"100%",boxSizing:"border-box",padding:n.variant==="section"?0:16},children:u.jsx(r,{...n})})},x={name:"В проде · v1",tags:["!status:changed","status:prod"],parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:12,width:393,maxWidth:"100%"},children:[u.jsx(j,{pad:0,children:u.jsx(S,{variant:"section",name:"Филармония им. Т. Сатылганова",address:"Кыргызстан, Бишкек",time:"вс, 17 дек, 18:00",map:u.jsx(s,{}),onRouteClick:i()})}),u.jsx(j,{children:u.jsx(S,{variant:"card",name:"Дворец спорта им.К.Кожомкула",address:"Кыргызстан, Бишкек",time:"вс, 6 июл, 19:00",map:u.jsx(s,{})})})]})},B={name:"Варианты",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:12,width:393,maxWidth:"100%"},children:[u.jsx(h,{children:"card, с временем (Default)"}),u.jsx("div",{style:{padding:"0 16px"},children:u.jsx(r,{variant:"card",name:"Дворец спорта им.К.Кожомкула",address:"Кыргызстан, Бишкек",time:"вс, 6 июл, 19:00",map:u.jsx(s,{})})}),u.jsx(h,{children:"card, без времени"}),u.jsx("div",{style:{padding:"0 16px"},children:u.jsx(r,{variant:"card",name:"Дворец спорта им.К.Кожомкула",address:"Кыргызстан, Бишкек",map:u.jsx(s,{})})}),u.jsx(h,{children:"section «Место встречи»"}),u.jsx(r,{variant:"section",name:"Филармония им. Т. Сатылганова",address:"Кыргызстан, Бишкек",map:u.jsx(s,{}),onRouteClick:i()}),u.jsx(h,{children:"section «Адрес»: с часами работы"}),u.jsx(r,{variant:"section",heading:"Адрес",name:"Филармония им. Т. Сатылганова",address:"Кыргызстан, Бишкек",hours:"с 09:00 до 18:00",map:u.jsx(s,{}),onRouteClick:i()}),u.jsx(h,{children:"section, со временем"}),u.jsx(r,{variant:"section",name:"Филармония им. Т. Сатылганова",address:"Кыргызстан, Бишкек",time:"вс, 17 дек, 18:00",map:u.jsx(s,{}),onRouteClick:i()}),u.jsx(h,{children:"section, с плашкой-фактом на карте (слот plate)"}),u.jsx(r,{variant:"section",name:"Филармония им. Т. Сатылганова",address:"Кыргызстан, Бишкек",map:u.jsx(s,{}),plate:u.jsx(F4,{variant:"glass",month:"дек",day:"19",time:"21:00"}),onRouteClick:i()})]})},f={name:"Действия",parameters:{controls:{disable:!0}},render:()=>{const n=i(),t=i();return u.jsx("div",{style:{width:393,maxWidth:"100%"},"data-testid":"loc",children:u.jsx(r,{variant:"section",name:"Филармония им. Т. Сатылганова",address:"Кыргызстан, Бишкек",map:u.jsx(s,{}),onRouteClick:n,onMapClick:t})})},play:async({canvasElement:n})=>{const t=bu(n);await yu(t.getByRole("heading",{name:"Место встречи"})).toBeVisible(),await H.click(t.getByRole("button",{name:/Построить маршрут/})),await H.click(t.getByRole("button",{name:"Открыть карту"}))}},g={name:"Кейсы · Выходные — Место встречи",parameters:{controls:{disable:!0}},render:()=>u.jsx(j,{pad:0,children:u.jsx(r,{variant:"section",name:"Филармония им. Т. Сатылганова",address:"Кыргызстан, Бишкек",map:u.jsx(s,{}),onRouteClick:i()})})},C={name:"Кейсы · Выходные — Место встречи со временем",parameters:{controls:{disable:!0}},render:()=>u.jsx(j,{pad:0,children:u.jsx(r,{variant:"section",name:"Филармония им. Т. Сатылганова",address:"Кыргызстан, Бишкек",time:"вс, 17 дек, 18:00",map:u.jsx(s,{}),onRouteClick:i(),onMapClick:i()})})},_={name:"Кейсы · Выходные — Адрес с часами работы",parameters:{controls:{disable:!0}},render:()=>u.jsx(j,{pad:0,children:u.jsx(r,{variant:"section",heading:"Адрес",name:"Филармония им. Т. Сатылганова",address:"Кыргызстан, Бишкек",hours:"с 09:00 до 18:00",map:u.jsx(s,{}),onRouteClick:i()})})},v={name:"Кейсы · Выходные — Площадка события",parameters:{controls:{disable:!0}},render:()=>u.jsx(j,{children:u.jsx(r,{variant:"card",name:"Дворец спорта им.К.Кожомкула",address:"Кыргызстан, Бишкек",time:"вс, 6 июл, 19:00",map:u.jsx(s,{})})})},Nu=["Playground","ProdVersion","Variants","Interactions","CaseMeetingPoint","CaseMeetingPointTime","CaseAddressHours","CaseVenue"];var V,$,W;b.parameters={...b.parameters,docs:{...(V=b.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: args => <div style={{
    width: 393,
    maxWidth: '100%',
    boxSizing: 'border-box',
    padding: args.variant === 'section' ? 0 : 16
  }}>
      <LocationCard {...args} />
    </div>
}`,...(W=($=b.parameters)==null?void 0:$.docs)==null?void 0:W.source}}};var I,z,O,U,K;x.parameters={...x.parameters,docs:{...(I=x.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'В проде · v1',
  tags: ['!status:changed', 'status:prod'],
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 12,
    width: 393,
    maxWidth: '100%'
  }}>
      <Screen pad={0}>
        <LocationCardV1 variant="section" name="Филармония им. Т. Сатылганова" address="Кыргызстан, Бишкек" time="вс, 17 дек, 18:00" map={<MapStub />} onRouteClick={fn()} />
      </Screen>
      <Screen>
        <LocationCardV1 variant="card" name="Дворец спорта им.К.Кожомкула" address="Кыргызстан, Бишкек" time="вс, 6 июл, 19:00" map={<MapStub />} />
      </Screen>
    </div>
}`,...(O=(z=x.parameters)==null?void 0:z.docs)==null?void 0:O.source},description:{story:`The version in «Выходные» (before 2026-11-26): the same meeting point with the product data, card_location Property 1 = 2
(«Место встречи», без часов работы). The product keeps it until «Выходные» moves to the new card.`,...(K=(U=x.parameters)==null?void 0:U.docs)==null?void 0:K.description}}};var G,J,X,Y,Q;B.parameters={...B.parameters,docs:{...(G=B.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Варианты',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 12,
    width: 393,
    maxWidth: '100%'
  }}>
      <Caption>card, с временем (Default)</Caption>
      <div style={{
      padding: "0 16px"
    }}>
        <LocationCard variant="card" name="Дворец спорта им.К.Кожомкула" address="Кыргызстан, Бишкек" time="вс, 6 июл, 19:00" map={<MapStub />} />
      </div>
      <Caption>card, без времени</Caption>
      <div style={{
      padding: "0 16px"
    }}>
        <LocationCard variant="card" name="Дворец спорта им.К.Кожомкула" address="Кыргызстан, Бишкек" map={<MapStub />} />
      </div>
      <Caption>section «Место встречи»</Caption>
      <LocationCard variant="section" name="Филармония им. Т. Сатылганова" address="Кыргызстан, Бишкек" map={<MapStub />} onRouteClick={fn()} />
      <Caption>section «Адрес»: с часами работы</Caption>
      <LocationCard variant="section" heading="Адрес" name="Филармония им. Т. Сатылганова" address="Кыргызстан, Бишкек" hours="с 09:00 до 18:00" map={<MapStub />} onRouteClick={fn()} />
      <Caption>section, со временем</Caption>
      <LocationCard variant="section" name="Филармония им. Т. Сатылганова" address="Кыргызстан, Бишкек" time="вс, 17 дек, 18:00" map={<MapStub />} onRouteClick={fn()} />
      <Caption>section, с плашкой-фактом на карте (слот plate)</Caption>
      <LocationCard variant="section" name="Филармония им. Т. Сатылганова" address="Кыргызстан, Бишкек" map={<MapStub />} plate={<FactPlate variant="glass" month="дек" day="19" time="21:00" />} onRouteClick={fn()} />
    </div>
}`,...(X=(J=B.parameters)==null?void 0:J.docs)==null?void 0:X.source},description:{story:"The Figma set 996:5593: Property 1 Default → `card`, «Место встречи» and «Адрес» → `section` with that `heading`;\nthe booleans Time and Time badge → `time`, «Часы работы» + «Время работы» → `hours`.",...(Q=(Y=B.parameters)==null?void 0:Y.docs)==null?void 0:Q.description}}};var Z,u4,e4,a4,n4;f.parameters={...f.parameters,docs:{...(Z=f.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  name: 'Действия',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const onRouteClick = fn();
    const onMapClick = fn();
    return <div style={{
      width: 393,
      maxWidth: '100%'
    }} data-testid="loc">
        <LocationCard variant="section" name="Филармония им. Т. Сатылганова" address="Кыргызстан, Бишкек" map={<MapStub />} onRouteClick={onRouteClick} onMapClick={onMapClick} />
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', {
      name: 'Место встречи'
    })).toBeVisible();
    await userEvent.click(canvas.getByRole('button', {
      name: /Построить маршрут/
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Открыть карту'
    }));
  }
}`,...(e4=(u4=f.parameters)==null?void 0:u4.docs)==null?void 0:e4.source},description:{story:"Кнопка «Построить маршрут» и тап по самой карте — два разных действия, как на экране «Построить маршрут по клику на карту».",...(n4=(a4=f.parameters)==null?void 0:a4.docs)==null?void 0:n4.description}}};var t4,s4,r4,i4,o4;g.parameters={...g.parameters,docs:{...(t4=g.parameters)==null?void 0:t4.docs,source:{originalSource:`{
  name: 'Кейсы · Выходные — Место встречи',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen pad={0}>
      <LocationCard variant="section" name="Филармония им. Т. Сатылганова" address="Кыргызстан, Бишкек" map={<MapStub />} onRouteClick={fn()} />
    </Screen>
}`,...(r4=(s4=g.parameters)==null?void 0:s4.docs)==null?void 0:r4.source},description:{story:"«Детали заказа»: место встречи без времени (2671:118812).",...(o4=(i4=g.parameters)==null?void 0:i4.docs)==null?void 0:o4.description}}};var c4,d4,l4,p4,m4;C.parameters={...C.parameters,docs:{...(c4=C.parameters)==null?void 0:c4.docs,source:{originalSource:`{
  name: 'Кейсы · Выходные — Место встречи со временем',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen pad={0}>
      <LocationCard variant="section" name="Филармония им. Т. Сатылганова" address="Кыргызстан, Бишкек" time="вс, 17 дек, 18:00" map={<MapStub />} onRouteClick={fn()} onMapClick={fn()} />
    </Screen>
}`,...(l4=(d4=C.parameters)==null?void 0:d4.docs)==null?void 0:l4.source},description:{story:"Экскурсия с выбранным слотом: под заголовком дата и время (2671:118375).",...(m4=(p4=C.parameters)==null?void 0:p4.docs)==null?void 0:m4.description}}};var h4,x4,B4,f4,g4;_.parameters={..._.parameters,docs:{...(h4=_.parameters)==null?void 0:h4.docs,source:{originalSource:`{
  name: 'Кейсы · Выходные — Адрес с часами работы',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen pad={0}>
      <LocationCard variant="section" heading="Адрес" name="Филармония им. Т. Сатылганова" address="Кыргызстан, Бишкек" hours="с 09:00 до 18:00" map={<MapStub />} onRouteClick={fn()} />
    </Screen>
}`,...(B4=(x4=_.parameters)==null?void 0:x4.docs)==null?void 0:B4.source},description:{story:"«Детали заказа / фиксированный график»: адрес площадки и часы работы (5061:52221).",...(g4=(f4=_.parameters)==null?void 0:f4.docs)==null?void 0:g4.description}}};var C4,_4,v4,j4,A4;v.parameters={...v.parameters,docs:{...(C4=v.parameters)==null?void 0:C4.docs,source:{originalSource:`{
  name: 'Кейсы · Выходные — Площадка события',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Screen>
      <LocationCard variant="card" name="Дворец спорта им.К.Кожомкула" address="Кыргызстан, Бишкек" time="вс, 6 июл, 19:00" map={<MapStub />} />
    </Screen>
}`,...(v4=(_4=v.parameters)==null?void 0:_4.docs)==null?void 0:v4.source},description:{story:"«Избранное»: событие с площадкой и временем (3115:174893).",...(A4=(j4=v.parameters)==null?void 0:j4.docs)==null?void 0:A4.description}}};const qu=Object.freeze(Object.defineProperty({__proto__:null,CaseAddressHours:_,CaseMeetingPoint:g,CaseMeetingPointTime:C,CaseVenue:v,Interactions:f,Playground:b,ProdVersion:x,Variants:B,__namedExportsOrder:Nu,default:Du},Symbol.toStringTag,{value:"Module"}));export{g as C,f as I,qu as L,b as P,B as V,x as a,C as b,_ as c,v as d};
