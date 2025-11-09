// Ждем, пока загрузится вся структура HTML
document.addEventListener("DOMContentLoaded", () => {

    // --- СЧЕТЧИК И КНОПКИ ---
    const globalCountEl = document.getElementById("global-count");
    const btnAddLight = document.getElementById("btn-add-light");
    const btnFoundLight = document.getElementById("btn-found-light");

    // Имитируем обновление счетчика
    let currentCount = 14821;
    setInterval(() => {
        // Добавляем случайное число, чтобы имитировать активность
        currentCount += Math.floor(Math.random() * 3);
        globalCountEl.textContent = currentCount.toLocaleString('ru-RU');
    }, 2500); // Обновляем каждые 2.5 секунды

    // Нажатие на "Я ЗАЖЁГ СВЕТ"
    btnAddLight.addEventListener("click", () => {
        currentCount++; // Добавляем наш "вклад"
        globalCountEl.textContent = currentCount.toLocaleString('ru-RU');

        // Временно меняем текст кнопки
        btnAddLight.textContent = "✅ СПАСИБО, СВЕТОНОСЕЦ!";
        btnAddLight.disabled = true;

        // Возвращаем кнопку в исходное состояние через 2 секунды
        setTimeout(() => {
            btnAddLight.textContent = "+ Я ЗАЖЁГ СВЕТ";
            btnAddLight.disabled = false;
        }, 2000);
    });

    // Нажатие на "Я НАШЁЛ СВЕТ" (переход на другую страницу)
    btnFoundLight.addEventListener("click", () => {
        navigateToPage("page-found");
    });

    // --- ГЕНЕРАТОР ИСТИН ---
    const btnGetTruth = document.getElementById("btn-get-truth");
    const truthOutput = document.getElementById("truth-output");

    const truths = [
        "Твое 'сегодня' — не твое 'всегда'.",
        "Даже самый медленный подъем — это движение вверх.",
        "Не думай о вершине. Просто сделай этот шаг.",
        "Ты нужен(на) этому миру. Начни сегодня.",
        "Вдох — и всё в порядке. Выдох — и ты готов(а) к бою.",
        "Тьма не гасит свет. Свет лишь прогоняет тьму.",
        "Самое долгое путешествие начинается с самого незаметного шага.",
        "Ты сильнее, чем твоя самая тяжелая мысль."
    ];

    btnGetTruth.addEventListener("click", () => {
        const randomIndex = Math.floor(Math.random() * truths.length);
        truthOutput.textContent = `"${truths[randomIndex]}"`;
    });


    // --- ЛОГИКА НАВИГАЦИИ (ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ) ---
    const navButtons = document.querySelectorAll(".nav-btn, .btn-back");
    const pages = document.querySelectorAll(".page");

    function navigateToPage(pageId) {
        // Скрываем все страницы
        pages.forEach(page => {
            page.classList.remove("active");
        });
        
        // Показываем нужную
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add("active");
        }

        // Обновляем активную кнопку в навигации
        document.querySelectorAll(".nav-btn").forEach(btn => {
            btn.classList.remove("active");
            if (btn.dataset.target === pageId) {
                btn.classList.add("active");
            }
        });
    }

    navButtons.forEach(button => {
        button.addEventListener("click", () => {
            const targetPageId = button.dataset.target;
            navigateToPage(targetPageId);
        });
    });

    // --- Кнопка "Назад" со страницы "Найденный свет" ---
    // (Уже встроена в общий обработчик navButtons)
});