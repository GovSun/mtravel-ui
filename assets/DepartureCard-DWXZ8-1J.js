import{j as n}from"./iframe-YIJmw91d.js";import{u as a,M as s,C as t,a as d}from"./blocks-C3vuk6uI.js";import{S as c,P as o,V as l,C as p,a as m}from"./DepartureCard.stories-C0PYg9Cv.js";import{M as h,U as x}from"./DocTables-Ca34jma5.js";import{a as u}from"./Status-s_sBFZJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./Caption-C2s5GTuV.js";import"./FullWidthFrame-CtxgbQ7P.js";import"./DepartureCard-D_fxKztC.js";import"./BadgeRow-CXeNUTwo.js";import"./cx-2dOUpm6k.js";import"./Pressable-ClRyiCul.js";import"./usePress-D7v9pq5_.js";import"./Skeleton-F3twSQ-y.js";import"./mergeRefs-QEmuf3n-.js";import"./motion-C-Q-avtg.js";import"./PromoBadge-XevW5OkN.js";import"./Svg-D60_yklm.js";import"./Screen-C7oTYn7Q.js";import"./zhd-home-BMA2nJ7p.js";import"./date-DV2FWRgl.js";import"./SectionTitle-BDyHwyxS.js";import"./PillButton-BdlBb2xv.js";import"./arrows-DXedNShu.js";import"./tokens-DZspXd9J.js";const g=`/*
 * DepartureCard (Figma departure_card 2105:3069). 164 wide, height hugs (216). Radius 20: no DS token (radius/lg 16,
 * radius/xl 24), the same pending value as DestinationCard, decision pending. Padding 15 / 12 / 16 / 16, gap 16,
 * texts control/text/inverse (title IM-16 SB) and control/text/inverse-secondary (IM-14 R), price pill button/bg/primary/default
 * with control/text/default IM-14 S, radius/full. The overlay over the photo uses the DS scrim tokens (bg/constant/scrim-muted, bg/constant/scrim).
 */
.root {
  --_w: 164px; /* no token: Figma 2105:3069 fixed width */
  --_radius: 20px; /* no token: Figma 2105:3069 radius 20 (radius/lg 16, radius/xl 24) */
  --_press-in: calc(var(--departure-card-motion-press-in-duration) * var(--motion-scale));
  --_press-out: calc(var(--departure-card-motion-press-out-duration) * var(--motion-scale));

  position: relative;
  display: block;
  flex: none;
  box-sizing: border-box;
  width: var(--_w);
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--_radius);
  background: none;
  color: var(--control-text-inverse);
  font: inherit;
  text-align: left;
  text-decoration: none;
  outline: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  user-select: none;
  -webkit-user-select: none;
  transition:
    transform var(--_press-out) var(--departure-card-motion-press-easing),
    opacity var(--_press-out) var(--departure-card-motion-press-easing);
}
.root[data-interactive] {
  cursor: pointer;
}
.root[data-pressed] {
  transform: scale(var(--departure-card-motion-press-scale));
  transition-duration: var(--_press-in), var(--_press-in);
}
.root:focus-visible {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}
.root[data-skeleton] {
  height: 216px; /* Figma 1224:89000 */
}

.card {
  position: relative;
  display: block;
  min-height: 216px; /* Figma 1224:89000, so a one-line title does not make the row uneven */
  overflow: hidden;
  border-radius: var(--_radius);
  background-color: var(--control-bg-surface);
  isolation: isolate;
}
.img {
  position: absolute;
  inset: 0;
  z-index: -2;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.shade {
  position: absolute;
  inset: 0;
  z-index: -1;
  --_shade: linear-gradient(180deg, var(--color-bg-constant-scrim-muted) 0%, var(--color-bg-constant-scrim-muted) 75%, var(--color-bg-constant-scrim) 100%); /* Figma 2105:3053 Overlay: scrim-muted от 0 до 75 %, scrim at the bottom */
  background: var(--_shade);
}
.content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--spacing-lg);
  --_pad-top: 15px; /* no token: Figma 2105:3069 top padding 15 */
  padding: var(--_pad-top) var(--spacing-md) var(--spacing-lg) var(--spacing-lg);
}
.train {
  display: block;
  flex: none;
  color: var(--control-icon-inverse);
}
.text {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
  width: 100%;
}
.title {
  display: block;
  font: var(--font-im-16-sb);
  letter-spacing: var(--tracking-im-16-sb);
  line-height: round(1.2em, 1px); /* whole pixels like Figma (19.2 → 19); browsers without round() keep the 1.2 of the font token */
  color: var(--control-text-inverse);
}
.meta {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  font: var(--font-im-14-r);
  letter-spacing: var(--tracking-im-14-r);
  line-height: round(1.15em, 1px); /* 16.1 → 16 */
  color: var(--control-text-inverse-secondary);
}
.price {
  display: inline-flex;
  align-items: center;
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-full);
  background-color: var(--button-bg-primary-default);
  font: var(--font-im-14-s);
  letter-spacing: var(--tracking-im-14-s);
  line-height: round(1.15em, 1px); /* 16.1 → 16, the pill is 24 high */
  color: var(--control-text-default);
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .root[data-pressed] {
    transform: none;
    opacity: var(--departure-card-motion-press-reduced-opacity);
  }
}
:global(:root[data-motion='reduce']) .root[data-pressed] {
  transform: none;
  opacity: var(--departure-card-motion-press-reduced-opacity);
}
`;function i(e){const r={a:"a",code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...a(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(s,{of:c}),`
`,n.jsx(r.h1,{id:"departurecard",children:"DepartureCard"}),`
`,n.jsx(u,{value:"new",since:"9 дек 2026",children:"Карточка «Ближайшие рейсы» на главной ЖД. Раньше называлась RouteCard, внешний вид тот же, данные и бейджи по документации."}),`
`,n.jsx(r.p,{children:"Компактная карточка рейса на главной ЖД: фото города под затемнением, значок поезда, «Бишкек — Балыкчы», отправление, длительность, класс и жёлтая плашка «от» с ценой. Ширина 164."}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:"Где в дизайне."})," Figma departure_card ",n.jsx(r.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=2105-3069",rel:"nofollow",children:"2105:3069"})," в файле DS, страница «ЖД» (экземпляры на главной ЖД: 1224:89127, 1224:89157, 1224:89186, 1224:89215). Мастер не опубликован."]}),`
`,n.jsx(t,{of:o}),`
`,n.jsx(d,{of:o}),`
`,n.jsx(r.h2,{id:"использование",children:"Использование"}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:"language-tsx",children:`import { DepartureCard, PromoBadge } from '@mtravel/ui';

<DepartureCard from="Бишкек" to="Балыкчы" departure="7 мая, 07:45" duration="4 ч 31 мин"
  carClass="Стандарт" price="от 150 ⃀" image={photo} badges={<PromoBadge type="morning" />} onClick={open} />
`})}),`
`,n.jsxs(r.p,{children:["Дату и время собирайте через ",n.jsx(r.code,{children:"formatDate(d, { time: true })"}),": на карточке дня недели нет. Длительность через ",n.jsx(r.code,{children:"formatTravelTime"}),"."]}),`
`,n.jsx(r.h2,{id:"состояния",children:"Состояния"}),`
`,n.jsx(t,{of:l}),`
`,n.jsx(r.h2,{id:"кейсы",children:"Кейсы"}),`
`,n.jsx(t,{of:p}),`
`,n.jsx(t,{of:m}),`
`,n.jsx(r.h2,{id:"анимация",children:"Анимация"}),`
`,n.jsx(r.p,{children:"Касание: карточка сжимается до 0,97 за 100 мс, возврат за 240 мс. При «Уменьшении движения» карточка чуть бледнеет."}),`
`,n.jsx(h,{prefix:"--departure-card-"}),`
`,n.jsx(r.h2,{id:"доступность",children:"Доступность"}),`
`,n.jsxs(r.p,{children:["Кнопка (или ссылка с ",n.jsx(r.code,{children:"href"}),") с именем из текста: «Бишкек — Балыкчы 7 мая, 07:45 4 ч 31 мин Стандарт от 150 ⃀». Фото декоративное. Фокус: кольцо ",n.jsx(r.code,{children:"--color-border-focus"}),"."]}),`
`,n.jsx(r.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:"Что"}),n.jsx(r.th,{children:"Решение"})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:"Дата в Figma «чт, 7 мая, 07:45»"}),n.jsx(r.td,{children:"в документации и политике дня недели на карточке маршрута нет: «7 мая, 07:45»"})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:"Затемнение фото"}),n.jsxs(r.td,{children:["DS-токены ",n.jsx(r.code,{children:"bg/constant/scrim-muted"})," (от 0 до 75 %) и ",n.jsx(r.code,{children:"bg/constant/scrim"})," (низ), как в Figma. Вопрос: в прежней версии низ был чёрным, у scrim 20 % белый текст на низу слабее. Проверить контраст"]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:"Бейдж «Утренний» на главной"}),n.jsxs(r.td,{children:["в документации (",n.jsx(r.code,{children:"01"}),") он есть у первой карточки, в описании бейджа Figma сказано, что на главной их нет: берём документацию"]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:"Цены"}),n.jsx(r.td,{children:"документация: «от 150», «от 45», «от 40», «от 80» с сомом, по карточкам в одном порядке"})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:"Радиус 20"}),n.jsxs(r.td,{children:["токена нет (radius/lg 16, radius/xl 24), значение ",n.jsx(r.code,{children:"--_radius"})," в CSS"]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:"Итерация 2, курортный поезд"}),n.jsx(r.td,{children:"время и цену второй карточки документация не даёт: взяты 07:45 и «от 150». Вопрос к владельцу"})]}),n.jsxs(r.tr,{children:[n.jsxs(r.td,{children:["Токены движения ",n.jsx(r.code,{children:"--departure-card-motion-*"})]}),n.jsx(r.td,{children:"внутренние токены неопубликованного компонента,"})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:"Два бейджа"}),n.jsx(r.td,{children:"Курортный + Вечерний шире карточки 164, в Figma виден один"})]})]})]}),`
`,n.jsx(x,{css:g})]})}function L(e={}){const{wrapper:r}={...a(),...e.components};return r?n.jsx(r,{...e,children:n.jsx(i,{...e})}):i(e)}export{L as default};
