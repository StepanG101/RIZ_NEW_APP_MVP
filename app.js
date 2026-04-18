const tabs = [
    { id: "chats", title: "Чаты и отделы", subtitle: "Группы по отделам, общий чат, ветки ответов", badge: "Чаты", icon: "💬" },
    { id: "ideas", title: "Идеи и Q&A", subtitle: "Предложения в администрацию с переводом в Q&A", badge: "Идеи", icon: "💡" },
    { id: "events", title: "Мероприятия и созвоны", subtitle: "Запись на активности и групповая планерка", badge: "События", icon: "📅" },
    { id: "courses", title: "Курсы и FAQ", subtitle: "Курсы при достаточном участии в мероприятиях", badge: "Обучение", icon: "📘" },
    { id: "games", title: "Геймфикация и игры", subtitle: "Карты, викторины и заводские турниры", badge: "Игры", icon: "🎮" },
    { id: "profile", title: "Профиль и грейд", subtitle: "Прогресс сотрудника и текущий уровень", badge: "Профиль", icon: "👤" },
    { id: "leaderboard", title: "Рейтинг недели", subtitle: "Кто набирает больше всего баллов", badge: "Топ", icon: "🏆" },
    { id: "announcements", title: "Объявления", subtitle: "Новости и важные сообщения администрации", badge: "Новости", icon: "📢" }
];

const chatRooms = [
    {
        id: "common",
        name: "Общий чат завода",
        description: "Все сотрудники РИЗ",
        messages: [
            { author: "Мастер смены", text: "Напоминаю: завтра общая планерка в 09:00.", mine: false },
            {
                author: "Иван Петров",
                text: "Принял, буду на связи.",
                mine: true,
                thread: {
                    label: "2 ответа в ветке",
                    replies: [
                        { author: "Мастер смены", text: "Отлично, подготовьте вопросы к обсуждению." },
                        { author: "Иван Петров", text: "Хорошо, добавлю в заметки." }
                    ]
                }
            }
        ]
    },
    {
        id: "commerce",
        name: "Коммерческий отдел",
        description: "Снабжение и заявки",
        messages: [
            { author: "Коммерция", text: "Нужны уточнения по комплектующим на следующую неделю.", mine: false }
        ]
    },
    {
        id: "workshop",
        name: "Производство и рабочие",
        description: "Цеха, техкарты, смены",
        messages: [
            {
                author: "Бригадир",
                text: "Обсудим ускорение переналадки станка в ветке ниже.",
                mine: false,
                thread: {
                    label: "Открыть ветку",
                    replies: [{ author: "Слесарь", text: "Готов протестировать новый порядок смены инструмента." }]
                }
            }
        ]
    },
    {
        id: "safety",
        name: "Охрана труда",
        description: "Безопасность и регламенты",
        messages: [
            { author: "Инженер ОТ", text: "Проверьте чек-лист СИЗ перед сменой.", mine: false }
        ]
    }
];

const faq = [
    { q: "Как предложить идею по улучшению процесса?", a: "Во вкладке Идеи добавьте предложение. Администрация пометит статус и может перевести его в Q&A." },
    { q: "Как открыть курсы?", a: "Нужно минимум 60% участия в мероприятиях. После этого курсы становятся доступны для записи." },
    { q: "Как растет грейд?", a: "За мероприятия, курсы и активности начисляются баллы. При достижении порога грейд увеличивается." }
];

