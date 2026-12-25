# [Technologies](https://developer.apple.com/design/human-interface-guidelines/technologies) — интеграции и границы

Открывай этот справочник, когда продукт связан с одной из технологий. Ссылки ведут к требованиям и рекомендациям Apple для соответствующего опыта. Практические выводы в таблице не означают, что в браузере есть одноимённый API. Для реальной интеграции проверь текущую документацию поставщика, доступность на целевой платформе и работающий путь при отказе. Не показывай фирменную кнопку до настройки соответствующего сервиса.

## Учётные записи, доступ и покупки

| Статья | Что проверить |
|---|---|
| [Sign in with Apple](https://developer.apple.com/design/human-interface-guidelines/sign-in-with-apple) | Запрашивай вход, когда понятна его польза. Используй официальный вариант кнопки. Учитывай скрытый email, связь с существующей записью, отмену и возврат в прерванный сценарий. |
| [ID Verifier](https://developer.apple.com/design/human-interface-guidelines/id-verifier) | Определи, достаточно ли самого факта проверки без передачи реквизитов. Сообщи получателя и перечень запрашиваемых данных, дождись явного запуска. |
| [Apple In-App Purchase](https://developer.apple.com/design/human-interface-guidelines/apple-in-app-purchase) | Разделяй системную покупку приложения и веб-оплату. До подтверждения видны состав, сумма списания, срок и условия продления. Состояние приобретения восстанавливается после возврата. |
| [Apple Pay](https://developer.apple.com/design/human-interface-guidelines/apple-pay) | Проверь доступность через интеграцию. Используй предоставленную кнопку для оплаты, проверь итог и отмену платёжного окна. При недоступности есть другой путь покупки. |
| [Tap to Pay on iPhone](https://developer.apple.com/design/human-interface-guidelines/tap-to-pay-on-iphone) | Отдельный сценарий продавца. Раздели подготовку устройства, приём платежа и результат. Ошибка или прерывание должны оставлять понятный способ выяснить статус. |
| [Wallet](https://developer.apple.com/design/human-interface-guidelines/wallet) | Для билета на первом плане событие, время и способ прохода. Официальное добавление применяй к действующему пропуску. Обработай повтор, обновление и истечение срока. |
| [iCloud](https://developer.apple.com/design/human-interface-guidelines/icloud) | Отличай состояние устройства от подтверждённой синхронизации. Предусмотри работу без сети, конфликт двух правок, нехватку места и последствия удаления для других устройств. |

## Обработка данных и коммуникация

| Статья | Что проверить |
|---|---|
| [Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) | Объясни возможности и ограничения, что отправляется и куда. Дай остановить генерацию, проверить и изменить результат до применения. Предусмотри ручной путь и сохранность исходного текста. |
| [Machine learning](https://developer.apple.com/design/human-interface-guidelines/machine-learning) | Уточни, насколько прогноз влияет на решение. Дай исправлять рекомендации и управлять сигналами персонализации. Сохрани возможность находить новое за пределами модели. |
| [Siri](https://developer.apple.com/design/human-interface-guidelines/siri) | Для голосового сценария используй названия с экрана, короткое самодостаточное подтверждение и понятный способ исправить неоднозначность без визуальной опоры. |
| [VoiceOver](https://developer.apple.com/design/human-interface-guidelines/voiceover) | Проверь реальное чтение заголовков, названий, групп и состояния, переходы по ссылкам, сообщения об изменении контента. Декор исключи из дерева доступности. |
| [iMessage apps and stickers](https://developer.apple.com/design/human-interface-guidelines/imessage-apps-and-stickers) | Сформируй понятное компактное превью, основной переход и локализованное описание изображения. Редактирование оставь в достаточно просторном представлении. |
| [SharePlay](https://developer.apple.com/design/human-interface-guidelines/shareplay) | Обозначь, что синхронно и кто управляет сеансом. Раздели общую позицию и личные настройки комфорта, проверь запоздалое подключение, выход и повторный вход. |
| [Game Center](https://developer.apple.com/design/human-interface-guidelines/game-center) | Дай доступ к достижениям вне активной игры. Покажи правила зачёта, продвижение и сравнимую группу участников. Продумай паузу при открытии другой поверхности. |

## Медиа, объекты и среда

| Статья | Что проверить |
|---|---|
| [AirPlay](https://developer.apple.com/design/human-interface-guidelines/airplay) | Предпочитай встроенные средства воспроизведения. Передавай ожидаемое содержимое, сохрани управление при смене приёмника и проверяй возврат на устройство. |
| [ShazamKit](https://developer.apple.com/design/human-interface-guidelines/shazamkit) | Перед распознаванием объясни обращение к микрофону, покажи факт записи и останови её вместе с задачей. Хранение истории — отдельный выбор. |
| [Live Photos](https://developer.apple.com/design/human-interface-guidelines/live-photos) | Отмечай подвижный материал и состояние его загрузки. Дай статичный кадр без поддержки и сохрани исходник при редактировании или экспорте. |
| [Photo editing](https://developer.apple.com/design/human-interface-guidelines/photo-editing) | Покажи результат до сохранения, позволь сравнить с оригиналом и защитить несохранённые изменения при выходе. |
| [Maps](https://developer.apple.com/design/human-interface-guidelines/maps) | Свяжи метки с доступным списком и выбранным объектом. Сгруппируй перекрывающиеся точки. Дай поиск без геолокации и оставь видимой атрибуцию карты. |
| [Augmented reality](https://developer.apple.com/design/human-interface-guidelines/augmented-reality) | До входа проверь устройство, предложи 2D-вариант. Дай подсказки размещения, восстановление при потере отслеживания и очевидный выход. |
| [NFC](https://developer.apple.com/design/human-interface-guidelines/nfc) | Укажи, что приближать и когда чтение завершено. При несовместимости, запрете или тайм-ауте дай ссылку либо ввод кода. |
| [HomeKit](https://developer.apple.com/design/human-interface-guidelines/homekit) | Показывай дом, комнату и устройство. Отделяй отправленную команду от показания устройства. Предусмотри несколько домов и недоступность принадлежности. |

## Специальные контексты

| Статья | Что проверить |
|---|---|
| [Always On](https://developer.apple.com/design/human-interface-guidelines/always-on) | В пассивном режиме сохрани знакомое расположение, останови лишнее движение, скрой чувствительные детали и обозначь актуальность данных. |
| [App Clips](https://developer.apple.com/design/human-interface-guidelines/app-clips) | Вход по ссылке или коду приводит прямо к короткой задаче. Дай завершить её до предложения установки и регистрации, если они не нужны. |
| [Mac Catalyst](https://developer.apple.com/design/human-interface-guidelines/mac-catalyst) | При переносе сенсорного продукта на большой экран пересмотри плотность, панели, команды, работу с файлами и несколько окон. Сверь доступность всех исходных действий. |
| [CarPlay](https://developer.apple.com/design/human-interface-guidelines/carplay) | Учитывай ограничения внимания и специализированные системные шаблоны. Не требуй взаимодействия с телефоном во время поездки. Обычный сайт не заменяет проверенную интеграцию. |
| [CareKit](https://developer.apple.com/design/human-interface-guidelines/carekit) | Подбирай формат под задачу — отметка, последовательность шагов или журнал. Покажи, что записано, когда и кому это доступно. |
| [HealthKit](https://developer.apple.com/design/human-interface-guidelines/healthkit) | Объясни, какие показатели используются, по какой причине и на какой срок. Не подменяй недоступное измерение нулём. |
| [ResearchKit](https://developer.apple.com/design/human-interface-guidelines/researchkit) | Раздели знакомство с исследованием, проверку участия, информированное согласие и запросы доступа. Предусмотри ясный выход и объяснение дальнейшей судьбы данных. |
