import{r as a,j as u}from"./iframe-YIJmw91d.js";import{f as U}from"./date-DV2FWRgl.js";import{S as p}from"./SwapNumber-pcwcykL0.js";import{B as s}from"./Button-Bl1F7_F8.js";import{R as H}from"./RollingNumber-Drt34VZ6.js";const{expect:x,userEvent:K,waitFor:L,within:B}=__STORYBOOK_MODULE_TEST__,G=r=>`${r.toLocaleString("ru-RU")} ⃀`,y=864e5,J={title:"Components/SwapNumber",tags:["status:new"],component:p,parameters:{design:{type:"figma",url:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=398-1345"}},args:{value:12500,format:G},argTypes:{value:{control:{type:"number",step:500}},format:{control:!1},step:{control:{type:"number",min:1}}}},m=({children:r})=>u.jsx("span",{className:"im-28-b",style:{color:"var(--color-text-primary)"},children:r}),o={render:function(n){const[t,e]=a.useState(n.value);return a.useEffect(()=>e(n.value),[n.value]),u.jsxs("div",{style:{display:"grid",gap:24,justifyItems:"center"},children:[u.jsx(m,{children:u.jsx(p,{value:t,format:n.format})}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx(s,{size:40,variant:"secondary",onClick:()=>e(i=>Math.max(0,i-500)),children:"−500"}),u.jsx(s,{size:40,variant:"secondary",onClick:()=>e(i=>i+500),children:"+500"}),u.jsx(s,{size:40,variant:"secondary",onClick:()=>e(Math.round(Math.random()*200)*500),children:"Случайно"})]})]})}},c={name:"Быстрая смена: счёт и прокрутка разрядов",render:function(n){const[t,e]=a.useState(12500),[i,O]=a.useState(!1),v=a.useRef(0);return a.useEffect(()=>{if(!i)return;const g=performance.now(),f=q=>{const Y=(q-g)/3e3%1;e(Math.round((Math.sin(Y*Math.PI*2-Math.PI/2)*.5+.5)*200)*500),v.current=requestAnimationFrame(f)};return v.current=requestAnimationFrame(f),()=>cancelAnimationFrame(v.current)},[i]),u.jsxs("div",{style:{display:"grid",gap:24,justifyItems:"center"},children:[u.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:48,textAlign:"center"},children:[u.jsxs("div",{style:{display:"grid",gap:8},children:[u.jsx(m,{children:u.jsx(p,{value:t,format:n.format})}),u.jsx("span",{className:"im-12-r",style:{color:"var(--color-text-secondary)"},children:"SwapNumber"})]}),u.jsxs("div",{style:{display:"grid",gap:8},children:[u.jsx(m,{children:u.jsx(H,{value:t,format:n.format})}),u.jsx("span",{className:"im-12-r",style:{color:"var(--color-text-secondary)"},children:"RollingNumber"})]})]}),u.jsx(s,{size:40,variant:"secondary",onClick:()=>O(g=>!g),children:i?"Стоп":"Запустить"})]})}},d={name:"Кейс: сумма в фильтре цены",parameters:{controls:{disable:!0}},render:function(n){const[t,e]=a.useState(12500);return u.jsxs("div",{style:{display:"grid",gap:16,justifyItems:"center"},children:[u.jsx(m,{children:u.jsx(p,{value:t,format:n.format,"data-testid":"price"})}),u.jsx(s,{size:44,variant:"secondary",onClick:()=>e(3e4),children:"До 30 000"})]})},play:async({canvasElement:r})=>{const n=B(r).getByTestId("price");await x(n).toHaveTextContent("12"),await K.click(B(r).getByRole("button",{name:"До 30 000"})),await L(()=>{var t;return x((t=n.querySelector("span:not([aria-hidden])"))==null?void 0:t.textContent).toMatch(/30\s?000/)},{timeout:2e3})}},l={name:"Кейс: дата по дням",parameters:{controls:{disable:!0}},render:function(){const[n,t]=a.useState(()=>new Date(2025,6,29).getTime());return u.jsxs("div",{style:{display:"grid",gap:16,justifyItems:"center"},children:[u.jsx(m,{children:u.jsx(p,{value:n,step:y,format:e=>U(e),"data-testid":"date"})}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx(s,{size:40,variant:"secondary",onClick:()=>t(e=>e-14*y),children:"−2 недели"}),u.jsx(s,{size:40,variant:"secondary",onClick:()=>t(e=>e+y),children:"+1 день"}),u.jsx(s,{size:40,variant:"secondary",onClick:()=>t(e=>e+14*y),children:"+2 недели"})]})]})}},W=["Playground","FastChanges","CasePrice","CaseDate"];var C,h,D,E,j;o.parameters={...o.parameters,docs:{...(C=o.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: function Render(args) {
    const [v, setV] = useState(args.value);
    useEffect(() => setV(args.value), [args.value]);
    return <div style={{
      display: 'grid',
      gap: 24,
      justifyItems: 'center'
    }}>
        <Big>
          <SwapNumber value={v} format={args.format} />
        </Big>
        <div style={{
        display: 'flex',
        gap: 8
      }}>
          <Button size={40} variant="secondary" onClick={() => setV(x => Math.max(0, x - 500))}>
            −500
          </Button>
          <Button size={40} variant="secondary" onClick={() => setV(x => x + 500)}>
            +500
          </Button>
          <Button size={40} variant="secondary" onClick={() => setV(Math.round(Math.random() * 200) * 500)}>
            Случайно
          </Button>
        </div>
      </div>;
  }
}`,...(D=(h=o.parameters)==null?void 0:h.docs)==null?void 0:D.source},description:{story:"Нажми: сумма досчитывает до нового значения на месте, вверх или вниз, за 300 мс. Цифры моноширинные, число не дрожит.",...(j=(E=o.parameters)==null?void 0:E.docs)==null?void 0:j.description}}};var S,F,w,A,b;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:`{
  name: 'Быстрая смена: счёт и прокрутка разрядов',
  render: function Render(args) {
    const [v, setV] = useState(12500);
    const [run, setRun] = useState(false);
    const raf = useRef(0);
    useEffect(() => {
      if (!run) return;
      const start = performance.now();
      const tick = (now: number) => {
        // a drag that sweeps 0 → 100 000 and back in 3 s, one value per frame
        const t = (now - start) / 3000 % 1;
        setV(Math.round((Math.sin(t * Math.PI * 2 - Math.PI / 2) * 0.5 + 0.5) * 200) * 500);
        raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf.current);
    }, [run]);
    return <div style={{
      display: 'grid',
      gap: 24,
      justifyItems: 'center'
    }}>
        <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 48,
        textAlign: 'center'
      }}>
          <div style={{
          display: 'grid',
          gap: 8
        }}>
            <Big>
              <SwapNumber value={v} format={args.format} />
            </Big>
            <span className="im-12-r" style={{
            color: 'var(--color-text-secondary)'
          }}>
              SwapNumber
            </span>
          </div>
          <div style={{
          display: 'grid',
          gap: 8
        }}>
            <Big>
              <RollingNumber value={v} format={args.format} />
            </Big>
            <span className="im-12-r" style={{
            color: 'var(--color-text-secondary)'
          }}>
              RollingNumber
            </span>
          </div>
        </div>
        <Button size={40} variant="secondary" onClick={() => setRun(r => !r)}>
          {run ? 'Стоп' : 'Запустить'}
        </Button>
      </div>;
  }
}`,...(w=(F=c.parameters)==null?void 0:F.docs)==null?void 0:w.source},description:{story:"Значение меняется каждый кадр, как при перетаскивании слайдера. Слева счёт на месте (SwapNumber), справа прокрутка разрядов (RollingNumber).",...(b=(A=c.parameters)==null?void 0:A.docs)==null?void 0:b.description}}};var M,R,k,N,T;d.parameters={...d.parameters,docs:{...(M=d.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'Кейс: сумма в фильтре цены',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render(args) {
    const [v, setV] = useState(12500);
    return <div style={{
      display: 'grid',
      gap: 16,
      justifyItems: 'center'
    }}>
        <Big>
          <SwapNumber value={v} format={args.format} data-testid="price" />
        </Big>
        <Button size={44} variant="secondary" onClick={() => setV(30000)}>
          До 30 000
        </Button>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const price = within(canvasElement).getByTestId('price');
    await expect(price).toHaveTextContent('12');
    await userEvent.click(within(canvasElement).getByRole('button', {
      name: 'До 30 000'
    }));
    // the latest value always lands, and the screen-reader text follows it at once
    await waitFor(() => expect(price.querySelector('span:not([aria-hidden])')?.textContent).toMatch(/30\\s?000/), {
      timeout: 2000
    });
  }
}`,...(k=(R=d.parameters)==null?void 0:R.docs)==null?void 0:k.source},description:{story:"Кейс «Фильтр цены»: сумма над ползунком. По тапу сумма досчитывает до 30 000, текст для скринридера сразу итоговый.",...(T=(N=d.parameters)==null?void 0:N.docs)==null?void 0:T.description}}};var z,_,I,V,P;l.parameters={...l.parameters,docs:{...(z=l.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: 'Кейс: дата по дням',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: function Render() {
    const [t, setT] = useState(() => new Date(2025, 6, 29).getTime());
    return <div style={{
      display: 'grid',
      gap: 16,
      justifyItems: 'center'
    }}>
        <Big>
          <SwapNumber value={t} step={DAY_MS} format={v => formatDate(v)} data-testid="date" />
        </Big>
        <div style={{
        display: 'flex',
        gap: 8
      }}>
          <Button size={40} variant="secondary" onClick={() => setT(x => x - 14 * DAY_MS)}>
            −2 недели
          </Button>
          <Button size={40} variant="secondary" onClick={() => setT(x => x + DAY_MS)}>
            +1 день
          </Button>
          <Button size={40} variant="secondary" onClick={() => setT(x => x + 14 * DAY_MS)}>
            +2 недели
          </Button>
        </div>
      </div>;
  }
}`,...(I=(_=l.parameters)==null?void 0:_.docs)==null?void 0:I.source},description:{story:"Кейс «Дата»: `step={86 400 000}` — дата пролистывается по дням, промежуточные значения всегда целые дни. Сдвиг на один день просто меняет дату.",...(P=(V=l.parameters)==null?void 0:V.docs)==null?void 0:P.description}}};const e4=Object.freeze(Object.defineProperty({__proto__:null,CaseDate:l,CasePrice:d,FastChanges:c,Playground:o,__namedExportsOrder:W,default:J},Symbol.toStringTag,{value:"Module"}));export{d as C,c as F,o as P,e4 as S,l as a};
