import{j as n}from"./iframe-YIJmw91d.js";import{C as d}from"./Caption-C2s5GTuV.js";import{F as N}from"./figma-BZstJmpc.js";import{P as U}from"./photos-D1Eacwwu.js";import{P as t,T as m}from"./PromoBadge-XevW5OkN.js";const{expect:c,within:K}=__STORYBOOK_MODULE_TEST__,q={title:"Components/PromoBadge",tags:["status:prod"],component:t,parameters:{design:{type:"figma",url:N("354-6280")}},args:{variant:"discount",shape:"slanted",size:18,value:7},argTypes:{variant:{control:"inline-radio",options:["mplus","discount","label"]},type:{control:"select",options:[void 0,"lowSeats","resort","morning","day","evening","night","fastest","cheapest","hit"]},shape:{control:"inline-radio",options:["pill","slanted"]},size:{control:"inline-radio",options:[18,24]},value:{control:{type:"number",min:1,max:99}}}},s={decorators:[e=>n.jsx("div",{style:{padding:24,background:"var(--color-bg-sunken-strong)",borderRadius:16},children:n.jsx(e,{})})]},g=["mplus","discount"],y=["pill","slanted"],J=[18,24],o={name:"Все варианты",parameters:{controls:{disable:!0}},render:()=>n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"auto repeat(4, auto)",gap:"16px 24px",alignItems:"center",justifyItems:"start"},children:[n.jsx("span",{}),g.flatMap(e=>y.map(a=>n.jsx(d,{children:`${e==="mplus"?"M+":"Discount"}, ${a==="pill"?"Pill":"Slanted"}`},e+a))),J.map(e=>n.jsxs("div",{style:{display:"contents"},children:[n.jsxs(d,{children:[e,"px"]}),g.flatMap(a=>y.map(p=>n.jsx(t,{variant:a,shape:p,size:e,value:a==="discount"?7:void 0},a+p)))]},e))]})},r={name:"Все состояния · ЖД бейджи",tags:["status:new"],parameters:{controls:{disable:!0},design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-1262"}},render:()=>n.jsxs("div",{style:{display:"grid",gridTemplateColumns:"auto auto auto",gap:"12px 24px",alignItems:"center",justifyItems:"start"},children:[n.jsx("span",{}),n.jsx(d,{children:"Show icon = True"}),n.jsx(d,{children:"Show icon = False"}),Object.keys(m).map(e=>n.jsxs("div",{style:{display:"contents"},children:[n.jsx(d,{children:e}),n.jsx(t,{type:e}),n.jsx(t,{type:e,icon:null,"data-no-icon":""})]},e))]}),play:async({canvasElement:e})=>{const a=K(e);for(const{label:p}of Object.values(m))await c(a.getAllByRole("img",{name:p})).toHaveLength(2);await c(e.querySelectorAll('[data-variant="label"] svg')).toHaveLength(9)}},i={name:"Значения скидки",parameters:{controls:{disable:!0}},render:()=>n.jsxs("div",{style:{display:"flex",gap:16,alignItems:"center",flexWrap:"wrap"},children:[[5,15,30,100].map(e=>n.jsx(t,{variant:"discount",shape:"slanted",value:e},e)),[5,15,30,100].map(e=>n.jsx(t,{variant:"discount",shape:"pill",size:24,value:e},`p${e}`))]})},u={name:"Кейсы · На фото",parameters:{controls:{disable:!0}},render:()=>n.jsx("div",{style:{display:"flex",gap:16,flexWrap:"wrap"},children:[18,24].map(e=>n.jsxs("div",{style:{position:"relative",width:200,height:120,borderRadius:20,overflow:"hidden"},children:[n.jsx("img",{src:U.kelTor,alt:"",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}}),n.jsxs("div",{style:{position:"absolute",top:12,left:12,display:"flex"},children:[n.jsx(t,{variant:"discount",shape:"slanted",size:e,value:7}),n.jsx(t,{variant:"mplus",shape:"slanted",size:e})]})]},e))})},l={name:"Тест: имя для скринридера",parameters:{controls:{disable:!0}},render:()=>n.jsxs("div",{style:{display:"flex",gap:8},children:[n.jsx(t,{variant:"discount",value:7}),n.jsx(t,{variant:"mplus"})]}),play:async({canvasElement:e})=>{const a=K(e);await c(a.getByRole("img",{name:"Скидка 7%"})).toBeInTheDocument(),await c(a.getByRole("img",{name:"M+"})).toBeInTheDocument()}},X=["Playground","Variants","TrainBadges","Values","OnPhoto","Accessibility"];var h,v,x,b,B;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  decorators: [Story => <div style={{
    padding: 24,
    background: 'var(--color-bg-sunken-strong)',
    borderRadius: 16
  }}>
        <Story />
      </div>]
}`,...(x=(v=s.parameters)==null?void 0:v.docs)==null?void 0:x.source},description:{story:"Переключай вариант, форму и размер: у «M+» значение не нужно, у скидки это проценты.",...(B=(b=s.parameters)==null?void 0:b.docs)==null?void 0:B.description}}};var S,f,j,w,T;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Все варианты',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'auto repeat(4, auto)',
    gap: '16px 24px',
    alignItems: 'center',
    justifyItems: 'start'
  }}>
      <span />
      {TYPES.flatMap(t => SHAPES.map(sh => <Caption key={t + sh}>{\`\${t === 'mplus' ? 'M+' : 'Discount'}, \${sh === 'pill' ? 'Pill' : 'Slanted'}\`}</Caption>))}
      {SIZES.map(size => <div key={size} style={{
      display: 'contents'
    }}>
          <Caption>{size}px</Caption>
          {TYPES.flatMap(t => SHAPES.map(sh => <PromoBadge key={t + sh} variant={t} shape={sh} size={size} value={t === 'discount' ? 7 : undefined} />))}
        </div>)}
    </div>
}`,...(j=(f=o.parameters)==null?void 0:f.docs)==null?void 0:j.source},description:{story:"The Figma matrix 354:6280: Type M+ | Discount × Shape Pill | Slanted × Size 18px | 24px.",...(T=(w=o.parameters)==null?void 0:w.docs)==null?void 0:T.description}}};var P,A,D,E,C;r.parameters={...r.parameters,docs:{...(P=r.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Все состояния · ЖД бейджи',
  tags: ['status:new'],
  parameters: {
    controls: {
      disable: true
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-1262'
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'auto auto auto',
    gap: '12px 24px',
    alignItems: 'center',
    justifyItems: 'start'
  }}>
      <span />
      <Caption>Show icon = True</Caption>
      <Caption>Show icon = False</Caption>
      {(Object.keys(TRAIN_BADGES) as TrainBadgeType[]).map(t => <div key={t} style={{
      display: 'contents'
    }}>
          <Caption>{t}</Caption>
          <PromoBadge type={t} />
          <PromoBadge type={t} icon={null} data-no-icon="" />
        </div>)}
    </div>,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    for (const {
      label
    } of Object.values(TRAIN_BADGES)) await expect(c.getAllByRole('img', {
      name: label
    })).toHaveLength(2);
    await expect(canvasElement.querySelectorAll('[data-variant="label"] svg')).toHaveLength(9);
  }
}`,...(D=(A=r.parameters)==null?void 0:A.docs)==null?void 0:D.source},description:{story:'ЖД train badges (Figma train_badge 2097:1262): 9 types × with and without the icon. The type brings the colour, the icon and\nthe text, so `type="resort"` is the whole API; `children` and `icon` change them, `icon={null}` drops the icon.',...(C=(E=r.parameters)==null?void 0:E.docs)==null?void 0:C.description}}};var I,O,M,k,R;i.parameters={...i.parameters,docs:{...(I=i.parameters)==null?void 0:I.docs,source:{originalSource:`{
  name: 'Значения скидки',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    alignItems: 'center',
    flexWrap: 'wrap'
  }}>
      {[5, 15, 30, 100].map(v => <PromoBadge key={v} variant="discount" shape="slanted" value={v} />)}
      {[5, 15, 30, 100].map(v => <PromoBadge key={\`p\${v}\`} variant="discount" shape="pill" size={24} value={v} />)}
    </div>
}`,...(M=(O=i.parameters)==null?void 0:O.docs)==null?void 0:M.source},description:{story:"Discount of one, two and three digits: the badge grows with the number.",...(R=(k=i.parameters)==null?void 0:k.docs)==null?void 0:R.description}}};var _,F,z,H,V;u.parameters={...u.parameters,docs:{...(_=u.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: 'Кейсы · На фото',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap'
  }}>
      {([18, 24] as const).map(size => <div key={size} style={{
      position: 'relative',
      width: 200,
      height: 120,
      borderRadius: 20,
      overflow: 'hidden'
    }}>
          <img src={PHOTOS.kelTor} alt="" style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover'
      }} />
          <div style={{
        position: 'absolute',
        top: 12,
        left: 12,
        display: 'flex'
      }}>
            <PromoBadge variant="discount" shape="slanted" size={size} value={7} />
            <PromoBadge variant="mplus" shape="slanted" size={size} />
          </div>
        </div>)}
    </div>
}`,...(z=(F=u.parameters)==null?void 0:F.docs)==null?void 0:z.source},description:{story:"On a photo: a discount and M+ side by side, the slanted shapes interlock (the cards use this).",...(V=(H=u.parameters)==null?void 0:H.docs)==null?void 0:V.description}}};var G,W,$,L,Y;l.parameters={...l.parameters,docs:{...(G=l.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: 'Тест: имя для скринридера',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 8
  }}>
      <PromoBadge variant="discount" value={7} />
      <PromoBadge variant="mplus" />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole('img', {
      name: 'Скидка 7%'
    })).toBeInTheDocument();
    await expect(c.getByRole('img', {
      name: 'M+'
    })).toBeInTheDocument();
  }
}`,...($=(W=l.parameters)==null?void 0:W.docs)==null?void 0:$.source},description:{story:"Reads as one phrase: «Скидка 7%» and «M+».",...(Y=(L=l.parameters)==null?void 0:L.docs)==null?void 0:Y.description}}};const te=Object.freeze(Object.defineProperty({__proto__:null,Accessibility:l,OnPhoto:u,Playground:s,TrainBadges:r,Values:i,Variants:o,__namedExportsOrder:X,default:q},Symbol.toStringTag,{value:"Module"}));export{u as O,s as P,te as S,r as T,o as V,i as a};
