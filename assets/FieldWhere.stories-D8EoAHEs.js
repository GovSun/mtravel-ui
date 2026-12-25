import{j as u,r as r4}from"./iframe-BiVDFZre.js";import{f as F}from"./date-DdEVQ3af.js";import{R as i4,H as s4}from"./zhd-home-w0nsKH_x.js";import{F as o}from"./FieldWhere-BLi9BJte.js";import{A as c4,a as d4}from"./Appbar-D-HDLQzm.js";import{C as m4}from"./arrows-mmEjhd3m.js";import{S as E}from"./Select-XnCoGZ_T.js";import{S as p4}from"./SectionTitle-UudQJ9Ex.js";import{H as B4}from"./HistoryCard-B5pFYAfl.js";import{F as b4}from"./FloatingContainer-DLDoEjj0.js";import{B as l4}from"./Button-DuVkKSGZ.js";const{expect:t,fn:x,userEvent:l,within:A}=__STORYBOOK_MODULE_TEST__,E4={title:"Components/FieldWhere",tags:["status:new"],component:o,parameters:{layout:"fullscreen",design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-2098"}},decorators:[e=>u.jsx("div",{style:{padding:16,boxSizing:"border-box",maxWidth:"100%"},children:u.jsx("div",{style:{width:369,maxWidth:"100%"},children:u.jsx(e,{})})})],args:{from:{label:"Откуда",value:"Бишкек"},to:{label:"Куда",value:"Балыкчы"},disabled:!1,onFromClick:x(),onToClick:x(),onSwap:x()},argTypes:{from:{control:"object"},to:{control:"object"},swapLabel:{control:"text"}}};function v({initial:e,...n}){const[[a,b],g]=r4.useState(e);return u.jsx(o,{...n,from:a,to:b,onSwap:()=>{var w;g(([h,C])=>[{...h,value:C.value},{...C,value:h.value}]),(w=n.onSwap)==null||w.call(n)}})}const i={render:e=>u.jsx(v,{initial:[e.from,e.to],onSwap:e.onSwap,onFromClick:e.onFromClick,onToClick:e.onToClick,disabled:e.disabled}),play:async({canvasElement:e,args:n})=>{const a=A(e);await t(a.getByRole("button",{name:/Откуда Бишкек/})).toBeInTheDocument(),await l.click(a.getByRole("button",{name:"Поменять местами"})),await t(n.onSwap).toHaveBeenCalledTimes(1),await t(a.getByRole("button",{name:/Откуда Балыкчы/})).toBeInTheDocument(),await t(a.getByRole("button",{name:/Куда Бишкек/})).toBeInTheDocument(),await l.click(a.getByRole("button",{name:/Куда Бишкек/})),await t(n.onToClick).toHaveBeenCalledTimes(1)}},s={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(0, 1fr)",gap:24},children:[u.jsx(r,{title:"Заполнено",children:u.jsx(o,{from:{label:"Откуда",value:"Бишкек"},to:{label:"Куда",value:"Балыкчы"}})}),u.jsx(r,{title:"Пусто: «Откуда», «Куда» серым слева, без подписи",children:u.jsx(o,{from:{label:"Откуда"},to:{label:"Куда"}})}),u.jsx(r,{title:"Только «Откуда»",children:u.jsx(o,{from:{label:"Откуда",value:"Бишкек"},to:{label:"Куда"}})}),u.jsx(r,{title:"Только «Куда»",children:u.jsx(o,{from:{label:"Откуда"},to:{label:"Куда",value:"Балыкчы"}})}),u.jsx(r,{title:"Длинные названия: обрезаются многоточием",children:u.jsx(o,{from:{label:"Откуда",value:"Международный аэропорт «Манас», Бишкек, Кыргызстан"},to:{label:"Куда",value:"Чолпон-Ата, Иссык-Кульская область"}})}),u.jsx(r,{title:"Click: нажата верхняя строка «Откуда» (2133:8448), заливка на всю строку 56, скругление только сверху",children:u.jsx(o,{forcePressed:"from",from:{label:"Откуда",value:"Бишкек"},to:{label:"Куда",value:"Балыкчы"}})}),u.jsx(r,{title:"Click: нажата нижняя строка «Куда», заливка на всю строку 56, скругление только снизу",children:u.jsx(o,{forcePressed:"to",from:{label:"Откуда",value:"Бишкек"},to:{label:"Куда",value:"Балыкчы"}})}),u.jsx(r,{title:"Недоступно",children:u.jsx(o,{disabled:!0,from:{label:"Откуда"},to:{label:"Куда"}})})]})};function r({title:e,children:n}){return u.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(0, 1fr)",gap:8},children:[u.jsx("span",{className:"im-12-r",style:{color:"var(--color-text-tertiary)"},children:e}),n]})}const c={name:"Двойной обмен",parameters:{controls:{disable:!0}},render:()=>u.jsx(v,{initial:[{label:"Откуда",value:"Бишкек"},{label:"Куда",value:"Балыкчы"}]}),play:async({canvasElement:e})=>{const n=A(e),a=n.getByRole("button",{name:"Поменять местами"});await l.click(a),await l.click(a),await t(n.getByRole("button",{name:/Откуда Бишкек/})).toBeInTheDocument(),await t(n.getByRole("button",{name:/Куда Балыкчы/})).toBeInTheDocument()}},d={name:"Обмен: заполнена одна строка",parameters:{controls:{disable:!0}},render:()=>u.jsx(v,{initial:[{label:"Откуда",value:"Бишкек"},{label:"Куда"}]}),play:async({canvasElement:e})=>{const n=A(e);await l.click(n.getByRole("button",{name:"Поменять местами"})),await t(n.getByRole("button",{name:/Куда Бишкек/})).toBeInTheDocument(),await t(n.getByRole("button",{name:"Откуда"})).toBeInTheDocument()}},m={name:"Клавиатура",parameters:{controls:{disable:!0}},render:e=>u.jsx(v,{initial:[e.from,e.to],onSwap:e.onSwap,onFromClick:e.onFromClick,onToClick:e.onToClick}),play:async({canvasElement:e,args:n})=>{const a=A(e);await l.tab(),await t(a.getByRole("button",{name:/Откуда/})).toHaveFocus(),await l.keyboard("{Enter}"),await t(n.onFromClick).toHaveBeenCalled(),await l.tab(),await l.tab(),await t(a.getByRole("button",{name:"Поменять местами"})).toHaveFocus(),await l.keyboard(" "),await t(n.onSwap).toHaveBeenCalled()}},p={name:"Кейсы · ЖД — Главная, маршрут",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>u.jsxs("div",{style:{width:393,maxWidth:"100%",boxSizing:"border-box",padding:16,display:"grid",gap:16,background:"var(--color-bg-surface)"},children:[u.jsx(o,{from:{label:"Откуда"},to:{label:"Куда"}}),u.jsx(E,{label:"Пассажиры",showLabel:!0,value:"1 пассажир"}),u.jsx(l4,{size:52,fullWidth:!0,children:"Найти поезда"})]})},B={name:"Кейсы · ЖД — Изменить поиск",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>{const e=new Date(2025,0,16),n=F(e,{weekday:!0}),a=F(new Date(2025,0,25),{weekday:!0,from:e});return u.jsxs("div",{style:{width:393,maxWidth:"100%",boxSizing:"border-box",overflow:"hidden",background:"var(--color-bg-surface)"},children:[u.jsxs("div",{style:{position:"relative",height:220},children:[u.jsx("img",{src:i4,alt:"",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}),u.jsx(c4,{surface:"cover",titleOnCover:!0,title:"Поезда",subtitle:"На Иссык-Куль и по Чуйской области",left:u.jsx(d4,{icon:u.jsx(m4,{direction:"left",size:24}),label:"Назад",bold:!0}),style:{position:"absolute",inset:"0 0 auto 0"}})]}),u.jsxs("div",{style:{position:"relative",marginTop:-16,borderRadius:"20px 20px 0 0",background:"var(--color-bg-surface)",padding:16,display:"grid",gap:16},children:[u.jsx(o,{from:{label:"Откуда",value:"Бишкек"},to:{label:"Куда",value:"Токмок"}}),u.jsx(E,{label:"Когда",showLabel:!0,value:n}),u.jsx(E,{label:"Обратно",showLabel:!0,value:a}),u.jsx(E,{label:"Пассажиры",showLabel:!0,value:"3 пассажира"}),u.jsxs("div",{style:{display:"grid",gap:8},children:[u.jsx(p4,{size:16,children:"Продолжить поиск"}),u.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:8},children:s4.map((b,g)=>u.jsx(B4,{title:b.title,date:b.date,passengers:b.passengers,onClick:()=>{}},g))})]})]}),u.jsx(b4,{children:u.jsx(l4,{size:52,fullWidth:!0,children:"Найти поезда"})})]})}},A4=["Playground","States","DoubleSwap","SwapOneFilled","Keyboard","CaseZhdRoute","CaseChangeSearch"];var y,D,f,k,S;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: args => <Swapping initial={[args.from, args.to]} onSwap={args.onSwap} onFromClick={args.onFromClick} onToClick={args.onToClick} disabled={args.disabled} />,
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole('button', {
      name: /Откуда Бишкек/
    })).toBeInTheDocument();
    await userEvent.click(c.getByRole('button', {
      name: 'Поменять местами'
    }));
    await expect(args.onSwap).toHaveBeenCalledTimes(1);
    await expect(c.getByRole('button', {
      name: /Откуда Балыкчы/
    })).toBeInTheDocument();
    await expect(c.getByRole('button', {
      name: /Куда Бишкек/
    })).toBeInTheDocument();
    await userEvent.click(c.getByRole('button', {
      name: /Куда Бишкек/
    }));
    await expect(args.onToClick).toHaveBeenCalledTimes(1);
  }
}`,...(f=(D=i.parameters)==null?void 0:D.docs)==null?void 0:f.source},description:{story:"Тапни кнопку между строками: иконка делает полоборота, значения меняются местами. Тап по строке откроет выбор места.",...(S=(k=i.parameters)==null?void 0:k.docs)==null?void 0:S.description}}};var j,T,R,W,H;s.parameters={...s.parameters,docs:{...(j=s.parameters)==null?void 0:j.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: 24
  }}>
      <Block title="Заполнено">
        <FieldWhere from={{
        label: 'Откуда',
        value: 'Бишкек'
      }} to={{
        label: 'Куда',
        value: 'Балыкчы'
      }} />
      </Block>
      <Block title="Пусто: «Откуда», «Куда» серым слева, без подписи">
        <FieldWhere from={{
        label: 'Откуда'
      }} to={{
        label: 'Куда'
      }} />
      </Block>
      <Block title="Только «Откуда»">
        <FieldWhere from={{
        label: 'Откуда',
        value: 'Бишкек'
      }} to={{
        label: 'Куда'
      }} />
      </Block>
      <Block title="Только «Куда»">
        <FieldWhere from={{
        label: 'Откуда'
      }} to={{
        label: 'Куда',
        value: 'Балыкчы'
      }} />
      </Block>
      <Block title="Длинные названия: обрезаются многоточием">
        <FieldWhere from={{
        label: 'Откуда',
        value: 'Международный аэропорт «Манас», Бишкек, Кыргызстан'
      }} to={{
        label: 'Куда',
        value: 'Чолпон-Ата, Иссык-Кульская область'
      }} />
      </Block>
      <Block title="Click: нажата верхняя строка «Откуда» (2133:8448), заливка на всю строку 56, скругление только сверху">
        <FieldWhere forcePressed="from" from={{
        label: 'Откуда',
        value: 'Бишкек'
      }} to={{
        label: 'Куда',
        value: 'Балыкчы'
      }} />
      </Block>
      <Block title="Click: нажата нижняя строка «Куда», заливка на всю строку 56, скругление только снизу">
        <FieldWhere forcePressed="to" from={{
        label: 'Откуда',
        value: 'Бишкек'
      }} to={{
        label: 'Куда',
        value: 'Балыкчы'
      }} />
      </Block>
      <Block title="Недоступно">
        <FieldWhere disabled from={{
        label: 'Откуда'
      }} to={{
        label: 'Куда'
      }} />
      </Block>
    </div>
}`,...(R=(T=s.parameters)==null?void 0:T.docs)==null?void 0:R.source},description:{story:"The Figma states (field_where 2097:2098) and the cases the rows can reach: long names, a pressed row, disabled.",...(H=(W=s.parameters)==null?void 0:W.docs)==null?void 0:H.description}}};var O,I,_,z,P;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
  name: 'Двойной обмен',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Swapping initial={[{
    label: 'Откуда',
    value: 'Бишкек'
  }, {
    label: 'Куда',
    value: 'Балыкчы'
  }]} />,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const swap = c.getByRole('button', {
      name: 'Поменять местами'
    });
    await userEvent.click(swap);
    await userEvent.click(swap);
    await expect(c.getByRole('button', {
      name: /Откуда Бишкек/
    })).toBeInTheDocument();
    await expect(c.getByRole('button', {
      name: /Куда Балыкчы/
    })).toBeInTheDocument();
  }
}`,...(_=(I=c.parameters)==null?void 0:I.docs)==null?void 0:_.source},description:{story:"Два быстрых обмена подряд: второй тап разворачивает значения из текущих мест, в конце всё на своих местах.",...(P=(z=c.parameters)==null?void 0:z.docs)==null?void 0:P.description}}};var L,K,U,Z,M;d.parameters={...d.parameters,docs:{...(L=d.parameters)==null?void 0:L.docs,source:{originalSource:`{
  name: 'Обмен: заполнена одна строка',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Swapping initial={[{
    label: 'Откуда',
    value: 'Бишкек'
  }, {
    label: 'Куда'
  }]} />,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', {
      name: 'Поменять местами'
    }));
    await expect(c.getByRole('button', {
      name: /Куда Бишкек/
    })).toBeInTheDocument();
    await expect(c.getByRole('button', {
      name: 'Откуда'
    })).toBeInTheDocument();
  }
}`,...(U=(K=d.parameters)==null?void 0:K.docs)==null?void 0:U.source},description:{story:"Обмен, когда заполнена одна строка: значение уезжает вниз, «Откуда» въезжает серым, подпись «Откуда» гаснет, подпись «Куда» проявляется.",...(M=(Z=d.parameters)==null?void 0:Z.docs)==null?void 0:M.description}}};var Y,G,J,N,V;m.parameters={...m.parameters,docs:{...(Y=m.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  name: 'Клавиатура',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => <Swapping initial={[args.from, args.to]} onSwap={args.onSwap} onFromClick={args.onFromClick} onToClick={args.onToClick} />,
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.tab();
    await expect(c.getByRole('button', {
      name: /Откуда/
    })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onFromClick).toHaveBeenCalled();
    await userEvent.tab();
    await userEvent.tab();
    await expect(c.getByRole('button', {
      name: 'Поменять местами'
    })).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(args.onSwap).toHaveBeenCalled();
  }
}`,...(J=(G=m.parameters)==null?void 0:G.docs)==null?void 0:J.source},description:{story:"Клавиатура: Tab идёт по строкам и кнопке, Пробел и Enter нажимают.",...(V=(N=m.parameters)==null?void 0:N.docs)==null?void 0:V.description}}};var X,q,Q,$,u4;p.parameters={...p.parameters,docs:{...(X=p.parameters)==null?void 0:X.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Главная, маршрут',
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
    width: 393,
    maxWidth: '100%',
    boxSizing: 'border-box',
    padding: 16,
    display: 'grid',
    gap: 16,
    background: 'var(--color-bg-surface)'
  }}>
      <FieldWhere from={{
      label: 'Откуда'
    }} to={{
      label: 'Куда'
    }} />
      <Select label="Пассажиры" showLabel value="1 пассажир" />
      <Button size={52} fullWidth>
        Найти поезда
      </Button>
    </div>
}`,...(Q=(q=p.parameters)==null?void 0:q.docs)==null?void 0:Q.source},description:{story:"«Главная» ЖД, белый блок под шапкой (docs 01): «Откуда» и «Куда» пустые, «Пассажиры» 1, кнопка «Найти поезда».",...(u4=($=p.parameters)==null?void 0:$.docs)==null?void 0:u4.description}}};var e4,n4,a4,t4,o4;B.parameters={...B.parameters,docs:{...(e4=B.parameters)==null?void 0:e4.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Изменить поиск',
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
  render: () => {
    const depart = new Date(2025, 0, 16);
    const when = formatDate(depart, {
      weekday: true
    });
    const back = formatDate(new Date(2025, 0, 25), {
      weekday: true,
      from: depart
    });
    return <div style={{
      width: 393,
      maxWidth: '100%',
      boxSizing: 'border-box',
      overflow: 'hidden',
      background: 'var(--color-bg-surface)'
    }}>
        <div style={{
        position: 'relative',
        height: 220
      }}>
          <img src={ROUTE_PHOTO} alt="" style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover'
        }} />
          <Appbar surface="cover" titleOnCover title="Поезда" subtitle="На Иссык-Куль и по Чуйской области" left={<AppbarButton icon={<ChevronIcon direction="left" size={24} />} label="Назад" bold />} style={{
          position: 'absolute',
          inset: '0 0 auto 0'
        }} />
        </div>
        <div style={{
        position: 'relative',
        marginTop: -16,
        borderRadius: '20px 20px 0 0',
        background: 'var(--color-bg-surface)',
        padding: 16,
        display: 'grid',
        gap: 16
      }}>
          <FieldWhere from={{
          label: 'Откуда',
          value: 'Бишкек'
        }} to={{
          label: 'Куда',
          value: 'Токмок'
        }} />
          <Select label="Когда" showLabel value={when} />
          <Select label="Обратно" showLabel value={back} />
          <Select label="Пассажиры" showLabel value="3 пассажира" />
          <div style={{
          display: 'grid',
          gap: 8
        }}>
            <SectionTitle size={16}>Продолжить поиск</SectionTitle>
            <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 8
          }}>
              {HISTORY_ZHD.map((h, i) => <HistoryCard key={i} title={h.title} date={h.date} passengers={h.passengers} onClick={() => {}} />)}
            </div>
          </div>
        </div>
        <FloatingContainer>
          <Button size={52} fullWidth>
            Найти поезда
          </Button>
        </FloatingContainer>
      </div>;
  }
}`,...(a4=(n4=B.parameters)==null?void 0:n4.docs)==null?void 0:a4.source},description:{story:"«Изменить поиск» (docs 15): the photo header with the Appbar, the search block over it, «Продолжить поиск» under the button.",...(o4=(t4=B.parameters)==null?void 0:t4.docs)==null?void 0:o4.description}}};const S4=Object.freeze(Object.defineProperty({__proto__:null,CaseChangeSearch:B,CaseZhdRoute:p,DoubleSwap:c,Keyboard:m,Playground:i,States:s,SwapOneFilled:d,__namedExportsOrder:A4,default:E4},Symbol.toStringTag,{value:"Module"}));export{p as C,S4 as F,i as P,s as S,B as a,d as b};
