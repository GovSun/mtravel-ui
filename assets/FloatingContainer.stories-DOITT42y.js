import{r as b,j as e}from"./iframe-D7j5s0w4.js";import{H as i,K as d4}from"./Phone-yjXCQhok.js";import{F as t}from"./FloatingContainer-CxitjVb3.js";import{c as m4}from"./cx-2dOUpm6k.js";import{P as p4}from"./PromoBadge-g6CWpjzR.js";import{O as h4}from"./OldPrice-Dc-Cs7QK.js";import{B as u}from"./Button-BE_gUyDh.js";import{F as i4}from"./FloatingFilter-CmDNlZdf.js";import{C as r4}from"./time-C1ybZ2gG.js";import{U as o4}from"./people-Cy9bMaGm.js";import{D as v}from"./Disclaimer-D4ICWlu3.js";const x4="_root_h4njo_5",g4="_label_h4njo_14",B4="_caption_h4njo_20",b4="_line_h4njo_26",C4="_price_h4njo_31",F4="_sr_h4njo_37",l={root:x4,label:g4,caption:B4,line:b4,price:C4,sr:F4},v4=r=>r.replace(/⃀/g,"сом"),a=b.forwardRef(function({label:n,price:o,discount:s,oldPrice:F,caption:B,priceContent:a4,className:s4,...l4},c4){return e.jsxs("div",{ref:c4,...l4,className:m4(l.root,s4),"data-floating-price":"","data-caption":B?"":void 0,children:[n!=null&&n!==""&&e.jsx("span",{className:l.label,children:n}),e.jsxs("span",{className:l.line,children:[e.jsx("span",{className:l.price,"aria-hidden":"true",children:a4??o}),e.jsx("span",{className:l.sr,children:v4(o)}),s!=null&&e.jsx(p4,{variant:"discount",shape:"slanted",size:18,value:s})]}),F&&e.jsx(h4,{size:16,children:F}),B!=null&&B!==""&&e.jsx("span",{className:l.caption,children:B})]})});a.__docgenInfo={description:`The price block of the FloatingContainer (Figma 157:12952, Variant=Text and Variant=result): the left half of the bar,
the button takes the rest. «Итого» over the price (result) or the price with its discount and the old price under it
(Text). Put it first among the FloatingContainer children, before the Button: the bar keeps 32 px between them and
the button fills the rest of the row.`,methods:[],displayName:"FloatingPrice",props:{label:{required:!1,tsType:{name:"ReactNode"},description:"Figma Variant=result: the line above the price, «Итого». IM-16 R, `control/text/secondary`."},price:{required:!0,tsType:{name:"string"},description:"The sum with the currency, as shown: «24 500 ⃀». IM-24 B, `control/text/default`. Read as «24 500 сом»."},discount:{required:!1,tsType:{name:"number"},description:"Figma Variant=Text: the discount badge next to the price (PromoBadge discount, slanted, 18), `7` → «−7 %»."},oldPrice:{required:!1,tsType:{name:"string"},description:"Figma Variant=Text: the price before the discount under the price (OldPrice 16), «25 000 ⃀»."},caption:{required:!1,tsType:{name:"ReactNode"},description:"A plain line under the price (Figma «Выбор места»: «2 места», «Выберите места на схеме»; only the count, no seat numbers): IM-14 R,\n`control/text/tertiary`. Any node, so it can cross-fade when the text changes. Shown below the old price."},priceContent:{required:!1,tsType:{name:"ReactNode"},description:"What is drawn instead of the `price` text, e.g. a `SwapNumber` that animates the sum. `price` stays the accessible\ntext (read as «… сом») and the width reference of nothing else: the caller keeps both in sync."}}};const{expect:C,userEvent:y4,waitFor:j4,within:y}=__STORYBOOK_MODULE_TEST__,f4={title:"Components/FloatingContainer",component:t,parameters:{layout:"fullscreen",design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=157-12952"}},decorators:[r=>e.jsx("div",{style:{padding:16,boxSizing:"border-box",width:425,maxWidth:"100%","--floating-container-safe-bottom":"34px"},children:e.jsx(r,{})})],args:{visible:!0,layout:"row",shadow:!0,topText:"",bottomText:"",children:null},argTypes:{layout:{control:"inline-radio",options:["row","column"]},topText:{control:"text"},bottomText:{control:"text"},children:{control:!1},homeIndicator:{control:!1}}},c={render:r=>e.jsx("div",{style:{position:"relative",height:260,overflow:"hidden",borderRadius:24,background:"var(--color-bg-sunken-subtle)"},children:e.jsxs(t,{...r,homeIndicator:e.jsx(i,{}),style:{position:"absolute",left:0,right:0,bottom:0},children:[e.jsx(u,{size:48,variant:"secondary",children:"Назад"}),e.jsx(u,{size:48,children:"Продолжить"})]})})},d={name:"Все варианты",parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"grid",gap:24,padding:"8px 0 24px"},children:[e.jsxs(t,{layout:"column",homeIndicator:e.jsx(i,{}),children:[e.jsx(u,{size:52,fullWidth:!0,children:"Продолжить"}),e.jsx(u,{size:52,variant:"secondary",fullWidth:!0,children:"Назад"})]}),e.jsxs(t,{homeIndicator:e.jsx(i,{}),children:[e.jsx(u,{size:48,variant:"secondary",children:"Кнопка"}),e.jsx(u,{size:48,children:"Кнопка"})]}),e.jsxs(t,{homeIndicator:e.jsx(i,{}),"data-variant-case":"text",children:[e.jsx(a,{price:"24 500 ⃀",discount:7,oldPrice:"25 000 ⃀"}),e.jsx(u,{size:48,children:"Выбрать дату"})]}),e.jsxs(t,{homeIndicator:e.jsx(i,{}),"data-variant-case":"result",children:[e.jsx(a,{label:"Итого",price:"24 500 ⃀"}),e.jsx(u,{size:48,children:"Оплатить"})]}),e.jsx(t,{layout:"column",topText:"Осталось 3 места",bottomText:"Нажимая «Оплатить», вы соглашаетесь с правилами сервиса MTravel",homeIndicator:e.jsx(i,{}),children:e.jsx(u,{size:48,fullWidth:!0,children:"Оплатить 5 800 ⃀"})}),e.jsx(t,{shadow:!1,homeIndicator:e.jsx(i,{}),children:e.jsx(u,{size:48,fullWidth:!0,children:"Готово (без тени — внутри шторки)"})})]})},m={name:"Фильтр, дисклеймер, клавиатура",parameters:{controls:{disable:!0}},render:function(){const[n,o]=b.useState(!1);return e.jsxs("div",{style:{display:"grid",gap:24,padding:"8px 0 24px"},children:[e.jsx(t,{layout:"column",userContent:e.jsx("span",{className:"im-16-m",children:"Экскурсия на 29 мая, 2 взрослых"}),disclaimer:e.jsx(v,{checked:n,onCheckedChange:o,children:"Я подтверждаю, что ознакомлен(а) и соглашаюсь с правилами предоставления сервиса MTravel"}),homeIndicator:e.jsx(i,{}),children:e.jsx(u,{size:52,fullWidth:!0,disabled:!n,children:"Оплатить 5 800 ⃀"})}),e.jsxs(t,{filter:e.jsx(i4,{items:[{label:"29 июл",icon:e.jsx(r4,{size:14})},{label:"1 участник",icon:e.jsx(o4,{size:14})}]}),homeIndicator:e.jsx(i,{}),children:[e.jsx(a,{price:"24 500 ⃀",discount:7,oldPrice:"25 000 ⃀"}),e.jsx(u,{size:48,children:"Выбрать дату"})]}),e.jsx(t,{layout:"column",disclaimerPlacement:"below",disclaimer:e.jsx(v,{variant:"center",children:"Нажимая «Оплатить», вы соглашаетесь с правилами предоставления сервиса MTravel"}),keyboard:e.jsx(d4,{}),homeIndicator:e.jsx(i,{}),children:e.jsx(u,{size:52,fullWidth:!0,children:"Готово"})})]})}},p={name:"Кейсы · Выбор места: цена и подпись",parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"grid",gap:24},children:[e.jsxs(t,{homeIndicator:e.jsx(i,{}),children:[e.jsx(a,{price:"1 000 ⃀",caption:"2 места"}),e.jsx(u,{size:48,children:"Продолжить"})]}),e.jsxs(t,{homeIndicator:e.jsx(i,{}),children:[e.jsx(a,{price:"0 ⃀",caption:"Выберите места на схеме"}),e.jsx(u,{size:48,disabled:!0,children:"Продолжить"})]})]})},h={name:"Кейсы · Детальная: итого и «К оформлению»",parameters:{controls:{disable:!0}},render:()=>e.jsxs(t,{filter:e.jsx(i4,{items:[{label:"23 ноя",icon:e.jsx(r4,{size:14})},{label:"1 участник",icon:e.jsx(o4,{size:14})}]}),homeIndicator:e.jsx(i,{}),children:[e.jsx(a,{label:"Итого",price:"4 756 ⃀"}),e.jsx(u,{size:48,children:"К оформлению"})]})},x={name:"Появление и уход",parameters:{controls:{disable:!0}},render:function(){const[n,o]=b.useState(!1);return e.jsxs("div",{style:{display:"grid",gap:12},children:[e.jsx(u,{variant:"secondary",onClick:()=>o(s=>!s),children:n?"Спрятать панель":"Показать панель"}),e.jsx("div",{style:{position:"relative",height:220,overflow:"hidden",borderRadius:24,background:"var(--color-bg-sunken-subtle)"},children:e.jsxs(t,{visible:n,homeIndicator:e.jsx(i,{}),style:{position:"absolute",left:0,right:0,bottom:0},children:[e.jsx(a,{price:"24 500 ⃀",discount:7,oldPrice:"25 000 ⃀"}),e.jsx(u,{size:48,children:"Выбрать дату"})]})})]})}},g={name:"Тест: скрытая панель недоступна",parameters:{controls:{disable:!0}},render:function(){const[n,o]=b.useState(!1);return e.jsxs("div",{style:{display:"grid",gap:12},children:[e.jsx(u,{variant:"secondary",onClick:()=>o(s=>!s),children:"Переключить"}),e.jsx(t,{visible:n,"data-testid":"bar",children:e.jsx(u,{size:48,children:"Продолжить"})})]})},play:async({canvasElement:r})=>{const n=y(r).getByTestId("bar");await C(n).toHaveAttribute("aria-hidden","true"),await y4.click(y(r).getByRole("button",{name:"Переключить"})),await j4(()=>C(n).not.toHaveAttribute("aria-hidden")),await C(n).toHaveAttribute("data-visible")}},E4=["Playground","States","Extras","CaseCaption","CaseTotal","Toggle","VisibilityTest"];var j,f,E,I,w;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: args => <div style={{
    position: 'relative',
    height: 260,
    overflow: 'hidden',
    borderRadius: 24,
    background: 'var(--color-bg-sunken-subtle)'
  }}>
      <FloatingContainer {...args} homeIndicator={<HomeIndicatorMock />} style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0
    }}>
        <Button size={48} variant="secondary">
          Назад
        </Button>
        <Button size={48}>Продолжить</Button>
      </FloatingContainer>
    </div>
}`,...(E=(f=c.parameters)==null?void 0:f.docs)==null?void 0:E.source},description:{story:"Переключи «visible»: панель уезжает вниз за край и возвращается.",...(w=(I=c.parameters)==null?void 0:I.docs)==null?void 0:w.description}}};var z,A,k,D,T;d.parameters={...d.parameters,docs:{...(z=d.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Все варианты',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 24,
    padding: '8px 0 24px'
  }}>
      <FloatingContainer layout="column" homeIndicator={<HomeIndicatorMock />}>
        <Button size={52} fullWidth>
          Продолжить
        </Button>
        <Button size={52} variant="secondary" fullWidth>
          Назад
        </Button>
      </FloatingContainer>
      <FloatingContainer homeIndicator={<HomeIndicatorMock />}>
        <Button size={48} variant="secondary">
          Кнопка
        </Button>
        <Button size={48}>Кнопка</Button>
      </FloatingContainer>
      <FloatingContainer homeIndicator={<HomeIndicatorMock />} data-variant-case="text">
        <FloatingPrice price="24 500 ⃀" discount={7} oldPrice="25 000 ⃀" />
        <Button size={48}>Выбрать дату</Button>
      </FloatingContainer>
      <FloatingContainer homeIndicator={<HomeIndicatorMock />} data-variant-case="result">
        <FloatingPrice label="Итого" price="24 500 ⃀" />
        <Button size={48}>Оплатить</Button>
      </FloatingContainer>
      <FloatingContainer layout="column" topText="Осталось 3 места" bottomText="Нажимая «Оплатить», вы соглашаетесь с правилами сервиса MTravel" homeIndicator={<HomeIndicatorMock />}>
        <Button size={48} fullWidth>
          Оплатить 5 800 ⃀
        </Button>
      </FloatingContainer>
      <FloatingContainer shadow={false} homeIndicator={<HomeIndicatorMock />}>
        <Button size={48} fullWidth>
          Готово (без тени — внутри шторки)
        </Button>
      </FloatingContainer>
    </div>
}`,...(k=(A=d.parameters)==null?void 0:A.docs)==null?void 0:k.source},description:{story:"Figma 157:12952 with the texts of the main components: Default (column, 52), Horizontal (row, 48, secondary first), Text (price, −7 %, old price + «Выбрать дату»), result («Итого» + «Оплатить»), texts above and below, without the shadow.",...(T=(D=d.parameters)==null?void 0:D.docs)==null?void 0:T.description}}};var _,S,M,P,H;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'Фильтр, дисклеймер, клавиатура',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render() {
    const [agree, setAgree] = useState(false);
    return <div style={{
      display: 'grid',
      gap: 24,
      padding: '8px 0 24px'
    }}>
        <FloatingContainer layout="column" userContent={<span className="im-16-m">Экскурсия на 29 мая, 2 взрослых</span>} disclaimer={<Disclaimer checked={agree} onCheckedChange={setAgree}>
              Я подтверждаю, что ознакомлен(а) и соглашаюсь с правилами предоставления сервиса MTravel
            </Disclaimer>} homeIndicator={<HomeIndicatorMock />}>
          <Button size={52} fullWidth disabled={!agree}>
            Оплатить 5 800 ⃀
          </Button>
        </FloatingContainer>
        <FloatingContainer filter={<FloatingFilter items={[{
        label: '29 июл',
        icon: <CalendarIcon size={14} />
      }, {
        label: '1 участник',
        icon: <UserIcon size={14} />
      }]} />} homeIndicator={<HomeIndicatorMock />}>
          <FloatingPrice price="24 500 ⃀" discount={7} oldPrice="25 000 ⃀" />
          <Button size={48}>Выбрать дату</Button>
        </FloatingContainer>
        <FloatingContainer layout="column" disclaimerPlacement="below" disclaimer={<Disclaimer variant="center">Нажимая «Оплатить», вы соглашаетесь с правилами предоставления сервиса MTravel</Disclaimer>} keyboard={<KeyboardMock />} homeIndicator={<HomeIndicatorMock />}>
          <Button size={52} fullWidth>
            Готово
          </Button>
        </FloatingContainer>
      </div>;
  }
}`,...(M=(S=m.parameters)==null?void 0:S.docs)==null?void 0:M.source},description:{story:`Figma: Show disclaimer, Center disclamer, Filter, Show keyboard, User content, Show top text / bottom text.
Variant Text and result are a price (or «Итого») with a button, with the filter pill floating above them.`,...(H=(P=m.parameters)==null?void 0:P.docs)==null?void 0:H.description}}};var R,V,W,N,O;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  name: 'Кейсы · Выбор места: цена и подпись',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 24
  }}>
      <FloatingContainer homeIndicator={<HomeIndicatorMock />}>
        <FloatingPrice price="1 000 ⃀" caption="2 места" />
        <Button size={48}>Продолжить</Button>
      </FloatingContainer>
      <FloatingContainer homeIndicator={<HomeIndicatorMock />}>
        <FloatingPrice price="0 ⃀" caption="Выберите места на схеме" />
        <Button size={48} disabled>
          Продолжить
        </Button>
      </FloatingContainer>
    </div>
}`,...(W=(V=p.parameters)==null?void 0:V.docs)==null?void 0:W.source},description:{story:"«Выбор места» (Figma «ЖД Поезда»): the sum with a plain caption under it, no label, no discount. `priceContent` swaps in an animated number.",...(O=(N=p.parameters)==null?void 0:N.docs)==null?void 0:O.description}}};var U,q,K,G,J;h.parameters={...h.parameters,docs:{...(U=h.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: 'Кейсы · Детальная: итого и «К оформлению»',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <FloatingContainer filter={<FloatingFilter items={[{
    label: '23 ноя',
    icon: <CalendarIcon size={14} />
  }, {
    label: '1 участник',
    icon: <UserIcon size={14} />
  }]} />} homeIndicator={<HomeIndicatorMock />}>
      <FloatingPrice label="Итого" price="4 756 ⃀" />
      <Button size={48}>К оформлению</Button>
    </FloatingContainer>
}`,...(K=(q=h.parameters)==null?void 0:q.docs)==null?void 0:K.source},description:{story:"«Детальная страница» (Figma 4704:41714): the date and the participants in the pill, «Итого» with «К оформлению» under it.",...(J=(G=h.parameters)==null?void 0:G.docs)==null?void 0:J.description}}};var L,Q,X,Y,Z;x.parameters={...x.parameters,docs:{...(L=x.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Появление и уход',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render() {
    const [visible, setVisible] = useState(false);
    return <div style={{
      display: 'grid',
      gap: 12
    }}>
        <Button variant="secondary" onClick={() => setVisible(v => !v)}>
          {visible ? 'Спрятать панель' : 'Показать панель'}
        </Button>
        <div style={{
        position: 'relative',
        height: 220,
        overflow: 'hidden',
        borderRadius: 24,
        background: 'var(--color-bg-sunken-subtle)'
      }}>
          <FloatingContainer visible={visible} homeIndicator={<HomeIndicatorMock />} style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0
        }}>
            <FloatingPrice price="24 500 ⃀" discount={7} oldPrice="25 000 ⃀" />
            <Button size={48}>Выбрать дату</Button>
          </FloatingContainer>
        </div>
      </div>;
  }
}`,...(X=(Q=x.parameters)==null?void 0:Q.docs)==null?void 0:X.source},description:{story:"Quick toggles reverse the slide from where it is (a CSS transition, not a keyframe).",...(Z=(Y=x.parameters)==null?void 0:Y.docs)==null?void 0:Z.description}}};var $,e4,u4,n4,t4;g.parameters={...g.parameters,docs:{...($=g.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: 'Тест: скрытая панель недоступна',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render() {
    const [visible, setVisible] = useState(false);
    return <div style={{
      display: 'grid',
      gap: 12
    }}>
        <Button variant="secondary" onClick={() => setVisible(v => !v)}>
          Переключить
        </Button>
        <FloatingContainer visible={visible} data-testid="bar">
          <Button size={48}>Продолжить</Button>
        </FloatingContainer>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const bar = within(canvasElement).getByTestId('bar');
    await expect(bar).toHaveAttribute('aria-hidden', 'true');
    await userEvent.click(within(canvasElement).getByRole('button', {
      name: 'Переключить'
    }));
    await waitFor(() => expect(bar).not.toHaveAttribute('aria-hidden'));
    await expect(bar).toHaveAttribute('data-visible');
  }
}`,...(u4=(e4=g.parameters)==null?void 0:e4.docs)==null?void 0:u4.source},description:{story:"The bar toggles `inert`/aria-hidden together with `visible`, so a hidden bar cannot be tabbed to.",...(t4=(n4=g.parameters)==null?void 0:n4.docs)==null?void 0:t4.description}}};const H4=Object.freeze(Object.defineProperty({__proto__:null,CaseCaption:p,CaseTotal:h,Extras:m,Playground:c,States:d,Toggle:x,VisibilityTest:g,__namedExportsOrder:E4,default:f4},Symbol.toStringTag,{value:"Module"}));export{h as C,m as E,H4 as F,c as P,d as S,x as T};