const state = {
    activeTab: "chats",
    activeChatId: "common",
    ideas: [
        { id: 1, text: "Добавить отдельный канал для быстрых заявок в коммерцию", status: "На рассмотрении", toQA: false },
        { id: 2, text: "Раз в неделю публиковать короткий отчет по простоям", status: "Одобрено", toQA: true }
    ],
    events: [
        { id: 1, title: "Субботник в инструментальном складе", date: "20.04", joined: false, points: 12 },
        { id: 2, title: "Производственная ретроспектива", date: "22.04", joined: true, points: 15 },
        { id: 3, title: "Мастер-класс по бережливому производству", date: "25.04", joined: false, points: 20 }
    ],
    courses: [
        { id: 1, title: "Основы TPM на РИЗ", points: 25, completed: false },
        { id: 2, title: "Коммуникация между цехом и коммерцией", points: 20, completed: false },
        { id: 3, title: "Безопасная переналадка оборудования", points: 30, completed: true }
    ],
    games: [
        {
            id: 1,
            title: "Быстрая партия в дурака после смены",
            points: 5,
            played: false,
            duration: "15-20 мин",
            format: "2-6 игроков",
            description: "Короткий карточный матч для разгрузки после смены.",
            image: "images/cat.png"
        },
        {
            id: 2,
            title: "Блиц-шашки: цех против коммерции",
            points: 7,
            played: false,
            duration: "10-15 мин",
            format: "1 на 1, турнирная сетка",
            description: "Быстрые партии между отделами с таблицей побед.",
            image: "images/dog.png"
        },
        {
            id: 3,
            title: "Викторина: история завода РИЗ",
            points: 10,
            played: true,
            duration: "20-25 мин",
            format: "Командный квиз",
            description: "Вопросы по истории завода, оборудованию и ключевым достижениям.",
            image: "images/fish.png"
        }
    ],
    points: 42,
    meetingJoined: false,
    handRaised: false,
    cameraEnabled: false,
    activeThreadKey: null,
    selectedGameId: null,
    announcements: [
        { id: 1, title: "Новая сменная форма готова к выдаче", text: "Получить можно в административном корпусе с 14:00 до 17:00.", type: "Важно" },
        { id: 2, title: "Изменение маршрута погрузчика в цехе №3", text: "С понедельника действует обновленный безопасный маршрут.", type: "Производство" },
        { id: 3, title: "Командный турнир по блиц-шашкам", text: "Стартует в пятницу после смены. Запись во вкладке игр.", type: "Событие" }
    ]
};

const gradeRules = [
    { label: "Стажер", min: 0 },
    { label: "Уверенный рабочий", min: 60 },
    { label: "Наставник линии", min: 120 },
    { label: "Лидер смены", min: 190 }
];

const attendanceThreshold = 60;

const tabsEl = document.getElementById("tabs");
const viewEls = document.querySelectorAll(".content-view");
const sectionTitleEl = document.getElementById("section-title");
const sectionSubtitleEl = document.getElementById("section-subtitle");
const headerBadgeEl = document.getElementById("header-badge");

const chatListEl = document.getElementById("chat-list");
const chatTitleEl = document.getElementById("chat-title");
const chatMetaEl = document.getElementById("chat-meta");
const messagesEl = document.getElementById("messages");
const messageInputEl = document.getElementById("message-input");
const sendMessageBtnEl = document.getElementById("send-message-btn");

const ideaInputEl = document.getElementById("idea-input");
const addIdeaBtnEl = document.getElementById("add-idea-btn");
const ideasListEl = document.getElementById("ideas-list");

const eventsListEl = document.getElementById("events-list");
const joinMeetingBtnEl = document.getElementById("join-meeting-btn");
const toggleCameraBtnEl = document.getElementById("toggle-camera-btn");
const raiseHandBtnEl = document.getElementById("raise-hand-btn");
const leaveMeetingBtnEl = document.getElementById("leave-meeting-btn");
const meetingStatusEl = document.getElementById("meeting-status");
const handIndicatorEl = document.getElementById("hand-indicator");
const cameraIndicatorEl = document.getElementById("camera-indicator");
const cameraStreamEl = document.getElementById("camera-stream");
const videoPlaceholderEl = document.getElementById("video-placeholder");
let cameraStream = null;

const coursesGateEl = document.getElementById("courses-gate");
const coursesListEl = document.getElementById("courses-list");
const faqListEl = document.getElementById("faq-list");

const gamesListEl = document.getElementById("games-list");
const gamePreviewTitleEl = document.getElementById("game-preview-title");
const gamePreviewDescriptionEl = document.getElementById("game-preview-description");
const gamePreviewMetaEl = document.getElementById("game-preview-meta");
const leaderboardListEl = document.getElementById("leaderboard-list");
const announcementsListEl = document.getElementById("announcements-list");

const statAttendanceEl = document.getElementById("stat-attendance");
const statGradeEl = document.getElementById("stat-grade");
const statPointsEl = document.getElementById("stat-points");

