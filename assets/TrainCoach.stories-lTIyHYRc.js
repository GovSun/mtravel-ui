import{j as e}from"./iframe-YIJmw91d.js";import{C as o}from"./Caption-C2s5GTuV.js";import{F}from"./figma-BZstJmpc.js";import{T as r}from"./TrainCoach-Cn3oDyV9.js";const{expect:i}=__STORYBOOK_MODULE_TEST__,T={title:"Components/ЖД/TrainCoach",tags:["status:new"],component:r,parameters:{layout:"centered",design:{type:"figma",url:F("2014-572")}},args:{coachClass:"standard",render:"gloss",style:{width:400}},argTypes:{coachClass:{control:"inline-radio",options:["vip","lux","standard"]},render:{control:"inline-radio",options:["gloss","matte"]},alt:{control:"text"},style:{control:!1}}},a={},B=["vip","lux","standard"],l=["gloss","matte"],_={vip:"VIP",lux:"Люкс",standard:"Стандарт"},s={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"auto repeat(2, 320px)",gap:"12px 24px",alignItems:"center"},children:[e.jsx("span",{}),l.map(u=>e.jsx(o,{children:u==="gloss"?"Рендер = Глянец":"Рендер = Мат"},u)),B.map(u=>e.jsxs("div",{style:{display:"contents"},children:[e.jsx(o,{children:_[u]}),l.map(t=>e.jsx("div",{style:{width:320,height:183},children:e.jsx(r,{coachClass:u,render:t})},t))]},u))]}),play:async({canvasElement:u})=>{const t=u.querySelectorAll("img[data-class]");await i(t).toHaveLength(6),t.forEach(j=>i(j.getAttribute("alt")).toBe(""))}},n={name:"Кейсы · ЖД — Результаты поиска",parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{style:{display:"flex",gap:12,alignItems:"flex-end"},children:B.map(u=>e.jsx("div",{style:{width:81.4,height:46,overflow:"hidden"},children:e.jsx(r,{coachClass:u,render:"gloss"})},u))})},w=["Playground","Variants","CaseInCard"];var d,c,p,m,g;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(p=(c=a.parameters)==null?void 0:c.docs)==null?void 0:p.source},description:{story:"Один вагон. Без `alt` вагон декоративный: класс называет карточка вокруг.",...(g=(m=a.parameters)==null?void 0:m.docs)==null?void 0:g.description}}};var y,h,x,E,C;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: 'auto repeat(2, 320px)',
    gap: '12px 24px',
    alignItems: 'center'
  }}>
      <span />
      {RENDERS.map(r => <Caption key={r}>{r === 'gloss' ? 'Рендер = Глянец' : 'Рендер = Мат'}</Caption>)}
      {CLASSES.map(c => <div key={c} style={{
      display: 'contents'
    }}>
          <Caption>{NAMES[c]}</Caption>
          {RENDERS.map(r => <div key={r} style={{
        width: 320,
        height: 183
      }}>
              <TrainCoach coachClass={c} render={r} />
            </div>)}
        </div>)}
    </div>,
  play: async ({
    canvasElement
  }) => {
    const imgs = canvasElement.querySelectorAll('img[data-class]');
    await expect(imgs).toHaveLength(6);
    imgs.forEach(img => expect(img.getAttribute('alt')).toBe(''));
  }
}`,...(x=(h=s.parameters)==null?void 0:h.docs)==null?void 0:x.source},description:{story:"Figma 2014:572 (Глянец) и showcase 2081:561 (Мат): три класса и два рендера.",...(C=(E=s.parameters)==null?void 0:E.docs)==null?void 0:C.description}}};var v,S,A,D,f;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — Результаты поиска',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'flex',
    gap: 12,
    alignItems: 'flex-end'
  }}>
      {CLASSES.map(c => <div key={c} style={{
      width: 81.4,
      height: 46,
      overflow: 'hidden'
    }}>
          <TrainCoach coachClass={c} render="gloss" />
        </div>)}
    </div>
}`,...(A=(S=n.parameters)==null?void 0:S.docs)==null?void 0:A.source},description:{story:"Вагон справа в плашке класса: box 81.4 × 46 (Figma 2024:570), картинка обрезается по краю.",...(f=(D=n.parameters)==null?void 0:D.docs)==null?void 0:f.description}}};const L=Object.freeze(Object.defineProperty({__proto__:null,CaseInCard:n,Playground:a,Variants:s,__namedExportsOrder:w,default:T},Symbol.toStringTag,{value:"Module"}));export{a as P,L as S};
