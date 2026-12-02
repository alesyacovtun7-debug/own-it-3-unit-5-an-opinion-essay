# GURU — own it 3 unit 5 an opinion essay

Англоязычная игра для устной практики с подростком. Уровень A2+/B1, по теме Environment и Writing an opinion essay из Own It! 3. Все игровые ответы ученик произносит вслух. Тренер слушает и даёт обратную связь.

## Запуск

Распакуйте архив целиком и откройте `index.html` в браузере. Для игры достаточно файлов в папке. Все иллюстрации и фирменный логотип загружаются локально.

## Языковая встреча на 15 минут

| Время | Задание |
| --- | --- |
| 6 минут | **Build Your Argument.** Прочитайте образец. Ученик выбирает тему, произносит мнение, причину, пример и условное предложение, затем объединяет их в короткий аргумент. Можно пропускать темы и возвращаться к ним. |
| 8 минут | **Save Your Town.** После образца ученик выбирает два проекта в пределах миллиона долларов. На экране Present your plan он защищает решение 2–3 минуты. Тренер в роли инвестора может открыть один дополнительный вопрос. |
| 1 минута | **Finish session.** Тренер вручную отмечает пять критериев обратной связи. Время каждого этапа ориентировочное. |

В первом задании **Cleaner Transport** кнопка **Compare with a model answer** под утверждением открывает готовый аргумент для сверки после устного ответа. Повторное нажатие сворачивает образец.

Семь целевых выражений выделены светло-зелёным. По данному в задании списку выбраны *In my view*, *Some people believe that*, *Furthermore*, *In addition to this*, *However*, *For instance* и *To sum up*. Если в используемом издании выделена другая семёрка, замените значения в наборе `targets` в `script.js`.

На компьютере языковая панель закреплена справа и прокручивается независимо. На узком экране она находится под заданием. Кнопка с книгой в верхней строке переносит к выражениям, а Back to task возвращает к заданию.

## Прогресс

Игра хранит выбранный уровень, текущую тему, этапы аргумента, отмеченные фразы, проекты, этап защиты, вопрос инвестора и итоговые отметки в `localStorage` браузера. Остаток фонда рассчитывается из сохранённого выбора. Отметки первого уровня привязаны к теме. Reset challenge очищает только эту тему, Reset selection возвращает деньги в фонд, Restart начинает новую встречу.

Для продолжения откройте игру по прежнему адресу в том же браузере. В режиме с запретом локального хранилища прогресс сохраняется до закрытия страницы. Цены проектов условные.

## Публикация