const profileGradeEl = document.getElementById("profile-grade");
const profilePointsEl = document.getElementById("profile-points");
const profileAttendanceEl = document.getElementById("profile-attendance");
const profileCoursesEl = document.getElementById("profile-courses");
const momentumTextEl = document.getElementById("momentum-text");
const pointsProgressEl = document.getElementById("points-progress");
const nextGradeHintEl = document.getElementById("next-grade-hint");
const quickActionBtnEls = document.querySelectorAll(".quick-btn");

init();

function init() {
    renderTabs();
    renderChats();
    renderIdeas();
    renderEvents();
    renderCourses();
    renderGames();
    renderFaq();
    renderAnnouncements();
    renderMeetingState();
    updateProgress();
    renderLeaderboard();
    bindQuickActions();

    sendMessageBtnEl.addEventListener("click", sendMessage);
    messageInputEl.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            sendMessage();
        }
    });

    addIdeaBtnEl.addEventListener("click", addIdea);

    joinMeetingBtnEl.addEventListener("click", () => {
        state.meetingJoined = true;
        state.handRaised = false;
        state.points += 4;
        renderMeetingState("Вы подключились к планерке.");
        updateProgress();
    });

    toggleCameraBtnEl.addEventListener("click", async () => {
        if (state.cameraEnabled) {
            disableCamera();
            renderMeetingState("Камера выключена.");
            return;
        }

        try {
            cameraStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
            cameraStreamEl.srcObject = cameraStream;
            state.cameraEnabled = true;
            renderMeetingState("Камера включена.");
        } catch (error) {
            renderMeetingState("Не удалось включить камеру. Проверьте разрешения браузера.");
        }
    });

    raiseHandBtnEl.addEventListener("click", () => {
        state.handRaised = !state.handRaised;
        if (state.handRaised) {
            state.points += 2;
            renderMeetingState("Рука поднята. Модератор видит ваш запрос.");
        } else {
            renderMeetingState("Рука опущена.");
        }
        updateProgress();
    });

    leaveMeetingBtnEl.addEventListener("click", () => {
        state.meetingJoined = false;
        state.handRaised = false;
        disableCamera();
        renderMeetingState("Вы вышли из созвона.");
    });
}

function renderTabs() {
    tabsEl.innerHTML = "";
    tabs.forEach((tab) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tab-btn";
        btn.innerHTML = `<span>${tab.icon}</span> ${tab.title}`;
        btn.classList.toggle("active", state.activeTab === tab.id);
        btn.addEventListener("click", () => setActiveTab(tab.id));
        tabsEl.appendChild(btn);
    });
}

function setActiveTab(tabId) {
    state.activeTab = tabId;
    renderTabs();
    viewEls.forEach((el) => {
        el.classList.toggle("active", el.dataset.view === tabId);
    });

    const tabConfig = tabs.find((tab) => tab.id === tabId);
    sectionTitleEl.textContent = tabConfig.title;
    sectionSubtitleEl.textContent = tabConfig.subtitle;
    headerBadgeEl.textContent = tabConfig.badge;
}

function renderChats() {
    chatListEl.innerHTML = "";

    chatRooms.forEach((room) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "chat-item";
        item.classList.toggle("active", state.activeChatId === room.id);
        item.innerHTML = `<strong>${room.name}</strong><p>${room.description}</p>`;
        item.addEventListener("click", () => {
            state.activeChatId = room.id;
            renderChats();
            renderMessages();
        });
        chatListEl.appendChild(item);
    });

    renderMessages();
}

