import de from './de.js'
import fr from './fr.js'

const ru = {
  "GPS route": "GPS-маршрут",
  "Racing": "Гонки",
  "Drifting": "Дрифт",
  "Remaining road distance": "Оставшееся расстояние по дороге",
  "GPS destination": "Пункт назначения GPS",
  "Current lap": "Текущий круг",
  "Best lap time": "Лучшее время круга",
  "Lap or finish result": "Круг или результат на финише",
  "Last completed drift chain": "Очки за последнюю серию",
  "Best drift chain": "Лучшая серия дрифта",
  "Current drift or last result": "Дрифт или последний результат",
  "Unknown variable: {field}": "Неизвестная переменная: {field}",
  "{field} was shortened to fit Discord.": "Поле {field} сокращено до лимита Discord.",
  "{field} is invalid or too long.": "Поле {field} содержит неверное или слишком длинное значение.",
  "{field} must be a valid HTTPS URL.": "В поле {field} нужна корректная HTTPS-ссылка.",
  "Saved settings were not loaded: {field}": "Сохранённые настройки не загружены: {field}",
  'General': 'Основное', 'Profiles': 'Профили', 'Text': 'Текст', 'Images': 'Изображения',
  'Buttons & timer': 'Кнопки и таймер', 'Rules': 'Правила', 'Preview': 'Предпросмотр',
  'AdvancedRPC settings': 'Настройки AdvancedRPC', 'Retry': 'Повторить', 'Discard unsaved edits': 'Отменить несохранённые изменения',
  'Connecting to AdvancedRPC…': 'Подключение к AdvancedRPC…', 'Starting…': 'Запуск…',
  'Interface and local player': 'Интерфейс и локальный игрок', 'Interface language': 'Язык интерфейса',
  'Use game language': 'Язык игры', 'Local player to track': 'Игрок для отображения в статусе',
  'Player 1 is the main player. In Split Screen, choose the player whose vehicle and telemetry should appear in Discord. Only one activity is published for your Discord account.': 'Игрок 1 — основной игрок. В режиме разделённого экрана выберите игрока, чью машину и телеметрию нужно показывать в Discord. Для вашего аккаунта публикуется только один статус.',
  'Joined local players: {players}': 'Подключённые локальные игроки: {players}',
  'The selected player has no vehicle. Vehicle fields will use their fallback values.': 'У выбранного игрока нет машины. Для данных автомобиля будут использованы запасные значения.',
  'Connection': 'Подключение', 'Enabled': 'Включено', 'Connection mode': 'Режим подключения',
  'BeamNG Native': 'Встроенный RPC BeamNG', 'Custom Application': 'Своё приложение',
  'Discord Application ID': 'Application ID приложения Discord', 'Your application ID': 'ID вашего приложения',
  'Start AdvancedRPC Bridge.exe from the mod download. It runs in the Windows system tray and connects the game to Discord. Right-click its tray icon and enable Start with Windows for automatic startup. Keep the EXE in a permanent folder; if you move it, enable startup again from the new location.': 'Запустите AdvancedRPC Bridge.exe из выпуска мода. Мост работает в трее Windows и соединяет игру с Discord. Для автозапуска нажмите правой кнопкой по значку и включите Start with Windows. Храните EXE в постоянной папке; после перемещения включите автозапуск повторно из нового расположения.',
  'Set up a Discord application': 'Как настроить приложение Discord',
  'Open discord.com/developers/applications in your browser, create an application and copy its Application ID from General Information. Paste that public ID above. Keep the Discord desktop app running.': 'Откройте discord.com/developers/applications в браузере, создайте приложение и скопируйте Application ID из General Information. Вставьте этот публичный ID выше. Приложение Discord на компьютере должно быть запущено.',
  'Add images under Rich Presence → Art Assets, then use their keys in Images. Public HTTPS image URLs also work. No account token or client secret is needed.': 'Добавьте изображения в Rich Presence → Art Assets, затем укажите их ключи на вкладке «Изображения». Можно также использовать публичные HTTPS-ссылки. Токен аккаунта и секрет приложения не нужны.',
  'Update interval (seconds)': 'Интервал обновления (секунды)',
  "Default: 5 seconds. Map, vehicle and career activity changes take priority. Rapid changes are combined to stay within Discord's update limit; Discord can delay what other users see.": 'По умолчанию — 5 секунд. Смена карты, машины и занятия в карьере обновляется в первую очередь. Частые изменения объединяются с учётом лимита Discord; другие пользователи могут увидеть обновление с задержкой.',
  'Speed units': 'Единицы скорости', 'Use game settings': 'Как в настройках игры', 'Metric (km/h)': 'Метрические (км/ч)', 'Imperial (mph)': 'Имперские (мили/ч)', 'Reconnect': 'Переподключить',
  'Profile selection': 'Выбор профиля', 'Automatic profile rules': 'Автоматические правила профилей', 'Fallback profile': 'Запасной профиль', 'Active profile': 'Активный профиль',
  'The first matching rule wins. If nothing matches, the fallback profile is used.': 'Используется первое подходящее правило. Если совпадений нет, включается запасной профиль.',
  'This profile stays active until you select another one.': 'Этот профиль будет активен, пока вы не выберете другой.',
  'Your profiles': 'Ваши профили', 'Edit profile': 'Редактируемый профиль', 'Profile name': 'Название профиля',
  'New': 'Создать', 'Duplicate': 'Дублировать', 'Move up': 'Выше', 'Move down': 'Ниже', 'Delete': 'Удалить', 'Confirm delete': 'Подтвердить удаление', 'Reset profile': 'Сбросить профиль', 'Confirm reset': 'Подтвердить сброс',
  'Ready presets': 'Готовые профили', 'Preset': 'Шаблон', 'Add an automatic rule': 'Добавить автоматическое правило', 'Create from preset': 'Создать из шаблона',
  'Creates a new editable profile. Its rule is added above existing rules. Automatic rules must be enabled in General.': 'Создаётся новый профиль, который можно редактировать. Его правило добавляется в начало списка. Автоматические правила нужно включить на вкладке «Основное».',
  'Import / export': 'Импорт и экспорт', 'Profile JSON': 'JSON профиля', 'Export selected': 'Экспортировать выбранный', 'Import as new': 'Импортировать как новый',
  'Profile JSON contains appearance settings only. Copy an export or paste a profile to import it as a new entry.': 'JSON профиля содержит только настройки оформления. Скопируйте экспорт или вставьте JSON для импорта в отдельный профиль.',
  'Editing profile': 'Редактируемый профиль', 'This profile is not currently active. Select it in General or assign an automatic rule.': 'Этот профиль сейчас не активен. Выберите его на вкладке «Основное» или назначьте автоматическое правило.',
  'Activity text': 'Текст активности', 'Details — first line': 'Details — первая строка', 'State — second line': 'State — вторая строка',
  'Activity name (empty uses application name)': 'Название активности (пусто — название приложения)', 'Activity type': 'Тип активности', 'Member-list status text': 'Статус в списке участников',
  'Playing': 'Играет', 'Listening': 'Слушает', 'Watching': 'Смотрит', 'Competing': 'Соревнуется', 'Application name': 'Название приложения', 'State': 'Вторая строка', 'Details': 'Первая строка', 'Details link': 'Ссылка первой строки', 'State link': 'Ссылка второй строки',
  'Custom activity names, activity types and clickable text are available in Custom Application mode.': 'Своё название активности, тип активности и ссылки в тексте доступны в режиме «Своё приложение».',
  'Rotating text': 'Чередование текста', 'Rotate text': 'Чередовать текст', 'Rotation interval (seconds)': 'Интервал смены текста (секунды)', 'Details variants — one per line': 'Варианты Details — по одному на строку', 'State variants — one per line': 'Варианты State — по одному на строку',
  'Variables': 'Переменные', 'Insert into': 'Вставить в поле',
  'Use {variable} or {variable|fallback}. Missing values use the fallback or N/A. Select a field below, then click a variable to append it.': 'Используйте {variable} или {variable|запасной текст}. Если данных нет, отображается запасной текст или N/A. Выберите поле ниже и нажмите на переменную, чтобы добавить её.',
  'Career supports exploring, walking, missions, deliveries, tutorials and part shopping. Use {career_activity}, {career_money}, {career_beamxp}, {career_level} and {career_profile}, or select a career context in Rules.': 'Карьера поддерживает исследование мира, ходьбу, задания, доставки, обучение и покупку деталей. Используйте {career_activity}, {career_money}, {career_beamxp}, {career_level}, {career_profile} или выберите контекст карьеры в правилах.',
  'Images and captions': 'Изображения и подписи',
  'Use assets uploaded to your application or a public HTTPS image URL. BeamNG asset keys are not shared with your application.': 'Используйте изображения, загруженные в ваше приложение, или публичную HTTPS-ссылку. Ключи изображений BeamNG недоступны вашему приложению.',
  'Use BeamNG asset keys, such as lvl_italy or lvl_utah, or a public HTTPS image URL. {map_asset} selects a supported map image automatically.': 'Используйте ключи BeamNG, например lvl_italy или lvl_utah, либо публичную HTTPS-ссылку. {map_asset} автоматически выбирает изображение поддерживаемой карты.',
  'Paste a direct HTTPS link to an image, including PNG, JPEG, WebP or GIF. Captions appear when someone hovers over the image in Discord. Captions support variables such as {map} and {vehicle}; leave them empty to hide them.': 'Вставьте прямую HTTPS-ссылку на PNG, JPEG, WebP или GIF. Подписи появляются при наведении на изображение в Discord. В них работают переменные, например {map} и {vehicle}. Оставьте подпись пустой, чтобы скрыть её.',
  'Large image URL or asset key': 'Ссылка или ключ большого изображения', 'Large image caption (on hover)': 'Подпись большого изображения (при наведении)',
  'Small image URL or asset key': 'Ссылка или ключ малого изображения', 'Small image caption (on hover)': 'Подпись малого изображения (при наведении)',
  'Large image click destination (optional)': 'Ссылка при нажатии на большое изображение', 'Small image click destination (optional)': 'Ссылка при нажатии на малое изображение',
  'Map images': 'Изображения карт', 'Vehicle images': 'Изображения машин', 'Map ID': 'ID карты', 'Vehicle model ID': 'ID модели машины',
  'Overrides the large image for an exact map ID, such as italy or west_coast_usa.': 'Заменяет большое изображение для точного ID карты, например italy или west_coast_usa.',
  'Overrides the small image for an exact model ID, including modded vehicles.': 'Заменяет малое изображение для точного ID модели, включая модификации машин.',
  'Image key or HTTPS URL': 'Ключ изображения или HTTPS-ссылка', 'Remove mapping': 'Удалить соответствие', 'Add mapping': 'Добавить соответствие',
  'Image URL check': 'Проверка изображений', 'Check images': 'Проверить изображения', 'Retry images': 'Загрузить повторно', 'Checking…': 'Проверка…', 'Large image': 'Большое изображение', 'Small image': 'Малое изображение', 'Not checked': 'Не проверено',
  'Checks the resolved images for this profile and current map or vehicle. Asset keys cannot be checked in the game preview. A successful preview does not guarantee that Discord can fetch the image.': 'Проверяются изображения с учётом переменных и соответствий текущей карте или машине. Ключи ресурсов нельзя проверить в предпросмотре игры. Успешная загрузка здесь не гарантирует загрузку в Discord.',
  'No image set.': 'Изображение не задано.', 'Asset key: {source}. Check its availability in Discord.': 'Ключ ресурса: {source}. Проверьте его доступность в Discord.',
  'BeamNG blocks external URL checks. The link format is valid; check the image in Discord.': 'BeamNG блокирует внешнюю проверку URL. Формат ссылки корректен; проверьте изображение в Discord.',
  'Use a direct HTTPS URL without spaces or credentials.': 'Используйте прямую HTTPS-ссылку без пробелов, логина и пароля.',
  'The image source exceeds the {limit}-byte limit for this connection mode.': 'Адрес изображения превышает лимит {limit} байт для выбранного режима подключения.',
  'Image loaded: {width} × {height}.': 'Изображение загружено: {width} × {height}.', 'The server returned HTTP {status}.': 'Сервер вернул HTTP {status}.',
  'The URL returned {type}, not an image.': 'По ссылке получен файл типа {type}, а не изображение.',
  'The check timed out. Retry or use another image host.': 'Время проверки истекло. Повторите попытку или используйте другой хостинг изображений.',
  'The image could not be loaded. The URL may be unavailable or blocked by BeamNG. Discord loads it independently.': 'Не удалось загрузить изображение. Ссылка может быть недоступна или заблокирована в BeamNG. Discord загружает его отдельно.', 'Check cancelled.': 'Проверка отменена.',
  'Buttons, Discord timers and party size require Custom Application mode. You can prepare these settings now; Native mode publishes text and images.': 'Кнопки, таймеры Discord и размер группы требуют режима «Своё приложение». Их можно настроить заранее; встроенный RPC публикует текст и изображения.',
  'Buttons': 'Кнопки', 'Button {number} enabled': 'Кнопка {number} включена', 'Label': 'Надпись', 'HTTPS URL': 'HTTPS-ссылка', 'Remove button': 'Удалить кнопку', 'Add button': 'Добавить кнопку',
  'Timer': 'Таймер', 'Timer mode': 'Режим таймера', 'Countdown duration (seconds)': 'Длительность обратного отсчёта (секунды)',
  'Hidden': 'Скрыт', 'Session elapsed': 'Время с начала сессии', 'Map elapsed': 'Время на карте', 'Profile elapsed': 'Время активности профиля', 'Countdown': 'Обратный отсчёт',
  'Timers keep their start time between activity updates. Countdown starts when the profile becomes active. BeamMP party size is shown automatically when both the player count and limit are available.': 'Начальное время таймера сохраняется при обновлении статуса. Обратный отсчёт начинается при активации профиля. Размер группы BeamMP появляется автоматически, если известны число игроков и вместимость сервера.',
  'Automatic rules enabled': 'Автоматические правила включены', 'Rule {number}': 'Правило {number}', 'Use profile': 'Использовать профиль', 'Game context': 'Игровой контекст',
  'Any map': 'Любая карта', 'Any vehicle': 'Любая машина', 'Minimum km/h': 'Минимальная скорость, км/ч', 'Maximum km/h': 'Максимальная скорость, км/ч', 'Pause state': 'Состояние паузы', 'Any': 'Любое', 'Paused': 'На паузе', 'Running': 'Без паузы', 'Remove rule': 'Удалить правило', 'Add rule': 'Добавить правило',
  'Rules are checked from top to bottom. Every condition in a rule must match. Map and vehicle filters use exact IDs; leave a filter empty to accept any value. Speed limits are always in km/h.': 'Правила проверяются сверху вниз. Должны совпасть все условия. Для карты и машины укажите точный ID или оставьте поле пустым. Скорость в правилах всегда задаётся в км/ч.',
  'Active RLS job or event': 'Активная работа или событие RLS',
  'RLS Career Overhaul uses the same career variables. Use {rls_activity} for its active job or event, or the RLS preset and rule for a separate profile.': 'RLS Career Overhaul использует те же переменные карьеры. Для активной работы или события используйте {rls_activity}; для отдельного профиля доступны шаблон и условие RLS.',
  'Main menu': 'Главное меню', 'Loading': 'Загрузка', 'Free roam': 'Свободная езда', 'Career': 'Карьера', 'Deliveries': 'Доставки', 'Career missions': 'Задания карьеры', 'Part shopping': 'Покупка деталей', 'Career tutorial': 'Обучение карьере', 'Career walking': 'Ходьба в карьере', 'Career garage': 'Гараж карьеры', 'Mission': 'Задание', 'Scenario': 'Сценарий', 'Editor': 'Редактор', 'Photo mode': 'Фоторежим', 'Replay': 'Повтор', 'Walking': 'Ходьба', 'Split Screen': 'Разделённый экран',
  'Preview profile': 'Профиль для предпросмотра', 'Your Discord application': 'Ваше приложение Discord', 'Countdown timer': 'Обратный отсчёт', 'Elapsed timer': 'Прошедшее время', 'players': 'игроков',
  'BeamNG could not display an external image in this preview. Discord loads images independently; this does not mean Discord rejected the URL. Use a public, direct HTTPS image URL.': 'BeamNG не смог показать внешнее изображение. Discord загружает его отдельно, поэтому это не означает отказ Discord. Используйте публичную прямую HTTPS-ссылку.',
  'Preview uses current game data. Hover over either image or placeholder to see its caption. BeamNG may block external image previews. Discord controls the final layout. Viewing a profile does not activate it.': 'Предпросмотр использует текущие игровые данные. Наведите курсор на изображение или заглушку, чтобы увидеть подпись. BeamNG может блокировать внешние изображения. Итоговое оформление определяет Discord. Просмотр профиля не делает его активным.',
  'Connection and live data': 'Подключение и игровые данные', 'Last submitted': 'Последняя отправка', 'Discord acknowledgement': 'Подтверждение Discord', 'Current activity accepted': 'Текущая активность принята', 'Not yet confirmed': 'Пока не подтверждено', 'Not exposed by the native BeamNG API': 'Недоступно через встроенный API BeamNG', 'Outgoing activity': 'Отправляемая активность', 'Not sent': 'Не отправлялось',
  'Confirm reset all': 'Подтвердить полный сброс', 'Reset defaults': 'Сбросить настройки', 'Saving…': 'Сохранение…', 'Unsaved changes': 'Есть несохранённые изменения', 'Applied, not saved to disk': 'Применено, но не записано на диск', 'Changes save automatically': 'Изменения сохраняются автоматически',
  'Context-aware activity description': 'Описание текущего занятия', 'Map or menu description': 'Название карты или меню', 'Map name': 'Название карты', 'Map identifier': 'Идентификатор карты', 'BeamNG map asset key': 'Ключ изображения карты BeamNG', 'Vehicle brand and name': 'Марка и название машины', 'Vehicle model identifier': 'Идентификатор модели машины', 'Vehicle configuration': 'Конфигурация машины', 'Game mode': 'Режим игры', 'Mission or scenario': 'Задание или сценарий', 'Speed with selected units': 'Скорость в выбранных единицах', 'Speed in km/h': 'Скорость в км/ч', 'Speed in mph': 'Скорость в милях/ч', 'Engine RPM': 'Обороты двигателя', 'Gear': 'Передача', 'Fuel percentage': 'Остаток топлива в процентах', 'Engine state': 'Состояние двигателя', 'In-game time': 'Игровое время', 'Session duration': 'Длительность сессии', 'Time on this map': 'Время на текущей карте', 'BeamMP server name': 'Название сервера BeamMP', 'Connected players': 'Число игроков на сервере', 'Server player limit': 'Вместимость сервера', 'Simulation pause state': 'Состояние паузы симуляции', 'Current career activity': 'Текущее занятие в карьере', 'Career balance': 'Баланс в карьере', 'Career BeamXP': 'Опыт BeamXP в карьере', 'Career BeamXP level': 'Уровень BeamXP в карьере', 'Career profile name': 'Название профиля карьеры', 'Tracked local player number': 'Номер выбранного локального игрока', 'Local player count': 'Число локальных игроков', 'Split Screen game mode': 'Режим разделённого экрана',
  'Starting AdvancedRPC': 'Запуск AdvancedRPC', 'Connected to Discord': 'Подключено к Discord', 'Connecting to Discord...': 'Подключение к Discord…', 'BeamNG Discord connection is available': 'Встроенное подключение BeamNG к Discord доступно', 'Waiting for the BeamNG Discord connection': 'Ожидание подключения BeamNG к Discord',
  'Start AdvancedRPC Bridge.exe from the mod download.': 'Запустите AdvancedRPC Bridge.exe из выпуска мода.',
  'Enable AdvancedRPC in Mod Manager, then retry.': 'Включите AdvancedRPC в менеджере модов и повторите попытку.',
  'AdvancedRPC did not respond. Retry the operation.': 'AdvancedRPC не ответил. Повторите действие.',
  'Settings changed repeatedly. Retry saving.': 'Настройки изменились во время сохранения. Повторите попытку.',
  'The settings controller did not respond.': 'Контроллер настроек не ответил.', 'Settings changed. Please repeat this action.': 'Настройки изменились. Повторите действие.',
  'AdvancedRPC is disabled. BeamNG controls your activity.': 'AdvancedRPC выключен. Статусом управляет BeamNG.',
  'Enable Rich Presence and Discord Rich Presence in BeamNG settings.': 'Включите Rich Presence и Discord Rich Presence в настройках BeamNG.', 'Enter your Discord Application ID to connect.': 'Введите Application ID вашего приложения Discord.',
  'Discord API is not available in this game build.': 'API Discord недоступен в этой сборке игры.',
  'Another extension replaced the Discord API. Disable the conflicting presence mod and reload Lua.': 'Другой мод заменил API Discord. Отключите конфликтующий мод статуса и перезагрузите Lua.',
  'Unsupported settings format.': 'Неподдерживаемый формат настроек.', 'Invalid connection mode.': 'Неверный режим подключения.', 'Invalid units.': 'Неверные единицы измерения.', 'Invalid interface language.': 'Неверный язык интерфейса.', 'Choose a local player from 1 to 64.': 'Выберите локального игрока от 1 до 64.',
  'Application ID must contain 17 to 20 digits.': 'Application ID должен содержать от 17 до 20 цифр.', 'Update interval must be 1 to 60 seconds.': 'Интервал обновления должен быть от 1 до 60 секунд.', 'Keep between 1 and 50 profiles.': 'Допустимо от 1 до 50 профилей.',
  'Invalid or duplicate profile ID.': 'Неверный или повторяющийся ID профиля.', 'Profile names must contain 1 to 80 bytes.': 'Название профиля должно занимать от 1 до 80 байт.', 'Profile text is limited to 512 bytes per field.': 'Текст профиля ограничен 512 байтами на поле.', 'Images require an asset key or HTTPS URL.': 'Для изображения нужен ключ ресурса или HTTPS-ссылка.', 'Invalid activity type or status display.': 'Неверный тип активности или отображения статуса.', 'Invalid timer mode.': 'Неверный режим таймера.', 'Countdown must be 1 second to 7 days.': 'Обратный отсчёт должен длиться от 1 секунды до 7 дней.', 'Rotation interval must be 15 to 300 seconds.': 'Интервал смены текста должен быть от 15 до 300 секунд.',
  'Use up to 30 rotation lines.': 'Допустимо не более 30 вариантов текста.', 'Invalid rotation line.': 'Неверный вариант текста.', 'Use up to 100 image mappings.': 'Допустимо не более 100 соответствий изображений.', 'Invalid image mapping.': 'Неверное соответствие изображения.', 'Discord supports up to two buttons.': 'Discord поддерживает не более двух кнопок.', 'Invalid button label or HTTPS URL.': 'Неверная надпись кнопки или HTTPS-ссылка.', 'Select an existing fallback profile.': 'Выберите существующий запасной профиль.', 'Use up to 100 automatic rules.': 'Допустимо не более 100 автоматических правил.', 'Invalid rule ID.': 'Неверный ID правила.', 'Invalid automatic rule.': 'Неверное автоматическое правило.', 'Invalid rule filter.': 'Неверный фильтр правила.', 'Speed limits must be positive numbers or empty.': 'Границы скорости должны быть неотрицательными числами или пустыми.', 'Minimum speed must not exceed maximum speed.': 'Минимальная скорость не может превышать максимальную.',
  'Invalid settings patch.': 'Неверные изменения настроек.', 'The profile no longer exists.': 'Этот профиль больше не существует.', 'The 50-profile limit has been reached.': 'Достигнут лимит в 50 профилей.', 'Choose an available preset.': 'Выберите доступный шаблон.', 'Keep at least one profile.': 'Необходимо оставить хотя бы один профиль.', 'Invalid profile move.': 'Нельзя переместить профиль в эту позицию.', 'Unknown profile action.': 'Неизвестное действие с профилем.', 'Import a profile JSON smaller than 256 KB.': 'Размер JSON профиля должен быть меньше 256 КБ.', 'This is not a supported AdvancedRPC profile export.': 'Это не поддерживаемый экспорт профиля AdvancedRPC.', 'An incomplete button was omitted.': 'Незаполненная кнопка не отправлена.',
  'Saved settings could not be read. Your file has been preserved.': 'Не удалось прочитать настройки. Ваш файл сохранён без изменений.',
}

