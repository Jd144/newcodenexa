/* =========================================================
   CodeNexa Academy
   Main LMS Loader Engine
   ========================================================= */

(function () {
    "use strict";

    const STORAGE_KEY = "codenexa_progress";
    const LANGUAGE_KEY = "codenexa_language";

    const state = {
        modules: [],
        currentModule: 0,
        currentLesson: 0,
        language: localStorage.getItem(LANGUAGE_KEY) || "hinglish",
        progress: loadProgress()
    };

    /* =========================================================
       STORAGE
       ========================================================= */

    function loadProgress() {
        try {
            return JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            ) || {
                completedLessons: [],
                lastModule: 0,
                lastLesson: 0
            };
        } catch (error) {
            return {
                completedLessons: [],
                lastModule: 0,
                lastLesson: 0
            };
        }
    }

    function saveProgress() {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(state.progress)
        );
    }

    function lessonKey(moduleId, lessonId) {
        return `${moduleId}:${lessonId}`;
    }

    /* =========================================================
       MODULE LOADER
       ========================================================= */

    async function loadModules() {
        const moduleFiles = [
            "module0_cmd.js",
            "module1_rstudio.js",
            "module2_base_r.js",
            "module3_tidyverse.js",
            "module4_stats.js",
            "module5_ml.js"
        ];

        const basePath = "js/data/";

        for (const file of moduleFiles) {
            try {
                await loadScript(basePath + file);
            } catch (error) {
                console.error(
                    "Failed to load module:",
                    file,
                    error
                );
            }
        }

        collectModules();
    }

    function loadScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement("script");

            script.src = src;
            script.async = false;

            script.onload = () => resolve();
            script.onerror = () =>
                reject(
                    new Error(
                        `Could not load ${src}`
                    )
                );

            document.head.appendChild(script);
        });
    }

    function collectModules() {
        if (
            !window.CodeNexaModules ||
            typeof window.CodeNexaModules !== "object"
        ) {
            console.error(
                "CodeNexaModules object not found."
            );

            return;
        }

        state.modules = Object.keys(
            window.CodeNexaModules
        )
            .sort((a, b) => Number(a) - Number(b))
            .map(
                key =>
                    window.CodeNexaModules[key]
            );

        console.log(
            "CodeNexa modules loaded:",
            state.modules
        );

        renderApplication();
    }

    /* =========================================================
       APPLICATION RENDER
       ========================================================= */

    function renderApplication() {
        renderModuleList();
        renderLesson();
        updateProgress();
        updateResumeInfo();
    }

    /* =========================================================
       MODULE LIST
       ========================================================= */

    function renderModuleList() {
        const container =
            document.querySelector(
                "#moduleList"
            );

        if (!container) return;

        container.innerHTML = "";

        state.modules.forEach(
            (module, index) => {
                const button =
                    document.createElement("button");

                button.className =
                    "codenexa-module-item";

                if (
                    index ===
                    state.currentModule
                ) {
                    button.classList.add(
                        "active"
                    );
                }

                const totalLessons =
                    Array.isArray(module.lessons)
                        ? module.lessons.length
                        : 0;

                const completed =
                    getCompletedLessonsForModule(
                        module
                    );

                button.innerHTML = `
                    <span class="module-number">
                        Module ${index}
                    </span>

                    <span class="module-title">
                        ${escapeHTML(
                            module.title || ""
                        )}
                    </span>

                    <span class="module-progress">
                        ${completed}/${totalLessons}
                        lessons
                    </span>
                `;

                button.addEventListener(
                    "click",
                    () => {
                        openModule(index);
                    }
                );

                container.appendChild(button);
            }
        );
    }

    /* =========================================================
       LESSON LIST
       ========================================================= */

    function renderLessonList() {
        const container =
            document.querySelector(
                "#lessonList"
            );

        if (!container) return;

        const module =
            state.modules[
                state.currentModule
            ];

        if (!module) return;

        container.innerHTML = "";

        module.lessons.forEach(
            (lesson, index) => {
                const button =
                    document.createElement("button");

                button.className =
                    "codenexa-lesson-item";

                if (
                    index ===
                    state.currentLesson
                ) {
                    button.classList.add(
                        "active"
                    );
                }

                const key = lessonKey(
                    module.id,
                    lesson.id
                );

                if (
                    state.progress
                        .completedLessons
                        .includes(key)
                ) {
                    button.classList.add(
                        "completed"
                    );
                }

                button.innerHTML = `
                    <span>
                        ${index + 1}.
                        ${escapeHTML(
                            lesson.title || ""
                        )}
                    </span>

                    ${
                        state.progress.completedLessons.includes(
                            key
                        )
                            ? "<span>✓</span>"
                            : ""
                    }
                `;

                button.addEventListener(
                    "click",
                    () => {
                        openLesson(
                            state.currentModule,
                            index
                        );
                    }
                );

                container.appendChild(button);
            }
        );
    }

    /* =========================================================
       OPEN MODULE
       ========================================================= */

    function openModule(index) {
        if (
            index < 0 ||
            index >= state.modules.length
        ) {
            return;
        }

        state.currentModule = index;
        state.currentLesson = 0;

        renderModuleList();
        renderLessonList();
        renderLesson();
        updateProgress();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    /* =========================================================
       OPEN LESSON
       ========================================================= */

    function openLesson(
        moduleIndex,
        lessonIndex
    ) {
        const module =
            state.modules[moduleIndex];

        if (!module) return;

        if (
            lessonIndex < 0 ||
            lessonIndex >= module.lessons.length
        ) {
            return;
        }

        state.currentModule =
            moduleIndex;

        state.currentLesson =
            lessonIndex;

        state.progress.lastModule =
            moduleIndex;

        state.progress.lastLesson =
            lessonIndex;

        saveProgress();

        renderModuleList();
        renderLessonList();
        renderLesson();

        updateProgress();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    /* =========================================================
       LESSON RENDER
       ========================================================= */

    function renderLesson() {
        const concept =
            document.querySelector(
                "#conceptContent"
            );

        const code =
            document.querySelector(
                "#codeContent"
            );

        const output =
            document.querySelector(
                "#outputContent"
            );

        const title =
            document.querySelector(
                "#lessonTitle"
            );

        const lessonCounter =
            document.querySelector(
                "#lessonCounter"
            );

        const quiz =
            document.querySelector(
                "#quizContent"
            );

        const module =
            state.modules[
                state.currentModule
            ];

        if (!module) return;

        const lesson =
            module.lessons[
                state.currentLesson
            ];

        if (!lesson) return;

        if (title) {
            title.textContent =
                lesson.title || "";
        }

        if (lessonCounter) {
            lessonCounter.textContent =
                `Module ${
                    state.currentModule
                } • Lesson ${
                    state.currentLesson + 1
                } of ${
                    module.lessons.length
                }`;
        }

        if (concept) {
            concept.innerHTML =
                lesson.concept ||
                "<p>No theory available.</p>";
        }

        if (code) {
            code.textContent =
                lesson.code || "";
        }

        if (output) {
            output.textContent =
                lesson.output ||
                "No expected output provided.";
        }

        renderQuiz(lesson);

        updateNavigationButtons();
    }

    /* =========================================================
       QUIZ
       ========================================================= */

    function renderQuiz(lesson) {
        const container =
            document.querySelector(
                "#quizContent"
            );

        if (!container) return;

        container.innerHTML = "";

        if (
            !Array.isArray(lesson.quiz) ||
            lesson.quiz.length === 0
        ) {
            container.innerHTML =
                "<p>No quiz available for this lesson.</p>";

            return;
        }

        lesson.quiz.forEach(
            (question, qIndex) => {
                const wrapper =
                    document.createElement(
                        "div"
                    );

                wrapper.className =
                    "codenexa-question";

                const title =
                    document.createElement(
                        "h3"
                    );

                title.textContent =
                    `${qIndex + 1}. ${
                        question.question
                    }`;

                wrapper.appendChild(title);

                question.options.forEach(
                    (option, optionIndex) => {
                        const button =
                            document.createElement(
                                "button"
                            );

                        button.className =
                            "quiz-option";

                        button.textContent =
                            option;

                        button.addEventListener(
                            "click",
                            () => {
                                checkAnswer(
                                    button,
                                    question,
                                    optionIndex,
                                    wrapper
                                );
                            }
                        );

                        wrapper.appendChild(
                            button
                        );
                    }
                );

                const feedback =
                    document.createElement(
                        "div"
                    );

                feedback.className =
                    "quiz-feedback";

                wrapper.appendChild(
                    feedback
                );

                container.appendChild(
                    wrapper
                );
            }
        );
    }

    function checkAnswer(
        button,
        question,
        selectedIndex,
        wrapper
    ) {
        const feedback =
            wrapper.querySelector(
                ".quiz-feedback"
            );

        const options =
            wrapper.querySelectorAll(
                ".quiz-option"
            );

        options.forEach(
            option =>
                (option.disabled = true)
        );

        if (
            selectedIndex ===
            question.answer
        ) {
            button.classList.add(
                "correct"
            );

            feedback.className =
                "quiz-feedback correct";

            feedback.innerHTML = `
                <strong>✓ Correct!</strong>
                <p>
                    ${
                        question.explanation ||
                        "Good job."
                    }
                </p>
            `;

            markLessonCompleted();
        } else {
            button.classList.add(
                "incorrect"
            );

            feedback.className =
                "quiz-feedback incorrect";

            feedback.innerHTML = `
                <strong>✗ Not quite.</strong>
                <p>
                    ${
                        question.explanation ||
                        "Review the concept and try again."
                    }
                </p>
                <button
                    class="retry-quiz"
                    type="button"
                >
                    Retry
                </button>
            `;

            feedback
                .querySelector(
                    ".retry-quiz"
                )
                .addEventListener(
                    "click",
                    () => {
                        renderQuiz(
                            state.modules[
                                state.currentModule
                            ].lessons[
                                state.currentLesson
                            ]
                        );
                    }
                );
        }
    }

    /* =========================================================
       PROGRESS
       ========================================================= */

    function markLessonCompleted() {
        const module =
            state.modules[
                state.currentModule
            ];

        const lesson =
            module.lessons[
                state.currentLesson
            ];

        const key = lessonKey(
            module.id,
            lesson.id
        );

        if (
            !state.progress
                .completedLessons
                .includes(key)
        ) {
            state.progress.completedLessons.push(
                key
            );
        }

        state.progress.lastModule =
            state.currentModule;

        state.progress.lastLesson =
            state.currentLesson;

        saveProgress();

        renderLessonList();
        renderModuleList();
        updateProgress();
    }

    function getTotalLessons() {
        return state.modules.reduce(
            (total, module) =>
                total +
                (
                    Array.isArray(module.lessons)
                        ? module.lessons.length
                        : 0
                ),
            0
        );
    }

    function getCompletedLessons() {
        return state.progress
            .completedLessons.length;
    }

    function getCompletedLessonsForModule(
        module
    ) {
        if (!module.lessons) return 0;

        return module.lessons.filter(
            lesson =>
                state.progress
                    .completedLessons
                    .includes(
                        lessonKey(
                            module.id,
                            lesson.id
                        )
                    )
        ).length;
    }

    function updateProgress() {
        const total =
            getTotalLessons();

        const completed =
            getCompletedLessons();

        const percentage =
            total === 0
                ? 0
                : Math.round(
                      (completed / total) *
                          100
                  );

        const bar =
            document.querySelector(
                "#progressBar"
            );

        const text =
            document.querySelector(
                "#progressText"
            );

        if (bar) {
            bar.style.width =
                `${percentage}%`;
        }

        if (text) {
            text.textContent =
                `${percentage}% Complete`;
        }
    }

    /* =========================================================
       NAVIGATION
       ========================================================= */

    function updateNavigationButtons() {
        const previous =
            document.querySelector(
                "#previousLesson"
            );

        const next =
            document.querySelector(
                "#nextLesson"
            );

        const module =
            state.modules[
                state.currentModule
            ];

        if (!module) return;

        if (previous) {
            previous.disabled =
                state.currentModule === 0 &&
                state.currentLesson === 0;
        }

        if (next) {
            const isLastLesson =
                state.currentModule ===
                    state.modules.length - 1 &&
                state.currentLesson ===
                    module.lessons.length - 1;

            next.disabled =
                isLastLesson;
        }
    }

    function previousLesson() {
        if (state.currentLesson > 0) {
            openLesson(
                state.currentModule,
                state.currentLesson - 1
            );

            return;
        }

        if (state.currentModule > 0) {
            const previousModule =
                state.modules[
                    state.currentModule - 1
                ];

            openLesson(
                state.currentModule - 1,
                previousModule.lessons.length - 1
            );
        }
    }

    function nextLesson() {
        const module =
            state.modules[
                state.currentModule
            ];

        if (
            state.currentLesson <
            module.lessons.length - 1
        ) {
            openLesson(
                state.currentModule,
                state.currentLesson + 1
            );

            return;
        }

        if (
            state.currentModule <
            state.modules.length - 1
        ) {
            openLesson(
                state.currentModule + 1,
                0
            );
        }
    }

    /* =========================================================
       TABS
       ========================================================= */

    function setupTabs() {
        const tabs =
            document.querySelectorAll(
                "[data-tab]"
            );

        const panels =
            document.querySelectorAll(
                "[data-panel]"
            );

        tabs.forEach(tab => {
            tab.addEventListener(
                "click",
                () => {
                    const target =
                        tab.dataset.tab;

                    tabs.forEach(t =>
                        t.classList.remove(
                            "active"
                        )
                    );

                    panels.forEach(panel =>
                        panel.classList.remove(
                            "active"
                        )
                    );

                    tab.classList.add(
                        "active"
                    );

                    const panel =
                        document.querySelector(
                            `[data-panel="${target}"]`
                        );

                    if (panel) {
                        panel.classList.add(
                            "active"
                        );
                    }
                }
            );
        });
    }

    /* =========================================================
       COPY CODE
       ========================================================= */

    function setupCopyButton() {
        const button =
            document.querySelector(
                "#copyCode"
            );

        const code =
            document.querySelector(
                "#codeContent"
            );

        if (!button || !code) return;

        button.addEventListener(
            "click",
            async () => {
                try {
                    await navigator.clipboard.writeText(
                        code.textContent
                    );

                    button.textContent =
                        "✓ Copied";

                    setTimeout(() => {
                        button.textContent =
                            "Copy";
                    }, 1500);
                } catch (error) {
                    console.error(
                        "Copy failed:",
                        error
                    );
                }
            }
        );
    }

    /* =========================================================
       RESUME LEARNING
       ========================================================= */

    function updateResumeInfo() {
        const element =
            document.querySelector(
                "#resumeInfo"
            );

        if (!element) return;

        const module =
            state.modules[
                state.progress.lastModule
            ];

        if (!module) return;

        const lesson =
            module.lessons[
                state.progress.lastLesson
            ];

        if (!lesson) return;

        element.innerHTML = `
            <strong>Resume Learning</strong>
            <br>
            Module ${
                state.progress.lastModule
            }:
            ${escapeHTML(module.title)}
            <br>
            Lesson:
            ${escapeHTML(lesson.title)}
        `;
    }

    function setupResumeButton() {
        const button =
            document.querySelector(
                "#resumeLearning"
            );

        if (!button) return;

        button.addEventListener(
            "click",
            () => {
                openLesson(
                    state.progress.lastModule,
                    state.progress.lastLesson
                );
            }
        );
    }

    /* =========================================================
       LANGUAGE
       ========================================================= */

    function setupLanguageSwitcher() {
        const selector =
            document.querySelector(
                "#languageSwitcher"
            );

        if (!selector) return;

        selector.value =
            state.language;

        selector.addEventListener(
            "change",
            event => {
                state.language =
                    event.target.value;

                localStorage.setItem(
                    LANGUAGE_KEY,
                    state.language
                );

                document.documentElement
                    .setAttribute(
                        "lang",
                        state.language
                    );

                /*
                 * Course content currently contains
                 * Hinglish/English educational content.
                 *
                 * A future translation dictionary
                 * can be connected here without
                 * changing the LMS engine.
                 */
            }
        );
    }

    /* =========================================================
       HTML SAFETY
       ========================================================= */

    function escapeHTML(value) {
        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }

    /* =========================================================
       RESET PROGRESS
       ========================================================= */

    function setupResetProgress() {
        const button =
            document.querySelector(
                "#resetProgress"
            );

        if (!button) return;

        button.addEventListener(
            "click",
            () => {
                const confirmed =
                    window.confirm(
                        "Are you sure you want to reset all CodeNexa progress?"
                    );

                if (!confirmed) return;

                state.progress = {
                    completedLessons: [],
                    lastModule: 0,
                    lastLesson: 0
                };

                saveProgress();

                renderApplication();

                alert(
                    "Progress reset successfully."
                );
            }
        );
    }

    /* =========================================================
       GLOBAL EVENT SETUP
       ========================================================= */

    function setupEvents() {
        const previous =
            document.querySelector(
                "#previousLesson"
            );

        const next =
            document.querySelector(
                "#nextLesson"
            );

        if (previous) {
            previous.addEventListener(
                "click",
                previousLesson
            );
        }

        if (next) {
            next.addEventListener(
                "click",
                nextLesson
            );
        }

        setupTabs();
        setupCopyButton();
        setupResumeButton();
        setupLanguageSwitcher();
        setupResetProgress();
    }

    /* =========================================================
       INITIALIZATION
       ========================================================= */

    async function init() {
        console.log(
            "CodeNexa Academy LMS initializing..."
        );

        setupEvents();

        await loadModules();

        renderLessonList();

        console.log(
            "CodeNexa Academy LMS ready."
        );
    }

    if (
        document.readyState ===
        "loading"
    ) {
        document.addEventListener(
            "DOMContentLoaded",
            init
        );
    } else {
        init();
    }

})();
