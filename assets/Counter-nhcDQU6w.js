import{j as n}from"./iframe-YIJmw91d.js";import{u as o,M as d,C as s,a as l}from"./blocks-C3vuk6uI.js";import{C as c,P as i,S as a,a as h,b as x}from"./Counter.stories-Bd9F_i1Y.js";import{Variants as j}from"./CounterButton.stories-Br-l5_kE.js";import{M as u,U as m}from"./DocTables-Ca34jma5.js";import{a as p}from"./Status-s_sBFZJ_.js";import{c as b}from"./RollingNumber.module-C3mEhYjn.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./date-DV2FWRgl.js";import"./zhd-search-form-D_9v-dlp.js";import"./Counter-BcDe33EO.js";import"./cx-2dOUpm6k.js";import"./useControllableState-C5VqL1f7.js";import"./CounterButton-C7RIyBrV.js";import"./mergeRefs-QEmuf3n-.js";import"./motion-C-Q-avtg.js";import"./usePress-D7v9pq5_.js";import"./general-C65238YB.js";import"./Svg-D60_yklm.js";import"./paths-BjPgyxdS.js";import"./RollingNumber-Drt34VZ6.js";import"./Button-Bl1F7_F8.js";import"./Pressable-ClRyiCul.js";import"./Spinner-CaPGPlnp.js";import"./BottomSheet-DgJy2auP.js";import"./useKeyboardInset-D1-bWhiI.js";import"./IconButton-Bn4FD9AA.js";import"./tokens-DZspXd9J.js";const g=`/* counter, Figma 535:137: [− 44] [value ≥ 28 × 44] [+ 44] on a full-radius pill. */
.root {
  display: inline-flex;
  align-items: center;
  border-radius: var(--radius-full);
  background: var(--control-bg-default);
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  user-select: none;
  -webkit-user-select: none;
}

.value {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 44px;
  overflow: hidden;
  font: var(--font-im-16-b);
  letter-spacing: var(--tracking-im-16-b);
  color: var(--control-text-default);
  transition: color calc(var(--counter-motion-state-duration) * var(--motion-scale)) var(--counter-motion-state-easing);
  /* Soft top and bottom edges: a rolling digit fades out instead of being cut by the pill. */
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent);
  mask-image: linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent);
}

.root[data-disabled] .value {
  color: var(--control-text-disabled);
}
`,f=`/* button_counter, Figma 502:9109. 44 × 44 hit area, 36 px circle (4 px inset), 20 px icon. */
.button {
  --_press: calc(var(--counter-motion-press-out-duration) * var(--motion-scale));
  --_state: calc(var(--counter-motion-state-duration) * var(--motion-scale));

  position: relative;
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--radius-full);
  background: none;
  color: var(--control-icon-secondary);
  cursor: pointer;
  outline: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  user-select: none;
  -webkit-user-select: none;
  transition: color var(--_state) var(--counter-motion-state-easing);
}

.circle {
  position: absolute;
  inset: 4px;
  border-radius: var(--radius-full);
  background-color: var(--counter-bg-button-default);
  box-shadow: var(--shadow-raised);
  transition:
    transform var(--_press) var(--counter-motion-press-easing),
    background-color var(--_state) var(--counter-motion-state-easing);
}

.icon {
  position: relative;
  display: block;
}

/* Pressed (Figma State=Pressed): the circle goes 36 → 32, the icon keeps its size. Fast in, slower out. */
.button[data-pressed] .circle {
  transform: scale(var(--counter-motion-press-scale));
  transition-duration: calc(var(--counter-motion-press-in-duration) * var(--motion-scale)), var(--_state);
}

/* Disabled (Figma State=Disabled, and the counter's Min / Max). */
.button[data-disabled] {
  color: var(--control-icon-disabled);
  cursor: default;
}
.button[data-disabled] .circle {
  background-color: var(--counter-bg-button-disabled);
}

.button:focus-visible .circle {
  outline: 2px solid var(--color-border-focus);
  outline-offset: 2px;
}

/* reduced motion: the circle does not shrink — the pressed colour stays as the feedback */
@media (prefers-reduced-motion: reduce) {
  :global(:root:not([data-motion='normal'])) .button[data-pressed] .circle {
    transform: none;
  }
}
:global(:root[data-motion='reduce']) .button[data-pressed] .circle {
  transform: none;
}
`;function t(r){const e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...o(),...r.components};return n.jsxs(n.Fragment,{children:[n.jsx(d,{of:c}),`
`,n.jsx(e.h1,{id:"counter",children:"Counter"}),`
`,n.jsx(p,{value:"prod",children:"Компонент в проде, как и раньше. Новый ЖД-кейс «Главная, пассажиры» показывает три строки (взрослый, ребёнок, младенец) и лимиты ЖД; он помечен «Не в проде»."}),`
`,n.jsx(e.p,{children:"Счётчик количества: «−», значение, «+». Участники в поиске и заказе, количество мест."}),`
`,n.jsxs(e.p,{children:["Figma: ",n.jsx(e.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=535-137",rel:"nofollow",children:"counter 535:137"}),` ·
`,n.jsx(e.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=502-9109",rel:"nofollow",children:"button_counter 502:9109"}),` ·
референс анимации: `,n.jsx(e.code,{children:"excursions-prototype/Counter animation.mp4"})]}),`
`,n.jsx(s,{of:i}),`
`,n.jsx(l,{of:i}),`
`,n.jsx(e.h2,{id:"использование",children:"Использование"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`import { Counter } from '@mtravel/ui';

// неконтролируемый
<Counter aria-label="Взрослые" defaultValue={1} min={1} max={9} />

// контролируемый: лимиты считает экран
<Counter
  aria-label="Дети"
  value={children}
  onValueChange={setChildren}
  min={0}
  max={9 - adults}
/>
`})}),`
`,n.jsxs(e.p,{children:["Счётчик принимает ",n.jsx(e.code,{children:"ref"})," и любые атрибуты корня (",n.jsx(e.code,{children:"id"}),", ",n.jsx(e.code,{children:"data-*"}),", ",n.jsx(e.code,{children:"style"}),"). ",n.jsx(e.code,{children:"CounterButton"})," — отдельная кнопка «−» или «+» (",n.jsx(e.code,{children:'variant="plus" | "minus"'}),")."]}),`
`,n.jsx(e.h2,{id:"состояния",children:"Состояния"}),`
`,n.jsx(s,{of:a}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Figma State"}),n.jsx(e.th,{children:"Когда"}),n.jsx(e.th,{children:"Что происходит"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Default"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"min < value < max"})}),n.jsx(e.td,{children:"обе кнопки активны"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Min"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"value <= min"})}),n.jsxs(e.td,{children:["«−» выглядит disabled, но остаётся в фокусе (",n.jsx(e.code,{children:"aria-disabled"}),")"]})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Max"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"value >= max"})}),n.jsx(e.td,{children:"то же для «+»"})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Disabled"}),n.jsx(e.td,{children:n.jsx(e.code,{children:"disabled"})}),n.jsxs(e.td,{children:["обе кнопки ",n.jsx(e.code,{children:"disabled"}),", значение ",n.jsx(e.code,{children:"control/text/disabled"})]})]})]})]}),`
`,n.jsxs(e.p,{children:["Состояние выставляется само из ",n.jsx(e.code,{children:"value"}),", ",n.jsx(e.code,{children:"min"}),", ",n.jsx(e.code,{children:"max"}),", отдельного пропа нет. На корне есть ",n.jsx(e.code,{children:'data-state="default | min | max | disabled"'})," для тестов."]}),`
`,n.jsx(s,{of:j}),`
`,n.jsx(e.h2,{id:"анимация",children:"Анимация"}),`
`,n.jsxs(e.p,{children:["Включите в тулбаре ",n.jsx(e.strong,{children:"Motion → Замедление ×4"}),", чтобы рассмотреть анимации по кадрам."]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"1. Нажатие на кнопку"})," (CSS transition, ",n.jsx(e.code,{children:"CounterButton.module.css"}),")"]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Реакция начинается на ",n.jsx(e.code,{children:"pointerdown"}),", а не на отпускание: белый круг сжимается 36 → 32 px (Figma State=Pressed), иконка остаётся 20 px."]}),`
`,n.jsx(e.li,{children:"Нажатие быстрое (100 мс), отпускание мягче (240 мс), кривая strong ease-out. Цвета при переходе в disabled меняются за 160 мс."}),`
`,n.jsx(e.li,{children:"Это transition, а не keyframes: короткий тап разворачивает анимацию с того места, где круг сейчас. Если увести палец с кнопки, нажатие отменяется, как у нативной кнопки."}),`
`,n.jsxs(e.li,{children:["Значение меняется на ",n.jsx(e.code,{children:"click"})," (отпускание), как у нативного степпера."]}),`
`]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"2. Смена цифры"})," (Web Animations API, ",n.jsx(e.code,{children:"RollingNumber.tsx"}),")"]}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[`
`,n.jsx(e.p,{children:"При увеличении старая цифра уходит вверх, новая приходит снизу; при уменьшении наоборот."}),`
`]}),`
`,n.jsxs(e.li,{children:[`
`,n.jsx(e.p,{children:"Двигаются только изменившиеся разряды: 19 → 20 крутит оба, 20 → 21 только последний."}),`
`]}),`
`,n.jsxs(e.li,{children:[`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Барабан + blur — утверждённый вариант."})," Цифры стоят на маленьком цилиндре радиусом 20 px и переворачиваются через верхний или нижний край поля, уходя в глубину. Пропа для выбора эффекта у Counter нет, это стандарт DS. В ",n.jsx(e.code,{children:"RollingNumber"})," остался ",n.jsx(e.code,{children:'effect="slide"'})," (прямой сдвиг) на будущее, например для цен."]}),`
`]}),`
`,n.jsxs(e.li,{children:[`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Размытие в движении"}),": в центре цифра резкая, к краю размывается до 2 px. Скорость читается лучше, а две цифры сливаются в одно движение, а не выглядят двумя отдельными объектами."]}),`
`]}),`
`,n.jsxs(e.li,{children:[`
`,n.jsx(e.p,{children:"Новая цифра доворачивается за 300 мс, старая уходит за 260 мс. Кривая ease-out quart без перелёта: большая часть пути проходит за первые ~100 мс, остальное время уходит на мягкую посадку."}),`
`]}),`
`,n.jsxs(e.li,{children:[`
`,n.jsxs(e.p,{children:["Быстрые действия анимация не тормозит. Значение, ",n.jsx(e.code,{children:"onValueChange"})," и озвучка обновляются сразу по тапу. Анимация только догоняет значение и прерывается в любой момент: новое значение стартует с того положения, где цифра сейчас, поэтому частые тапы и автоповтор раскручивают барабан, а не перезапускают его."]}),`
`]}),`
`,n.jsxs(e.li,{children:[`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Разворот"}),": «+» и сразу «−» (1 → 2 → 1) не прокручивает вторую «1» с края. Уходящая «1» возвращается с того места, где она сейчас, а «2» уезжает туда, откуда пришла."]}),`
`]}),`
`,n.jsxs(e.li,{children:[`
`,n.jsx(e.p,{children:"Ширина разряда меряется в момент смены, а не берётся из кэша: веб-шрифт может догрузиться после первой отрисовки и поменять ширины цифр. Новый разряд (99 → 100) въезжает с нулевой ширины, а уходящий сжимается до нуля и не удаляется посреди анимации."}),`
`]}),`
`,n.jsxs(e.li,{children:[`
`,n.jsxs(e.p,{children:["Размываются только цифра 10 × 19 px и её «призрак», так что даже на слабом Android это дёшево. Если нужно, ",n.jsx(e.code,{children:"--counter-motion-roll-blur: 0px"})," выключает размытие."]}),`
`]}),`
`,n.jsxs(e.li,{children:[`
`,n.jsx(e.p,{children:"Края поля мягкие за счёт маски, поэтому край плашки цифру не обрезает."}),`
`]}),`
`,n.jsxs(e.li,{children:[`
`,n.jsxs(e.p,{children:["В Inter Mbank нет моноширинных цифр (в шрифте нет OpenType-фич, ",n.jsx(e.code,{children:"tnum"})," не работает): «1» шириной 7 px, «0» 10 px. Поэтому ширина разряда плавно подстраивается за то же время, а не прыгает. В одноразрядном счётчике цифра стоит в поле шириной 28 px, и кнопки не сдвигаются."]}),`
`]}),`
`,n.jsxs(e.li,{children:[`
`,n.jsx(e.p,{children:"Reduced motion: вместо движения короткая смена прозрачности на месте."}),`
`]}),`
`]}),`
`,n.jsx(u,{prefix:"--counter-"}),`
`,n.jsx(e.h2,{id:"логика",children:"Логика"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Значение всегда в пределах ",n.jsx(e.code,{children:"min…max"}),", ",n.jsx(e.code,{children:"onValueChange"})," получает уже обрезанное значение и не вызывается, если упёрлись в лимит."]}),`
`,n.jsxs(e.li,{children:["Удержание кнопки повторяет шаг, как ",n.jsx(e.code,{children:"UIStepper"})," на iOS: первый повтор через 400 мс, дальше каждые 110 мс. На лимите повтор останавливается, ",n.jsx(e.code,{children:"autoRepeat={false}"})," его выключает."]}),`
`,n.jsx(e.li,{children:"Клавиатура на группе: ↑ / → прибавляют, ↓ / ← убавляют, Home и End прыгают к лимитам."}),`
`,n.jsxs(e.li,{children:["Долгое нажатие не вызывает выделение текста и системное меню (",n.jsx(e.code,{children:"user-select"}),", ",n.jsx(e.code,{children:"-webkit-touch-callout"}),", ",n.jsx(e.code,{children:"contextmenu"}),"). ",n.jsx(e.code,{children:"touch-action: manipulation"})," убирает задержку двойного тапа."]}),`
`]}),`
`,n.jsx(e.h2,{id:"доступность",children:"Доступность"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:["Корень ",n.jsx(e.code,{children:'role="group"'})," с ",n.jsx(e.code,{children:"aria-label"})," (например «Взрослые»), у кнопок свои имена через ",n.jsx(e.code,{children:"decrementLabel"})," и ",n.jsx(e.code,{children:"incrementLabel"}),"."]}),`
`,n.jsxs(e.li,{children:["Значение лежит в ",n.jsx(e.code,{children:'<output aria-live="polite">'}),", VoiceOver и TalkBack читают новое число после шага."]}),`
`,n.jsxs(e.li,{children:["На лимите кнопка ",n.jsx(e.code,{children:"aria-disabled"}),", а не ",n.jsx(e.code,{children:"disabled"}),": фокус не выпадает на ",n.jsx(e.code,{children:"<body>"}),"."]}),`
`,n.jsxs(e.li,{children:["Зона нажатия 44 × 44, видимый круг 36. Фокус с клавиатуры показывается кольцом ",n.jsx(e.code,{children:"border/focus"}),"."]}),`
`]}),`
`,n.jsx(e.h2,{id:"кейсы",children:"Кейсы"}),`
`,n.jsx(e.p,{children:"Где в дизайне: «Главная» → «Редактирование кол-во участников» (2254:34769), «Результаты» → «Редактирование участников» (808:60055), «Оформление» → «Участники» (1338:110029)."}),`
`,n.jsxs(e.p,{children:[n.jsx(e.strong,{children:"Шторка «Участники»."})," «Взрослый, старше 18 лет» и «Ребёнок, до 18 лет», внизу «Сбросить» и «Готово». У «Ребёнка» нижний предел 0 (в Figma у «−» при нуле стоит Disabled). У взрослого нижний предел 1."]}),`
`,n.jsx(s,{of:h}),`
`,n.jsx(e.h3,{id:"жд-пассажиры-на-главной",children:"ЖД: пассажиры на главной"}),`
`,n.jsxs(e.p,{children:["Где в дизайне: ЖД «Главная» → «Пассажиры» (docs/zhd/04). Три строки: ",n.jsx(e.strong,{children:"Взрослый"})," («Старше 10 лет», от 1), ",n.jsx(e.strong,{children:"Ребёнок"})," («5 — 10 лет», от 0), ",n.jsx(e.strong,{children:"Младенец"})," («До 5 лет — без места», от 0). Внизу «Сбросить» (шторка остаётся открытой) и «Готово» (закрывает и пишет сумму в поле «Пассажиры»)."]}),`
`,n.jsx(e.p,{children:"Лимиты считаются снаружи, счётчик только их показывает: взрослые и дети вместе не больше 6 (места АСУ КТЖ), младенцев не больше взрослых. Сумма в поле включает младенцев: 1 взрослый, 5 детей и 1 младенец — «7 пассажиров»."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`const max = {
  adult: 6 - child,   // вместе с детьми не больше 6
  child: 6 - adult,
  infant: adult,      // один младенец на взрослого
};
<Counter min={1} max={max.adult} value={adult} onValueChange={setAdult} />
`})}),`
`,n.jsx(s,{of:x}),`
`,n.jsx(e.h2,{id:"отличия-от-figma-и-вопросы",children:"Отличия от Figma и вопросы"}),`
`,n.jsxs(e.table,{children:[n.jsx(e.thead,{children:n.jsxs(e.tr,{children:[n.jsx(e.th,{children:"Что"}),n.jsx(e.th,{children:"Вопрос или решение"})]})}),n.jsxs(e.tbody,{children:[n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Граница 5 лет"}),n.jsx(e.td,{children:"docs/zhd/04: «До 5 лет» у младенца, «5 — 10 лет» у ребёнка. Ровно 5 лет попадает в обе строки. По правилам КТЖ бесплатный младенец — до 5 лет включительно, детский тариф — с 5 лет. Нужно решить, в какой строке ровно 5 лет: подпись строки или правило. Счётчик пока сам не выбирает строку."})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Граница 10 лет"}),n.jsx(e.td,{children:"«Старше 10 лет» у взрослого и «5 — 10 лет» у ребёнка: ровно 10 лет попадает в ребёнка (по правилам КТЖ 10-летие включено в детский возраст). Подпись «Старше 10 лет» это подтверждает, но нужно проверить с владельцем текста."})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"Подпись «Младенец» в «Оформлении»"}),n.jsx(e.td,{children:"в шторке «До 5 лет — без места», на «Оформлении» «До 5 лет · Бесплатно» (docs/zhd/04). Здесь только шторка."})]}),n.jsxs(e.tr,{children:[n.jsx(e.td,{children:"«Старше 18 лет» в шторке «Участники»"}),n.jsx(e.td,{children:"это «Выходные», участники экскурсий, там 18 верно. ЖД-кейс использует текст docs/zhd/04."})]})]})]}),`
`,n.jsx(e.h2,{id:"токены",children:"Токены"}),`
`,n.jsx(e.p,{children:"Собраны из CSS компонента, поэтому таблица всегда совпадает с кодом: цепочка до примитива и имя переменной в Figma."}),`
`,n.jsx(m,{css:[g,f,b]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"counter/bg/halo/pressed"})," есть в Figma, но в компоненте ореол сейчас без заливки, поэтому в коде он не используется."]})]})}function Q(r={}){const{wrapper:e}={...o(),...r.components};return e?n.jsx(e,{...r,children:n.jsx(t,{...r})}):t(r)}export{Q as default};
