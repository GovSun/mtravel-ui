import{r as R,j as e}from"./iframe-YIJmw91d.js";import{C as o}from"./Caption-C2s5GTuV.js";import{F as U}from"./figma-BZstJmpc.js";import{Z as i,S as W}from"./zhd-classes-C0ykCtvn.js";import{c as f}from"./cx-2dOUpm6k.js";import{P as K}from"./Pressable-ClRyiCul.js";import{S as J,a as S}from"./Skeleton-F3twSQ-y.js";import{T as Q}from"./TrainCoach-Cn3oDyV9.js";const X="_root_1ui9x_6",$="_coachBox_1ui9x_96",ee="_header_1ui9x_113",te="_price_1ui9x_114",ae="_title_1ui9x_123",se="_seats_1ui9x_134",ue="_skeleton_1ui9x_173",u={root:X,coachBox:$,header:ee,price:te,title:ae,seats:se,skeleton:ue},ne={standard:"Стандарт",lux:"Люкс",vip:"VIP","vip-coupe":"VIP-купе"},re={standard:"standard",lux:"lux",vip:"vip","vip-coupe":"vip"},n=R.forwardRef(function({classType:a="standard",plate:s="grey",state:r="default",skeleton:v=!1,title:Y,seats:M,price:Z,render:z="gloss",onClick:T,forcePressed:G,className:C,...h},y){const g=s==="grey",x=r==="sold-out",B=!g&&r==="selected",w=v?"skeleton":x?"sold-out":B?"selected":"default";if(v)return e.jsxs(J,{ref:y,label:"Загрузка класса",...h,className:f(u.root,u.skeleton,C),"data-plate":s,"data-type":a,"data-state":"skeleton",children:[e.jsxs("div",{className:u.header,children:[e.jsx(S,{width:g?56:64,height:8,radius:"full"}),e.jsx(S,{width:40,height:6,radius:"full"})]}),e.jsx("div",{className:u.price,children:e.jsx(S,{width:48,height:10,radius:"full"})})]});const E=e.jsxs(e.Fragment,{children:[e.jsx("span",{className:u.coachBox,"aria-hidden":"true",children:e.jsx(Q,{coachClass:re[a],render:z})}),e.jsxs("span",{className:u.header,children:[e.jsx("span",{className:u.title,children:Y??ne[a]}),e.jsx("span",{className:u.seats,children:M??(x?"Мест нет":null)})]}),e.jsx("span",{className:u.price,children:Z})]});return T?e.jsx(K,{ref:y,as:"button",...h,disabled:x||h.disabled,forcePressed:G,...B?{"aria-pressed":!0}:!g&&!x?{"aria-pressed":!1}:{},onClick:T,className:f(u.root,C),"data-plate":s,"data-type":a,"data-state":w,children:E}):e.jsx("div",{ref:y,...h,className:f(u.root,C),"data-plate":s,"data-type":a,"data-state":w,children:E})});n.__docgenInfo={description:"TrainClassCardCoach (Figma train_class_card_coach_right 2024:569): a class of a train with the CGI car on the right, cut by the edge\nof the plate. Фон Серый 148 × 80 (search results) or Белый 160 × 93 (car choice, with a 1.5 px accent frame when Selected).\nPrice IM-14 S (grey) or IM-16 SB (white), 12 px under the class block. Sold out: texts dimmed, the car at 40 %, not pressable.\nPress: shrinks to 0.97 on pointer-down when it is a button. `data-state`, `data-plate`, `data-type`; `ref` and the rest go to the root.",methods:[],displayName:"TrainClassCardCoach",props:{classType:{required:!1,tsType:{name:"union",raw:"'standard' | 'lux' | 'vip' | 'vip-coupe'",elements:[{name:"literal",value:"'standard'"},{name:"literal",value:"'lux'"},{name:"literal",value:"'vip'"},{name:"literal",value:"'vip-coupe'"}]},description:"Figma Тип: `standard` Стандарт, `lux` Люкс, `vip` VIP, `vip-coupe` VIP-купе. Sets the default title and car.",defaultValue:{value:"'standard'",computed:!1}},plate:{required:!1,tsType:{name:"union",raw:"'grey' | 'white'",elements:[{name:"literal",value:"'grey'"},{name:"literal",value:"'white'"}]},description:"Figma Фон. Default `grey`.",defaultValue:{value:"'grey'",computed:!1}},state:{required:!1,tsType:{name:"union",raw:"'default' | 'selected' | 'sold-out'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'selected'"},{name:"literal",value:"'sold-out'"}]},description:"Figma State. `selected` on the grey plate is ignored (the design has none).",defaultValue:{value:"'default'",computed:!1}},skeleton:{required:!1,tsType:{name:"boolean"},description:"Figma skeleton=True: the grey placeholder of the same plate, no car.",defaultValue:{value:"false",computed:!1}},title:{required:!1,tsType:{name:"ReactNode"},description:"Class name. Default: from `type`."},seats:{required:!1,tsType:{name:"ReactNode"},description:"The seats line: «214 мест», «2 купе». Sold out shows «Мест нет» when nothing is given."},price:{required:!1,tsType:{name:"ReactNode"},description:"The price line: «150 ⃀», «6 000 ⃀». Dimmed when sold out."},render:{required:!1,tsType:{name:"union",raw:"'gloss' | 'matte'",elements:[{name:"literal",value:"'gloss'"},{name:"literal",value:"'matte'"}]},description:"Рендер of the car: `gloss` (Глянец, default) or `matte` (Мат). Passed to TrainCoach.",defaultValue:{value:"'gloss'",computed:!1}},onClick:{required:!1,tsType:{name:"ButtonHTMLAttributes['onClick']",raw:"ButtonHTMLAttributes<HTMLButtonElement>['onClick']"},description:"Makes the plate a button (a tap opens the class or the car). Without it the plate is a plain block.\nOn the white plate the button reports its choice with `aria-pressed`."},forcePressed:{required:!1,tsType:{name:"boolean"},description:"Forces the press look. For docs and visual tests only. @internal"}}};const{expect:m,userEvent:oe,within:le}=__STORYBOOK_MODULE_TEST__,ie={title:"Components/ЖД/TrainClassCardCoach",tags:["status:new"],component:n,parameters:{layout:"centered",design:{type:"figma",url:U("2024-569")}},args:{classType:"standard",plate:"grey",state:"default",skeleton:!1,seats:"214 мест",price:"150 ⃀",render:"gloss"},argTypes:{classType:{control:"inline-radio",options:["standard","lux","vip","vip-coupe"]},plate:{control:"inline-radio",options:["grey","white"]},state:{control:"inline-radio",options:["default","selected","sold-out"]},skeleton:{control:"boolean"},render:{control:"inline-radio",options:["gloss","matte"]},title:{control:"text"},seats:{control:"text"},price:{control:"text"},onClick:{control:!1}}},c={render:t=>e.jsx(n,{...t,onClick:()=>{}})},l=["standard","lux","vip","vip-coupe"],ce={standard:"Стандарт",lux:"Люкс",vip:"VIP","vip-coupe":"VIP-купе"},d={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"auto repeat(4, auto)",gap:"16px 20px",alignItems:"center"},children:[e.jsx("span",{}),l.map(t=>e.jsx(o,{children:ce[t]},t)),e.jsx(o,{children:"Серый · Default"}),l.map((t,a)=>e.jsx(n,{classType:t,plate:"grey",seats:i[a].seats,price:i[a].price},t)),e.jsx(o,{children:"Серый · Sold out"}),l.map(t=>e.jsx(n,{classType:t,plate:"grey",state:"sold-out",price:"150 ⃀"},t)),e.jsx(o,{children:"Серый · skeleton"}),l.map(t=>e.jsx(n,{classType:t,plate:"grey",skeleton:!0},t)),e.jsx(o,{children:"Белый · Default"}),l.map((t,a)=>e.jsx(n,{classType:t,plate:"white",seats:i[a].seats,price:i[a].price},t)),e.jsx(o,{children:"Белый · Selected"}),l.map((t,a)=>e.jsx(n,{classType:t,plate:"white",state:"selected",seats:i[a].seats,price:i[a].price},t)),e.jsx(o,{children:"Белый · Sold out"}),l.map(t=>e.jsx(n,{classType:t,plate:"white",state:"sold-out",price:"150 ⃀"},t)),e.jsx(o,{children:"Белый · skeleton"}),l.map(t=>e.jsx(n,{classType:t,plate:"white",skeleton:!0},t))]}),play:async({canvasElement:t})=>{const a=t.querySelectorAll('[data-plate][data-state="sold-out"]');await m(a).toHaveLength(8),await m(t.querySelectorAll("img[data-class]")).toHaveLength(20)}},p={name:"Кейсы · ЖД — Выбор места",parameters:{controls:{disable:!0}},render:()=>{const[t,a]=R.useState("lux");return e.jsx("div",{role:"group","aria-label":"Вагон",style:{display:"flex",flexDirection:"column",gap:12,width:"100%",maxWidth:393,boxSizing:"border-box",padding:16,background:"var(--control-bg-surface)"},children:i.map(s=>{const r=s.id==="vip-coupe";return e.jsx(n,{classType:s.id,plate:"white",state:r?"sold-out":t===s.id?"selected":"default",title:s.title,seats:r?W:s.seats,price:s.price,onClick:()=>a(s.id),"data-class-id":s.id},s.id)})})},play:async({canvasElement:t})=>{const a=le(t),s=a.getByRole("button",{name:/Люкс/});await m(s).toHaveAttribute("aria-pressed","true");const r=a.getByRole("button",{name:/^VIP 18/});await oe.click(r),await m(r).toHaveAttribute("aria-pressed","true"),await m(s).toHaveAttribute("aria-pressed","false"),await m(a.getByRole("button",{name:/VIP-купе/})).toBeDisabled()}},de=["Playground","Variants","CaseCarChoice"];var b,_,k,D,A;c.parameters={...c.parameters,docs:{...(b=c.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: args => <TrainClassCardCoach {...args} onClick={() => {}} />
}`,...(k=(_=c.parameters)==null?void 0:_.docs)==null?void 0:k.source},description:{story:"Серая плашка на белом экране (результаты поиска). Нажатие открывает класс.",...(A=(D=c.parameters)==null?void 0:D.docs)==null?void 0:A.description}}};var j,P,F,H,L;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'auto repeat(4, auto)',
    gap: '16px 20px',
    alignItems: 'center'
  }}>
      <span />
      {TYPES.map(t => <Caption key={t}>{TYPE_NAME[t]}</Caption>)}
      <Caption>Серый · Default</Caption>
      {TYPES.map((t, i) => <TrainClassCardCoach key={t} classType={t} plate="grey" seats={ZHD_CLASSES[i]!.seats} price={ZHD_CLASSES[i]!.price} />)}
      <Caption>Серый · Sold out</Caption>
      {TYPES.map(t => <TrainClassCardCoach key={t} classType={t} plate="grey" state="sold-out" price="150 ⃀" />)}
      <Caption>Серый · skeleton</Caption>
      {TYPES.map(t => <TrainClassCardCoach key={t} classType={t} plate="grey" skeleton />)}
      <Caption>Белый · Default</Caption>
      {TYPES.map((t, i) => <TrainClassCardCoach key={t} classType={t} plate="white" seats={ZHD_CLASSES[i]!.seats} price={ZHD_CLASSES[i]!.price} />)}
      <Caption>Белый · Selected</Caption>
      {TYPES.map((t, i) => <TrainClassCardCoach key={t} classType={t} plate="white" state="selected" seats={ZHD_CLASSES[i]!.seats} price={ZHD_CLASSES[i]!.price} />)}
      <Caption>Белый · Sold out</Caption>
      {TYPES.map(t => <TrainClassCardCoach key={t} classType={t} plate="white" state="sold-out" price="150 ⃀" />)}
      <Caption>Белый · skeleton</Caption>
      {TYPES.map(t => <TrainClassCardCoach key={t} classType={t} plate="white" skeleton />)}
    </div>,
  play: async ({
    canvasElement
  }) => {
    const soldOut = canvasElement.querySelectorAll('[data-plate][data-state="sold-out"]');
    await expect(soldOut).toHaveLength(8);
    await expect(canvasElement.querySelectorAll('img[data-class]')).toHaveLength(20);
  }
}`,...(F=(P=d.parameters)==null?void 0:P.docs)==null?void 0:F.source},description:{story:"Figma 2024:569: Фон Серый (Default, Sold out, skeleton) и Белый (Default, Selected, Sold out, skeleton) по четырём классам.",...(L=(H=d.parameters)==null?void 0:H.docs)==null?void 0:L.description}}};var I,V,O,q,N;p.parameters={...p.parameters,docs:{...(I=p.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Выбор места',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const [chosen, setChosen] = useState<string>('lux');
    return <div role="group" aria-label="Вагон" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      width: '100%',
      maxWidth: 393,
      boxSizing: 'border-box',
      padding: 16,
      background: 'var(--control-bg-surface)'
    }}>
        {ZHD_CLASSES.map(c => {
        const sold = c.id === 'vip-coupe';
        return <TrainClassCardCoach key={c.id} classType={c.id} plate="white" state={sold ? 'sold-out' : chosen === c.id ? 'selected' : 'default'} title={c.title} seats={sold ? SOLD_OUT : c.seats} price={c.price} onClick={() => setChosen(c.id)} data-class-id={c.id} />;
      })}
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const lux = c.getByRole('button', {
      name: /Люкс/
    });
    await expect(lux).toHaveAttribute('aria-pressed', 'true');
    const vip = c.getByRole('button', {
      name: /^VIP 18/
    });
    await userEvent.click(vip);
    await expect(vip).toHaveAttribute('aria-pressed', 'true');
    await expect(lux).toHaveAttribute('aria-pressed', 'false');
    await expect(c.getByRole('button', {
      name: /VIP-купе/
    })).toBeDisabled();
  }
}`,...(O=(V=p.parameters)==null?void 0:V.docs)==null?void 0:O.source},description:{story:"«Выбор места» (docs 08): выбор класса и вагона на белой плашке. Выбранный класс с синей рамкой, распроданный недоступен.\nСтрелки не нужны: каждая плашка кнопка с `aria-pressed`.",...(N=(q=p.parameters)==null?void 0:q.docs)==null?void 0:N.description}}};const Se=Object.freeze(Object.defineProperty({__proto__:null,CaseCarChoice:p,Playground:c,Variants:d,__namedExportsOrder:de,default:ie},Symbol.toStringTag,{value:"Module"}));export{c as P,Se as S,d as V};
