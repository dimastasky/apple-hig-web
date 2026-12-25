# [Components](https://developer.apple.com/design/human-interface-guidelines/components) — выбор по поведению

Содержание, организация, команды, переходы, представление, ввод, состояние, системные поверхности. В таблицах собраны веб-эквиваленты и границы переносимости. Для сложного виджета сверь [клавиатурную модель WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/). У нативного HTML-элемента сначала используй встроенное поведение.

**Быстрый выбор.** Новый адрес — ссылка. Локальная команда — кнопка. Единственный вариант из нескольких — группа radio или select. Независимые ответы в форме — checkbox. Изменяемый режим инструмента — кнопка с aria-pressed. Области одной страницы, между которыми переключаются на месте, могут быть вкладками. Внешне все эти элементы могут выглядеть одинаково.

## [Content](https://developer.apple.com/design/human-interface-guidelines/content)

| HIG | Как применить |
|---|---|
| [Charts](https://developer.apple.com/design/human-interface-guidelines/charts) | Выбирай отметки по задаче. Для сравнения величин длиной столбцов начинай шкалу с нуля, для тренда обозначай диапазон оси. Дай вывод и точные данные в доступной форме. |
| [Image views](https://developer.apple.com/design/human-interface-guidelines/image-views) | Для изображения используй img или picture. Если нажатие открывает детали, помести его в подписанную ссылку или кнопку. Текст поверх фото проверяй при смене кадра. |
| [Text views](https://developer.apple.com/design/human-interface-guidelines/text-views) | Разрешай выделение и копирование полезного текста. Для многострочного ввода используй textarea, для чтения — заголовки, абзацы, списки. |
| [Web views](https://developer.apple.com/design/human-interface-guidelines/web-views) | Встраивай только нужную область сторонней страницы. Дай iframe описательный title, путь к оригиналу и понятный выход из вложенной навигации. |

## [Layout and organization](https://developer.apple.com/design/human-interface-guidelines/layout-and-organization)

| HIG | Как применить |
|---|---|
| [Boxes](https://developer.apple.com/design/human-interface-guidelines/boxes) | Объединяй связанные поля через fieldset и legend. Для визуальных подгрупп часто достаточно общей оси и отступа. |
| [Collections](https://developer.apple.com/design/human-interface-guidelines/collections) | Для визуального выбора используй сетку с устойчивыми ключами. Сохрани порядок чтения, видимый выбор и понятную цель при перестроении. |
| [Column views](https://developer.apple.com/design/human-interface-guidelines/column-views) | Для последовательного углубления в каталоге сохраняй цепочку от корня. На узком экране показывай один уровень и путь к родителю. |
| [Disclosure controls](https://developer.apple.com/design/human-interface-guidelines/disclosure-controls) | Для дополнительных сведений подойдут details и summary. Для собственной кнопки синхронизируй aria-expanded с видимостью и свяжи её с областью. |
| [Labels](https://developer.apple.com/design/human-interface-guidelines/labels) | Отличай статическую подпись от метки поля. Свяжи label с input, оставь значимое значение доступным для копирования. |
| [Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables) | Одна последовательность — список. Сравнение по нескольким осям — table, caption и th с нужным scope. При сортировке обозначь направление через aria-sort на активном заголовке. |
| [Lockups](https://developer.apple.com/design/human-interface-guidelines/lockups) | Собери постер, подпись и действие в одну предсказуемую цель. Оставь место под фокус и длинное название. Не дублируй имя в alt и подписи. |
| [Outline views](https://developer.apple.com/design/human-interface-guidelines/outline-views) | В дереве сохрани открытые ветки. Для обычной иерархии достаточно вложенных списков с раскрытием. Роль tree уместна только с соответствующей навигацией стрелками. |
| [Split views](https://developer.apple.com/design/human-interface-guidelines/split-views) | Синхронизируй выделение в списке и детали. После сужения окна возврат из деталей восстанавливает позицию в списке. |
| [Tab views](https://developer.apple.com/design/human-interface-guidelines/tab-views) | Для родственных панелей обеспечь tablist, tab и tabpanel, связь id, выбранность и один Tab-стоп в списке. Стрелки перемещают фокус. Для медленных панелей активируй Enter или пробелом. |

## [Menus and actions](https://developer.apple.com/design/human-interface-guidelines/menus-and-actions)

| HIG | Как применить |
|---|---|
| [Activity views](https://developer.apple.com/design/human-interface-guidelines/activity-views) | Вызови системную отправку из явного действия. При отсутствии поддержки предложи ссылку для копирования. Отмена меню не равна ошибке отправки. |
| [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) | Дай заметное нажатие и видимый фокус. Выдели наиболее вероятное безопасное действие, отдели разрушительное. В форме явно укажи тип каждой кнопки. |
| [Context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus) | Вторичный клик ускоряет доступ к короткому набору команд объекта. Все они достижимы также без правого клика или долгого касания. |
| [Dock menus](https://developer.apple.com/design/human-interface-guidelines/dock-menus) | Из системного Dock переносится быстрый доступ к частым задачам. Если есть веб-панель, оставь видимые имена и стабильные цели при увеличении значков. |
| [Edit menus](https://developer.apple.com/design/human-interface-guidelines/edit-menus) | Сохрани выделение, копирование, вставку и стандартную отмену браузера. Различай «Убрать из списка» и «Удалить файл». |
| [Home Screen quick actions](https://developer.apple.com/design/human-interface-guidelines/home-screen-quick-actions) | Для установленного веб-приложения рассмотри ярлыки манифеста только при поддержке. Веди к стабильной задаче, доступной также из сайта. |
| [Menus](https://developer.apple.com/design/human-interface-guidelines/menus) | Группируй родственные команды. Обычная навигация сайта остаётся списком ссылок. Роль menu требует управления фокусом, стрелок, активации и выхода через Escape. |
| [Ornaments](https://developer.apple.com/design/human-interface-guidelines/ornaments) | Для постоянно нужных инструментов рядом с рабочей областью сохрани привязку к объекту. При малой высоте убери перекрытие содержимого. |
| [Pop-up buttons](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons) | Покажи текущее значение из взаимоисключающих вариантов. Для плоского списка с одним выбором начни с подписанного select. |
| [Pull-down buttons](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons) | «Экспортировать» может открывать набор команд для разных форматов. Частое действие оставь доступным напрямую, вторичные собери рядом. |
| [The menu bar](https://developer.apple.com/design/human-interface-guidelines/the-menu-bar) | Для сложного редактора сгруппируй команды в привычном порядке и отрази состояние панелей. Оставь команды браузера доступными и в полном экране. |
| [Toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars) | Стабильно разделяй возврат, команды над объектом и завершение. При сжатии переноси редкие команды в «Ещё». Для role=toolbar реализуй и клавиатурное поведение. |

## [Navigation and search](https://developer.apple.com/design/human-interface-guidelines/navigation-and-search)

| HIG | Как применить |
|---|---|
| [Path controls](https://developer.apple.com/design/human-interface-guidelines/path-controls) | Покажи текущую ветку через nav с названием, упорядоченным списком и ссылками на предков. Пометь текущий пункт. |
| [Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields) | Дай постоянное имя, пример области поиска, очистку и сообщение о числе результатов. При обновлении выдачи удержи ввод и фокус. |
| [Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars) | Для большого числа разделов сгруппируй неглубокую иерархию. При скрытии оставь способ вернуть список и видимый ориентир текущего раздела. |
| [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars) | Для равноправных разделов сайта сделай стабильный nav с адресами и aria-current="page". Оставляй раздел доступным при пустых данных. |
| [Token fields](https://developer.apple.com/design/human-interface-guidelines/token-fields) | Для редактора тегов покажи отдельные значения и именованные команды удаления. Сохрани набор текста, вставку и предсказуемый фокус после удаления. |

## [Presentation](https://developer.apple.com/design/human-interface-guidelines/presentation)

| HIG | Как применить |
|---|---|
| [Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets) | Если человек уже инициировал действие и должен выбрать способ, предложи короткий список вариантов с безопасным отказом. На узком экране проверь доступность последней команды. |
| [Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts) | Прерви работу только ради существенного решения. Назови объект, последствие и конкретные команды. Ставь начальный фокус на безопасную цель при угрозе потери данных. |
| [Page controls](https://developer.apple.com/design/human-interface-guidelines/page-controls) | Для последовательности покажи позицию и число страниц. У каждой точки есть имя и область нажатия. Кроме свайпа доступны предыдущая и следующая страницы. |
| [Panels](https://developer.apple.com/design/human-interface-guidelines/panels) | Инспектор меняет текущее содержимое без блокировки работы. Назови, что редактируется, и обновляй при смене объекта. |
| [Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers) | Небольшой выбор привязан к своей кнопке. Учитывай края окна и закрытие снаружи. Проверь Escape, повторное открытие и сохранение уже применённых изменений. |
| [Scroll views](https://developer.apple.com/design/human-interface-guidelines/scroll-views) | Сохрани естественную прокрутку. Намекни на продолжение за краем, избегай вложенных однонаправленных областей. Обеспечь видимость сфокусированного элемента под панелью. |
| [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) | Замкнутая короткая подзадача может открыться в dialog. Дай название, кнопку закрытия и возврат фокуса. Для длинного многошагового пути лучше собственный адрес. |
| [Windows](https://developer.apple.com/design/human-interface-guidelines/windows) | Разреши изменять размер окна и пользоваться привычными возможностями ссылок. Предупреди о вынужденном новом окне и обеспечь путь при блокировке. |

## [Selection and input](https://developer.apple.com/design/human-interface-guidelines/selection-and-input)

| HIG | Как применить |
|---|---|
| [Color wells](https://developer.apple.com/design/human-interface-guidelines/color-wells) | Начни с input type=color. Если точность важна, добавь подписанное текстовое значение для копирования и ввода. |
| [Combo boxes](https://developer.apple.com/design/human-interface-guidelines/combo-boxes) | Объясни, допустим ли произвольный ответ. Для собственной выдачи поддержи стрелки, Enter, Escape и программную связь поля со списком. Не перехватывай редактирование текста. |
| [Digit entry views](https://developer.apple.com/design/human-interface-guidelines/digit-entry-views) | Назови назначение кода. Сохрани ведущие нули через текстовое поле с inputmode=numeric. Для одноразового кода разреши вставку целиком и autocomplete=one-time-code. |
| [Image wells](https://developer.apple.com/design/human-interface-guidelines/image-wells) | Дай выбор файла, допустимые форматы, превью и удаление. Перетаскивание дополняет кнопку. Освобождай временный URL при замене. |
| [Pickers](https://developer.apple.com/design/human-interface-guidelines/pickers) | Упорядочь значения по смыслу. Дату вводи с учётом локали, для времени обозначь часовой пояс. Проверь крайние допустимые значения. |
| [Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls) | Для небольшого набора режимов одной области используй подписанную группу radio. Для панелей со своим содержимым рассмотри вкладки. Не смешивай команды и выбор. |
| [Sliders](https://developer.apple.com/design/human-interface-guidelines/sliders) | Ползунок удобен для приблизительного значения. Показывай результат и единицы в процессе. Для точного ввода добавь поле или шаги. |
| [Steppers](https://developer.apple.com/design/human-interface-guidelines/steppers) | Назови параметр в обеих командах, покажи шаг и границы. Изменяемое число видно между кнопками, длинный путь можно заменить вводом. |
| [Text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields) | Сохрани подпись после заполнения. Свяжи ошибку по aria-describedby, обозначь aria-invalid при выявленной ошибке. Проверяй диапазон и формат в подходящий момент. |
| [Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles) | У двоичного параметра стабильное имя и явное состояние. Для немедленного переключения уместен switch, для ответа формы — checkbox, для фиксируемой кнопки — aria-pressed. |
| [Virtual keyboards](https://developer.apple.com/design/human-interface-guidelines/virtual-keyboards) | Выбирай type, inputmode и enterkeyhint по задаче. Убедись, что последний ввод и отправка остаются достижимыми при появлении клавиатуры. |

## [Status](https://developer.apple.com/design/human-interface-guidelines/status)

| HIG | Как применить |
|---|---|
| [Activity rings](https://developer.apple.com/design/human-interface-guidelines/activity-rings) | Три кольца Apple передают конкретные виды физической активности одного человека. Для других метрик используй свои обозначения, подписи и обычные индикаторы. |
| [Gauges](https://developer.apple.com/design/human-interface-guidelines/gauges) | Для величины в известном диапазоне используй meter с границами, значением и единицей. Объясни значение порога текстом. |
| [Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators) | Для процесса используй progress с понятным именем. Убери value при неизвестном объёме. Когда возможно, дай отмену и объясни её последствия. |
| [Rating indicators](https://developer.apple.com/design/human-interface-guidelines/rating-indicators) | Различай среднюю оценку и ввод своей. Для ввода подойдёт группа radio с понятной шкалой, изменением и сбросом, если он предусмотрен. |

## [System experiences](https://developer.apple.com/design/human-interface-guidelines/system-experiences)

Эти поверхности принадлежат ОС. Для обычного сайта ниже указаны переносимые решения. В нативной интеграции сверь текущую поддержку целевой платформы.

| HIG | Что учесть |
|---|---|
| [App Shortcuts](https://developer.apple.com/design/human-interface-guidelines/app-shortcuts) | Опиши самодостаточную частую задачу коротким глаголом. Для веба подготовь вход в нужный контекст без автоматического выполнения опасной команды по URL. |
| [Complications](https://developer.apple.com/design/human-interface-guidelines/complications) | Для компактного индикатора выбери одно актуальное значение, время обновления и переход сразу к связанным деталям. |
| [Controls](https://developer.apple.com/design/human-interface-guidelines/controls) | У быстрой команды состояние меняется вместе с подтверждённым результатом. Обработай промежуточный статус и необходимость входа. |
| [Live Activities](https://developer.apple.com/design/human-interface-guidelines/live-activities) | Отслеживай конкретное событие от старта до завершения. Убери неактуальную активность, сохрани путь к итогам и скрой личные сведения на общих экранах. |
| [Notifications](https://developer.apple.com/design/human-interface-guidelines/notifications) | Один повод — одно краткое сообщение с полезным переходом. Для открытой страницы используй обратную связь в контексте. В превью исключи чувствительные данные. |
| [Snippets](https://developer.apple.com/design/human-interface-guidelines/snippets) | Короткое подтверждение должно само объяснять объект, действие и итог. Оставь подробности по запросу. |
| [Status bars](https://developer.apple.com/design/human-interface-guidelines/status-bars) | Системные часы и индикаторы остаются в ведении среды. Учитывай безопасные отступы и контраст верхнего края. |
| [Top Shelf](https://developer.apple.com/design/human-interface-guidelines/top-shelf) | В подборке возвращай к конкретному материалу. Дай статичную замену движущейся обложке и не рисуй ложных кнопок внутри изображения. |
| [Watch faces](https://developer.apple.com/design/human-interface-guidelines/watch-faces) | Для распространяемого оформления покажи превью, совместимость и полезное объяснение при невозможности установки. |
| [Widgets](https://developer.apple.com/design/human-interface-guidelines/widgets) | Для компактной сводки выбери одну цель, разумную частоту обновления и прямой переход. Предусмотри состояния без входа и без свежих данных. |