function renderMessages() {
    const room = chatRooms.find((chat) => chat.id === state.activeChatId);
    chatTitleEl.textContent = room.name;
    chatMetaEl.textContent = `${room.messages.length} сообщений`;
    messagesEl.innerHTML = "";

    room.messages.forEach((msg, index) => {
        const messageEl = document.createElement("article");
        messageEl.className = `message${msg.mine ? " mine" : ""}`;
        messageEl.innerHTML = `<div class="meta">${msg.author}</div><div>${msg.text}</div>`;

        if (msg.thread) {
            const threadData = ensureThread(msg);
            const threadKey = `${room.id}-${index}`;
            const threadBtn = document.createElement("button");
            threadBtn.type = "button";
            threadBtn.className = "thread-link";
            threadBtn.textContent = state.activeThreadKey === threadKey
                ? "Скрыть ветку"
                : `${threadData.label} (${threadData.replies.length})`;
            threadBtn.addEventListener("click", () => {
                state.activeThreadKey = state.activeThreadKey === threadKey ? null : threadKey;
                renderMessages();
            });
            messageEl.appendChild(threadBtn);

            if (state.activeThreadKey === threadKey) {
                const threadPanel = document.createElement("div");
                threadPanel.className = "thread-panel";

                threadData.replies.forEach((reply) => {
                    const replyEl = document.createElement("div");
                    replyEl.className = "thread-reply";
                    replyEl.innerHTML = `<strong>${reply.author}</strong><p>${reply.text}</p>`;
                    threadPanel.appendChild(replyEl);
                });

                const composer = document.createElement("div");
                composer.className = "thread-composer";
                const input = document.createElement("input");
                input.type = "text";
                input.placeholder = "Ответить в ветку...";
                const sendBtn = document.createElement("button");
                sendBtn.type = "button";
                sendBtn.textContent = "Ответить";
                sendBtn.addEventListener("click", () => {
                    const text = input.value.trim();
                    if (!text) {
                        return;
                    }
                    threadData.replies.push({ author: "Иван Петров", text });
                    state.points += 1;
                    updateProgress();
                    renderMessages();
                });
                composer.appendChild(input);
                composer.appendChild(sendBtn);
                threadPanel.appendChild(composer);
                messageEl.appendChild(threadPanel);
            }
        }

        messagesEl.appendChild(messageEl);
    });
}

function sendMessage() {
    const text = messageInputEl.value.trim();
    if (!text) {
        return;
    }

    const room = chatRooms.find((chat) => chat.id === state.activeChatId);
    room.messages.push({ author: "Иван Петров", text, mine: true });
    messageInputEl.value = "";
    renderMessages();
}

function renderIdeas() {
    ideasListEl.innerHTML = "";
    state.ideas.forEach((idea) => {
        const row = document.createElement("div");
        row.className = "list-row";

        const statusClass = idea.toQA ? "success" : "pending";
        const actionTitle = idea.toQA ? "В Q&A" : "Перевести в Q&A";
        row.innerHTML = `
            <div>
                <strong>${idea.text}</strong>
                <p>Статус: ${idea.status}</p>
            </div>
            <div>
                <span class="pill ${statusClass}">${actionTitle}</span>
            </div>
        `;

        row.addEventListener("click", () => {
            if (!idea.toQA) {
                idea.toQA = true;
                idea.status = "Опубликовано как Q&A";
                state.points += 8;
                renderIdeas();
                updateProgress();
            }
        });

        ideasListEl.appendChild(row);
    });
}

function addIdea() {
    const text = ideaInputEl.value.trim();
    if (!text) {
        return;
    }

    state.ideas.unshift({
        id: Date.now(),
        text,
        status: "На рассмотрении",
        toQA: false
    });

    ideaInputEl.value = "";
    state.points += 5;
    renderIdeas();
    updateProgress();
}

function renderEvents() {
    eventsListEl.innerHTML = "";

    state.events.forEach((eventItem) => {
        const row = document.createElement("div");
        row.className = "list-row";
        row.innerHTML = `
            <div>
                <strong>${eventItem.title}</strong>
                <p>Дата: ${eventItem.date} • Баллы: +${eventItem.points}</p>
            </div>
        `;

        const actionBtn = document.createElement("button");
        actionBtn.type = "button";
        actionBtn.textContent = eventItem.joined ? "Вы записаны" : "Записаться";
        actionBtn.disabled = eventItem.joined;
        actionBtn.addEventListener("click", () => {
            eventItem.joined = true;
            state.points += eventItem.points;
            renderEvents();
            renderCourses();
            updateProgress();
        });

        row.appendChild(actionBtn);
        eventsListEl.appendChild(row);
    });
}

