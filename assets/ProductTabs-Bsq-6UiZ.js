import{j as e}from"./iframe-YIJmw91d.js";import{u as i,M as l,C as s,a as c}from"./blocks-C3vuk6uI.js";import{P as o,a as d,S as a,b as h,F as x,C as j,c as p}from"./ProductTabs.stories-rdyeM6Cz.js";import{M as b,U as u}from"./DocTables-Ca34jma5.js";import{a as m}from"./Status-s_sBFZJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./ProductTabs-CEGlPuYh.js";import"./cx-2dOUpm6k.js";import"./usePress-D7v9pq5_.js";import"./Tabs-BF3_b9ii.js";import"./motion-C-Q-avtg.js";import"./useControllableState-C5VqL1f7.js";import"./mergeRefs-QEmuf3n-.js";import"./Skeleton-F3twSQ-y.js";import"./product-C1tdmprq.js";import"./Svg-D60_yklm.js";import"./general-C65238YB.js";import"./paths-BjPgyxdS.js";import"./tokens-DZspXd9J.js";const g=`/*
 * ProductTab, Figma tabs_product 1005:6901 (page Controls): Type × Selected? × Icons. Tile 52, gap 8, label 12 SemiBold, tab width
 * 84 (grows to share the row). The tile colours exist as tokens although Figma paints them raw: white 10 % = bg/constant/glass-subtle,
 * white = bg/constant/white. Both icon sets use the same tile; only the glyph differs.
 */
.tab {
  --_tab-w: 84px; /* no token: Figma tabs_product width 84 */
  --_tab-w-row: 86px; /* no token: Figma 704:76961, tab width in the scrolling ЖД row */
  --_tile: 52px; /* no token: Figma Icon/Block 52; the cut-out mask in ProductTab.tsx (TILE) is drawn on the same 52 grid */
  --_label-line: 15px; /* no token: Figma 1005:6906, line height Auto of 12 px */
  --_disabled-opacity: 0.5; /* no token: Figma has no disabled product tab */
  --_press-in: calc(var(--product-tab-motion-press-in-duration) * var(--motion-scale));
  --_press-out: calc(var(--product-tab-motion-press-out-duration) * var(--motion-scale));
  --_state: calc(var(--product-tab-motion-state-duration) * var(--motion-scale));

  position: relative;
  display: flex;
  flex: 1 0 var(--_tab-w); /* Figma: 84 fixed; in a row of up to four it fills (92.25 of 4 on 393) */
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-sm);
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: var(--control-text-inverse);
  font: var(--font-im-12-s);
  /* Figma 1812:191 … 270: the label has no text style and letterSpacing 0, not the −0.25 of IM-12 S */
  letter-spacing: 0;
  cursor: pointer;
  outline: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  user-select: none;
  -webkit-user-select: none;
}
.tab:focus-visible {
  /* the tab sits on a brand header, where the blue border/focus is not seen; white as the chosen tile (no inverse focus token) */
  outline: 2px solid var(--color-bg-constant-white);
  outline-offset: 2px;
  border-radius: var(--radius-lg);
}
.tab[data-disabled] {
  cursor: default;
  opacity: var(--_disabled-opacity);
}

/*
 * The row of ProductTabs (Figma «Products row»: padding 12 from \`inset\`, no gap). Five products scroll: every tab is at least 86
 * wide, as on all ЖД home screens (Figma 704:76961, 5 × 86 on 393); fewer share the row from 84 up.
 */
.row[data-scroll] > .tab {
  flex-basis: var(--_tab-w-row);
}

/*
 * The tile: 52 × 52, two layers that swap places by opacity, nothing painted under them. Figma Selected?=True is a SUBTRACT of the
 * glyph from the white tile on a root with no fill, so the hole shows the bare header: the 10 % white belongs to the
 * Selected?=False layer only and fades out with it.
 */
.tile {
  position: relative;
  display: block;
  flex: none;
  width: var(--_tile);
  height: var(--_tile);
  border-radius: var(--radius-lg); /* Figma 16.71, nearest token radius/lg 16 */
  transition: transform var(--_press-out) var(--product-tab-motion-press-easing);
}
.tab[data-pressed] .tile,
.tab:focus-visible:active:not([data-disabled]) .tile {
  transform: scale(var(--product-tab-motion-press-scale));
  transition-duration: var(--_press-in);
}

/* Selected?=False: the see-through tile with the white glyph */
.glyph {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: inherit;
  background-color: var(--color-bg-constant-glass-subtle);
  color: var(--control-icon-inverse);
  opacity: 1;
  transition: opacity var(--_state) var(--motion-ease-standard);
}
.glyph > svg {
  display: block;
}

/* Selected?=True: solid white with the glyph cut out (alpha mask from the same path); the corner comes from the tile, radius/lg */
.solid {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background-color: var(--color-bg-constant-white);
  -webkit-mask: var(--_cut) center / 100% 100% no-repeat;
  mask: var(--_cut) center / 100% 100% no-repeat;
  opacity: 0;
  transition: opacity var(--_state) var(--motion-ease-standard);
}
.tab[data-selected] .solid {
  opacity: 1;
}
.tab[data-selected] .glyph {
  opacity: 0;
}

.label {
  display: block;
  max-width: 100%;
  /* Figma: the label has no text style (Inter Mbank SemiBold 12, line height Auto = 15 px) */
  line-height: var(--_label-line);
  text-align: center;
  overflow-wrap: anywhere;
}

/* reduced motion: no scale, the cross-fade stays */
@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .tab[data-pressed] .tile,
  :global(:root:not([data-motion='normal'])) .tab:focus-visible:active:not([data-disabled]) .tile {
    transform: none;
  }
}
:global(:root[data-motion='reduce']) .tab[data-pressed] .tile,
:global(:root[data-motion='reduce']) .tab:focus-visible:active:not([data-disabled]) .tile {
  transform: none;
}
`;function r(t){const n={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:o}),`
`,e.jsx(n.h1,{id:"producttabs",children:"ProductTabs"}),`
`,e.jsx(m,{value:"new",since:"27 ноя 2026",children:"Пять продуктов с «Поездами» и новые значки (Figma Icons=v2). Не в проде: в «Выходных» не используется, в дизайне это шапка поиска ЖД."}),`
`,e.jsxs(n.p,{children:["Переключатель продуктов в шапке: Авиабилеты, Туры, Отели, Выходные, Поезда. Каждый продукт это плитка 52 px со значком и подписью под ней. Нужен для разделов приложения, внутри экрана выбор делают ",e.jsx(n.a,{href:"?path=/docs/components-tab--%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F",children:"Tab"}),"."]}),`
`,e.jsxs(n.p,{children:["Figma: ",e.jsx(n.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=1005-6901",rel:"nofollow",children:"tabs_product 1005:6901"}),": Type Avia | Tour | Hotel | Excursions | Weekend | Train × Selected? False | True × Icons v1 | v2. Подписи и значки белые: компонент рассчитан на тёмную или брендовую шапку."]}),`
`,e.jsx(s,{of:d}),`
`,e.jsx(c,{of:d}),`
`,e.jsx(n.h2,{id:"использование",children:"Использование"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { ProductTabs } from '@mtravel/ui';

// пять продуктов шапки ЖД, значки v2; имя ряда по умолчанию «Что ищем»
<ProductTabs value={product} onValueChange={setProduct} />

// свой набор
<ProductTabs value={product} onValueChange={setProduct} kinds={['avia', 'hotel', 'train']} />
`})}),`
`,e.jsxs(n.p,{children:["По умолчанию ряд такой же, как на всех экранах поиска ЖД: Авиабилеты, Туры, Отели, Выходные, Поезда. С ",e.jsx(n.code,{children:'iconSet="v1"'})," по умолчанию четыре продукта старой главной."]}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"ProductTab"})," можно ставить и по одному, в ",e.jsx(n.code,{children:"<ProductTabs>"})," как ",e.jsx(n.code,{children:"children"}),": ",e.jsx(n.code,{children:'<ProductTab kind="train" />'}),". Значение таба по умолчанию равно ",e.jsx(n.code,{children:"kind"}),", набор значков берётся у ряда."]}),`
`,e.jsxs(n.p,{children:["В коде это тот же tablist, что у ",e.jsx(n.a,{href:"?path=/docs/components-tab--%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F",children:"Tab"}),": ",e.jsx(n.code,{children:'role="tablist"'}),", стрелки, одна остановка в порядке Tab. Продукт меняет весь экран ниже, поэтому это tablist. Если каждый продукт открывает отдельный экран по ссылке, ряд оформляют как ",e.jsx(n.code,{children:"nav"})," со ссылками, это отдельный случай."]}),`
`,e.jsx(n.h2,{id:"состояния",children:"Состояния"}),`
`,e.jsx(s,{of:a}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Figma"}),e.jsx(n.th,{children:"Плитка"}),e.jsx(n.th,{children:"Значок"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Selected?=False"}),e.jsxs(n.td,{children:["прозрачная белая 10% (",e.jsx(n.code,{children:"bg/constant/glass-subtle"}),")"]}),e.jsxs(n.td,{children:["белый (",e.jsx(n.code,{children:"control/icon/inverse"}),")"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Selected?=True"}),e.jsxs(n.td,{children:["сплошная белая (",e.jsx(n.code,{children:"bg/constant/white"}),")"]}),e.jsx(n.td,{children:"вырезан из плитки, в вырезе чистая шапка"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Недоступный (только в коде)"}),e.jsx(n.td,{children:"как у состояния, вся вкладка 50%"}),e.jsx(n.td,{children:"—"})]})]})]}),`
`,e.jsx(n.p,{children:"В Figma выбранная плитка это булева операция Subtract: белая плитка 52 минус значок, под ней ничего нет. В коде то же самое: маска из того же контура, а белые 10% принадлежат только невыбранному слою и гаснут вместе с ним. Поэтому в вырезе цвет шапки без белой дымки. Значок стоит по центру плитки по своим границам, как в Figma."}),`
`,e.jsxs(n.p,{children:["Подпись 12 SemiBold (шрифт IM-12 S, межбуквенный 0, как в Figma), ",e.jsx(n.code,{children:"control/text/inverse"}),", отступ от плитки 8."]}),`
`,e.jsx(n.h3,{id:"значки-v2",children:"Значки v2"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Type"}),e.jsx(n.th,{children:"Подпись"}),e.jsx(n.th,{children:"Значок travel-bold"}),e.jsx(n.th,{children:"Размер в плитке"}),e.jsx(n.th,{children:"Figma"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Avia"}),e.jsx(n.td,{children:"Авиабилеты"}),e.jsx(n.td,{children:"flight"}),e.jsx(n.td,{children:"22.13 × 22.13"}),e.jsx(n.td,{children:"1812:187 / 1812:196"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Tour"}),e.jsx(n.td,{children:"Туры"}),e.jsx(n.td,{children:"holidays (зонт на пляже)"}),e.jsx(n.td,{children:"24.02 × 20.04"}),e.jsx(n.td,{children:"1812:203 / 1812:212"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Hotel"}),e.jsx(n.td,{children:"Отели"}),e.jsx(n.td,{children:"hotel (кровать)"}),e.jsx(n.td,{children:"24 × 16"}),e.jsx(n.td,{children:"1812:219 / 1812:228"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Excursions"}),e.jsx(n.td,{children:"Выходные"}),e.jsx(n.td,{children:"sightseeing (фотоаппарат)"}),e.jsx(n.td,{children:"22 × 18"}),e.jsx(n.td,{children:"1812:237 / 1812:246"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Train"}),e.jsx(n.td,{children:"Поезда"}),e.jsx(n.td,{children:"train-2"}),e.jsx(n.td,{children:"16.15 × 24"}),e.jsx(n.td,{children:"1812:253 / 1812:263"})]})]})]}),`
`,e.jsxs(n.p,{children:["Контуры взяты из Figma как есть (",e.jsx(n.code,{children:'ProductIcon kind="…"'}),", сетка 24, значок по центру), копии SVG лежат в ",e.jsx(n.code,{children:"components/ProductTabs/assets/v2/"}),"."]}),`
`,e.jsx(n.h3,{id:"значки-v1",children:"Значки v1"}),`
`,e.jsxs(n.p,{children:["Первый набор остаётся вариантом ",e.jsx(n.code,{children:'iconSet="v1"'}),": в Figma у набора есть ось Icons. В v1 нет «Поездов», ",e.jsx(n.code,{children:"train"})," рисует значок v2. В v2 нет Weekend: «Выходные» в v2 это Type=Excursions, и ",e.jsx(n.code,{children:"weekend"})," рисует тот же фотоаппарат."]}),`
`,e.jsx(s,{of:h}),`
`,e.jsx(n.h2,{id:"ряд",children:"Ряд"}),`
`,e.jsx(n.p,{children:"Как на всех 16 экранах поиска ЖД (Figma «Products row» 704:76961): отступ 12, без зазора, таб 86. Пять продуктов на телефоне не помещаются, ряд листается вбок, полосы прокрутки нет. Выбранный продукт выезжает в центр ряда, а у края встаёт в конец: при выбранных «Поездах» ряд прокручен до конца, «Авиабилеты» срезаны краем экрана, и это подсказка, что ряд листается."}),`
`,e.jsx(s,{of:x}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Ширина экрана"}),e.jsx(n.th,{children:"Что видно при выбранных «Поездах»"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"393"}),e.jsx(n.td,{children:"4 таба целиком, у «Авиабилетов» видны край плитки и конец подписи"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"360"}),e.jsx(n.td,{children:"«Туры» … «Поезда» целиком, «Авиабилеты» за краем"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"320"}),e.jsx(n.td,{children:"«Туры» срезаны краем, дальше три таба целиком"})]})]})]}),`
`,e.jsx(n.p,{children:"Четыре продукта и меньше делят ряд поровну, таб не уже 84 (старая главная: 92.25 на 393). На экране шире 454 пять продуктов тоже делят ряд."}),`
`,e.jsx(n.h2,{id:"props",children:"Props"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Prop"}),e.jsx(n.th,{children:"Figma"}),e.jsx(n.th,{children:"Что делает"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"kind"})}),e.jsx(n.td,{children:"Type"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"avia"}),", ",e.jsx(n.code,{children:"tour"}),", ",e.jsx(n.code,{children:"hotel"}),", ",e.jsx(n.code,{children:"excursions"}),", ",e.jsx(n.code,{children:"weekend"}),", ",e.jsx(n.code,{children:"train"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"selected"})}),e.jsx(n.td,{children:"Selected?"}),e.jsxs(n.td,{children:["только для ",e.jsx(n.code,{children:"ProductTab"})," вне ряда"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"iconSet"})}),e.jsx(n.td,{children:"Icons"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"v2"})," (по умолчанию) или ",e.jsx(n.code,{children:"v1"}),"; у ряда задаёт набор всем табам"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:e.jsx(n.code,{children:"children"})}),e.jsx(n.td,{children:"текст"}),e.jsx(n.td,{children:"подпись, по умолчанию название продукта"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"aria-label"})," (у ряда)"]}),e.jsx(n.td,{children:"—"}),e.jsx(n.td,{children:"имя tablist, по умолчанию «Что ищем»"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"kinds"})," (у ряда)"]}),e.jsx(n.td,{children:"—"}),e.jsx(n.td,{children:"какие продукты и в каком порядке, по умолчанию пять из шапки ЖД"})]}),e.jsxs(n.tr,{children:[e.jsxs(n.td,{children:[e.jsx(n.code,{children:"value"}),", ",e.jsx(n.code,{children:"onValueChange"}),", ",e.jsx(n.code,{children:"inset"})]}),e.jsx(n.td,{children:"—"}),e.jsxs(n.td,{children:["как у ",e.jsx(n.code,{children:"Tabs"}),"; ",e.jsx(n.code,{children:"inset"})," по умолчанию 12"]})]})]})]}),`
`,e.jsx(n.h2,{id:"кейсы",children:"Кейсы"}),`
`,e.jsx(n.p,{children:"Где в дизайне: шапка поиска ЖД, Figma «Поиск · пустая форма» 704:76910 и ещё 15 экранов поиска на странице «Главная» файла «ЖД Поезда»: пять продуктов на y 110, выбраны «Поезда». Логотипа Mtravel в DS нет, в истории его нет."}),`
`,e.jsx(s,{of:j}),`
`,e.jsx(n.p,{children:"Старая главная, Figma 4687:46211: четыре продукта со значками v1, выбраны «Выходные»."}),`
`,e.jsx(s,{of:p}),`
`,e.jsx(n.h2,{id:"анимация",children:"Анимация"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Нажатие:"})," плитка сжимается до 0.94 сразу при касании, возвращается за 240 мс."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Выбор:"})," полупрозрачная плитка и белый значок плавно меняются на белую плитку с вырезом: два слоя, меняется только прозрачность, 160 мс."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Ряд:"})," выбранный продукт плавно выезжает в центр, примерно за 200 мс; при первом показе сразу, без анимации. С клавиатуры так же: стрелки, Home, End и переход по кругу ведут ряд плавно, без рывка, и быстрые нажатия не обрывают прокрутку, ряд доезжает до выбранного продукта."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Reduced motion:"})," без сжатия и без плавной прокрутки, прозрачность меняется."]}),`
`]}),`
`,e.jsx(b,{prefix:"--product-tab-"}),`
`,e.jsx(u,{css:g}),`
`,e.jsx(n.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,e.jsxs(n.table,{children:[e.jsx(n.thead,{children:e.jsxs(n.tr,{children:[e.jsx(n.th,{children:"Что"}),e.jsx(n.th,{children:"В Figma"}),e.jsx(n.th,{children:"В коде"})]})}),e.jsxs(n.tbody,{children:[e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Цвета плитки и значка"}),e.jsx(n.td,{children:"белый 10% и белый без переменных"}),e.jsxs(n.td,{children:["подобраны равные токены ",e.jsx(n.code,{children:"bg/constant/glass-subtle"}),", ",e.jsx(n.code,{children:"bg/constant/white"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Радиус плитки"}),e.jsx(n.td,{children:"16.71 (без токена)"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"radius/lg"})," 16"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Подпись"}),e.jsx(n.td,{children:"нет text style (Inter Mbank SemiBold 12, line height Auto 15, межбуквенный 0)"}),e.jsx(n.td,{children:"шрифт IM-12 S, межстрочный 15 px, межбуквенный 0 вместо −0.25 у IM-12 S: ширина подписей как в Figma"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Подпись «Поезда»"}),e.jsx(n.td,{children:"Inter Semi Bold, не Inter Mbank (облако не грузит Inter Mbank)"}),e.jsx(n.td,{children:"IM-12 S, как у остальных"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Подпись Excursions"}),e.jsx(n.td,{children:"«Выходные» в v1 и v2"}),e.jsx(n.td,{children:"«Выходные»; у Weekend v1 тоже «Выходные»"})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Ширина таба"}),e.jsx(n.td,{children:"84 у компонента, 86 у экземпляров в ряду ЖД"}),e.jsxs(n.td,{children:["84 на своём месте, 86 в ряду из пяти и больше (",e.jsx(n.code,{children:"no token"}),")"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Weekend v2, Train v1"}),e.jsx(n.td,{children:"нет"}),e.jsxs(n.td,{children:[e.jsx(n.code,{children:"weekend"})," в v2 рисует фотоаппарат, ",e.jsx(n.code,{children:"train"})," в v1 рисует значок v2"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Недоступный таб"}),e.jsx(n.td,{children:"нет"}),e.jsxs(n.td,{children:["вся вкладка 50% (",e.jsx(n.code,{children:"no token"}),"), как у остальных контролов без своего цвета для disabled"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Кольцо фокуса"}),e.jsx(n.td,{children:"нет"}),e.jsxs(n.td,{children:["белое 2 px: синее ",e.jsx(n.code,{children:"border/focus"})," не видно на брендовой шапке. Токена фокуса для тёмного фона нет, взят ",e.jsx(n.code,{children:"bg/constant/white"}),". Нужен ли ",e.jsx(n.code,{children:"border/focus-inverse"}),"?"]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"Шапка"}),e.jsx(n.td,{children:"градиент экрана 704:76912 без токена"}),e.jsxs(n.td,{children:["только в историях, ",e.jsx(n.code,{children:"no token"})]})]}),e.jsxs(n.tr,{children:[e.jsx(n.td,{children:"360 px"}),e.jsx(n.td,{children:"экранов нет"}),e.jsx(n.td,{children:"при выбранных «Поездах» «Авиабилеты» целиком за краем, ряд не показывает, что листается. Нужен ли сдвиг или подсказка?"})]})]})]}),`
`,e.jsx(n.h2,{id:"доступность",children:"Доступность"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:'role="tablist"'})," с именем (",e.jsx(n.code,{children:"aria-label"}),", по умолчанию «Что ищем»: «Разделы» это имя Tab bar на том же экране ЖД, двух «Разделов» скринридер не различит), ",e.jsx(n.code,{children:'role="tab"'}),", ",e.jsx(n.code,{children:"aria-selected"}),", roving tabindex; подпись это имя вкладки, плитка и значок скрыты от скринридеров."]}),`
`,e.jsxs(n.li,{children:["Стрелки ← → двигают выбор по кругу, Home и End прыгают к краям, весь ряд одна остановка Tab. Выбранный с клавиатуры продукт всегда виден в ряду целиком, на 320 тоже. С ",e.jsx(n.code,{children:'activation="manual"'})," стрелки двигают только фокус, и ряд сдвигается ровно настолько, чтобы показать продукт в фокусе."]}),`
`,e.jsx(n.li,{children:"Фокус: белое кольцо 2 px с отступом 2, ряду хватает места, чтобы его не обрезать."}),`
`,e.jsx(n.li,{children:"Зона нажатия весь таб: 86 × 75 в ряду, 84 × 75 отдельно."}),`
`,e.jsx(n.li,{children:"Белый текст на шапке: контраст проверять на реальной картинке шапки."}),`
`]})]})}function X(t={}){const{wrapper:n}={...i(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(r,{...t})}):r(t)}export{X as default};
