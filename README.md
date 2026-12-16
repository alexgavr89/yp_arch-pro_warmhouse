# Project_template

Это шаблон для решения проектной работы. Структура этого файла повторяет структуру заданий. Заполняйте его по мере работы над решением.

# Задание 1. Анализ и планирование

<aside>

Чтобы составить документ с описанием текущей архитектуры приложения, можно часть информации взять из описания компании и условия задания. Это нормально.

</aside

### 1. Описание функциональности монолитного приложения

**Управление датчиками:**

- Система поддерживает: регистрацию датчиков;
- Пользователи могут: добавить новый датчик (POST /api/v1/sensors);

- Система поддерживает: получение списка всех датчиков;
- Пользователи могут: посмотреть параметры всех датчиков (GET /api/v1/sensors);

- Система поддерживает: получение датчика по ID;
- Пользователи могут: посмотреть параметры конткретного датчика (GET /api/v1/sensors/:id);
  
- Система поддерживает: обновление датчика;
- Пользователи могут: изменить все параметры датчика (PUT /api/v1/sensors/:id);
  
- Система поддерживает: удаление датчика;
- Пользователи могут: удалить датчик (DELETE /api/v1/sensors/:id);

**Передача показаний:**

- Система поддерживает: получение и сохранение показаний;
- Пользователи могут: отправить и сохранить температуру и статус датчика (PATCH /api/v1/temperature/:id/value);

**Мониторинг температуры:**

- Система поддерживает: получение температуры по месту нахождения;
- Пользователи могут: узнать температуру в конкретном помещение (GET /api/v1/temperature?location=);

- Система поддерживает: получение данных с датчика и сохранение в БД;
- Пользователи могут: получить обновленные данные с датчика при просмотре всех датчиков или датчика по ID (GET /api/v1/temperature/:id);

**Мониторинг сервиса:**

- Система поддерживает: health-check;
- Пользователи могут: проверить работоспособность сервиса;

### 2. Анализ архитектуры монолитного приложения

Язык: Go
База данных: PostgreSQL
Зависимости: gin для HTTP, pgx для БД

Архитектура - модульный монолит:
main.go - точка входа (подключение к БД, инициализация сервисов, роутинг, запуск/остановка сервера)
handlers - обработка запросов
services - клиент внешнего сервиса (получение информации с датчиков)
db - хранение данных датчиков
models - типы

### 3. Определение доменов и границы контекстов

Опишите здесь домены, которые вы выделили.

### **4. Проблемы монолитного решения**

Домен: Управление умным домом

Поддомен: управление датчиками
	Контекст: регистрация датчиков
	Контекст: изменение датчиков 
	Контекст: удаление датчиков 

Поддомен: телеметрия
	Контекст: обработка и хранение показаний датчика

Поддомен: мониторинг температуры
	Контекст: получение температуры с датчиков

### 5. Визуализация контекста системы — диаграмма С4

[Открыть `.puml`](./schemas/monorepo/c4-context_smart-home.puml)

[Открыть `.png`](./schemas/monorepo/c4-context_smart-home.png)

# Задание 2. Проектирование микросервисной архитектуры

**Диаграмма контейнеров (Containers)**

[Открыть `.puml`](./schemas/microservice/c4/c4-containers_smart-home.puml)

[Открыть `.png`](./schemas/microservice/c4/c4-containers_smart-home.png)

**Диаграмма компонентов (Components)**

[Открыть `.puml`](./schemas/microservice/c4/c4-components_smart-home_command-center.puml)

[Открыть `.png`](./schemas/microservice/c4/c4-components_smart-home_command-center.png)

**Диаграмма кода (Code)**

Выполнение команды - защита от повторов (command-center)

[Открыть `.puml`](./schemas/microservice/c4/c4-code_smart-home_seq-write.puml)

[Открыть `.png`](./schemas/microservice/c4/c4-code_smart-home_seq-write.png)

Выполнение команды - фоновая отправка команд (command-center)

[Открыть `.puml`](./schemas/microservice/c4/c4-code_smart-home_seq-outbox-publisher.puml)

[Открыть `.png`](./schemas/microservice/c4/c4-code_smart-home_seq-outbox-publisher.png)

Выполнение команды - обработка выполненной комманды (command-center)

[Открыть `.puml`](./schemas/microservice/c4/c4-code_smart-home_seq-ack.puml)

[Открыть `.png`](./schemas/microservice/c4/c4-code_smart-home_seq-ack.png)

# Задание 3. Разработка ER-диаграммы

Умный дом

[Открыть `.puml`](./schemas/microservice/er/er_smart-home_overview.puml)

[Открыть `.png`](./schemas/microservice/er/er_smart-home_overview.png)

Недвижимость и устройства

[Открыть `.puml`](./schemas/microservice/er/er_smart-home_property-devices.puml)

[Открыть `.png`](./schemas/microservice/er/er_smart-home_property-devices.png)

Данные и автоматизация

[Открыть `.puml`](./schemas/microservice/er/er_smart-home_data-automation.puml)

[Открыть `.png`](./schemas/microservice/er/er_smart-home_data-automation.png)

Уведомления

[Открыть `.puml`](./schemas/microservice/er/er_smart-home_notifications.puml)

[Открыть `.png`](./schemas/microservice/er/er_smart-home_notifications.png)

# Задание 4. Создание и документирование API

### 1. Тип API

**BFF (PWA):**
<br>
REST, WebSocket - cовместимость с браузером.

**Между микросервисами:**
<br>
gRPC (синхронные вызовы) - производительность.
<br>
Kafka (асинхронные вызовы) - шина является единой точкой получения событий.

**Устройства умного дома:**
<br>
MQTT - стандартный протокол.

### 2. Документация API

[Открыть](./docs/microservice/api/openapi.yaml)

# Задание 5. Работа с docker и docker-compose

temperature-api

[Открыть](./apps/temperature-api/package.json)

# **Задание 6. Разработка MVP**

device-service

[Открыть](./apps/device-service/package.json)
