import{r as l,j as e}from"./iframe-YIJmw91d.js";import{h as be}from"./home-logo-BGX8YWAO.js";import{C as ge}from"./Caption-C2s5GTuV.js";import{F as ve}from"./figma-BZstJmpc.js";import{P as xe,S as fe,a as y,H as Be}from"./Phone-Bzvtlp3G.js";import{R as N,D as we}from"./DepartureCard-D_fxKztC.js";import{H as O,R as ye,a as Te}from"./zhd-home-BMA2nJ7p.js";import{P as Ee}from"./Pressable-ClRyiCul.js";import{u as ke}from"./useControllableState-C5VqL1f7.js";import{c as se}from"./cx-2dOUpm6k.js";import{a as Ce}from"./general-C65238YB.js";import{P as He}from"./ProductTabs-CEGlPuYh.js";import{F as Ae}from"./FieldWhere-B2RPU54D.js";import{S as _}from"./Select-Y-iAjW6a.js";import{C as P}from"./time-GGLynzOF.js";import{U as je}from"./people-C7XPdD_A.js";import{B as Fe}from"./Button-Bl1F7_F8.js";import{S as M}from"./SectionTitle-BDyHwyxS.js";import{H as Re}from"./HistoryCard-Dypedy_7.js";import{F as L,T as De,H as Se,A as Ie}from"./nav-DpSxgle9.js";import{P as _e}from"./PromoBadge-XevW5OkN.js";const Le="_root_1tpow_9",Ve="_list_1tpow_23",Ne="_cell_1tpow_30",Oe="_item_1tpow_37",Pe="_content_1tpow_98",Me="_icon_1tpow_117",ze="_label_1tpow_130",v={root:Le,list:Ve,cell:Ne,item:Oe,content:Pe,icon:Me,label:ze},le=l.createContext(null);function ce(t,a=""){return l.Children.toArray(t).flatMap(o=>{if(!l.isValidElement(o))return[];const n=`${a}${String(o.key)}`;return o.type===l.Fragment?ce(o.props.children,`${n}/`):[{key:n,item:o}]})}const h=l.forwardRef(function({value:a,defaultValue:o,onValueChange:n,label:r="Разделы",className:u,children:p,...m},S){const[b,F]=ke(a,o,d=>{d!==void 0&&(n==null||n(d))}),I=l.useMemo(()=>({value:b,select:d=>{d!==b&&F(d)}}),[b,F]);return e.jsx("nav",{ref:S,"aria-label":r,...m,className:se(v.root,u),children:e.jsx(le.Provider,{value:I,children:e.jsx("ul",{className:v.list,children:ce(p).map(({key:d,item:g})=>e.jsx("li",{className:v.cell,children:g},d))})})})}),A=l.forwardRef(function({value:a,icon:o,children:n,selected:r=!1,href:u,target:p,rel:m,forcePressed:S,onClick:b,className:F,...I},d){const g=l.useContext(le),V=g?g.value===a:r;return e.jsx(Ee,{ref:d,as:u?"a":"button",href:u,target:p,rel:m,forcePressed:S,...I,className:se(v.item,F),"aria-current":V?"page":void 0,"data-selected":V||void 0,"data-value":a,onClick:me=>{b==null||b(me),g==null||g.select(a)},children:e.jsxs("span",{className:v.content,children:[e.jsx("span",{className:v.icon,"aria-hidden":"true",children:o}),e.jsx("span",{className:v.label,children:n})]})})});h.__docgenInfo={description:'Bottom navigation of the app (DS «Tab bar» 1863:909, page Nav): a white bar with a 1 px top line and equal tabs, each a\ntravel-bold icon 24 over an IM-12 S label. The current tab is accent blue, the others tertiary grey.\n\nA `<nav>` landmark with a list of links (`href`) or buttons; the current tab has `aria-current="page"`. Not a\n`tablist`: the tabs open other screens, they do not switch panels on this one, so Tab moves between them. A button\ntab opens with Enter or Space, a link tab with Enter (native link behaviour: Space scrolls the page).\n\nThe iOS home indicator is not drawn: it is device chrome. The bar adds `env(safe-area-inset-bottom)` under the tabs\n(override with `--tab-bar-safe-bottom`). Where it sits on the screen (fixed, sticky) is up to the screen; the bar is its own\nlayer above the content (`position: relative`, z-index 10 like FloatingContainer), so card badges pass under it.',methods:[],displayName:"TabBar",props:{value:{required:!1,tsType:{name:"string"},description:"`value` of the current tab (Figma Active). Omit for the uncontrolled use."},defaultValue:{required:!1,tsType:{name:"string"},description:"Current tab at the start, uncontrolled."},onValueChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:"Called with the `value` of a tab when another tab is tapped or opened from the keyboard: Enter, and Space for a button\ntab (a link tab, like any link, opens with Enter only). Not called for the current tab."},label:{required:!1,tsType:{name:"string"},description:"Name of the navigation landmark for screen readers. Default «Разделы».",defaultValue:{value:"'Разделы'",computed:!1}},children:{required:!0,tsType:{name:"ReactNode"},description:"`TabBarItem`s, 4 in the product (Figma: Главная, Мои заказы, Избранное, Профиль). Fragments are unwrapped: each item is one list item."}}};A.__docgenInfo={description:"One tab of the bar (DS «Tab bar item» 1863:816): a link with `href`, otherwise a button. Fills its share of the row,\n54 high (8 + icon 24 + 4 + label 14 + 4). Press: the icon and the label shrink to 0.94 from pointer-down.\nKeyboard: a button opens with Enter or Space, a link with Enter (as any link). For a router, call\n`event.preventDefault()` in `onClick` and navigate there; the bar still marks the tab current.",methods:[],displayName:"TabBarItem",props:{value:{required:!0,tsType:{name:"string"},description:"Name of the tab: what `TabBar` returns in `onValueChange` and compares with its `value`."},icon:{required:!0,tsType:{name:"ReactNode"},description:"travel-bold glyph, 24 px (FlightIcon, TripsIcon, HeartsIcon, AccountIcon). Takes the token colour."},children:{required:!0,tsType:{name:"ReactNode"},description:"Label, IM-12 S, one line."},selected:{required:!1,tsType:{name:"boolean"},description:"Figma Selected?=True. Inside `TabBar` the current tab is set by `TabBar`; this prop is for an item on its own.",defaultValue:{value:"false",computed:!1}},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"(event: MouseEvent<HTMLElement>) => void",signature:{arguments:[{type:{name:"MouseEvent",elements:[{name:"HTMLElement"}],raw:"MouseEvent<HTMLElement>"},name:"event"}],return:{name:"void"}}},description:"Runs before the choice. A tap on the current tab lands here too (for example, to scroll the screen to the top)."}}};const{expect:i,fn:D,userEvent:s,waitFor:c,within:x}=__STORYBOOK_MODULE_TEST__,$e=t=>`https://www.figma.com/design/YN4XIpoMGk09u9ylBtDL3o/ЖД-Поезда?node-id=${t}`,j=[{value:"home",label:"Главная",icon:e.jsx(L,{})},{value:"orders",label:"Мои заказы",icon:e.jsx(De,{})},{value:"favourites",label:"Избранное",icon:e.jsx(Se,{})},{value:"profile",label:"Профиль",icon:e.jsx(Ie,{})}],C=t=>j.map(a=>e.jsx(A,{value:a.value,icon:a.icon,forcePressed:a.value===t,children:a.label},a.value)),Ze={title:"Components/TabBar",tags:["status:new"],component:h,parameters:{layout:"fullscreen",design:{type:"figma",url:ve("1863-909")}},args:{defaultValue:"home",label:"Разделы",onValueChange:D(),children:C()},argTypes:{value:{control:"inline-radio",options:[void 0,...j.map(t=>t.value)]},defaultValue:{control:"inline-radio",options:j.map(t=>t.value)},label:{control:"text"},onValueChange:{control:!1},children:{control:!1}}},de=()=>e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",left:0,right:0,bottom:0,height:y.homeIndicator,zIndex:11,pointerEvents:"none"},children:e.jsx(Be,{})}),H=({children:t,homeIndicator:a=!1,style:o})=>e.jsxs("div",{style:{position:"relative",width:"100%",maxWidth:y.width,background:"var(--color-bg-surface)","--tab-bar-safe-bottom":a?`${y.homeIndicator}px`:"0px",...o},children:[t,a&&e.jsx(de,{})]}),pe={display:"grid",gridTemplateColumns:"minmax(0, 1fr)"},qe=({children:t})=>e.jsx("div",{style:{...pe,gap:12,padding:"16px 0",width:y.width,maxWidth:"100%",boxSizing:"border-box",background:"var(--color-bg-sunken-muted)"},children:t}),R=({children:t})=>e.jsx("div",{style:{padding:"0 16px"},children:e.jsx(ge,{children:t})}),k={render:t=>{const[a,o]=l.useState(t.value??t.defaultValue);return e.jsx("div",{style:{display:"flex",alignItems:"flex-end",minHeight:240},children:e.jsx(H,{homeIndicator:!0,children:e.jsx(h,{...t,value:t.value??a,onValueChange:n=>{var r;o(n),(r=t.onValueChange)==null||r.call(t,n)}})})})},play:async({canvasElement:t,args:a})=>{const o=x(t),n=o.getByRole("navigation",{name:"Разделы"});await i(x(n).getAllByRole("listitem")).toHaveLength(4);const r=o.getByRole("button",{name:"Главная"}),u=o.getByRole("button",{name:"Мои заказы"});await i(r).toHaveAttribute("aria-current","page"),await s.click(u),await c(()=>i(u).toHaveAttribute("aria-current","page")),await i(r).not.toHaveAttribute("aria-current"),await i(a.onValueChange).toHaveBeenLastCalledWith("orders"),await s.click(u),await i(a.onValueChange).toHaveBeenCalledTimes(1),o.getByRole("button",{name:"Избранное"}).focus(),await s.tab(),await i(o.getByRole("button",{name:"Профиль"})).toHaveFocus(),await s.keyboard("{Enter}"),await c(()=>i(o.getByRole("button",{name:"Профиль"})).toHaveAttribute("aria-current","page")),r.focus(),await s.keyboard(" "),await c(()=>i(r).toHaveAttribute("aria-current","page")),r.blur()}},f={name:"Все состояния",parameters:{controls:{disable:!0}},render:()=>e.jsxs(qe,{children:[j.map(t=>e.jsxs("div",{style:{...pe,gap:8},children:[e.jsxs(R,{children:["Active = ",t.label]}),e.jsx(H,{homeIndicator:!0,children:e.jsx(h,{value:t.value,onValueChange:D(),label:`Разделы, ${t.label}`,children:C()})})]},t.value)),e.jsx(R,{children:"Home indicator = false: безопасной зоны нет (Android, браузер)"}),e.jsx(H,{children:e.jsx(h,{value:"home",onValueChange:D(),label:"Разделы, без безопасной зоны",children:C()})}),e.jsx(R,{children:"Нажатие: иконка и подпись сжимаются до 0.94 (в Figma состояния нет)"}),e.jsx(H,{children:e.jsx(h,{value:"home",onValueChange:D(),label:"Разделы, нажатие",children:C("favourites")})}),e.jsx(R,{children:"Tab bar item: Selected? = False | True"}),e.jsxs("div",{style:{display:"flex",gap:16,padding:"0 16px"},children:[e.jsx("div",{style:{display:"flex",width:98,background:"var(--color-bg-surface)"},children:e.jsx(A,{value:"home",icon:e.jsx(L,{}),children:"Главная"})}),e.jsx("div",{style:{display:"flex",width:98,background:"var(--color-bg-surface)"},children:e.jsx(A,{value:"home",icon:e.jsx(L,{}),selected:!0,children:"Главная"})})]})]})},B={name:"Вкладки-ссылки",parameters:{controls:{disable:!0}},render:t=>{const[a,o]=l.useState("home");return e.jsx("div",{style:{display:"flex",alignItems:"flex-end",minHeight:240},children:e.jsx(H,{homeIndicator:!0,children:e.jsx(h,{value:a,onValueChange:n=>{var r;o(n),(r=t.onValueChange)==null||r.call(t,n)},label:"Разделы, ссылки",children:e.jsx(e.Fragment,{children:j.map(n=>e.jsx(A,{value:n.value,href:`#${n.value}`,icon:n.icon,onClick:r=>r.preventDefault(),children:n.label},n.value))})})})})},play:async({canvasElement:t,args:a})=>{const o=x(t).getByRole("navigation",{name:"Разделы, ссылки"}),n=x(o).getAllByRole("listitem");await i(n).toHaveLength(4);const r=n.map(m=>m.getBoundingClientRect().width);await i(Math.max(...r)-Math.min(...r)).toBeLessThan(.5);const u=x(o).getAllByRole("link");await i(u).toHaveLength(4),await i(u[1]).toHaveAttribute("href","#orders"),await i(u[0]).toHaveAttribute("aria-current","page");const p=window.location.hash;await s.click(u[1]),await c(()=>i(u[1]).toHaveAttribute("aria-current","page")),await i(a.onValueChange).toHaveBeenLastCalledWith("orders"),u[2].focus(),await s.keyboard("{Enter}"),await c(()=>i(u[2]).toHaveAttribute("aria-current","page")),await i(a.onValueChange).toHaveBeenLastCalledWith("favourites"),u[3].focus(),await s.keyboard(" "),await i(u[3]).not.toHaveAttribute("aria-current"),await i(a.onValueChange).toHaveBeenCalledTimes(2),await i(window.location.hash).toBe(p),await s.click(u[0]),await c(()=>i(u[0]).toHaveAttribute("aria-current","page")),u[0].blur()}},Ge=`url("data:image/svg+xml;utf8,<svg viewBox='0 0 393 699' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect width='100%' height='100%' fill='url(%23g)'/><defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(66.6 35.35 -19.875 37.445 102.5 55.5)'><stop stop-color='rgb(46,145,251)' offset='0'/><stop stop-color='rgb(69,130,249)' offset='0.25'/><stop stop-color='rgb(91,115,247)' offset='0.5'/><stop stop-color='rgb(137,84,243)' offset='1'/></radialGradient></defs></svg>") 0 0 / 393px 699px no-repeat`,T={statusBar:44,toolbarTop:44,productsTop:110,sheetTop:210},We=t=>t.badges.map(a=>e.jsx(_e,{type:a},a)),Ue=({node:t,badges:a,...o})=>o,Ye=Te.map((t,a)=>a<2?{...t,badges:[...t.badges,"resort"]}:t),Ke=[O[0],O[0]],z=({children:t})=>e.jsx("div",{style:{display:"flex",alignItems:"center",height:48},children:t}),he=63+y.homeIndicator,E=4,$=9,Xe=t=>{t&&(t.style.scrollPaddingBottom=`calc(${he}px + var(--spacing-sm))`)},w={name:"Кейсы · ЖД — нижняя навигация",parameters:{controls:{disable:!0},design:{type:"figma",url:$e("704-76910")}},globals:{viewport:{value:"mbank393",isRotated:!1}},render:()=>{const[t,a]=l.useState("home"),[o,n]=l.useState("train");return e.jsx(xe,{ref:Xe,overlay:e.jsxs("div",{style:{position:"absolute",left:0,right:0,bottom:0,"--tab-bar-safe-bottom":`${y.homeIndicator}px`},children:[e.jsx(h,{value:t,onValueChange:a,children:C()}),e.jsx(de,{})]}),children:e.jsxs("div",{"data-zhd-screen":"",style:{position:"relative",background:Ge},children:[e.jsxs("div",{style:{position:"relative",height:T.sheetTop},children:[e.jsx("div",{style:{height:T.statusBar,color:"var(--nav-text-inverse-title)"},children:e.jsx(fe,{})}),e.jsx("div",{"aria-hidden":"true",style:{position:"absolute",top:T.toolbarTop+12,left:16,lineHeight:0,color:"var(--control-icon-inverse)"},children:e.jsx(Ce,{size:24})}),e.jsx("img",{src:be,alt:"mtravel",width:90,height:18,style:{position:"absolute",top:T.toolbarTop+16,left:"50%",marginLeft:-45}}),e.jsx("div",{style:{position:"absolute",top:T.productsTop,left:0,right:0},children:e.jsx(He,{value:o,onValueChange:n,"aria-label":"Что ищем"})})]}),e.jsxs("div",{"data-zhd-sheet":"",style:{display:"flex",flexDirection:"column",gap:24,padding:`16px 0 ${he+24}px`,borderRadius:"var(--radius-xl) var(--radius-xl) 0 0",background:"var(--color-bg-surface)"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:20,padding:"0 16px"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx(Ae,{from:{label:"Откуда"},to:{label:"Куда"}}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:8},children:[e.jsx(_,{label:"Когда",placeholder:"Когда",iconRight:e.jsx(P,{})}),e.jsx(_,{label:"Обратно",placeholder:"Обратно",iconRight:e.jsx(P,{})})]}),e.jsx(_,{label:"Пассажиры",value:"1 пассажир",iconRight:e.jsx(je,{})})]}),e.jsx(Fe,{size:52,fullWidth:!0,children:"Найти поезда"})]}),e.jsxs("div",{children:[e.jsx(z,{children:e.jsx(M,{size:18,children:"Продолжить поиск"})}),e.jsx(N,{style:{paddingBlock:E,marginBlock:-E},children:Ke.map((r,u)=>e.jsx(Re,{title:r.title,date:r.date,passengers:r.passengers,onClick:()=>{}},u))})]}),e.jsxs("div",{children:[e.jsx(z,{children:e.jsx(M,{size:20,children:"Ближайшие рейсы"})}),e.jsx(N,{style:{paddingTop:$,paddingBottom:E,marginTop:16-$,marginBottom:-E},children:Ye.map(r=>e.jsx(we,{...Ue(r),image:ye,badges:We(r),onClick:()=>{}},`${r.node}-${r.to}`))})]})]})]})})},play:async({canvasElement:t})=>{var p;const a=x(t),o=a.getByRole("navigation",{name:"Разделы"}),n=m=>x(o).getByRole("button",{name:m});await i(n("Главная")).toHaveAttribute("aria-current","page"),await s.click(n("Избранное")),await c(()=>i(n("Избранное")).toHaveAttribute("aria-current","page")),n("Мои заказы").focus(),await s.keyboard("{Enter}"),await c(()=>i(n("Мои заказы")).toHaveAttribute("aria-current","page")),await s.click(n("Главная")),await c(()=>i(n("Главная")).toHaveAttribute("aria-current","page"));const r=t.querySelector("[data-phone-scroller]"),u=a.getByRole("button",{name:/Бишкек — Балыкчы\s*7 мая, 07:45/});u.focus(),await c(()=>i(u.getBoundingClientRect().bottom+E).toBeLessThanOrEqual(o.getBoundingClientRect().top)),u.blur(),r.scrollTo(0,0),(p=document.activeElement)==null||p.blur()}},Je=["Playground","States","Links","CaseZhdNav"];var Z,q,G;k.parameters={...k.parameters,docs:{...(Z=k.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: args => {
    const [v, setV] = useState<string | undefined>(args.value ?? args.defaultValue);
    return <div style={{
      display: 'flex',
      alignItems: 'flex-end',
      minHeight: 240
    }}>
        <Bottom homeIndicator>
          <TabBar {...args} value={args.value ?? v} onValueChange={next => {
          setV(next);
          args.onValueChange?.(next);
        }} />
        </Bottom>
      </div>;
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    const nav = c.getByRole('navigation', {
      name: 'Разделы'
    });
    await expect(within(nav).getAllByRole('listitem')).toHaveLength(4);
    const home = c.getByRole('button', {
      name: 'Главная'
    });
    const orders = c.getByRole('button', {
      name: 'Мои заказы'
    });
    await expect(home).toHaveAttribute('aria-current', 'page');
    await userEvent.click(orders);
    await waitFor(() => expect(orders).toHaveAttribute('aria-current', 'page'));
    await expect(home).not.toHaveAttribute('aria-current');
    await expect(args.onValueChange).toHaveBeenLastCalledWith('orders');
    // a tap on the current tab does not report a change
    await userEvent.click(orders);
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    // keyboard: Tab to «Профиль», Enter opens it, Space opens «Главная» (button tabs take both keys)
    c.getByRole('button', {
      name: 'Избранное'
    }).focus();
    await userEvent.tab();
    await expect(c.getByRole('button', {
      name: 'Профиль'
    })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(c.getByRole('button', {
      name: 'Профиль'
    })).toHaveAttribute('aria-current', 'page'));
    home.focus();
    await userEvent.keyboard(' ');
    await waitFor(() => expect(home).toHaveAttribute('aria-current', 'page'));
    home.blur();
  }
}`,...(G=(q=k.parameters)==null?void 0:q.docs)==null?void 0:G.source}}};var W,U,Y,K,X;f.parameters={...f.parameters,docs:{...(W=f.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: 'Все состояния',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Stack>
      {TABS.map(t => <div key={t.value} style={{
      ...column,
      gap: 8
    }}>
          <Label>Active = {t.label}</Label>
          <Bottom homeIndicator>
            <TabBar value={t.value} onValueChange={fn()} label={\`Разделы, \${t.label}\`}>
              {items()}
            </TabBar>
          </Bottom>
        </div>)}
      <Label>Home indicator = false: безопасной зоны нет (Android, браузер)</Label>
      <Bottom>
        <TabBar value="home" onValueChange={fn()} label="Разделы, без безопасной зоны">
          {items()}
        </TabBar>
      </Bottom>
      <Label>Нажатие: иконка и подпись сжимаются до 0.94 (в Figma состояния нет)</Label>
      <Bottom>
        <TabBar value="home" onValueChange={fn()} label="Разделы, нажатие">
          {items('favourites')}
        </TabBar>
      </Bottom>
      <Label>Tab bar item: Selected? = False | True</Label>
      <div style={{
      display: 'flex',
      gap: 16,
      padding: '0 16px'
    }}>
        <div style={{
        display: 'flex',
        width: 98,
        background: 'var(--color-bg-surface)'
      }}>
          <TabBarItem value="home" icon={<FlightIcon />}>
            Главная
          </TabBarItem>
        </div>
        <div style={{
        display: 'flex',
        width: 98,
        background: 'var(--color-bg-surface)'
      }}>
          <TabBarItem value="home" icon={<FlightIcon />} selected>
            Главная
          </TabBarItem>
        </div>
      </div>
    </Stack>
}`,...(Y=(U=f.parameters)==null?void 0:U.docs)==null?void 0:Y.source},description:{story:"The Figma sets: «Tab bar» Active × Home indicator and «Tab bar item» Selected? = False | True, plus the press.",...(X=(K=f.parameters)==null?void 0:K.docs)==null?void 0:X.description}}};var J,Q,ee,te,ae;B.parameters={...B.parameters,docs:{...(J=B.parameters)==null?void 0:J.docs,source:{originalSource:`{
  name: 'Вкладки-ссылки',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: args => {
    const [tab, setTab] = useState('home');
    return <div style={{
      display: 'flex',
      alignItems: 'flex-end',
      minHeight: 240
    }}>
        <Bottom homeIndicator>
          <TabBar value={tab} onValueChange={next => {
          setTab(next);
          args.onValueChange?.(next);
        }} label="Разделы, ссылки">
            <>
              {TABS.map(t => <TabBarItem key={t.value} value={t.value} href={\`#\${t.value}\`} icon={t.icon} onClick={e => e.preventDefault()}>
                  {t.label}
                </TabBarItem>)}
            </>
          </TabBar>
        </Bottom>
      </div>;
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const nav = within(canvasElement).getByRole('navigation', {
      name: 'Разделы, ссылки'
    });
    const cells = within(nav).getAllByRole('listitem');
    await expect(cells).toHaveLength(4);
    const widths = cells.map(li => li.getBoundingClientRect().width);
    await expect(Math.max(...widths) - Math.min(...widths)).toBeLessThan(0.5);
    const links = within(nav).getAllByRole('link');
    await expect(links).toHaveLength(4);
    await expect(links[1]).toHaveAttribute('href', '#orders');
    await expect(links[0]).toHaveAttribute('aria-current', 'page');
    const hash = window.location.hash;
    await userEvent.click(links[1]);
    await waitFor(() => expect(links[1]).toHaveAttribute('aria-current', 'page'));
    await expect(args.onValueChange).toHaveBeenLastCalledWith('orders');
    links[2].focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(links[2]).toHaveAttribute('aria-current', 'page'));
    await expect(args.onValueChange).toHaveBeenLastCalledWith('favourites');
    // Space does not open a link: «Профиль» stays not current
    links[3].focus();
    await userEvent.keyboard(' ');
    await expect(links[3]).not.toHaveAttribute('aria-current');
    await expect(args.onValueChange).toHaveBeenCalledTimes(2);
    // the router's preventDefault kept the page where it was
    await expect(window.location.hash).toBe(hash);
    await userEvent.click(links[0]);
    await waitFor(() => expect(links[0]).toHaveAttribute('aria-current', 'page'));
    links[0].blur();
  }
}`,...(ee=(Q=B.parameters)==null?void 0:Q.docs)==null?void 0:ee.source},description:{story:"Tabs as links (`href`), the way an app with a router renders them: `onClick` calls `preventDefault` and the router opens\nthe screen; the bar still marks the tab current. Enter opens a link tab, Space does not (a native link scrolls the page\non Space). The items come in a Fragment, as conditional rendering often gives them: the bar still makes four equal\nlist items.",...(ae=(te=B.parameters)==null?void 0:te.docs)==null?void 0:ae.description}}};var ne,oe,re,ue,ie;w.parameters={...w.parameters,docs:{...(ne=w.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: 'Кейсы · ЖД — нижняя навигация',
  parameters: {
    controls: {
      disable: true
    },
    design: {
      type: 'figma',
      url: ZHD('704-76910')
    }
  },
  globals: {
    viewport: {
      value: 'mbank393',
      isRotated: false
    }
  },
  render: () => {
    const [tab, setTab] = useState<string>('home');
    const [product, setProduct] = useState<string>('train');
    return <Phone ref={keepFocusAboveBar} overlay={<div style={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      ['--tab-bar-safe-bottom' as string]: \`\${PHONE.homeIndicator}px\`
    }}>
            <TabBar value={tab} onValueChange={setTab}>
              {items()}
            </TabBar>
            <DeviceHomeIndicator />
          </div>}>
        <div data-zhd-screen="" style={{
        position: 'relative',
        background: ZHD_HEADER_BG
      }}>
          <div style={{
          position: 'relative',
          height: ZHD_SCREEN.sheetTop
        }}>
            <div style={{
            height: ZHD_SCREEN.statusBar,
            color: 'var(--nav-text-inverse-title)'
          }}>
              <StatusBarMock />
            </div>
            <div aria-hidden="true" style={{
            position: 'absolute',
            top: ZHD_SCREEN.toolbarTop + 12,
            left: 16,
            lineHeight: 0,
            color: 'var(--control-icon-inverse)'
          }}>
              <CloseIcon size={24} />
            </div>
            <img src={homeLogo} alt="mtravel" width={90} height={18} style={{
            position: 'absolute',
            top: ZHD_SCREEN.toolbarTop + 16,
            left: '50%',
            marginLeft: -45
          }} />
            <div style={{
            position: 'absolute',
            top: ZHD_SCREEN.productsTop,
            left: 0,
            right: 0
          }}>
              <ProductTabs value={product} onValueChange={setProduct} aria-label="Что ищем" />
            </div>
          </div>
          <div data-zhd-sheet="" style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          padding: \`16px 0 \${BAR + 24}px\`,
          borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
          background: 'var(--color-bg-surface)'
        }}>
            <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            padding: '0 16px'
          }}>
              <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12
            }}>
                <FieldWhere from={{
                label: 'Откуда'
              }} to={{
                label: 'Куда'
              }} />
                <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: 8
              }}>
                  <Select label="Когда" placeholder="Когда" iconRight={<CalendarIcon />} />
                  <Select label="Обратно" placeholder="Обратно" iconRight={<CalendarIcon />} />
                </div>
                <Select label="Пассажиры" value="1 пассажир" iconRight={<UsersIcon />} />
              </div>
              <Button size={52} fullWidth>
                Найти поезда
              </Button>
            </div>
            <div>
              <TitleRow>
                <SectionTitle size={18}>Продолжить поиск</SectionTitle>
              </TitleRow>
              {/* Figma: History_card 180 × 104 at x 16 and 204, right under the title, in a row 400 wide that scrolls sideways;
                  4 px above and below for the focus ring, taken back by the margins so the cards stay at the Figma y */}
              <Row style={{
              paddingBlock: RING,
              marginBlock: -RING
            }}>
                {ZHD_HISTORY.map((h, i) => <HistoryCard key={i} title={h.title} date={h.date} passengers={h.passengers} onClick={() => {}} />)}
              </Row>
            </div>
            <div>
              <TitleRow>
                <SectionTitle size={20}>Ближайшие рейсы</SectionTitle>
              </TitleRow>
              {/* Figma: the cards 16 under the title (803 = 739 + 48 + 16). The row scrolls sideways, so it keeps room for the
                  badges lifted 9 px over the card tops and for the focus ring under the cards; the margins take it back. */}
              <Row style={{
              paddingTop: BADGE_LIFT,
              paddingBottom: RING,
              marginTop: 16 - BADGE_LIFT,
              marginBottom: -RING
            }}>
                {ZHD_ROUTES.map(r => <DepartureCard key={\`\${r.node}-\${r.to}\`} {...strip(r)} image={ROUTE_PHOTO} badges={badgesOf(r)} onClick={() => {}} />)}
              </Row>
            </div>
          </div>
        </div>
      </Phone>;
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const nav = c.getByRole('navigation', {
      name: 'Разделы'
    });
    const tab = (name: string) => within(nav).getByRole('button', {
      name
    });
    await expect(tab('Главная')).toHaveAttribute('aria-current', 'page');
    await userEvent.click(tab('Избранное'));
    await waitFor(() => expect(tab('Избранное')).toHaveAttribute('aria-current', 'page'));
    tab('Мои заказы').focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(tab('Мои заказы')).toHaveAttribute('aria-current', 'page'));
    await userEvent.click(tab('Главная'));
    await waitFor(() => expect(tab('Главная')).toHaveAttribute('aria-current', 'page'));
    // focus on the first «Ближайшие рейсы» card: scroll-padding-bottom stops it above the bar, with its focus ring
    const scroller = canvasElement.querySelector<HTMLElement>('[data-phone-scroller]')!;
    const card = c.getByRole('button', {
      name: /Бишкек — Балыкчы\\s*7 мая, 07:45/
    });
    card.focus();
    await waitFor(() => expect(card.getBoundingClientRect().bottom + RING).toBeLessThanOrEqual(nav.getBoundingClientRect().top));
    card.blur();
    scroller.scrollTo(0, 0);
    (document.activeElement as HTMLElement | null)?.blur();
  }
}`,...(re=(oe=w.parameters)==null?void 0:oe.docs)==null?void 0:re.source},description:{story:`ЖД «Главная», «Поиск · пустая форма» (Figma 704:76910, bar 1098:91343): the screen as in Figma — gradient header with the
products row, the search form, «Продолжить поиск» and «Ближайшие рейсы» — on a 393 × 852 phone. The bar is pinned to the
bottom and the content scrolls under it: at the first frame it covers «Ближайшие рейсы», scrolled by 252 (1104 − 852) the
phone shows the bottom of the Figma frame, cards cut by the bar. «Главная» is current; a tap or Enter opens another tab.
The scroller has scroll-padding-bottom, so a card reached with Tab stops above the bar with its whole focus ring.
Story-only gaps: the Figma calendar and users glyphs in the fields are travel-bold, the DS has the Dazzle ones; Figma
stretches the 2nd and 3rd departure cards to 224 (DepartureCard is 216), so their badges sit 4 px higher there.`,...(ie=(ue=w.parameters)==null?void 0:ue.docs)==null?void 0:ie.description}}};const Bt=Object.freeze(Object.defineProperty({__proto__:null,CaseZhdNav:w,Links:B,Playground:k,States:f,__namedExportsOrder:Je,default:Ze},Symbol.toStringTag,{value:"Module"}));export{w as C,B as L,k as P,f as S,Bt as T};
