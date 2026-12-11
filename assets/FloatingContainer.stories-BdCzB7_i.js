import{j as u,r as g}from"./iframe-YIJmw91d.js";import{H as t,K as i4}from"./Phone-Bzvtlp3G.js";import{F as n}from"./FloatingContainer-1ptVLCCO.js";import{F as r}from"./FloatingPrice-DV75xfyX.js";import{B as e}from"./Button-Bl1F7_F8.js";import{F as e4}from"./FloatingFilter-P66hNxsJ.js";import{C as n4}from"./time-GGLynzOF.js";import{a as t4}from"./people-C7XPdD_A.js";import{D as b}from"./Disclaimer-DX_ZgllJ.js";const{expect:B,userEvent:o4,waitFor:r4,within:C}=__STORYBOOK_MODULE_TEST__,a4={title:"Components/FloatingContainer",tags:["status:prod"],component:n,parameters:{layout:"fullscreen",design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=157-12952"}},decorators:[o=>u.jsx("div",{style:{padding:16,boxSizing:"border-box",width:425,maxWidth:"100%","--floating-container-safe-bottom":"34px"},children:u.jsx(o,{})})],args:{visible:!0,layout:"row",shadow:!0,topText:"",bottomText:"",children:null},argTypes:{layout:{control:"inline-radio",options:["row","column"]},topText:{control:"text"},bottomText:{control:"text"},children:{control:!1},homeIndicator:{control:!1}}},a={render:o=>u.jsx("div",{style:{position:"relative",height:260,overflow:"hidden",borderRadius:24,background:"var(--color-bg-sunken-subtle)"},children:u.jsxs(n,{...o,homeIndicator:u.jsx(t,{}),style:{position:"absolute",left:0,right:0,bottom:0},children:[u.jsx(e,{size:48,variant:"secondary",children:"Назад"}),u.jsx(e,{size:48,children:"Продолжить"})]})})},s={name:"Все варианты",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:24,padding:"8px 0 24px"},children:[u.jsxs(n,{layout:"column",homeIndicator:u.jsx(t,{}),children:[u.jsx(e,{size:52,fullWidth:!0,children:"Продолжить"}),u.jsx(e,{size:52,variant:"secondary",fullWidth:!0,children:"Назад"})]}),u.jsxs(n,{homeIndicator:u.jsx(t,{}),children:[u.jsx(e,{size:48,variant:"secondary",children:"Кнопка"}),u.jsx(e,{size:48,children:"Кнопка"})]}),u.jsxs(n,{homeIndicator:u.jsx(t,{}),"data-variant-case":"text",children:[u.jsx(r,{price:"24 500 ⃀",discount:7,oldPrice:"25 000 ⃀"}),u.jsx(e,{size:48,children:"Выбрать дату"})]}),u.jsxs(n,{homeIndicator:u.jsx(t,{}),"data-variant-case":"result",children:[u.jsx(r,{label:"Итого",price:"24 500 ⃀"}),u.jsx(e,{size:48,children:"Оплатить"})]}),u.jsx(n,{layout:"column",topText:"Осталось 3 места",bottomText:"Нажимая «Оплатить», вы соглашаетесь с правилами сервиса MTravel",homeIndicator:u.jsx(t,{}),children:u.jsx(e,{size:48,fullWidth:!0,children:"Оплатить 5 800 ⃀"})}),u.jsx(n,{shadow:!1,homeIndicator:u.jsx(t,{}),children:u.jsx(e,{size:48,fullWidth:!0,children:"Готово (без тени — внутри шторки)"})})]})},l={name:"Фильтр, дисклеймер, клавиатура",parameters:{controls:{disable:!0}},render:function(){const[i,h]=g.useState(!1);return u.jsxs("div",{style:{display:"grid",gap:24,padding:"8px 0 24px"},children:[u.jsx(n,{layout:"column",userContent:u.jsx("span",{className:"im-16-m",children:"Экскурсия на 29 мая, 2 взрослых"}),disclaimer:u.jsx(b,{checked:i,onCheckedChange:h,children:"Я подтверждаю, что ознакомлен(а) и соглашаюсь с правилами предоставления сервиса MTravel"}),homeIndicator:u.jsx(t,{}),children:u.jsx(e,{size:52,fullWidth:!0,disabled:!i,children:"Оплатить 5 800 ⃀"})}),u.jsxs(n,{filter:u.jsx(e4,{items:[{label:"29 июл",icon:u.jsx(n4,{size:14})},{label:"1 участник",icon:u.jsx(t4,{size:14})}]}),homeIndicator:u.jsx(t,{}),children:[u.jsx(r,{price:"24 500 ⃀",discount:7,oldPrice:"25 000 ⃀"}),u.jsx(e,{size:48,children:"Выбрать дату"})]}),u.jsx(n,{layout:"column",disclaimerPlacement:"below",disclaimer:u.jsx(b,{variant:"center",children:"Нажимая «Оплатить», вы соглашаетесь с правилами предоставления сервиса MTravel"}),keyboard:u.jsx(i4,{}),homeIndicator:u.jsx(t,{}),children:u.jsx(e,{size:52,fullWidth:!0,children:"Готово"})})]})}},c={name:"Кейсы · Выбор места: цена и подпись",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:24},children:[u.jsxs(n,{homeIndicator:u.jsx(t,{}),children:[u.jsx(r,{price:"1 000 ⃀",caption:"2 места"}),u.jsx(e,{size:48,children:"Продолжить"})]}),u.jsxs(n,{homeIndicator:u.jsx(t,{}),children:[u.jsx(r,{price:"0 ⃀",caption:"Выберите места на схеме"}),u.jsx(e,{size:48,disabled:!0,children:"Продолжить"})]})]})},d={name:"Кейсы · Детальная: итого и «К оформлению»",parameters:{controls:{disable:!0}},render:()=>u.jsxs(n,{filter:u.jsx(e4,{items:[{label:"23 ноя",icon:u.jsx(n4,{size:14})},{label:"1 участник",icon:u.jsx(t4,{size:14})}]}),homeIndicator:u.jsx(t,{}),children:[u.jsx(r,{label:"Итого",price:"4 756 ⃀"}),u.jsx(e,{size:48,children:"К оформлению"})]})},m={name:"Появление и уход",parameters:{controls:{disable:!0}},render:function(){const[i,h]=g.useState(!1);return u.jsxs("div",{style:{display:"grid",gap:12},children:[u.jsx(e,{variant:"secondary",onClick:()=>h(x=>!x),children:i?"Спрятать панель":"Показать панель"}),u.jsx("div",{style:{position:"relative",height:220,overflow:"hidden",borderRadius:24,background:"var(--color-bg-sunken-subtle)"},children:u.jsxs(n,{visible:i,homeIndicator:u.jsx(t,{}),style:{position:"absolute",left:0,right:0,bottom:0},children:[u.jsx(r,{price:"24 500 ⃀",discount:7,oldPrice:"25 000 ⃀"}),u.jsx(e,{size:48,children:"Выбрать дату"})]})})]})}},p={name:"Тест: скрытая панель недоступна",parameters:{controls:{disable:!0}},render:function(){const[i,h]=g.useState(!1);return u.jsxs("div",{style:{display:"grid",gap:12},children:[u.jsx(e,{variant:"secondary",onClick:()=>h(x=>!x),children:"Переключить"}),u.jsx(n,{visible:i,"data-testid":"bar",children:u.jsx(e,{size:48,children:"Продолжить"})})]})},play:async({canvasElement:o})=>{const i=C(o).getByTestId("bar");await B(i).toHaveAttribute("aria-hidden","true"),await o4.click(C(o).getByRole("button",{name:"Переключить"})),await r4(()=>B(i).not.toHaveAttribute("aria-hidden")),await B(i).toHaveAttribute("data-visible")}},s4=["Playground","States","Extras","CaseCaption","CaseTotal","Toggle","VisibilityTest"];var F,v,E,y,j;a.parameters={...a.parameters,docs:{...(F=a.parameters)==null?void 0:F.docs,source:{originalSource:`{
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
}`,...(E=(v=a.parameters)==null?void 0:v.docs)==null?void 0:E.source},description:{story:"Переключи «visible»: панель уезжает вниз за край и возвращается.",...(j=(y=a.parameters)==null?void 0:y.docs)==null?void 0:j.description}}};var f,I,z,A,w;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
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
}`,...(z=(I=s.parameters)==null?void 0:I.docs)==null?void 0:z.source},description:{story:"Figma 157:12952 with the texts of the main components: Default (column, 52), Horizontal (row, 48, secondary first), Text (price, −7%, old price + «Выбрать дату»), result («Итого» + «Оплатить»), texts above and below, without the shadow.",...(w=(A=s.parameters)==null?void 0:A.docs)==null?void 0:w.description}}};var D,k,T,S,M;l.parameters={...l.parameters,docs:{...(D=l.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(T=(k=l.parameters)==null?void 0:k.docs)==null?void 0:T.source},description:{story:`Figma: Show disclaimer, Center disclamer, Filter, Show keyboard, User content, Show top text / bottom text.
Variant Text and result are a price (or «Итого») with a button, with the filter pill floating above them.`,...(M=(S=l.parameters)==null?void 0:S.docs)==null?void 0:M.description}}};var H,P,R,W,_;c.parameters={...c.parameters,docs:{...(H=c.parameters)==null?void 0:H.docs,source:{originalSource:`{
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
}`,...(R=(P=c.parameters)==null?void 0:P.docs)==null?void 0:R.source},description:{story:"«Выбор места» (Figma «ЖД Поезда»): the sum with a plain caption under it, no label, no discount. `priceContent` swaps in an animated number.",...(_=(W=c.parameters)==null?void 0:W.docs)==null?void 0:_.description}}};var V,O,U,K,N;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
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
}`,...(U=(O=d.parameters)==null?void 0:O.docs)==null?void 0:U.source},description:{story:"«Детальная страница» (Figma 4704:41714): the date and the participants in the pill, «Итого» with «К оформлению» under it.",...(N=(K=d.parameters)==null?void 0:K.docs)==null?void 0:N.description}}};var G,J,L,Q,X;m.parameters={...m.parameters,docs:{...(G=m.parameters)==null?void 0:G.docs,source:{originalSource:`{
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
}`,...(L=(J=m.parameters)==null?void 0:J.docs)==null?void 0:L.source},description:{story:"Quick toggles reverse the slide from where it is (a CSS transition, not a keyframe).",...(X=(Q=m.parameters)==null?void 0:Q.docs)==null?void 0:X.description}}};var Y,q,Z,$,u4;p.parameters={...p.parameters,docs:{...(Y=p.parameters)==null?void 0:Y.docs,source:{originalSource:`{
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
}`,...(Z=(q=p.parameters)==null?void 0:q.docs)==null?void 0:Z.source},description:{story:"The bar toggles `inert`/aria-hidden together with `visible`, so a hidden bar cannot be tabbed to.",...(u4=($=p.parameters)==null?void 0:$.docs)==null?void 0:u4.description}}};const b4=Object.freeze(Object.defineProperty({__proto__:null,CaseCaption:c,CaseTotal:d,Extras:l,Playground:a,States:s,Toggle:m,VisibilityTest:p,__namedExportsOrder:s4,default:a4},Symbol.toStringTag,{value:"Module"}));export{d as C,l as E,b4 as F,a as P,s as S,m as T};
