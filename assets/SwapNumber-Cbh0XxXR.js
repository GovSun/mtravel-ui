import{j as n}from"./iframe-YIJmw91d.js";import{u as t,M as l,C as r,a as c}from"./blocks-C3vuk6uI.js";import{S as a,P as i,F as d,C as h,a as x}from"./SwapNumber.stories-KaGPlxvA.js";import{M as m}from"./DocTables-Ca34jma5.js";import{a as j}from"./Status-s_sBFZJ_.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BEKgqzmM.js";import"./index-Crs--9gy.js";import"./date-DV2FWRgl.js";import"./SwapNumber-pcwcykL0.js";import"./cx-2dOUpm6k.js";import"./mergeRefs-QEmuf3n-.js";import"./motion-C-Q-avtg.js";import"./Button-Bl1F7_F8.js";import"./Pressable-ClRyiCul.js";import"./usePress-D7v9pq5_.js";import"./Spinner-CaPGPlnp.js";import"./RollingNumber-Drt34VZ6.js";import"./tokens-DZspXd9J.js";function o(s){const e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...t(),...s.components};return n.jsxs(n.Fragment,{children:[n.jsx(l,{of:a}),`
`,n.jsx(e.h1,{id:"swapnumber",children:"SwapNumber"}),`
`,n.jsx(j,{value:"new",children:"В «Выходных» не используется."}),`
`,n.jsxs(e.p,{children:["Число, которое досчитывает до нового значения на месте, как сумма над ползунком ",n.jsx(e.a,{href:"?path=/docs/components-rangeslider--%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F",children:"RangeSlider"}),": растёт или убывает через промежуточные значения, без размытия и сдвига. Для сумм, которые меняются скачком: итог в ",n.jsx(e.a,{href:"?path=/docs/components-floatingcontainer--%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F",children:"FloatingContainer"}),", сумма в подсказке, дата и участники в ",n.jsx(e.a,{href:"?path=/docs/components-floatingfilter--%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F",children:"FloatingFilter"}),". Для счётчика, где каждая цифра прокатывается отдельно, есть ",n.jsx(e.a,{href:"?path=/docs/components-counter--%D0%B4%D0%BE%D0%BA%D1%83%D0%BC%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F",children:"RollingNumber"}),"."]}),`
`,n.jsxs(e.p,{children:["Figma: отдельного компонента нет, это анимация в коде; используется в подсказке над ",n.jsx(e.a,{href:"https://www.figma.com/design/Enj0CUGKB1uJvXiWt7Vu8P/Design-System---Mtravel-2.0?node-id=398-1345",rel:"nofollow",children:"slider_range 398:1345"}),"."]}),`
`,n.jsx(r,{of:i}),`
`,n.jsx(c,{of:i}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`import { SwapNumber } from '@mtravel/ui';

<SwapNumber value={price} format={(v) => \`\${v.toLocaleString('ru-RU')} ⃀\`} />
<SwapNumber value={date.getTime()} step={86_400_000} format={(t) => formatDate(t)} />
`})}),`
`,n.jsx(e.h2,{id:"движение",children:"Движение"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Счёт на месте."})," Число идёт от старого значения к новому через промежуточные: больше — растёт, меньше — убывает. Цифры не уезжают и не размываются, меняется только текст."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Время одно на любой скачок:"})," 300 мс, ease-out cubic. Счёт стартует быстро и замедляется к концу, поэтому последние значения успеваешь прочитать. Сколько бы шагов ни было между числами, счёт не затягивается."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Один шаг"})," (1 → 2 участника, следующий день): считать нечего, новое значение просто встаёт на место."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Шаг сетки"})," ",n.jsx(e.code,{children:"step"}),": промежуточные значения — старое число плюс целые шаги. По умолчанию 1; для даты в миллисекундах — сутки, и дата пролистывается по дням."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Прерывание:"})," новое значение во время счёта продолжает счёт от числа на экране, без прыжка назад. Если значение бежит каждый кадр (тянут ползунок), число догоняет его."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Моноширинные цифры"})," (",n.jsx(e.code,{children:"tabular-nums"}),"): пока число считает, оно не дрожит, а ширина меняется, только когда меняется число разрядов."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Без лишних перерисовок:"})," кадры счёта пишутся прямо в DOM, React не перерисовывается 60 раз в секунду."]}),`
`,n.jsxs(e.li,{children:[n.jsx(e.strong,{children:"Reduced motion:"})," без счёта, новое значение появляется сразу."]}),`
`]}),`
`,n.jsx(e.h2,{id:"счёт-и-прокрутка-разрядов",children:"Счёт и прокрутка разрядов"}),`
`,n.jsx(r,{of:d}),`
`,n.jsx(e.p,{children:"RollingNumber катит каждую изменившуюся цифру, и при частой смене разряды мелькают. SwapNumber меняет только текст: число досчитывает до нового значения и держит ровную ширину."}),`
`,n.jsx(e.h2,{id:"кейсы",children:"Кейсы"}),`
`,n.jsx(r,{of:h}),`
`,n.jsx(e.p,{children:"Сумма над ползунком цены: по тапу досчитывает до 30 000."}),`
`,n.jsx(r,{of:x}),`
`,n.jsxs(e.p,{children:["Дата в фильтре: ",n.jsx(e.code,{children:"step={86_400_000}"}),", промежуточные значения — целые дни. «+2 недели» пролистывает 14 дней за 300 мс, «+1 день» просто меняет дату."]}),`
`,n.jsxs(e.p,{children:[n.jsx(e.code,{children:"SwapNumber"})," принимает ",n.jsx(e.code,{children:"ref"}),", ",n.jsx(e.code,{children:"className"}),", ",n.jsx(e.code,{children:"style"})," и остальные атрибуты на корневой ",n.jsx(e.code,{children:"<span>"}),". Для скринридера итоговое число сразу лежит в скрытом по визуалу тексте, считающий текст от скринридера спрятан."]}),`
`,n.jsx(m,{prefix:"--swap-number-"}),`
`,n.jsx(e.h2,{id:"токены",children:"Токены"}),`
`,n.jsxs(e.p,{children:["Своих цветов и размеров у компонента нет: шрифт и цвет наследуются от родителя, а время и кривая счёта заданы токенами ",n.jsx(e.code,{children:"--swap-number-*"})," выше. Токены Figma не используются."]})]})}function P(s={}){const{wrapper:e}={...t(),...s.components};return e?n.jsx(e,{...s,children:n.jsx(o,{...s})}):o(s)}export{P as default};
