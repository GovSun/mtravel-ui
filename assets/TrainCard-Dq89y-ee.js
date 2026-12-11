import{j as n}from"./iframe-YIJmw91d.js";import{u as s,M as a,C as i,a as l}from"./blocks-C3vuk6uI.js";import{S as c,P as o,V as d,C as h,a as x,b as p,c as g,d as m,e as j,f,g as u,I as b}from"./TrainCard.stories-cft6g5_6.js";import{a as v}from"./Status-s_sBFZJ_.js";import{U as w}from"./DocTables-Ca34jma5.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./Caption-C2s5GTuV.js";import"./zhd-search-BSuTvVeo.js";import"./date-DV2FWRgl.js";import"./BadgeRow-CXeNUTwo.js";import"./cx-2dOUpm6k.js";import"./Pressable-ClRyiCul.js";import"./usePress-D7v9pq5_.js";import"./Skeleton-F3twSQ-y.js";import"./mergeRefs-QEmuf3n-.js";import"./motion-C-Q-avtg.js";import"./PromoBadge-XevW5OkN.js";import"./Svg-D60_yklm.js";import"./zhd-cars-BXvvSuDj.js";import"./TrainCoach-Cn3oDyV9.js";import"./PillButton-BdlBb2xv.js";import"./arrows-DXedNShu.js";import"./Divider-BxLpl8ri.js";import"./Button-Bl1F7_F8.js";import"./Spinner-CaPGPlnp.js";import"./BottomSheet-DgJy2auP.js";import"./useControllableState-C5VqL1f7.js";import"./useKeyboardInset-D1-bWhiI.js";import"./IconButton-Bn4FD9AA.js";import"./general-C65238YB.js";import"./paths-BjPgyxdS.js";import"./Appbar-2Cy9yw1r.js";import"./SearchSummary-D-KMwtSL.js";import"./mtravel-mark-DacIUcNu.js";import"./Badge-CzN5uU_X.js";import"./Accordion-6LBy5TjC.js";import"./CellCenter-C5ATAt9z.js";import"./SectionTitle-BDyHwyxS.js";import"./Cell-Djy-G5Dn.js";import"./LeadingIcon-BVumwjVs.js";import"./Counter-BcDe33EO.js";import"./CounterButton-C7RIyBrV.js";import"./RollingNumber-Drt34VZ6.js";import"./Toggle-DqZ4mqHJ.js";import"./useInstantAfterKey-DRJV4y8l.js";import"./Checkbox-YMfeFQPp.js";import"./Radio-B7giwLos.js";import"./RouteStop-DD1Cmku8.js";import"./time-GGLynzOF.js";import"./tokens-DZspXd9J.js";const y=`/*
 * TrainCard (Figma train_card · класс · условия, set 2446:69899; instance 2076:6971 = 393 × 282 with the «Места на выбор» set).
 * Card: bg/surface, radius/xl 24. Top inset 20 leaves room for the badges that float 9 px above the edge (Figma «Бейджи» y −9).
 * Sections: class plate (8 / 16), conditions (optional), route (12 / 16 / 16), footer (16). Between cards leave 12 px.
 * Values with no token (component geometry, from the Figma instance): top inset 20, car 128 × 72, icon gap 10, info block 71 high.
 */
.root {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  box-sizing: border-box;
  width: 100%;
  padding-top: 20px; /* no token: Figma Класс frame y 20 under the badge lift */
  border-radius: var(--radius-xl);
  background-color: var(--color-bg-surface);
  color: var(--color-text-primary);
}

/* text for screen readers only: the visual rows are aria-hidden, these carry the same facts as phrases */
.sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* ---------- class plate: name, seats, amenities on the left, the car on the right ---------- */
.plate {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-lg);
}
.info {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  gap: var(--spacing-md);
  min-width: 0;
}
.classText {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  min-width: 0;
}
.className {
  font: var(--font-im-16-sb);
  letter-spacing: var(--tracking-im-16-sb);
  line-height: round(1.2em, 1px); /* whole pixels like Figma; the font token's unitless value above is the fallback */
  color: var(--color-text-primary);
}
.seatsText {
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  line-height: round(1.15em, 1px); /* whole pixels like Figma; the font token's unitless value above is the fallback */
  color: var(--color-text-secondary);
  white-space: nowrap;
}
.seatsText[data-seats='few'] {
  color: var(--control-text-accent);
}

.amenities {
  display: flex;
  align-items: center;
  gap: var(--_amenity-gap);
  margin: 0;
  padding: 0;
  list-style: none;
  --_amenity-gap: 10px; /* no token: Figma Иконки 170 px = 6 × 20 + 5 × 10 */
}
.amenity {
  position: relative;
  display: flex;
  flex: none;
  width: 20px;
  height: 20px;
  color: var(--control-icon-secondary);
}
/* the amenity icon's accessible name sits on this wrapper (role=img); it keeps the 20 px box of the icon */
.amenityIcon {
  display: flex;
  width: 20px;
  height: 20px;
}
.infoBtn {
  position: relative;
  display: flex;
  width: 20px;
  height: 20px;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-icon-info);
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
.infoBtn {
  --_press-in: calc(var(--icon-button-motion-press-in-duration) * var(--motion-scale));
  --_press-out: calc(var(--icon-button-motion-press-out-duration) * var(--motion-scale));
  transition: transform var(--_press-out) var(--icon-button-motion-press-easing);
}
.infoBtn[data-pressed] {
  transform: scale(var(--icon-button-motion-press-scale));
  transition-duration: var(--_press-in);
  transition-timing-function: var(--motion-ease-out); /* down: no overshoot */
}
/* Reduced motion: no scale, the pressed icon dims for a moment instead */
@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .infoBtn[data-pressed] {
    transform: none;
    opacity: 0.6;
  }
}
:global(:root[data-motion='reduce']) .infoBtn[data-pressed] {
  transform: none;
  opacity: 0.6;
}
/* 44 × 44 around the 20 px icon, which sits at y 79.5 of the card: the box reaches 14 px up and 10 px down so it
   does not reach the conditions row below (its hit area starts at y 110). Sideways it takes only the 10 px gap on the
   left (it must not cover the last amenity icon: a tap on the icons does not open the sheet, the user 10 Dec 2026)
   and the rest on the right, where the row is free. */
.infoBtn::after {
  content: '';
  position: absolute;
  inset: -14px -14px -10px calc(-1 * var(--_amenity-gap));
}
.infoBtn:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
  border-radius: var(--radius-full);
}

.car {
  position: relative;
  flex: none;
  width: 128px; /* no token: Figma Вагон 128 × 72 */
  height: 72px;
}
.coach {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
/* Figma «Фото вагона» sits in the middle of the car (x 32.5, y 25 of 128 × 72) */
.photo {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

/* ---------- conditions (Figma Условия): tinted pills, shown only in the variants that have them ---------- */
.conditions {
  --_pad-top: 2px; /* no token: Figma Условия y 2 in the 52 px frame */
  --_pad-bottom: 6px; /* no token: Figma frame 2097:2507 is 52 high, the row is 44 */
  --_gap-x: 6px; /* no token: Figma Условия column gap 6 */
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: var(--_gap-x);
  row-gap: var(--spacing-sm);
  padding: var(--_pad-top) var(--spacing-lg) var(--_pad-bottom);
}
/* Figma «Область нажатия»: a 44 px box with the 24 px pill centred in it (y 10); the box is the tap target */
.area {
  position: relative;
  display: flex;
  flex: none;
  align-items: center;
  height: 44px; /* no token: Figma «Область нажатия» 44 */
}
.area > .pill[data-interactive]::after {
  inset: -10px 0; /* exactly the box: 44 high, the pill's width; neighbours 6 px apart never overlap */
}
/* Figma 2097:2509 / 2097:2510: the white Pill button with its fill overridden in the card. «Без возврата» on
   bg/error-subtle with the icon control/icon/favorite; «Свободная посадка» on info-block/bg/info (= color/bg/info-subtle,
   the InfoBlock token is not used outside InfoBlock) with control/icon/accent. The text stays control/text/default. */
.area > .pill[data-tone='error'] {
  --_icon: var(--control-icon-favorite);
  background-color: var(--color-bg-error-subtle);
}
.area > .pill[data-tone='info'] {
  --_icon: var(--control-icon-accent);
  background-color: var(--color-bg-info-subtle);
}
/* the chevron stays grey on both tints (Figma Chevron: gray-500 = control/icon/tertiary); it is the pill's last span */
.area > .pill[data-tone] > span:last-child {
  color: var(--control-icon-tertiary);
}
.conditions + .route {
  padding-top: 0;
}

/* ---------- route and time ---------- */
.route {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  padding: var(--spacing-md) var(--spacing-lg) var(--spacing-lg);
}
.dates {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-sm);
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  line-height: round(1.15em, 1px); /* whole pixels like Figma; the font token's unitless value above is the fallback */
  color: var(--color-text-tertiary);
  white-space: nowrap;
}
.times {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}
.time {
  font: var(--font-im-20-b);
  letter-spacing: var(--tracking-im-20-b);
  line-height: round(1.1em, 1px); /* whole pixels like Figma; the font token's unitless value above is the fallback */
  color: var(--color-text-primary);
  white-space: nowrap;
}
.duration {
  display: flex;
  flex: 1 1 0;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  min-width: 0;
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  line-height: round(1.15em, 1px); /* whole pixels like Figma; the font token's unitless value above is the fallback */
  color: var(--color-text-tertiary);
  white-space: nowrap;
}
.line {
  flex: 1 1 0;
  min-width: 1px;
}
.stations {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  line-height: round(1.15em, 1px); /* whole pixels like Figma; the font token's unitless value above is the fallback */
  color: var(--color-text-primary);
}
.stationFrom,
.stationTo {
  flex: 1 1 0;
  min-width: 0;
}
.stationTo {
  text-align: right;
}
.routeBtn {
  position: relative;
  flex: none;
}
/* Figma draws no hit box for «Маршрут» and «Фото»: the extension is invisible and does not move the layout */
.stations .routeBtn[data-interactive]::after {
  inset: -10px 0; /* 44 px high around the 24 px pill (98 wide, already ≥ 44) */
}
.photo .photoBtn[data-interactive]::after {
  inset: -11px -4px; /* 44 px high around the 22 px «Фото», 71 wide */
}
.footer .cta {
  flex: none;
  width: 149px; /* no token: Figma Button 2097:2531 is 149 × 44 */
}

/* ---------- price and button ---------- */
.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
}
.price {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  min-width: 0;
}
.priceValue {
  font: var(--font-im-20-b);
  letter-spacing: var(--tracking-im-20-b);
  line-height: round(1.1em, 1px); /* whole pixels like Figma; the font token's unitless value above is the fallback */
  color: var(--color-text-primary);
  white-space: nowrap;
}
.priceCaption {
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  line-height: round(1.15em, 1px); /* whole pixels like Figma; the font token's unitless value above is the fallback */
  color: var(--color-text-tertiary);
  white-space: nowrap;
}

/* ---------- Bottom Sheets of the card (Figma: Удобства вагона 2034:30299, Маршрут поезда 1488:180165,
   Невозвратные билеты 1488:180207, Свободная посадка 1488:180228). The sheet itself, its title, the Cells, the RouteStop
   rows and the footer button are DS; these are the slots' insets and the few things DS has no component for. ---------- */

/* the content inset of the sheet: 16 on both sides */
.sheetBody {
  padding: 0 var(--spacing-lg);
}

/* Figma subtitle row: 20 high, IM-14 R under the title */
.sheetSub {
  display: flex;
  align-items: center;
  height: 20px;
  margin: 0;
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  color: var(--color-text-secondary);
}

/* Figma description: IM-16 R, 16 under the subtitle */
.sheetText {
  margin: 0;
  padding-top: var(--spacing-lg);
  font: var(--font-im-16-r);
  letter-spacing: var(--tracking-im-16-r);
  color: var(--color-text-primary);
}

/* Figma «Услуги»: wrap, 8 between chips, 16 above and below */
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-sm);
  margin: 0;
  padding: var(--spacing-lg) 0;
  list-style: none;
}

/* Figma «Feature badge»: min 48, padding 8 / 16 / 8 / 12, icon 20, gap 8, radius/lg (no DS component in code yet) */
.chip {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  box-sizing: border-box;
  min-height: 48px;
  padding: var(--spacing-sm) var(--spacing-lg) var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-lg);
  background-color: var(--color-bg-sunken-subtle);
  font: var(--font-im-14-m);
  letter-spacing: var(--tracking-im-14-m);
  color: var(--control-text-default);
}
.chipIcon {
  display: flex;
  flex: none;
  width: 20px;
  height: 20px;
  color: var(--control-icon-primary);
}

/* Figma pet rules rows of the pets accordion: 32 leading box (icon 20, padding 6), text IM-16 R secondary, 4 above and below */
.rows {
  margin: 0 0 calc(var(--spacing-sm) * -1); /* Figma content ends 8 under the rows; the Accordion text type gives 16 */
  padding: 0;
  list-style: none;
}
.row {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-xs) 0;
}
.rowIcon {
  display: flex;
  flex: none;
  box-sizing: border-box;
  width: 32px;
  height: 32px;
  padding: 6px; /* no token: Figma Leading icon padding 6 (icon 20 in a 32 box) */
}
.rowText {
  font: var(--font-im-16-r);
  letter-spacing: var(--tracking-im-16-r);
  color: var(--color-text-secondary);
}

/* Figma «Мелкий текст»: IM-14 R, accent, underlined, 8 / 16. The box is 33 high; the hit area (::after) reaches
   6 px above and below it, so the tap target is 45 high (≥ 44) without moving the layout. */
.link {
  position: relative;
  align-self: flex-start;
  margin: 0;
  padding: var(--spacing-sm) var(--spacing-lg);
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  color: var(--control-text-accent);
  text-decoration: underline;
  -webkit-tap-highlight-color: transparent;
}
.link::after {
  content: '';
  position: absolute;
  inset: -6px 0;
}
.link:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
  border-radius: var(--radius-md);
}

/* Figma «Маршрут»: the stop list, 16 on both sides and on top (not .route: the card has its own route block) */
.sheetRoute {
  padding: var(--spacing-lg);
}

/* Figma «Маршрут поезда» cell: the 40 tile is bg/accent-subtle with the accent train. LeadingIcon has only the grey tile, so the tile is drawn here from tokens (padding and radius as LeadingIcon 40). */
.routeTile {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 40px;
  height: 40px;
  padding: var(--spacing-sm);
  border-radius: var(--radius-md);
  background-color: var(--color-bg-accent-subtle);
}

/* Figma icon colours: circle-xmark and the train/ticket notices are error, the notices of free seating accent */
.iconError {
  color: var(--control-icon-error);
}
.iconAccent {
  color: var(--control-icon-accent);
}
.iconSuccess {
  color: var(--control-icon-success);
}

/* Figma icons that the icon set has no glyph for yet (exported from Figma, painted with a token colour through a mask) */
.iconPaw,
.iconCross {
  display: block;
  width: 20px;
  height: 20px;
  background-color: currentColor;
  -webkit-mask: center / contain no-repeat;
  mask: center / contain no-repeat;
}
.iconPaw {
  -webkit-mask-image: url('./icons/pet-paw.svg');
  mask-image: url('./icons/pet-paw.svg');
}
.iconCross {
  color: var(--control-icon-error);
  -webkit-mask-image: url('./icons/circle-xmark.svg');
  mask-image: url('./icons/circle-xmark.svg');
}
`;function r(t){const e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s(),...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{of:c}),`
`,n.jsx(e.h1,{id:"traincard",children:"TrainCard"}),`
`,n.jsx(v,{value:"new",since:"9 дек 2026",children:n.jsx(e.p,{children:"Карточка одного класса одного поезда на «Результатах поиска»: класс и места, вагон справа, условия, время, цена за человека и кнопка. Раньше карточка держала ряд плиток классов; теперь плитки живут в шапке итерации 2."})}),`
`,n.jsxs(e.p,{children:["Figma: ",n.jsx(e.a,{href:"https://www.figma.com/design/YN4XIpoMGk09u9ylBtDL3o/%D0%96%D0%94-%D0%9F%D0%BE%D0%B5%D0%B7%D0%B4%D0%B0?node-id=2446-69899",rel:"nofollow",children:"train_card · класс · условия, set 2446:69899"})," (ЖД «Результаты поиска»). Эталон экземпляра: ",n.jsx(e.a,{href:"https://www.figma.com/design/YN4XIpoMGk09u9ylBtDL3o/%D0%96%D0%94-%D0%9F%D0%BE%D0%B5%D0%B7%D0%B4%D0%B0?node-id=2076-6971",rel:"nofollow",children:"2076:6971"}),", 393 × 282. Ключ мастера ",n.jsx(e.code,{children:"96e9ee90ce31ba623f4820df172917ce92c79e5e"}),"."]}),`
`,n.jsx(i,{of:o}),`
`,n.jsx(l,{of:o}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Где в дизайне."})," «Результаты поиска» 1488:179926: итерация 1 (кадры 1488:179939, 1488:179963, 1488:179964), итерация 2 (1488:188363–188367). Мастер и варианты: 2446:69899 (Условия × Места)."]}),`
`,n.jsx(e.h2,{id:"использование",children:"Использование"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`import { TrainCard, PromoBadge } from '@mtravel/ui';

<TrainCard
  classTitle="Стандарт"
  seatsLabel="214 мест"
  coachClass="standard"
  onPhotoClick={openPhotos}
  amenities={['conditioner', 'wifi', 'buffet', 'charging', 'panorama']}
  onAmenitiesInfo={openAmenities}
  freeSeating
  nonRefundable
  onFreeSeatingClick={openFreeSeating}
  onNonRefundableClick={openNonRefundable}
  onRouteClick={openRoute}
  departure={{ date: 'сб, 20 июн', time: '07:45', station: 'Бишкек-2' }}
  arrival={{ date: 'сб, 20 июн', time: '12:16', station: 'Балыкчы-пляж' }}
  duration={formatTravelTime(271)}
  badges={<PromoBadge type="morning" />}
  price="150 ⃀"
  onCtaClick={openOrder}
/>
`})}),`
`,n.jsx(e.p,{children:"Бейджи висят на 9 px над верхней кромкой: между карточками в списке оставь не меньше 12 px."}),`
`,n.jsx(e.h2,{id:"состояния",children:"Состояния"}),`
`,n.jsx(i,{of:d}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Figma (Условия × Места)"}),n.jsx(e.th,{children:"Проп"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Свободная посадка и без возврата"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"freeSeating"})," + ",n.jsx(e.code,{children:"nonRefundable"})]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Свободная посадка"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"freeSeating"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Без возврата"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"nonRefundable"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Места на выбор"}),n.jsxs(e.td,{children:["нет условий: без ",n.jsx(e.code,{children:"freeSeating"})," и ",n.jsx(e.code,{children:"nonRefundable"}),", строки условий нет"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Места: Есть"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:'seats="ok"'})," (по умолчанию), подпись ",n.jsx(e.code,{children:"seatsLabel"}),", например «214 мест»"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Места: Мало"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:'seats="few"'}),", подпись «Осталось 9 мест», цвет ",n.jsx(e.code,{children:"control/text/accent"})]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Места: Мест нет"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:'seats="none"'}),", подпись ",n.jsx(e.code,{children:"seatsLabel"})," (например «Мест нет»), кнопка Disabled"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Загрузка"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"skeleton"})})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Фото вагона: да"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"onPhotoClick"})," (кнопка «Фото» на вагоне)"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Фото вагона: нет"}),n.jsxs(e.td,{children:["без ",n.jsx(e.code,{children:"onPhotoClick"})]})]})]})]}),`
`,n.jsx(e.p,{children:"Подпись «Мест нет» и её текст не сверены с дизайном (открыт вопрос, см. ниже); в списке результатов класс без мест обычно не выводится (docs 05)."}),`
`,n.jsx(e.h2,{id:"кейсы",children:"Кейсы"}),`
`,n.jsx(i,{of:h}),`
`,n.jsx(i,{of:x}),`
`,n.jsx(e.h3,{id:"что-открывают-кнопки",children:"Что открывают кнопки"}),`
`,n.jsx(e.p,{children:"Каждая кнопка карточки открывает свой слой (docs/zhd/05). Шторки открыты на загрузке, карточка видна под ними."}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["«i» и иконки удобств → Bottom Sheet «Вагон Стандарт» (",n.jsx(e.code,{children:"Кейсы · ЖД — Результаты, удобства вагона"}),"), см. «Bottom Sheets»."]}),`
`,n.jsxs(e.li,{children:["«Маршрут» → Bottom Sheet «Маршрут поезда», остановки на DS RouteStop (",n.jsx(e.code,{children:"Кейсы · ЖД — Результаты, маршрут поезда"}),")."]}),`
`,n.jsxs(e.li,{children:["«Без возврата» → Bottom Sheet «Невозвратные билеты» (",n.jsx(e.code,{children:"Кейсы · ЖД — Результаты, невозвратные билеты"}),")."]}),`
`,n.jsxs(e.li,{children:["«Свободная посадка» → Bottom Sheet «Свободная посадка» (",n.jsx(e.code,{children:"Кейсы · ЖД — Результаты, свободная посадка"}),")."]}),`
`,n.jsxs(e.li,{children:["«Фото» → экран «Фото вагона», полноэкранный слой, не шторка (",n.jsx(e.code,{children:"Кейсы · ЖД — Результаты, фото вагона"}),")."]}),`
`]}),`
`,n.jsxs(e.p,{children:["Тест каждого кейса: тап по кнопке, заголовок видно, закрыть, фокус возвращается на кнопку. Все пять кнопок одной карточки: ",n.jsx(e.code,{children:"Кейсы · ЖД — Результаты, что открывают кнопки"}),"."]}),`
`,n.jsxs(e.p,{children:["Ref-макеты: ",n.jsx(e.code,{children:"design/sync-2026-12-10/traincard/ref/"}),"."]}),`
`,n.jsx(i,{of:p}),`
`,n.jsx(i,{of:g}),`
`,n.jsx(i,{of:m}),`
`,n.jsx(i,{of:j}),`
`,n.jsx(i,{of:f}),`
`,n.jsx(i,{of:u}),`
`,n.jsx(e.p,{children:"Итерация 1 — пригородные поезда, один класс Стандарт со свободной посадкой. Итерация 2 — курортный поезд 608: по карточке на класс, «Курортный» у Люкс, VIP и VIP-купе (не у Стандарта и не у поезда целиком)."}),`
`,n.jsx(e.h2,{id:"bottom-sheets",children:"Bottom Sheets"}),`
`,n.jsxs(e.p,{children:["Четыре шторки карточки на DS ",n.jsx(e.code,{children:"BottomSheet"})," (Figma «Bottom sheet» 162:687). Заголовок, ручка, ✕, отступы слота и подвал с кнопкой «Понятно» — из DS; в слоте только контент макета. Значения сверены с Figma: ",n.jsx(e.a,{href:"https://www.figma.com/design/YN4XIpoMGk09u9ylBtDL3o?node-id=2034-29776",rel:"nofollow",children:"2034:29776"})," (Удобства вагона, класс Стандарт), ",n.jsx(e.a,{href:"https://www.figma.com/design/YN4XIpoMGk09u9ylBtDL3o?node-id=1488-180124",rel:"nofollow",children:"1488:180124"})," (Маршрут поезда), ",n.jsx(e.a,{href:"https://www.figma.com/design/YN4XIpoMGk09u9ylBtDL3o?node-id=1488-180207",rel:"nofollow",children:"1488:180207"})," (Невозвратные билеты), ",n.jsx(e.a,{href:"https://www.figma.com/design/YN4XIpoMGk09u9ylBtDL3o?node-id=1488-180209",rel:"nofollow",children:"1488:180209"})," (Свободная посадка)."]}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Шторка"}),n.jsx(e.th,{children:"Заголовок (Title)"}),n.jsx(e.th,{children:"Слот"}),n.jsx(e.th,{children:"Подвал"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Удобства вагона"}),n.jsxs(e.td,{children:["«Вагон Стандарт», ",n.jsx(e.code,{children:"titleSize={20}"})]}),n.jsx(e.td,{children:"подзаголовок «Поезд № 608» (высота 20), описание IM-16 R с отступом 16, ряд «Feature badge» (кондиционер, Wi‑Fi, буфет, питомцы), аккордеон «Как перевозить питомцев?» открыт, строки с иконками «да / нет»"}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"primaryAction"})," 52"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Маршрут поезда"}),n.jsx(e.td,{children:"«Маршрут поезда», 24 (по умолчанию)"}),n.jsxs(e.td,{children:["Cell с иконкой поезда 40 и подзаголовком «№608 · в пути 4 ч 31 мин», список ",n.jsx(e.code,{children:"RouteStop"})," с отступом 16"]}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"footer"})," с кнопкой 48 (в Figma 48, не 52)"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Невозвратные билеты"}),n.jsxs(e.td,{children:["«Невозвратные билеты», ",n.jsx(e.code,{children:"titleSize={20}"})]}),n.jsxs(e.td,{children:["две Cell с иконкой 40 без подложки (travel-bold ",n.jsx(e.code,{children:"train-2"})," и ",n.jsx(e.code,{children:"ticket"})," — ",n.jsx(e.code,{children:"TrainIcon"}),", ",n.jsx(e.code,{children:"TicketBoldIcon"}),", цвет ",n.jsx(e.code,{children:"control/icon/error"}),"), ссылка «Правила возврата билетов» IM-14 R с подчёркиванием"]}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"primaryAction"})," 52"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Свободная посадка"}),n.jsx(e.td,{children:"«Свободная посадка», 24"}),n.jsxs(e.td,{children:["две Cell с иконкой 40 без подложки (travel-bold ",n.jsx(e.code,{children:"seat"})," — ",n.jsx(e.code,{children:"SeatIcon"}),", travel-bold ",n.jsx(e.code,{children:"calendar"})," — ",n.jsx(e.code,{children:"CalendarBoldIcon"}),", ",n.jsx(e.code,{children:"control/icon/accent"}),") с подзаголовками"]}),n.jsxs(e.td,{children:[n.jsx(e.code,{children:"primaryAction"})," 52"]})]})]})]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:"Отступы: слот 16 по обеим сторонам; текст Cell с иконкой 40 начинается с 68 (16 + 40 + 12); строка аккордеона — иконка 32 с отступом 6 и текст с 56. Разделителей в шторках нет (в Figma их нет)."}),`
`,n.jsx(e.li,{children:"Открытие: тап по кнопке карточки. Закрытие: ✕, «Понятно», тап по подложке, Escape, свайп вниз. Фокус уходит в шторку и возвращается на кнопку, которая её открыла."}),`
`,n.jsxs(e.li,{children:["Иконки аккордеона «нет» (",n.jsx(e.code,{children:"circle-xmark"}),") и «питомцы» (",n.jsx(e.code,{children:"pet-paw"}),") экспортированы из Figma в ",n.jsx(e.code,{children:"TrainCard/icons/"})," (в ",n.jsx(e.code,{children:"src/icons"})," их нет), окрашиваются токеном через mask."]}),`
`]}),`
`,n.jsx(e.h2,{id:"фото-вагона",children:"Фото вагона"}),`
`,n.jsxs(e.p,{children:["Экран по кнопке «Фото» на карточке (",n.jsx(e.code,{children:"onPhotoClick"}),"). Это полноэкранный слой ",n.jsx(e.code,{children:"PhotoLayer"}),", не Bottom Sheet: чёрный фон ",n.jsx(e.code,{children:"color/bg/constant/black"}),", четыре настоящих фото вагона из Figma 2034:29315 … 2034:29351 («1 из 4» … «4 из 4»). Фото лежат рядом с компонентом (",n.jsx(e.code,{children:"cases/photos/"}),", webp, 890 px, четвёртое 1200 px)."]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Шапка"})," — DS Appbar на ",n.jsx(e.code,{children:'surface="cover"'}),", ",n.jsx(e.code,{children:"rightIcons={1}"}),", ",n.jsx(e.code,{children:'titleWeight="semibold"'}),": кнопка «Закрыть» (",n.jsx(e.code,{children:'glass="light"'}),": стеклянный круг 40 из ",n.jsx(e.code,{children:"control/bg/overlay-light-default"}),", ",n.jsx(e.code,{children:"xmark"})," 20, ободок ",n.jsx(e.code,{children:"control/border/overlay-default"}),"), «Фото вагона» IM-16 SB и «Вагон 12 · Люкс» IM-14 R по центру. Статус-бар 54 px (",n.jsx(e.code,{children:"--appbar-safe-top"}),"), в браузере без устройства он такой же."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Фото"})," — полоса 393 × 360, ",n.jsx(e.code,{children:"object-fit: cover"}),", по центру между шапкой и нижней панелью (верх 230 на экране 852)."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Нижняя панель"})," — DS Badge ",n.jsx(e.code,{children:"light"})," 24 ",n.jsx(e.code,{children:'weight="semibold"'})," «1 из 4» (отступ 12 сверху), затем четыре миниатюры 56 × 56, радиус ",n.jsx(e.code,{children:"radius-md"}),", промежуток 8, отступы 16 по бокам. Текущая миниатюра — кольцо 2 px ",n.jsx(e.code,{children:"color/icon/inverse/constant/primary"})," и непрозрачность 1, остальные 0.5."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Зона дома"})," — 34 px пустые (",n.jsx(e.code,{children:"env(safe-area-inset-bottom)"})," или 34). Индикатор рисует устройство, слой его не рисует."]}),`
`]}),`
`,n.jsx(e.p,{children:"Жесты:"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Протяжка по фото"})," — полоса едет за пальцем без задержки; при отпускании пружиной встаёт на ближайшее фото. Быстрый бросок (больше 400 px/с) переводит на одно фото по направлению, даже если палец прошёл меньше половины. Протяжка идёт в обе стороны (в прототипе Figma — только к следующему фото)."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Края"})," — на первом и последнем фото полоса растягивается с сопротивлением (как UIKit, коэффициент 0.55) и возвращается, фото не меняется."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Миниатюра"})," — пружиной к её фото; можно нажать во время движения, пружина продолжится с текущей скоростью (без рывка)."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Клавиатура"})," — ← и → переходят между фото, Escape закрывает."]}),`
`,n.jsxs(e.li,{children:["Пружина — ",n.jsx(e.code,{children:"--sheet-motion-spring-response"})," (380 мс), демпфирование 1 (без отскока). Жесты — тот же движок, что у Bottom Sheet (",n.jsx(e.code,{children:"springStep"}),"), скорость переносится от пальца."]}),`
`]}),`
`,n.jsx(e.p,{children:"Движение:"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Открытие — выезд снизу 360 мс (",n.jsx(e.code,{children:"motion-duration-slow"}),"), ease-out. Закрытие — 240 мс (",n.jsx(e.code,{children:"motion-duration-base"}),"), ease-out: слой остаётся на месте и уезжает вниз из открытого положения, затем удаляется. Страховка: если переход не запустился, слой уходит по длительности перехода + 80 мс."]}),`
`,n.jsx(e.li,{children:"Reduced motion — только прозрачность слоя (160 мс), открытие и закрытие. Фото не едут: при смене фото одно проявляется, второе гаснет (160 мс). Перетаскивание при Reduced motion ничего не двигает, на отпускании фото меняется по тем же правилам."}),`
`]}),`
`,n.jsx(e.p,{children:"Доступность:"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.code,{children:'role="dialog"'}),", ",n.jsx(e.code,{children:"aria-modal"}),", имя «Фото вагона». Фокус при открытии — на «Закрыть»; Tab и Shift+Tab не выходят из слоя (по кругу внутри него); при закрытии фокус возвращается на кнопку «Фото» (через ",n.jsx(e.code,{children:"useReturnFocus"})," в кейсе)."]}),`
`,n.jsxs(e.li,{children:["Миниатюры — кнопки «Фото N из 4» с ",n.jsx(e.code,{children:"aria-current"})," на текущей. Фото — ",n.jsx(e.code,{children:"alt"})," «Фото вагона, N из 4», скрытые слайды ",n.jsx(e.code,{children:"aria-hidden"}),"."]}),`
`,n.jsxs(e.li,{children:["Кнопки 44 px и больше: «Закрыть» 40 с областью касания 44 (",n.jsx(e.code,{children:"::before"})," DS IconButton), миниатюры 56."]}),`
`]}),`
`,n.jsxs(e.p,{children:["Кейс в Storybook (",n.jsx(e.code,{children:"Кейсы · ЖД — Результаты, фото вагона"}),"): слой открыт при загрузке, сценарий теста закрывает его «Закрыть», снова открывает кнопкой «Фото» и проверяет возврат фокуса. Поэтому после прогона сценария слой закрыт; открыть его можно ещё раз кнопкой «Фото» на карточке."]}),`
`,n.jsx(e.p,{children:"Отличия от Figma:"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Шрифты совпадают: заголовок и «1 из 4» — SB (IM-16 SB, IM-14 S), как в Figma. Для этого DS Appbar получил необязательный ",n.jsx(e.code,{children:'titleWeight="semibold"'}),", DS Badge — ",n.jsx(e.code,{children:'weight="semibold"'}),"; значения по умолчанию не менялись."]}),`
`,n.jsxs(e.li,{children:["Стекло «Закрыть» — белое, ",n.jsx(e.code,{children:"control/bg/overlay-light-default"}),", как во фрейме Figma. Прочие кнопки Appbar на обложке остаются на ",n.jsx(e.code,{children:"control/bg/overlay-default"}),"."]}),`
`,n.jsx(e.li,{children:"Протяжка и бросок шире прототипа Figma (там перетаскивание открывает только следующее фото). Поведение описано выше."}),`
`,n.jsx(e.li,{children:"Фото в коде — webp 890 px (четвёртое 1200 px), выгружены из макета Figma; оригиналы в большем размере в макете не выгружались."}),`
`]}),`
`,n.jsx(e.h2,{id:"доступность",children:"Доступность"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Корень ",n.jsx(e.code,{children:"<article>"})," с именем «Стандарт, Бишкек-2 — Балыкчы-пляж, отправление 07:45». Визуальные строки с датами, временем и станциями скрыты (",n.jsx(e.code,{children:"aria-hidden"}),"), вместо них три фразы: «Отправление …», «Прибытие …», «В пути …». Длительность и цена подключены через ",n.jsx(e.code,{children:"aria-describedby"}),"."]}),`
`,n.jsx(e.li,{children:"Условия «Свободная посадка» и «Без возврата» — настоящие кнопки (открывают Bottom Sheet), «Фото», «Удобства вагона» и «Купить билеты» тоже."}),`
`,n.jsxs(e.li,{children:["Кнопки 44 px по области нажатия. Условия «Без возврата» и «Свободная посадка» стоят в рамках «Область нажатия» 44 из DS Figma (",n.jsx(e.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-2507",rel:"nofollow",children:"2097:2507"}),"): пилюля 24 по центру, нажимается вся рамка. У «i», «Фото» и «Маршрута» рамки в макете нет, область 44 добавлена невидимо (",n.jsx(e.code,{children:"::after"}),"), вёрстка не сдвигается. Области соседних кнопок не пересекаются."]}),`
`,n.jsxs(e.li,{children:["Цвет условий как в Figma (",n.jsx(e.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2097-2488",rel:"nofollow",children:"2097:2488"}),"): Pill button white с заливкой ",n.jsx(e.code,{children:"color/bg/error-subtle"})," и иконкой ",n.jsx(e.code,{children:"control/icon/favorite"})," у «Без возврата», ",n.jsx(e.code,{children:"color/bg/info-subtle"})," (в Figma ",n.jsx(e.code,{children:"info-block/bg/info"}),", то же значение) и ",n.jsx(e.code,{children:"control/icon/accent"})," у «Свободной посадки», шеврон ",n.jsx(e.code,{children:"control/icon/tertiary"}),"."]}),`
`,n.jsx(e.li,{children:"Пилюли без обработчика — не кнопки (это статичная подпись), поэтому в кейсах передаются обработчики."}),`
`]}),`
`,n.jsx(e.h2,{id:"тест",children:"Тест"}),`
`,n.jsx(i,{of:b}),`
`,n.jsx(e.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Что"}),n.jsx(e.th,{children:"Решение"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Мастер в Figma"}),n.jsx(e.td,{children:"live-мастер 2446:69899 — карточка класса. Плитки классов в шапке итерации 2 (TrainClassTile)"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Номер поезда"}),n.jsx(e.td,{children:"на карточке не показан (docs 05), в коде его нет, в доступном имени тоже"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Маршрут"}),n.jsxs(e.td,{children:["пилюля «Маршрут» между станциями (",n.jsx(e.code,{children:"onRouteClick"}),"), как в эталоне 2076:6971; без обработчика не выводится"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Цена"}),n.jsx(e.td,{children:"«за человека» (docs 05), VIP-купе «за купе»"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Текст «Мест нет»"}),n.jsx(e.td,{children:"Figma не даёт подписи состояния; сделано по состоянию «Нет» (кнопка Disabled), подпись проверить"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Подзаголовок шторки «Вагон Стандарт»"}),n.jsx(e.td,{children:"Figma 2034:29776 пишет «Поезд № 6050», docs 05 и Figma маршрута пишут «№ 608»: взято 608, проверить с дизайном"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Заголовки 20 и 24"}),n.jsxs(e.td,{children:["в Figma два размера заголовка шторок (20 у «Вагон Стандарт» и «Невозвратные», 24 у «Маршрут» и «Свободная посадка»): ",n.jsx(e.code,{children:"titleSize"})," в DS BottomSheet, по умолчанию 24"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Ссылка «Правила возврата билетов»"}),n.jsx(e.td,{children:"в Figma IM-14 R с подчёркиванием; в DS нет текстовой ссылки (PillButton link — IM-14 SB с отступами 4 / 8), сделана обычная ссылка на токенах. Нужен вариант ссылки в DS"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Чип «Можно с питомцами»"}),n.jsxs(e.td,{children:["в DS нет компонента Feature badge (Figma есть в DS, в коде нет): чипы стилизованы в ",n.jsx(e.code,{children:"TrainCard.module.css"})]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Плитка иконки «Маршрут поезда»"}),n.jsxs(e.td,{children:["Figma: акцентная плитка (",n.jsx(e.code,{children:"color/bg/accent-subtle"}),") с синим поездом. ",n.jsx(e.code,{children:"LeadingIcon"})," даёт только серую плитку, поэтому плитка 40 нарисована в ",n.jsx(e.code,{children:"TrainCard.module.css"})," токенами. Нужен вариант ",n.jsx(e.code,{children:"tone"})," у LeadingIcon в DS"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Удобства: закрытие касанием подложки"}),n.jsx(e.td,{children:"тап по подложке в первые ~300 мс и тап по кнопке во время закрытия (~400 мс) сейчас закрывают или не открывают шторку. Вопрос: игнорировать ли такие касания (как в iOS) или переоткрывать"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Иконки «нет» и «питомцы»"}),n.jsxs(e.td,{children:["нет в ",n.jsx(e.code,{children:"src/icons"}),": экспорт из Figma в ",n.jsx(e.code,{children:"TrainCard/icons/"}),", перенести в DS иконки"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Выбор класса"}),n.jsx(e.td,{children:"в карточке класса выбора нет; плитки и выбор — в шапке итерации 2 (Q-03, одна карточка на класс)"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Цена при выборе класса"}),n.jsx(e.td,{children:"каждая карточка сама показывает цену своего класса (Q-04)"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Два бейджа"}),n.jsx(e.td,{children:"«Курортный» и «Утренний» вместе у Люкс — допускается макетом (Q-18)"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Геометрия"}),n.jsx(e.td,{children:"по эталону 2076:6971 (393 × 282): верх 20, плашка 8 / 16, маршрут 12 / 16, подвал 16. Строка условий (кадр скрыт в эталоне) — отступ 12 сверху, высота не сверена с вариантом мастера (мастер не читается по API)"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Фото"}),n.jsx(e.td,{children:"кнопка по центру вагона (x 32.5, y 25 в 128 × 72), как в эталоне"})]})]})]}),`
`,n.jsx(w,{css:y})]})}function yn(t={}){const{wrapper:e}={...s(),...t.components};return e?n.jsx(e,{...t,children:n.jsx(r,{...t})}):r(t)}export{yn as default};