const contexts = {
  rls_career: 'RLS Career Overhaul',
  route: 'GPS route', race: 'Racing', drift: 'Drifting', any: 'Any', menu: 'Main menu', loading: 'Loading', freeroam: 'Free roam', career: 'Career', career_delivery: 'Deliveries', career_mission: 'Career missions', career_shopping: 'Part shopping', career_tutorial: 'Career tutorial', career_walking: 'Career walking', career_garage: 'Career garage', mission: 'Mission', scenario: 'Scenario', editor: 'Editor', photo: 'Photo mode', replay: 'Replay', walking: 'Walking', beammp: 'BeamMP', splitscreen: 'Split Screen',
}

export const contextLabel = value => contexts[value] || value
export const dictionaries = { ru, de, fr }
export function resolveLanguage(value = 'auto', gameLanguage = 'en') {
  const code = String(value === 'auto' ? gameLanguage : value).toLowerCase().split(/[-_]/)[0]
  return Object.prototype.hasOwnProperty.call(dictionaries, code) ? code : 'en'
}

export function translate(text, language, values) {
  if (typeof text !== 'string') return text
  const dictionary = dictionaries[language]
  let result = dictionary && Object.prototype.hasOwnProperty.call(dictionary, text) ? dictionary[text] : text
  if (dictionary && result === text) {
    for (const [pattern, template] of warnings) {
      const match = text.match(pattern)
      if (match) {
        const part = match[1]
        const detail = Object.prototype.hasOwnProperty.call(dictionary, part) ? dictionary[part] : part
        result = dictionary[template].replace('{field}', () => detail)
        break
      }
    }
  }
  return values ? result.replace(/\{(\w+)\}/g, (match, key) => values[key] === undefined ? match : String(values[key])) : result
}
const warnings = [
  [/^Unknown variable: (.+)$/, 'Unknown variable: {field}'],
  [/^(.+) was shortened to fit Discord\.$/, '{field} was shortened to fit Discord.'],
  [/^(.+) is invalid or too long\.$/, '{field} is invalid or too long.'],
  [/^(.+) (?:is not|must be) a valid HTTPS URL\.$/, '{field} must be a valid HTTPS URL.'],
  [/^Saved settings were not loaded: (.+)$/, 'Saved settings were not loaded: {field}'],
]
