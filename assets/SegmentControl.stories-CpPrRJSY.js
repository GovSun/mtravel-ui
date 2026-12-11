import{r as U,j as u}from"./iframe-YIJmw91d.js";import{S as t}from"./SegmentControl-CKq6vZj5.js";import{P as J}from"./PaymentPlanSummary-CjdJVaMn.js";import{L as g}from"./places-lw7y_GkY.js";import{H as v,S as b}from"./general-C65238YB.js";const{expect:m,fn:Q,userEvent:y,within:X}=__STORYBOOK_MODULE_TEST__,p=[{value:"all",label:"Все"},{value:"group",label:"Групповые"},{value:"private",label:"Частные"}],q={title:"Components/SegmentControl",tags:["status:prod"],component:t,parameters:{design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=786-1127"}},decorators:[e=>u.jsx("div",{style:{width:361,maxWidth:"100%"},children:u.jsx(e,{})})],args:{items:p,defaultValue:"all",size:"md",disabled:!1,onValueChange:Q(),"aria-label":"Формат экскурсии"},argTypes:{size:{control:"inline-radio",options:["md","lg"]},items:{control:!1},value:{control:!1}}},Z=({children:e})=>u.jsx("span",{className:"im-12-r",style:{color:"var(--color-text-tertiary)"},children:e}),u4=e=>Array.from({length:e},(a,n)=>({value:`t${n}`,label:"Tab"})),r={},o={name:"Все варианты",parameters:{controls:{disable:!0}},render:()=>u.jsx("div",{style:{display:"grid",gap:12},children:["md","lg"].map(e=>[5,4,3,2].map(a=>u.jsxs("div",{style:{display:"grid",gap:4},children:[u.jsxs(Z,{children:[e==="md"?"Medium (md)":"Large (lg)",", ",a]}),u.jsx(t,{items:u4(a),size:e,"aria-label":`${e} ${a}`})]},`${e}${a}`)))})},i={name:"С иконками и недоступный",parameters:{controls:{disable:!0}},render:()=>u.jsxs("div",{style:{display:"grid",gap:16},children:[u.jsx(t,{"aria-label":"С иконкой и текстом",items:[{value:"a",label:"Рядом",icon:u.jsx(g,{size:16})},{value:"b",label:"Любимые",icon:u.jsx(v,{size:16})},{value:"c",label:"Поделились",icon:u.jsx(b,{size:16})}]}),u.jsx(t,{"aria-label":"Только иконки",size:"lg",items:[{value:"a",icon:u.jsx(g,{size:16}),"aria-label":"Рядом"},{value:"b",icon:u.jsx(v,{size:16}),"aria-label":"Любимые"},{value:"c",icon:u.jsx(b,{size:16}),"aria-label":"Поделились"}]}),u.jsx(t,{"aria-label":"Недоступный",disabled:!0,items:p,defaultValue:"group"})]})},l={name:"Переключение списка",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:function(){const[a,n]=U.useState("all"),s={all:128,group:74,private:54};return u.jsxs("div",{style:{display:"grid",gap:12},children:[u.jsx(t,{items:p,value:a,onValueChange:n,size:"lg","aria-label":"Формат экскурсии"}),u.jsxs("span",{className:"im-14-m",style:{color:"var(--color-text-secondary)"},children:[s[a]," экскурсий"]})]})}},e4=[{value:"1",label:"1 число"},{value:"5",label:"5 число"},{value:"10",label:"10 число"},{value:"15",label:"15 число"}],a4={1:{first:"1 ноя",next:"Далее 2 платежа с 1 дек"},5:{first:"5 ноя",next:"Далее 2 платежа с 5 дек"},10:{first:"10 ноя",next:"Далее 2 платежа с 10 дек"},15:{first:"15 ноя",next:"Далее 2 платежа с 15 дек"}},c={name:"Кейсы · Дата платежа M+",parameters:{controls:{disable:!0}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:function(){const[a,n]=U.useState("1"),s=a4[a];return u.jsxs("div",{style:{display:"grid",gap:16},children:[u.jsx(t,{size:"md",items:e4,value:a,onValueChange:n,"aria-label":"День платежа"}),u.jsx(J,{nowLabel:s.first,nowAmount:"4 100 ⃀",caption:s.next,monthlyAmount:"4 100 ⃀ в месяц",count:2})]})}},d={name:"Тест: тап и стрелки",play:async({canvasElement:e,args:a})=>{const n=X(e);await y.click(n.getByRole("radio",{name:"Групповые"})),await m(n.getByRole("radio",{name:"Групповые"})).toHaveAttribute("aria-checked","true"),await m(a.onValueChange).toHaveBeenLastCalledWith("group"),await y.keyboard("{ArrowRight}"),await m(n.getByRole("radio",{name:"Частные"})).toHaveAttribute("aria-checked","true"),await m(n.getByRole("radio",{name:"Частные"})).toHaveFocus();const s=n.getByRole("radiogroup").firstElementChild.getBoundingClientRect();await m(Math.abs(s.x-n.getByRole("radio",{name:"Частные"}).getBoundingClientRect().x)).toBeLessThan(.5)}},n4=["Playground","States","WithIcons","SwitchingContent","InstallmentDayCase","BehaviourTest"];var B,h,C,x,A;r.parameters={...r.parameters,docs:{...(B=r.parameters)==null?void 0:B.docs,source:{originalSource:"{}",...(C=(h=r.parameters)==null?void 0:h.docs)==null?void 0:C.source},description:{story:"Тапни вкладку — плашка переедет. Зажми выбранную и веди пальцем — плашка поедет за ним.",...(A=(x=r.parameters)==null?void 0:x.docs)==null?void 0:A.description}}};var E,S,w,D,f;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: 'Все варианты',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 12
  }}>
      {(['md', 'lg'] as const).map(size => [5, 4, 3, 2].map(n => <div key={\`\${size}\${n}\`} style={{
      display: 'grid',
      gap: 4
    }}>
            <Caption>
              {size === 'md' ? 'Medium (md)' : 'Large (lg)'}, {n}
            </Caption>
            <SegmentControl items={tabs(n)} size={size} aria-label={\`\${size} \${n}\`} />
          </div>))}
    </div>
}`,...(w=(S=o.parameters)==null?void 0:S.docs)==null?void 0:w.source},description:{story:"The Figma matrix 786:1127: Size Medium | Large × Quantity 2–5.",...(f=(D=o.parameters)==null?void 0:D.docs)==null?void 0:f.description}}};var F,R,j,z,_;i.parameters={...i.parameters,docs:{...(F=i.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: 'С иконками и недоступный',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div style={{
    display: 'grid',
    gap: 16
  }}>
      <SegmentControl aria-label="С иконкой и текстом" items={[{
      value: 'a',
      label: 'Рядом',
      icon: <LocationPinIcon size={16} />
    }, {
      value: 'b',
      label: 'Любимые',
      icon: <HeartIcon size={16} />
    }, {
      value: 'c',
      label: 'Поделились',
      icon: <ShareIcon size={16} />
    }]} />
      <SegmentControl aria-label="Только иконки" size="lg" items={[{
      value: 'a',
      icon: <LocationPinIcon size={16} />,
      'aria-label': 'Рядом'
    }, {
      value: 'b',
      icon: <HeartIcon size={16} />,
      'aria-label': 'Любимые'
    }, {
      value: 'c',
      icon: <ShareIcon size={16} />,
      'aria-label': 'Поделились'
    }]} />
      <SegmentControl aria-label="Недоступный" disabled items={TABS} defaultValue="group" />
    </div>
}`,...(j=(R=i.parameters)==null?void 0:R.docs)==null?void 0:j.source},description:{story:"segment_control_tab Icon=On: an icon with text and an icon only. Disabled is not in Figma yet.",...(_=(z=i.parameters)==null?void 0:z.docs)==null?void 0:_.description}}};var P,I,L,k,T;l.parameters={...l.parameters,docs:{...(P=l.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: 'Переключение списка',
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
  render: function Render() {
    const [v, setV] = useState('all');
    const counts: Record<string, number> = {
      all: 128,
      group: 74,
      private: 54
    };
    return <div style={{
      display: 'grid',
      gap: 12
    }}>
        <SegmentControl items={TABS} value={v} onValueChange={setV} size="lg" aria-label="Формат экскурсии" />
        <span className="im-14-m" style={{
        color: 'var(--color-text-secondary)'
      }}>
          {counts[v]} экскурсий
        </span>
      </div>;
  }
}`,...(L=(I=l.parameters)==null?void 0:I.docs)==null?void 0:L.source},description:{story:"Switching a list on a 393 screen: the thumb carries the choice, the content below changes.",...(T=(k=l.parameters)==null?void 0:k.docs)==null?void 0:T.description}}};var V,M,H,$,O;c.parameters={...c.parameters,docs:{...(V=c.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: 'Кейсы · Дата платежа M+',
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
  render: function Render() {
    const [day, setDay] = useState('1');
    const plan = PLAN_BY_DAY[day];
    return <div style={{
      display: 'grid',
      gap: 16
    }}>
        <SegmentControl size="md" items={DAYS} value={day} onValueChange={setDay} aria-label="День платежа" />
        <PaymentPlanSummary nowLabel={plan.first} nowAmount="4 100 ⃀" caption={plan.next} monthlyAmount="4 100 ⃀ в месяц" count={2} />
      </div>;
  }
}`,...(H=(M=c.parameters)==null?void 0:M.docs)==null?void 0:H.source},description:{story:`«Оформление заказа», рассрочка M+ (Figma «M+ Graph» 1421:87104, четыре варианта по дню платежа): переключатель
Medium с 4 вкладками «1 число … 15 число» и под ним PaymentPlanSummary с первым платежом и суммой в месяц.`,...(O=($=c.parameters)==null?void 0:$.docs)==null?void 0:O.description}}};var W,Y,N,G,K;d.parameters={...d.parameters,docs:{...(W=d.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Тест: тап и стрелки',
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('radio', {
      name: 'Групповые'
    }));
    await expect(canvas.getByRole('radio', {
      name: 'Групповые'
    })).toHaveAttribute('aria-checked', 'true');
    await expect(args.onValueChange).toHaveBeenLastCalledWith('group');
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('radio', {
      name: 'Частные'
    })).toHaveAttribute('aria-checked', 'true');
    await expect(canvas.getByRole('radio', {
      name: 'Частные'
    })).toHaveFocus();
    // from the keyboard the thumb is on the tab at once, no slide
    const thumb = canvas.getByRole('radiogroup').firstElementChild!.getBoundingClientRect();
    await expect(Math.abs(thumb.x - canvas.getByRole('radio', {
      name: 'Частные'
    }).getBoundingClientRect().x)).toBeLessThan(0.5);
  }
}`,...(N=(Y=d.parameters)==null?void 0:Y.docs)==null?void 0:N.source},description:{story:"Interaction test: a tap chooses, arrows move the choice at once.",...(K=(G=d.parameters)==null?void 0:G.docs)==null?void 0:K.description}}};const l4=Object.freeze(Object.defineProperty({__proto__:null,BehaviourTest:d,InstallmentDayCase:c,Playground:r,States:o,SwitchingContent:l,WithIcons:i,__namedExportsOrder:n4,default:q},Symbol.toStringTag,{value:"Module"}));export{c as I,r as P,l4 as S,i as W,o as a,l as b};