function renderMeetingState(message) {
    joinMeetingBtnEl.disabled = state.meetingJoined;
    toggleCameraBtnEl.disabled = !state.meetingJoined;
    raiseHandBtnEl.disabled = !state.meetingJoined;
    leaveMeetingBtnEl.disabled = !state.meetingJoined;
    toggleCameraBtnEl.textContent = state.cameraEnabled ? "Выключить камеру" : "Включить камеру";
    raiseHandBtnEl.textContent = state.handRaised ? "Опустить руку" : "Поднять руку";

    handIndicatorEl.textContent = state.handRaised ? "✋ Рука поднята" : "✋ Рука не поднята";
    handIndicatorEl.classList.toggle("active", state.handRaised);

    cameraIndicatorEl.textContent = state.cameraEnabled ? "📷 Камера включена" : "📷 Камера выключена";
    cameraIndicatorEl.classList.toggle("active", state.cameraEnabled);
    cameraIndicatorEl.classList.toggle("neutral", !state.cameraEnabled);

    videoPlaceholderEl.style.display = state.cameraEnabled ? "none" : "grid";

    if (message) {
        meetingStatusEl.textContent = message;
        return;
    }
    meetingStatusEl.textContent = state.meetingJoined ? "Вы в созвоне. Можно поднимать руку." : "Вы не в созвоне.";
}

function renderCourses() {
    coursesListEl.innerHTML = "";
    const attendance = getAttendancePercent();
    const unlocked = attendance >= attendanceThreshold;

    coursesGateEl.textContent = unlocked
        ? `Доступ открыт: участие ${attendance}%`
        : `Доступ закрыт: участие ${attendance}%. Нужно минимум ${attendanceThreshold}%.`;

    state.courses.forEach((course) => {
        const row = document.createElement("div");
        row.className = "list-row";
        row.innerHTML = `
            <div>
                <strong>${course.title}</strong>
                <p>Награда: +${course.points} баллов</p>
            </div>
        `;

        const actionBtn = document.createElement("button");
        actionBtn.type = "button";

        if (course.completed) {
            actionBtn.textContent = "Пройден";
            actionBtn.disabled = true;
        } else if (!unlocked) {
            actionBtn.textContent = "Закрыт";
            actionBtn.disabled = true;
            actionBtn.className = "ghost";
        } else {
            actionBtn.textContent = "Пройти";
            actionBtn.addEventListener("click", () => {
                course.completed = true;
                state.points += course.points;
                renderCourses();
                updateProgress();
            });
        }

        row.appendChild(actionBtn);
        coursesListEl.appendChild(row);
    });
}

function renderFaq() {
    faqListEl.innerHTML = "";
    faq.forEach((item) => {
        const block = document.createElement("article");
        block.className = "faq-item";
        block.innerHTML = `<strong>${item.q}</strong><p>${item.a}</p>`;
        faqListEl.appendChild(block);
    });
}

function renderGames() {
    gamesListEl.innerHTML = "";
    state.games.forEach((game) => {
        const row = document.createElement("div");
        row.className = "list-row";
        row.innerHTML = `
            <div>
                <strong>${game.title}</strong>
                <p>Командный бонус: +${game.points} баллов</p>
            </div>
        `;

        const controls = document.createElement("div");
        controls.className = "row-actions";

        const openBtn = document.createElement("button");
        openBtn.type = "button";
        openBtn.className = "ghost";
        openBtn.textContent = "Открыть";
        openBtn.addEventListener("click", () => {
            state.selectedGameId = game.id;
            renderGamePreview();
        });

        const actionBtn = document.createElement("button");
        actionBtn.type = "button";
        actionBtn.textContent = game.played ? "Сыграно" : "Играть";
        actionBtn.disabled = game.played;
        actionBtn.addEventListener("click", () => {
            game.played = true;
            state.points += game.points;
            renderGames();
            updateProgress();
        });

        controls.appendChild(openBtn);
        controls.appendChild(actionBtn);
        row.appendChild(controls);
        gamesListEl.appendChild(row);
    });

    renderGamePreview();
}

function renderGamePreview() {
    const selectedGame = state.games.find((game) => game.id === state.selectedGameId);

    if (!selectedGame) {
        gamePreviewTitleEl.textContent = "Выберите игру";
        gamePreviewDescriptionEl.textContent = "Нажмите «Открыть», чтобы посмотреть правила и состав.";
        gamePreviewMetaEl.innerHTML = "";
        return;
    }

    gamePreviewTitleEl.textContent = selectedGame.title;
    gamePreviewDescriptionEl.textContent = selectedGame.description;
    gamePreviewMetaEl.innerHTML = `
        <span class="preview-image-wrap"><img class="preview-image" src="${selectedGame.image}" alt="${selectedGame.title}"></span>
        <span class="pill pending">${selectedGame.format}</span>
        <span class="pill">${selectedGame.duration}</span>
        <span class="pill success">Бонус: +${selectedGame.points}</span>
    `;
}

