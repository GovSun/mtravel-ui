import{j as e}from"./iframe-YIJmw91d.js";import{u as d,M as o,C as t,a as c}from"./blocks-C3vuk6uI.js";import{T as a,P as i,S as l,L as h,C as x}from"./TabBar.stories-BZIPoB5G.js";import{M as j,U as m}from"./DocTables-Ca34jma5.js";import{a as p}from"./Status-s_sBFZJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./home-logo-BGX8YWAO.js";import"./Caption-C2s5GTuV.js";import"./figma-BZstJmpc.js";import"./Phone-Bzvtlp3G.js";import"./DepartureCard-D_fxKztC.js";import"./BadgeRow-CXeNUTwo.js";import"./cx-2dOUpm6k.js";import"./Pressable-ClRyiCul.js";import"./usePress-D7v9pq5_.js";import"./Skeleton-F3twSQ-y.js";import"./mergeRefs-QEmuf3n-.js";import"./motion-C-Q-avtg.js";import"./PromoBadge-XevW5OkN.js";import"./Svg-D60_yklm.js";import"./zhd-home-BMA2nJ7p.js";import"./date-DV2FWRgl.js";import"./useControllableState-C5VqL1f7.js";import"./general-C65238YB.js";import"./paths-BjPgyxdS.js";import"./ProductTabs-CEGlPuYh.js";import"./Tabs-BF3_b9ii.js";import"./product-C1tdmprq.js";import"./FieldWhere-B2RPU54D.js";import"./Select-Y-iAjW6a.js";import"./SlotIcon-DMksY9_j.js";import"./LeadingIcon-BVumwjVs.js";import"./arrows-DXedNShu.js";import"./Divider-BxLpl8ri.js";import"./time-GGLynzOF.js";import"./people-C7XPdD_A.js";import"./Button-Bl1F7_F8.js";import"./Spinner-CaPGPlnp.js";import"./SectionTitle-BDyHwyxS.js";import"./PillButton-BdlBb2xv.js";import"./HistoryCard-Dypedy_7.js";import"./nav-DpSxgle9.js";import"./tokens-DZspXd9J.js";const b=`/*
 * TabBar, DS «Tab bar» 1863:909 + «Tab bar item» 1863:816 (page Nav), as used on every ЖД screen (1098:91343):
 * bar fill nav/bg/default, 1 px top line border/border/default (Figma: INSIDE stroke counted in the layout, so the tabs
 * start 1 px lower), row padding 8 top and sides (the ЖД instances override the DS main's 0 at the sides), equal tabs
 * 94.25 × 54 at 393. Tab: padding 8 top, 4 sides and bottom, gap 4, icon 24, label IM-12 S. Colours per state:
 * control/icon|text/tertiary, current tab control/icon|text/accent. The iOS home indicator (34) is not drawn: the safe
 * area is padding. The private --_* variables only route tokens per state.
 */
.root {
  --_layer: 10; /* no token: the DS has no z-index scale; the layer of FloatingContainer, the other bottom bar */

  /* above the scrolling content: card badges (BadgeRow, z-index 1) and pressed cards pass under the bar, not over it */
  position: relative;
  z-index: var(--_layer);
  display: block;
  box-sizing: border-box;
  width: 100%;
  border-top: 1px solid var(--color-border-default);
  padding-bottom: var(--tab-bar-safe-bottom, env(safe-area-inset-bottom, 0px));
  background: var(--nav-bg-default);
}

.list {
  display: flex;
  margin: 0;
  padding: var(--spacing-sm) var(--spacing-sm) 0;
  list-style: none;
}

.cell {
  display: flex;
  flex: 1 1 0;
  min-width: 0;
}

/* ---------- tab ---------- */
.item {
  --_fg: var(--control-text-tertiary);
  --_icon: var(--control-icon-tertiary);
  /* on the item, not the bar: a TabBarItem on its own (outside TabBar) presses with the same motion */
  --_press-in: calc(var(--tab-bar-motion-press-in-duration) * var(--motion-scale));
  --_press-out: calc(var(--tab-bar-motion-press-out-duration) * var(--motion-scale));

  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1 1 auto;
  min-width: 0;
  box-sizing: border-box;
  margin: 0;
  padding: var(--spacing-sm) var(--spacing-xs) var(--spacing-xs);
  border: 0;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--_fg);
  font: var(--font-im-12-s);
  letter-spacing: var(--tracking-im-12-s);
  text-decoration: none;
  cursor: pointer;
  outline: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  user-select: none;
  -webkit-user-select: none;
}

/*
 * Hit area inside the bar: the whole share of the row (94.25 × 54 at 393), plus the row's 8 px padding above it and, for
 * the first and last tab, the 8 px at the screen edge — a tap anywhere on the bar above the safe area lands on a tab.
 * A TabBarItem on its own has no row padding around it, so it takes taps only on its own box.
 */
.cell .item::before {
  content: '';
  position: absolute;
  inset: calc(-1 * var(--spacing-sm)) 0 0;
}
.cell:first-child .item::before {
  left: calc(-1 * var(--spacing-sm));
}
.cell:last-child .item::before {
  right: calc(-1 * var(--spacing-sm));
}

/* Selected?=True. The colour changes at once: the screen changes at the same moment, a fade would lag behind it. */
.item[data-selected] {
  --_fg: var(--control-text-accent);
  --_icon: var(--control-icon-accent);
}

.item:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: -2px;
}

/* icon + label move together under the finger; the tab itself (hit area, focus ring) stays put */
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xs);
  /* the label may use the 4 px side padding before it truncates (Figma: the label hugs and is never cut) */
  max-width: calc(100% + 2 * var(--spacing-xs));
  margin-inline: calc(-1 * var(--spacing-xs));
  transition:
    transform var(--_press-out) var(--tab-bar-motion-press-easing),
    opacity var(--_press-out) var(--tab-bar-motion-press-easing);
}

.item[data-pressed] .content,
.item:focus-visible:active .content {
  transform: scale(var(--tab-bar-motion-press-scale));
  transition-duration: var(--_press-in);
}

.icon {
  display: flex;
  flex: none;
  width: 24px;
  height: 24px;
  color: var(--_icon);
}
.icon > svg {
  display: block;
  width: 100%;
  height: 100%;
}

.label {
  display: block;
  max-width: 100%;
  overflow: hidden;
  line-height: round(1.15em, 1px); /* whole pixels like Figma (13.8 → 14); the font token's unitless value is the fallback */
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* reduced motion: no squeeze; the icon and the label fade a little instead */
:global(:root[data-motion='reduce']) .item[data-pressed] .content,
:global(:root[data-motion='reduce']) .item:focus-visible:active .content {
  transform: none;
  opacity: var(--tab-bar-motion-press-reduced-opacity);
}
@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .item[data-pressed] .content,
  :global(:root:not([data-motion='normal'])) .item:focus-visible:active .content {
    transform: none;
    opacity: var(--tab-bar-motion-press-reduced-opacity);
  }
}

/* Windows high contrast: the accent colour is replaced, so the current tab keeps a system highlight */
@media (forced-colors: active) {
  .item[data-selected] {
    --_fg: Highlight;
    --_icon: Highlight;
  }
}
`;function s(r){const n={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d(),...r.components};return e.jsxs(e.Fragment,{children:[e.jsx(o,{of:a}),`
`,e.jsx(n.h1,{id:"tabbar",children:"TabBar"}),`
`,e.jsx(p,{value:"new",since:"30 ноя 2026",children:"Нижняя навигация приложения: четыре вкладки — «Главная», «Мои заказы», «Избранное» и «Профиль». Не в проде: пока она есть только в макетах ЖД, внизу каждого экрана «Главной»."}),`
`,e.jsxs(n.p,{children:["Нижняя навигация. Figma: ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=1863-909",rel:"nofollow",children:"Tab bar 1863:909"})," (Active × Home indicator) и ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=1863-816",rel:"nofollow",children:"Tab bar item 1863:816"})," (Selected?), страница Nav. Белая панель с линией 1 px сверху и равными вкладками. У каждой вкладки иконка travel-bold 24 и подпись IM-12 S. Текущая вкладка синяя, остальные серые."]}),`
`,e.jsx(t,{of:i}),`
`,e.jsx(c,{of:i}),`
`,e.jsx(n.h2,{id:"использование",children:"Использование"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { TabBar, TabBarItem, FlightIcon, TripsIcon, HeartsIcon, AccountIcon } from '@mtravel/ui';

<TabBar value={section} onValueChange={setSection}>
  <TabBarItem value="home" icon={<FlightIcon />}>Главная</TabBarItem>
  <TabBarItem value="orders" icon={<TripsIcon />}>Мои заказы</TabBarItem>
  <TabBarItem value="favourites" icon={<HeartsIcon />}>Избранное</TabBarItem>
  <TabBarItem value="profile" icon={<AccountIcon />}>Профиль</TabBarItem>
</TabBar>

// вкладка-ссылка для роутера: экран открывает роутер, панель всё равно отмечает вкладку текущей
<TabBarItem value="orders" href="/orders" icon={<TripsIcon />} onClick={(e) => { e.preventDefault(); navigate('/orders'); }}>
  Мои заказы
</TabBarItem>

// повторное нажатие на текущую вкладку: onClick у TabBarItem (например, прокрутить экран наверх)
`})}),`
`,e.jsxs(n.p,{children:["Вкладки можно передать массивом или внутри фрагмента (",e.jsx(n.code,{children:"<>…</>"}),", как при условном выводе): панель раскрывает фрагменты, и каждая вкладка остаётся отдельным пунктом списка равной ширины."]}),`
`,e.jsxs(n.p,{children:["Где стоит панель, решает экран. Обычно её закрепляют внизу (",e.jsx(n.code,{children:"position: fixed"})," или ",e.jsx(n.code,{children:"sticky; bottom: 0"}),"), а у прокручиваемого контента снизу оставляют отступ на её высоту. Панель всегда над контентом: у неё ",e.jsx(n.code,{children:"position: relative"})," и ",e.jsx(n.code,{children:"z-index: 10"}),", как у FloatingContainer. Бейджи карточек (z-index 1) и нажатые карточки уходят под неё."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Фокус не уходит под панель."})," Когда фокус переходит к элементу внизу экрана, браузер докручивает его до нижнего края прокрутки, а там стоит панель. Поэтому у контейнера, который прокручивает экран, задайте ",e.jsx(n.code,{children:"scroll-padding-bottom"}),": высоту панели и ещё 8 px на рамку фокуса. Высота панели — 63 px (линия 1, отступ 8, вкладки 54) плюс безопасная зона. Тогда карточка, до которой дошли клавишей Tab, останавливается над панелью целиком, вместе с рамкой."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`/* контейнер прокрутки экрана; если прокручивается вся страница — html */
.screen {
  scroll-padding-bottom: calc(63px + var(--spacing-sm) + env(safe-area-inset-bottom, 0px));
}
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Безопасная зона."})," Полоску iOS (Home indicator, 34 px в Figma) рисует само устройство, поэтому панель её не рисует. Под вкладками панель оставляет отступ ",e.jsx(n.code,{children:"env(safe-area-inset-bottom)"}),": на iPhone с Face ID это 34 px, на Android и в браузере обычно 0. В WebView отступ приходит, только если у страницы есть ",e.jsx(n.code,{children:'<meta name="viewport" content="…, viewport-fit=cover">'}),". Если хост передаёт отступ сам, задайте ",e.jsx(n.code,{children:"--tab-bar-safe-bottom"})," на панели или выше по дереву. В историях так нарисован телефон: 34 px и макет полоски."]}),`
`,e.jsx(n.h2,{id:"состояния",children:"Состояния"}),`
`,e.jsx(t,{of:l}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Figma"}),e.jsx(n.th,{children:"В коде"}),e.jsx(n.th,{children:"Что видно"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Tab bar · Active = Главная, Мои заказы, Избранное, Профиль"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"value"})," у ",e.jsx(n.code,{children:"TabBar"})]}),e.jsxs(n.td,{children:["текущая вкладка: иконка ",e.jsx(n.code,{children:"control/icon/accent"}),", подпись ",e.jsx(n.code,{children:"control/text/accent"}),", ",e.jsx(n.code,{children:'aria-current="page"'})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Tab bar item · Selected? = False"}),e.jsx(n.td,{children:"вкладка не текущая"}),e.jsxs(n.td,{children:["иконка ",e.jsx(n.code,{children:"control/icon/tertiary"}),", подпись ",e.jsx(n.code,{children:"control/text/tertiary"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Tab bar item · Selected? = True"}),e.jsxs(n.td,{children:["текущая; отдельная вкладка: ",e.jsx(n.code,{children:"selected"})]}),e.jsx(n.td,{children:"синие иконка и подпись"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Tab bar · Home indicator = true"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"env(safe-area-inset-bottom)"})," = 34"]}),e.jsx(n.td,{children:"высота 1 + 62 + 34 = 97, как у 1098:91343"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Tab bar · Home indicator = false"}),e.jsx(n.td,{children:"безопасной зоны нет"}),e.jsx(n.td,{children:"высота 63"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"нет"}),e.jsx(n.td,{children:"нажатие"}),e.jsx(n.td,{children:"иконка и подпись сжимаются до 0.94"})]})]})]}),`
`,e.jsx(n.h3,{id:"вкладки-ссылки",children:"Вкладки-ссылки"}),`
`,e.jsxs(n.p,{children:["С ",e.jsx(n.code,{children:"href"})," вкладка — ссылка ",e.jsx(n.code,{children:"<a>"}),". Для роутера ",e.jsx(n.code,{children:"onClick"})," вызывает ",e.jsx(n.code,{children:"preventDefault"}),", а экран открывает роутер. Ссылка открывается нажатием или Enter. Пробел ссылку не открывает: так ведёт себя любая ссылка в браузере."]}),`
`,e.jsx(t,{of:h}),`
`,e.jsxs(n.p,{children:[e.jsx(n.strong,{children:"Размеры при ширине 393"})," (сверено с ЖД 1098:91343): линия 1, отступ ряда 8 сверху и по бокам (",e.jsx(n.code,{children:"spacing/sm"}),"). Каждая вкладка 94.25 × 54: отступы 8 сверху и 4 по бокам и снизу (",e.jsx(n.code,{children:"spacing/sm"}),", ",e.jsx(n.code,{children:"spacing/xs"}),"), иконка 24, зазор 4, подпись 14 (IM-12 S, 12 / 115 %). Вкладки делят ряд поровну: при 320 каждая 76 × 54. Подпись в одну строку. Если она шире вкладки, сначала занимает боковые отступы 4, а ещё длиннее обрезается многоточием."]}),`
`,e.jsx(n.h2,{id:"анимация",children:"Анимация"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Нажатие:"})," иконка и подпись сжимаются до 0.94 с первого касания за 100 мс и возвращаются за 240 мс. Сама вкладка, её зона нажатия и рамка фокуса стоят на месте. Ввод через ",e.jsx(n.code,{children:"usePress"}),": если палец ушёл с вкладки или начал прокрутку, нажатие отменяется."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Смена вкладки:"})," цвет меняется сразу, без анимации. Экран меняется в тот же момент, а плавная смена цвета отставала бы от него. К тому же панелью пользуются постоянно."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Reduced motion:"})," иконка и подпись не сжимаются, а бледнеют до 0.6."]}),`
`]}),`
`,e.jsx(j,{prefix:"--tab-bar-"}),`
`,e.jsx(n.h2,{id:"кейсы",children:"Кейсы"}),`
`,e.jsx(n.p,{children:"Где в дизайне: файл «ЖД Поезда», страница «Главная». Там 16 экземпляров, все с Active = Главная и боковыми отступами 8, например 1098:91343 на «Поиск · пустая форма». В «Выходных» панели нет."}),`
`,e.jsxs(n.p,{children:["Кейс повторяет экран ",e.jsx(n.a,{href:"https://www.figma.com/design/YN4XIpoMGk09u9ylBtDL3o/?node-id=704-76910",rel:"nofollow",children:"«Поиск · пустая форма» 704:76910"}),": шапка с продуктами, форма поиска, «Продолжить поиск» и «Ближайшие рейсы» на телефоне 393 × 852. Панель закреплена внизу, контент прокручивается под ней: на первом кадре она закрывает «Ближайшие рейсы», а если прокрутить на 252, видна нижняя часть кадра Figma, где панель срезает карточки. У прокрутки телефона задан ",e.jsx(n.code,{children:"scroll-padding-bottom"}),", поэтому карточка, до которой дошли клавишей Tab, встаёт над панелью."]}),`
`,e.jsx(n.p,{children:"Чем кейс отличается от макета:"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:"В Figma вторая и третья карточки «Ближайших рейсов» растянуты до 224 px, а DepartureCard в DS — 216. Поэтому в кейсе все четыре карточки начинаются на y 803, как первая в Figma, и их бейджи на 4 px ниже, чем у растянутых карточек. Текст внутри карточек стоит там же, где в Figma."}),`
`,e.jsx(n.li,{children:"Иконки календаря и пассажиров в полях в Figma из набора travel-bold, а в DS есть только Dazzle."}),`
`]}),`
`,e.jsx(t,{of:x}),`
`,e.jsx(n.h2,{id:"props",children:"Props"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Prop"}),e.jsx(n.th,{children:"Что делает"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"TabBar"})," · ",e.jsx(n.code,{children:"value"}),", ",e.jsx(n.code,{children:"defaultValue"})]}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"value"})," текущей вкладки (Figma Active)"]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"TabBar"})," · ",e.jsx(n.code,{children:"onValueChange"})]}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"value"})," вкладки, которую выбрали нажатием или с клавиатуры: Enter, а у вкладки-кнопки ещё и пробел. При нажатии на текущую вкладку не вызывается"]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"TabBar"})," · ",e.jsx(n.code,{children:"label"})]}),e.jsx(n.td,{children:"имя области навигации для скринридера, по умолчанию «Разделы»"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"TabBarItem"})," · ",e.jsx(n.code,{children:"value"})]}),e.jsx(n.td,{children:"имя вкладки"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"TabBarItem"})," · ",e.jsx(n.code,{children:"icon"})]}),e.jsxs(n.td,{children:["иконка 24: ",e.jsx(n.code,{children:"FlightIcon"}),", ",e.jsx(n.code,{children:"TripsIcon"}),", ",e.jsx(n.code,{children:"HeartsIcon"}),", ",e.jsx(n.code,{children:"AccountIcon"})," (Foundations / Иконки, «Навигация»). ",e.jsx(n.code,{children:"FlightIcon"})," — тот же глиф, что ",e.jsx(n.code,{children:"ProductIcon"})," v2 «Авиа», ",e.jsx(n.code,{children:"AccountIcon"})," — тот же, что ",e.jsx(n.code,{children:"TravelUserIcon"})]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"TabBarItem"})," · ",e.jsx(n.code,{children:"children"})]}),e.jsx(n.td,{children:"подпись"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"TabBarItem"})," · ",e.jsx(n.code,{children:"href"}),", ",e.jsx(n.code,{children:"target"}),", ",e.jsx(n.code,{children:"rel"})]}),e.jsxs(n.td,{children:["вкладка-ссылка ",e.jsx(n.code,{children:"<a>"}),"; без ",e.jsx(n.code,{children:"href"})," это кнопка. Для роутера — ",e.jsx(n.code,{children:"preventDefault"})," в ",e.jsx(n.code,{children:"onClick"})]})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"TabBarItem"})," · ",e.jsx(n.code,{children:"onClick"})]}),e.jsx(n.td,{children:"срабатывает перед выбором, в том числе на текущей вкладке"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"TabBarItem"})," · ",e.jsx(n.code,{children:"selected"})]}),e.jsxs(n.td,{children:["Selected? = True для вкладки вне ",e.jsx(n.code,{children:"TabBar"}),"; внутри ",e.jsx(n.code,{children:"TabBar"})," текущую вкладку задаёт ",e.jsx(n.code,{children:"value"})]})]})]})]}),`
`,e.jsx(n.h2,{id:"доступность",children:"Доступность"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:["Панель — область ",e.jsx(n.code,{children:"<nav>"})," с именем ",e.jsx(n.code,{children:"label"})," и списком из четырёх пунктов. Скринридер называет область навигации и число вкладок."]}),`
`,e.jsxs(n.li,{children:["Вкладки — ссылки (",e.jsx(n.code,{children:"href"}),") или кнопки. У текущей вкладки ",e.jsx(n.code,{children:'aria-current="page"'}),"."]}),`
`,e.jsxs(n.li,{children:["Это не ",e.jsx(n.code,{children:"tablist"}),". Вкладки открывают другие экраны, а не переключают панели на этом. Поэтому Tab переходит по вкладкам, стрелок нет."]}),`
`,e.jsx(n.li,{children:"Вкладку-кнопку открывают Enter и пробел. Вкладку-ссылку открывает Enter, пробел у ссылки прокручивает страницу, как у любой ссылки."}),`
`,e.jsxs(n.li,{children:["Зона нажатия в панели — вся доля ряда (94.25 × 54 при 393, 76 × 54 при 320) плюс 8 px отступа сверху, у крайних вкладок ещё и 8 px у края экрана. Это больше 44 × 44. У отдельной вкладки вне ",e.jsx(n.code,{children:"TabBar"})," отступов ряда нет, поэтому она принимает нажатия только в своих границах."]}),`
`,e.jsxs(n.li,{children:["Фокус: рамка 2 px ",e.jsx(n.code,{children:"border/focus"})," внутри вкладки со скруглением ",e.jsx(n.code,{children:"radius/md"}),"."]}),`
`,e.jsxs(n.li,{children:["В режиме высокой контрастности Windows текущая вкладка окрашивается системным цветом ",e.jsx(n.code,{children:"Highlight"}),"."]}),`
`]}),`
`,e.jsx(n.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Что"}),e.jsx(n.th,{children:"В Figma"}),e.jsx(n.th,{children:"В коде"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Боковые отступы ряда"}),e.jsx(n.td,{children:"в DS-наборе 0, вкладки по 98.25; во всех 16 экземплярах ЖД переопределены на 8, вкладки по 94.25 (значение без переменной)"}),e.jsxs(n.td,{children:["8 = ",e.jsx(n.code,{children:"spacing/sm"}),", как в ЖД. Вопрос: перенести 8 в сам набор DS?"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Home indicator"}),e.jsx(n.td,{children:"слой iOS_HomeIndicator 34 px внутри панели"}),e.jsxs(n.td,{children:["не рисуется, вместо него отступ ",e.jsx(n.code,{children:"env(safe-area-inset-bottom)"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Нажатие"}),e.jsx(n.td,{children:"состояния нет"}),e.jsx(n.td,{children:"иконка и подпись сжимаются до 0.94 (предложение, как у IconButton)"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Длинная подпись"}),e.jsx(n.td,{children:"подпись тянется по тексту и не обрезается"}),e.jsx(n.td,{children:"одна строка, занимает боковые отступы 4, потом обрезается многоточием"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Смена вкладки"}),e.jsx(n.td,{children:"переходов в прототипе нет"}),e.jsx(n.td,{children:"цвет меняется сразу"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Рамка фокуса"}),e.jsx(n.td,{children:"нет"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"border/focus"})," 2 px, ",e.jsx(n.code,{children:"radius/md"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Слой над контентом"}),e.jsx(n.td,{children:"нет (в макете панель просто последний слой кадра)"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"z-index: 10"})," без токена: в DS нет шкалы слоёв, значение как у FloatingContainer"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Контраст подписи"}),e.jsxs(n.td,{children:["серая подпись ",e.jsx(n.code,{children:"control/text/tertiary"})," (#85888B) на белом даёт 3.6:1, синяя ",e.jsx(n.code,{children:"control/text/accent"})," (#207DEE) — 4.0:1"]}),e.jsx(n.td,{children:"как в Figma. Для текста 12 px WCAG AA требует 4.5:1. Вопрос к дизайну: оставить или взять токены темнее?"})]})]})]}),`
`,e.jsx(m,{css:b})]})}function ce(r={}){const{wrapper:n}={...d(),...r.components};return n?e.jsx(n,{...r,children:e.jsx(s,{...r})}):s(r)}export{ce as default};