- **GitHub Pages.** Поместите содержимое этой папки в корень публикующей ветки. В Settings → Pages включите Deploy from a branch и выберите ветку и /(root). [Инструкция GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- **Netlify.** Перетащите распакованную папку, внутри которой находится `index.html`, в Netlify Drop. Сборка не требуется. [Инструкция Netlify](https://docs.netlify.com/deploy/create-deploys/)
- **Сайт GURU.** Разместите файлы в папке `/games/a-greener-tomorrow/` сайта и вставьте блок ниже. При размещении на другом домене подставьте опубликованный URL в атрибут `src`.

```html
<iframe
  src="/games/a-greener-tomorrow/index.html"
  title="GURU — own it 3 unit 5 an opinion essay"
  width="100%"
  height="820"
  style="display:block; border:0; height:90dvh; min-height:420px">
</iframe>
```

## Файлы

- `index.html` — точка входа и постоянная навигация.
- `styles.css` — оформление, адаптивная сетка и анимации. Учитывается настройка уменьшенного движения.
- `script.js` — содержание заданий, выбор проектов, логика игры и сохранение.
- `assets/images/` — авторские игровые иллюстрации, элементы панорамы и текстура бумаги.
- `assets/images/guru-logo.png` — фирменный логотип GURU.

<details>
<summary>Промпты для иллюстраций</summary>

Иллюстрации созданы встроенным ImageGen по текстовому художественному описанию. Атласы разделены на отдельные локальные WebP. Отдельный файл визуального референса во вложении отсутствовал.

**Три темы и демонстрационная река**

Original highly detailed Japanese hand-painted anime background art, art-directed Japanese environmental travel field journal. Plein-air gouache pigments, fine warm graphite contours, softly granulated paper, lush deep and silvery foliage, teal rivers, sky blue, cream sunlight, distant atmospheric mountains, tasteful nuanced colors, sophisticated teenage audience. Edge-to-edge art. No lettering, no captions or typography anywhere, no UI. One production art atlas in LANDSCAPE 3:2, precisely 2 columns x 2 rows of equally sized landscape illustrations, touching edge to edge, split exactly at midlines, zero borders. TOP LEFT: sunny narrow Japanese street in a mountain village with a parked turquoise step-through bicycle prominent in foreground, wooden storefronts, flowers, sweeping tree canopy. TOP RIGHT: traditional tiled Japanese houses with modern blue solar panels on roofs, gardens and mountains. BOTTOM LEFT: sunlit secondhand clothing boutique, garments hanging on rails at a wooden shop front and leafy planters, a terracotta awning. BOTTOM RIGHT: intimate view of sunlit Japanese forest river with several translucent discarded plastic shopping bags caught in the shallows in foreground incl one hanging on a low branch, stone bridge, soft sun overhead. Make each a complete immersive cinematic scene, NO gutters.

**Шесть проектов**

Original highly detailed Japanese hand-painted anime background art, art-directed Japanese environmental travel field journal. Plein-air gouache pigments, fine warm graphite contours, softly granulated paper, lush deep and silvery foliage, teal rivers, sky blue, cream sunlight, distant atmospheric mountains, tasteful nuanced colors, sophisticated teenage audience. Edge-to-edge art. No lettering, no captions or typography anywhere, no UI. One production art atlas in LANDSCAPE 3:2, precisely 3 columns by 2 rows, SIX equal SQUARE panels, no gaps or dividing lines; straight center-aligned boundaries. TOP LEFT: volunteers gathering litter on turquoise Japanese beach watching green hills. TOP MIDDLE: teenage gardeners planting young trees beside shovel and bucket, mountain forest. TOP RIGHT: dark blue solar panel farm with Japanese town in background. BOTTOM LEFT: elegant sika deer and crane in Japanese nature reserve with timber observation hut. BOTTOM MIDDLE: eco recycling pavilion with row of sorted colored recycling containers under timber roof, flower garden. BOTTOM RIGHT: teal bicycle and curving scenic reddish cycle trail along a Japanese river. All centered.

**Панорама Харумори**

Original highly detailed Japanese hand-painted anime background art, art-directed Japanese environmental travel field journal. Plein-air gouache pigments, fine warm graphite contours, softly granulated paper, lush deep and silvery foliage, teal rivers, sky blue, cream sunlight, distant atmospheric mountains, tasteful nuanced colors, sophisticated teenage audience. Edge-to-edge art. No lettering, no captions or typography anywhere, no UI. Single very wide landscape cinematic panoramic illustration of Harumori for a narrative Japanese environmental town map. Elevated oblique birds-eye view from low green foothills looking toward summertime coastal Japan. Wide horizontal composition with luminous cyan sky in upper fifth, layered alpine mountain silhouettes, tranquil light teal ocean shoreline at far left, winding silver-blue river from center horizon crossing lower right, charming timber village houses and small stone bridge near middle and to right, some green flat clearings at front. Densely detailed scalloped ochre and green fields, natural sunlight and faint paper grain. A true single continuous scenic panorama suitable for a wide banner crop. Aspect ratio 3:1.

**Предметы и объекты для панорамы**

Original highly detailed Japanese hand-painted anime background art, art-directed Japanese environmental travel field journal. Plein-air gouache pigments, fine warm graphite contours, softly granulated paper, lush deep and silvery foliage, teal rivers, sky blue, cream sunlight, distant atmospheric mountains, tasteful nuanced colors, sophisticated teenage audience. Edge-to-edge art. No lettering, no captions or typography anywhere, no UI. One beautifully painted naturalist's inventory cutout illustration atlas on TRANSPARENT background with EXACTLY FOUR COLUMNS and THREE ROWS of equally sized cells, perfectly aligned on the invisible grid. Each separate item centered with ample transparent padding, full object visible, NO labels, NO text. First row left to right: 1 olive clothbound field notebook with pencil, 2 vintage brass desk lamp, 3 tilted cream-bordered small blue mountain landscape photograph, 4 bright young sapling in small earth clump. Second row left to right: 1 tiny turquoise clean coastal cove with white seafoam and shining water, 2 miniature grove of deciduous trees, 3 pair of blue solar panels on green field, 4 Japanese wildlife watching hut beside a deer. Third row left to right: 1 small green-roof recycling pavilion with recycling bins, 2 small curved ochre cycleway and teal bicycle on grassy verge, 3 detailed botanical pressed leafy branch of rounded green leaves at a diagonal, 4 vintage brass compass with cream face. All in same Japanese watercolor travel sketch style with fine graphite linework. Rows 2 and 3 first two objects are isometric miniature terrain features for compositing over a panorama. Transparent outside individual objects. Format 4:3 landscape.

</details>
