# [Patterns](https://developer.apple.com/design/human-interface-guidelines/patterns) — сценарии и переходы

Выбери строки по задаче. Для каждого перехода выясни, что человек видит до ответа, куда попадёт при успехе и как продолжит при отказе. Ссылки ведут к рекомендациям Apple. В таблицах — их применение в браузере.

## Старт и возвращение

| Статья | Что реализовать и как проверить |
|---|---|
| [Launching](https://developer.apple.com/design/human-interface-guidelines/launching) | С первого кадра покажи структуру целевого экрана. Открой прямую ссылку в чистой вкладке, затем обнови её. Восстанови объект из URL раньше последнего локального выбора. |
| [Loading](https://developer.apple.com/design/human-interface-guidelines/loading) | Сначала отдай полезную часть, зарезервируй место под остальное. Покажи прогресс только при реальном ожидании. На медленном соединении переход к другому объекту не должен вернуть ответ первого. |
| [Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding) | Научи через первое успешное действие. Дай пропуск, отложи необязательные настройки, сохрани понятный способ повторить подсказку. |
| [Offering help](https://developer.apple.com/design/human-interface-guidelines/offering-help) | Подскажи следующий шаг в месте затруднения. Проверь доступ к подсказке с клавиатуры и на касании. При скрытии не теряй ввод и фокус. |
| [Managing accounts](https://developer.apple.com/design/human-interface-guidelines/managing-accounts) | Оставь гостевой путь, когда учётная запись не нужна. Покажи доступные варианты входа, поддержи менеджеры паролей и объясни последствия выхода, удаления и судьбу подписок. |
| [Settings](https://developer.apple.com/design/human-interface-guidelines/settings) | Начни с разумных значений. Часто меняемый параметр держи рядом с объектом. Для сохраняемой настройки обозначь область действия и способ сброса. |
| [Multitasking](https://developer.apple.com/design/human-interface-guidelines/multitasking) | В скрытой вкладке останови визуальные циклы. Сохрани незавершённое дело, при возвращении сверь актуальность данных. Не считай фон гарантией завершения запроса. |
| [Going full screen](https://developer.apple.com/design/human-interface-guidelines/going-full-screen) | Вход по явному действию. Сохрани управление и видимый выход. Сверяй состояние по fullscreenchange, обработай отказ и выход через Escape, верни прежний контекст. |

## Данные и управление изменениями

| Статья | Что реализовать и как проверить |
|---|---|
| [Searching](https://developer.apple.com/design/human-interface-guidelines/searching) | Покажи область поиска, запрос и фильтры. Различай отсутствие данных и отсутствие совпадений. Дай очистку, восстановление из «Назад» и защиту от устаревшего ответа. |
| [Entering data](https://developer.apple.com/design/human-interface-guidelines/entering-data) | Сократи повторный ввод. Дай видимые подписи, формат, подходящие inputmode и autocomplete. При ошибке сохрани введённое, свяжи сообщение с полем и не спорь с незавершённым вводом. |
| [Drag and drop](https://developer.apple.com/design/human-interface-guidelines/drag-and-drop) | До отпускания покажи допустимую цель и разницу между копированием и переносом. Добавь «Переместить в…» или кнопки шага. При отмене верни порядок, выделение и фокус. |
| [File management](https://developer.apple.com/design/human-interface-guidelines/file-management) | Различай локальный черновик, сохранённый документ и экспорт. Сообщай формат и причину отказа. Закрытие диалога выбора файла не удаляет прошлый выбор. |
| [Collaboration and sharing](https://developer.apple.com/design/human-interface-guidelines/collaboration-and-sharing) | Скажи, кто получит доступ и сможет ли редактировать. Различай отправку копии и приглашение. Проверь отзыв доступа, отмену системного меню и вариант без Web Share. |
| [Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo) | Укажи объект отмены, восстанови связанные данные и позицию. Не перехватывай стандартную отмену внутри поля. При необратимом действии предупреди до выполнения. |
| [Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data) | Сформулируй вопрос сравнения, выбери знакомое представление и сопоставимую шкалу. Подпиши единицы и дай точные значения без hover, например в таблице с заголовками строк. |
| [Printing](https://developer.apple.com/design/human-interface-guidelines/printing) | В печатном виде сохрани заголовок, текущий фильтр, данные, единицы и источник. Убери плавающие инструменты, проверь границы страниц и чёрно-белый вывод. |

## Обратная связь и прерывания

| Статья | Что реализовать и как проверить |
|---|---|
| [Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback) | Подтверди локальное действие в месте изменения. Для долгой операции назови состояние. Критическую ошибку оставь видимой до решения, сообщи, что затронуто и что делать дальше. |
| [Modality](https://developer.apple.com/design/human-interface-guidelines/modality) | Модальный шаг оправдан, если продолжение требует отдельного решения. Одна короткая задача, заголовок, закрытие, возврат фокуса. Для параллельной работы подойдёт встроенная панель. |
| [Managing notifications](https://developer.apple.com/design/human-interface-guidelines/managing-notifications) | Покажи ценность и частоту перед запросом разрешения. Разделяй события продукта и рекламу. Отказ не блокирует основное действие, отписка доступна в понятном месте. |
| [Ratings and reviews](https://developer.apple.com/design/human-interface-guidelines/ratings-and-reviews) | Проси отзыв после достигнутого результата. Предусмотри спокойный отказ, исключи повтор при каждом посещении и прерывание текущей задачи. |

## Медиа и длительные сеансы

| Статья | Что реализовать и как проверить |
|---|---|
| [Playing audio](https://developer.apple.com/design/human-interface-guidelines/playing-audio) | Звук начинает пользователь, изменение громкости ограничено проигрывателем. Обработай отклонение play(), прерывание, паузу и возврат. Отображай фактическое состояние. |
| [Playing video](https://developer.apple.com/design/human-interface-guidelines/playing-video) | Сохрани пропорции, субтитры, управление и место остановки. Проверь выход из полного экрана, недоступный источник и переход на другой ролик без наложения звука. |
| [Live-viewing apps](https://developer.apple.com/design/human-interface-guidelines/live-viewing-apps) | Различай прямой эфир, паузу и архив. Дай понятную команду возврата к эфиру. Просмотр программы не должен сбрасывать воспроизведение. |
| [Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics) | Вибрация может дополнить явное визуальное или текстовое подтверждение. При отсутствии поддержки и отключении эффекта действие остаётся понятным. |
| [Workouts](https://developer.apple.com/design/human-interface-guidelines/workouts) | Показывай только полезное в движении. Сделай паузу и завершение различимыми. Отмечай пропуски измерений, после остановки покажи итог и судьбу записи. |

## Разбор одного перехода

Для списка заказов с фильтром «В пути» человек открывает заказ, меняет адрес и возвращается. Пусть у списка и заказа будут адреса. Форму редактирования можно открыть внутри заказа. При неудаче сети оставь новый адрес в полях и предложи повтор. Отмена возвращает к прежнему адресу. После подтверждённого сохранения обнови и карточку, и строку. «Назад» должно привести к тому же фильтру, позиции и доступной цели фокуса. Если строка ушла из выборки, объясни это в списке и выбери ближайшую логичную цель.