function updateProgress() {
    const attendance = getAttendancePercent();
    const grade = getGradeByPoints(state.points);
    const completedCourses = state.courses.filter((course) => course.completed).length;
    const nextRule = gradeRules.find((rule) => rule.min > state.points);
    const pointsToNext = nextRule ? nextRule.min - state.points : 0;

    statAttendanceEl.textContent = `${attendance}%`;
    statGradeEl.textContent = grade;
    statPointsEl.textContent = String(state.points);

    profileGradeEl.textContent = grade;
    profilePointsEl.textContent = String(state.points);
    profileAttendanceEl.textContent = `${attendance}%`;
    profileCoursesEl.textContent = String(completedCourses);

    pointsProgressEl.style.width = `${Math.min(100, Math.round((state.points / 190) * 100))}%`;
    nextGradeHintEl.textContent = nextRule
        ? `До грейда "${nextRule.label}" осталось ${pointsToNext} баллов`
        : "Максимальный грейд достигнут. Отличный результат!";

    momentumTextEl.textContent = getMomentumText(attendance, completedCourses);
    renderLeaderboard();
}

function getAttendancePercent() {
    const joined = state.events.filter((eventItem) => eventItem.joined).length;
    if (state.events.length === 0) {
        return 0;
    }
    return Math.round((joined / state.events.length) * 100);
}

function getGradeByPoints(points) {
    let grade = gradeRules[0].label;
    gradeRules.forEach((rule) => {
        if (points >= rule.min) {
            grade = rule.label;
        }
    });
    return grade;
}

function disableCamera() {
    if (cameraStream) {
        cameraStream.getTracks().forEach((track) => track.stop());
    }
    cameraStream = null;
    cameraStreamEl.srcObject = null;
    state.cameraEnabled = false;
}

function bindQuickActions() {
    quickActionBtnEls.forEach((btn) => {
        btn.addEventListener("click", () => {
            const tabId = btn.dataset.jumpTab;
            if (tabId) {
                setActiveTab(tabId);
            }
        });
    });
}

function ensureThread(message) {
    if (typeof message.thread === "object" && message.thread.replies) {
        return message.thread;
    }
    if (typeof message.thread === "string") {
        message.thread = { label: message.thread, replies: [] };
        return message.thread;
    }
    message.thread = { label: "Ветка", replies: [] };
    return message.thread;
}

function getMomentumText(attendance, completedCourses) {
    if (attendance >= 80 && completedCourses >= 2) {
        return "Отлично: у вас лидерский темп, команда видит ваш вклад.";
    }
    if (attendance >= 60 || completedCourses >= 1) {
        return "Хороший темп: продолжайте, вы близко к следующему грейду.";
    }
    return "Разгон: запишитесь на мероприятие и откройте первую игру.";
}

function renderLeaderboard() {
    if (!leaderboardListEl) {
        return;
    }
    const grade = getGradeByPoints(state.points);
    const people = [
        { name: "Иван Петров", dept: "Мехобработка", points: state.points, grade },
        { name: "Мария Соколова", dept: "Коммерция", points: 84, grade: "Уверенный рабочий" },
        { name: "Алексей Вьюгин", dept: "ОТК", points: 76, grade: "Уверенный рабочий" },
        { name: "Олег Серебров", dept: "Склад", points: 63, grade: "Уверенный рабочий" }
    ].sort((a, b) => b.points - a.points);

    leaderboardListEl.innerHTML = "";
    people.forEach((person, index) => {
        const row = document.createElement("div");
        row.className = "list-row";
        row.innerHTML = `
            <div>
                <strong>#${index + 1} ${person.name}</strong>
                <p>${person.dept} • ${person.grade}</p>
            </div>
            <span class="pill success">${person.points} баллов</span>
        `;
        leaderboardListEl.appendChild(row);
    });
}

function renderAnnouncements() {
    if (!announcementsListEl) {
        return;
    }
    announcementsListEl.innerHTML = "";
    state.announcements.forEach((item) => {
        const row = document.createElement("article");
        row.className = "faq-item";
        row.innerHTML = `
            <div class="announcement-head">
                <strong>${item.title}</strong>
                <span class="pill pending">${item.type}</span>
            </div>
            <p>${item.text}</p>
        `;
        announcementsListEl.appendChild(row);
    });
}

