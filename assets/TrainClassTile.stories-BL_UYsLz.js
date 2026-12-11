import{r as F,j as a}from"./iframe-YIJmw91d.js";import{C as c}from"./Caption-C2s5GTuV.js";import{F as O}from"./figma-BZstJmpc.js";import{Z as k}from"./zhd-classes-C0ykCtvn.js";import{T as d}from"./TrainClassTile-BsudmkM-.js";const{expect:i,userEvent:p,within:l}=__STORYBOOK_MODULE_TEST__,_={title:"Components/ЖД/TrainClassTile",tags:["status:new"],component:d,parameters:{layout:"centered",design:{type:"figma",url:O("2097-2733")}},args:{title:"Стандарт",seats:"214 мест",tone:"gradient",render:"gloss",selected:!1,soldOut:!1,mode:"radio"},argTypes:{title:{control:"text"},seats:{control:"text"},tone:{control:"inline-radio",options:["gradient","white"]},coachClass:{control:"inline-radio",options:[void 0,"standard","lux","vip"]},render:{control:"inline-radio",options:["gloss","matte"]},selected:{control:"boolean"},soldOut:{control:"boolean"},mode:{control:"inline-radio",options:["radio","toggle"]},onSelectedChange:{control:!1},onClick:{control:!1}}},s={render:({selected:e,...t})=>{const[u,n]=F.useState(e);return a.jsx(d,{...t,selected:u,onSelectedChange:n})}},m=[{label:"Default",props:{}},{label:"Selected",props:{selected:!0}},{label:"Sold out",props:{soldOut:!0}}],o={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"auto repeat(3, 128px)",gap:"12px 16px",alignItems:"center"},children:[a.jsx("span",{}),m.map(e=>a.jsx(c,{children:e.label},e.label)),["gradient","white"].map(e=>a.jsxs("div",{style:{display:"contents"},children:[a.jsx(c,{children:e==="gradient"?"Градиент":"Белый"}),m.map(t=>a.jsx(d,{title:"Стандарт",seats:t.props.soldOut?void 0:"214 мест",tone:e,...t.props},t.label))]},e))]}),play:async({canvasElement:e})=>{const t=e.querySelectorAll("button[data-tone]");await i(t).toHaveLength(6),await i(e.querySelector('[data-tone="gradient"][data-state="sold-out"]')).toHaveTextContent("Мест нет")}},r={name:"Ряд классов",parameters:{controls:{disable:!0}},render:()=>{const[e,t]=F.useState("standard");return a.jsx("div",{role:"radiogroup","aria-label":"Класс вагона",style:{display:"flex",gap:8,flexWrap:"wrap",maxWidth:393},children:k.map(u=>a.jsx(d,{"data-class-id":u.id,title:u.title,seats:u.id==="vip-coupe"?void 0:u.seats,soldOut:u.id==="vip-coupe",selected:e===u.id,tabIndex:e===u.id?0:-1,onSelectedChange:()=>t(u.id)},u.id))})},play:async({canvasElement:e})=>{const u=l(e).getByRole("radiogroup",{name:"Класс вагона"}),n=l(u).getByRole("radio",{name:/Люкс/});await p.click(n),await i(n).toHaveAttribute("aria-checked","true"),await i(l(u).getByRole("radio",{name:/Стандарт/})).toHaveAttribute("aria-checked","false"),await p.click(n),await i(n).toHaveAttribute("aria-checked","true"),await i(l(u).getByRole("radio",{name:/VIP-купе/})).toBeDisabled()}},j=["Playground","Variants","RowOfClasses"];var g,x,y,E,S;s.parameters={...s.parameters,docs:{...(g=s.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: ({
    selected,
    ...args
  }) => {
    const [on, setOn] = useState(selected);
    return <TrainClassTile {...args} selected={on} onSelectedChange={setOn} />;
  }
}`,...(y=(x=s.parameters)==null?void 0:x.docs)==null?void 0:y.source},description:{story:"Нажми плитку: она сжимается, радио выбирается; тумблер переключается. Фон и состояние задаются в панели.",...(S=(E=s.parameters)==null?void 0:E.docs)==null?void 0:S.description}}};var h,C,v,B,b;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'auto repeat(3, 128px)',
    gap: '12px 16px',
    alignItems: 'center'
  }}>
      <span />
      {STATES.map(s => <Caption key={s.label}>{s.label}</Caption>)}
      {(['gradient', 'white'] as const).map(tone => <div key={tone} style={{
      display: 'contents'
    }}>
          <Caption>{tone === 'gradient' ? 'Градиент' : 'Белый'}</Caption>
          {STATES.map(s => <TrainClassTile key={s.label} title="Стандарт" seats={s.props.soldOut ? undefined : '214 мест'} tone={tone} {...s.props} />)}
        </div>)}
    </div>,
  play: async ({
    canvasElement
  }) => {
    const tiles = canvasElement.querySelectorAll('button[data-tone]');
    await expect(tiles).toHaveLength(6);
    await expect(canvasElement.querySelector('[data-tone="gradient"][data-state="sold-out"]')).toHaveTextContent('Мест нет');
  }
}`,...(v=(C=o.parameters)==null?void 0:C.docs)==null?void 0:v.source},description:{story:"Figma 2097:2733: Фон Градиент | Белый × Default, Selected, Sold out. Оба фона с вагоном справа.",...(b=(B=o.parameters)==null?void 0:B.docs)==null?void 0:b.description}}};var A,w,D,T,f;r.parameters={...r.parameters,docs:{...(A=r.parameters)==null?void 0:A.docs,source:{originalSource:`{
  name: 'Ряд классов',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const [chosen, setChosen] = useState<string>('standard');
    return <div role="radiogroup" aria-label="Класс вагона" style={{
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      maxWidth: 393
    }}>
        {ZHD_CLASSES.map(c => <TrainClassTile key={c.id} data-class-id={c.id} title={c.title} seats={c.id === 'vip-coupe' ? undefined : c.seats} soldOut={c.id === 'vip-coupe'} selected={chosen === c.id} tabIndex={chosen === c.id ? 0 : -1} onSelectedChange={() => setChosen(c.id)} />)}
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const group = c.getByRole('radiogroup', {
      name: 'Класс вагона'
    });
    const lux = within(group).getByRole('radio', {
      name: /Люкс/
    });
    await userEvent.click(lux);
    await expect(lux).toHaveAttribute('aria-checked', 'true');
    await expect(within(group).getByRole('radio', {
      name: /Стандарт/
    })).toHaveAttribute('aria-checked', 'false');
    // a radio does not deselect
    await userEvent.click(lux);
    await expect(lux).toHaveAttribute('aria-checked', 'true');
    // the sold out VIP-купе is disabled
    await expect(within(group).getByRole('radio', {
      name: /VIP-купе/
    })).toBeDisabled();
  }
}`,...(D=(w=r.parameters)==null?void 0:w.docs)==null?void 0:D.source},description:{story:"Ряд классов как у «Результаты поиска» (docs 05): radiogroup, стрелки двигают выбор, распроданный класс пропускается.",...(f=(T=r.parameters)==null?void 0:T.docs)==null?void 0:f.description}}};const L=Object.freeze(Object.defineProperty({__proto__:null,Playground:s,RowOfClasses:r,Variants:o,__namedExportsOrder:j,default:_},Symbol.toStringTag,{value:"Module"}));export{s as P,r as R,L as S,o as V};
