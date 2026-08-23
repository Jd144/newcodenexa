/* =========================================================
   CODENEXA ACADEMY
   MAIN LMS LOADER ENGINE
   ========================================================= */

"use strict";

/*
   CodeNexa architecture:

   index.html
        ↓
   course.html
        ↓
   script.js
        ↓
   module0 → module5
        ↓
   Lessons / Theory / Lab / Quiz
        ↓
   LocalStorage Progress
*/


/* =========================================================
   GLOBAL STATE
   ========================================================= */

const CodeNexa = {

    modules: [],

    currentModule: 0,

    currentLesson: 0,

    currentLanguage:
        localStorage.getItem("codenexa_language")
        || "hinglish",

    progress:
        JSON.parse(
            localStorage.getItem("codenexa_progress")
            || "{}"
        )

};


/* =========================================================
   MODULE FILES
   ========================================================= */

const MODULE_FILES = [

    "js/data/module0_cmd.js",

    "js/data/module1_rstudio.js",

    "js/data/module2_base_r.js",

    "js/data/module3_tidyverse.js",

    "js/data/module4_stats.js",

    "js/data/module5_ml.js"

];


/* =========================================================
   DOM HELPERS
   ========================================================= */

const $ = (selector) =>
    document.querySelector(selector);


const $$ = (selector) =>
    document.querySelectorAll(selector);


/* =========================================================
   INITIALIZE APPLICATION
   ========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    initializeCodeNexa
);


async function initializeCodeNexa() {

    try {

        showLoading();

        await loadAllModules();

        setupLanguageSelector();

        setupTabs();

        setupNavigationButtons();

        renderModuleNavigation();

        updateProgress();

        hideLoading();

        /*
           If saved progress exists,
           open the last visited lesson.
        */

        const savedPosition =
            CodeNexa.progress.lastPosition;

        if (
            savedPosition &&
            CodeNexa.modules[savedPosition.module]
        ) {

            CodeNexa.currentModule =
                savedPosition.module;

            CodeNexa.currentLesson =
                savedPosition.lesson;

        }

        openLesson(
            CodeNexa.currentModule,
            CodeNexa.currentLesson
        );

    }

    catch (error) {

        console.error(
            "CodeNexa initialization error:",
            error
        );

        showError(
            "Course data load nahi ho paya. Please refresh the page."
        );

    }

}


/* =========================================================
   LOAD ALL MODULE FILES
   ========================================================= */

async function loadAllModules() {

    CodeNexa.modules = [];

    for (
        const file of MODULE_FILES
    ) {

        try {

            const moduleData =
                await loadJavaScriptModule(file);

            if (moduleData) {

                CodeNexa.modules.push(
                    moduleData
                );

            }

        }

        catch (error) {

            console.error(
                "Failed to load:",
                file,
                error
            );

        }

    }

    if (
        CodeNexa.modules.length === 0
    ) {

        throw new Error(
            "No course modules found."
        );

    }

}


/* =========================================================
   DYNAMIC JS MODULE LOADER
   ========================================================= */

function loadJavaScriptModule(file) {

    return new Promise(
        (resolve, reject) => {

            const existing =
                document.querySelector(
                    `script[data-module="${file}"]`
                );

            if (existing) {

                resolve(
                    window.CodeNexaModules?.[
                        getModuleName(file)
                    ]
                );

                return;

            }


            const script =
                document.createElement("script");

            script.src = file;

            script.dataset.module = file;

            script.onload = () => {

                const moduleName =
                    getModuleName(file);

                const moduleData =
                    window.CodeNexaModules?.[
                        moduleName
                    ];

                if (moduleData) {

                    resolve(moduleData);

                }

                else {

                    reject(
                        new Error(
                            `Module data not found: ${moduleName}`
                        )
                    );

                }

            };


            script.onerror = () => {

                reject(
                    new Error(
                        `Unable to load ${file}`
                    )
                );

            };


            document.head.appendChild(script);

        }
    );

}


/* =========================================================
   GET MODULE NAME
   ========================================================= */

function getModuleName(file) {

    const filename =
        file
        .split("/")
        .pop()
        .replace(".js", "");

    return filename;

}


/* =========================================================
   MODULE SIDEBAR
   ========================================================= */

function renderModuleNavigation() {

    const container =
        $("#moduleNavigation");

    if (!container) return;

    container.innerHTML = "";


    CodeNexa.modules.forEach(
        (module, index) => {

            const item =
                document.createElement("div");

            item.className =
                "module-item";


            const button =
                document.createElement("button");

            button.className =
                "module-button";


            if (
                index === CodeNexa.currentModule
            ) {

                button.classList.add(
                    "active"
                );

            }


            const lessonCount =
                module.lessons?.length || 0;


            button.innerHTML = `

                <span class="module-number">
                    M${index}
                </span>

                <span class="module-info">

                    <span class="module-title">
                        ${escapeHTML(
                            getLocalized(
                                module.title
                            )
                        )}
                    </span>

                    <span class="module-lessons">
                        ${lessonCount} Lessons
                    </span>

                </span>

            `;


            button.addEventListener(
                "click",
                () => {

                    CodeNexa.currentModule =
                        index;

                    CodeNexa.currentLesson =
                        0;

                    renderModuleNavigation();

                    renderLessonNavigation();

                    openLesson(
                        index,
                        0
                    );

                }
            );


            item.appendChild(button);

            container.appendChild(item);

        }
    );

}


/* =========================================================
   LESSON NAVIGATION
   ========================================================= */

function renderLessonNavigation() {

    const container =
        $("#lessonNavigation");

    if (!container) return;


    const module =
        CodeNexa.modules[
            CodeNexa.currentModule
        ];


    if (!module) return;


    container.innerHTML = "";


    module.lessons.forEach(
        (lesson, index) => {

            const button =
                document.createElement("button");

            button.className =
                "lesson-button";


            if (
                index === CodeNexa.currentLesson
            ) {

                button.classList.add(
                    "active"
                );

            }


            if (
                isLessonCompleted(
                    CodeNexa.currentModule,
                    index
                )
            ) {

                button.classList.add(
                    "completed"
                );

            }


            button.textContent =

                `${index + 1}. ` +
                getLocalized(
                    lesson.title
                );


            button.addEventListener(
                "click",
                () => {

                    openLesson(
                        CodeNexa.currentModule,
                        index
                    );

                }
            );


            container.appendChild(button);

        }
    );

}


/* =========================================================
   OPEN LESSON
   ========================================================= */

function openLesson(
    moduleIndex,
    lessonIndex
) {

    const module =
        CodeNexa.modules[
            moduleIndex
        ];

    if (!module) return;


    const lesson =
        module.lessons?.[
            lessonIndex
        ];

    if (!lesson) return;


    CodeNexa.currentModule =
        moduleIndex;

    CodeNexa.currentLesson =
        lessonIndex;


    saveLastPosition(
        moduleIndex,
        lessonIndex
    );


    updateCourseHeader(
        module,
        lesson
    );


    renderLessonNavigation();

    renderTheory(
        lesson
    );

    renderLab(
        lesson
    );

    renderQuiz(
        lesson
    );


    showLessonInterface();

    updateNavigationButtons();

    updateProgress();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================================
   COURSE HEADER
   ========================================================= */

function updateCourseHeader(
    module,
    lesson
) {

    const title =
        $("#courseTitle");

    const description =
        $("#courseDescription");


    if (title) {

        title.textContent =
            getLocalized(
                lesson.title
                || module.title
            );

    }


    if (description) {

        description.textContent =
            getLocalized(
                lesson.description
                || module.description
                || ""
            );

    }

}


/* =========================================================
   THEORY
   ========================================================= */

function renderTheory(
    lesson
) {

    const container =
        $("#theoryContent");

    if (!container) return;


    const theory =
        getLocalized(
            lesson.theory
            || lesson.content
            || ""
        );


    container.innerHTML =

        `<div class="theory-content">
            ${theory}
        </div>`;

}


/* =========================================================
   LAB
   ========================================================= */

function renderLab(
    lesson
) {

    const container =
        $("#labContent");

    if (!container) return;


    const code =
        getLocalized(
            lesson.code
            || lesson.lab?.code
            || ""
        );


    const output =
        getLocalized(
            lesson.output
            || lesson.lab?.output
            || "Expected output will appear here."
        );


    container.innerHTML = `

        <h2>
            💻 Code & Terminal Lab
        </h2>

        <p>
            Practice the commands and code from
            this lesson.
        </p>

        <div class="code-container">

            <div class="code-header">

                <span>
                    Code
                </span>

                <button
                    class="copy-code"
                    data-code="${encodeURIComponent(code)}"
                >
                    Copy
                </button>

            </div>

            <pre><code>${escapeHTML(code)}</code></pre>

        </div>


        <div class="terminal-container">

            <div class="terminal-header">

                <span class="terminal-dot"></span>

                <span class="terminal-dot"></span>

                <span class="terminal-dot"></span>

                <span class="terminal-title">
                    CodeNexa Terminal
                </span>

            </div>

            <div class="terminal-output">
${escapeHTML(output)}
            </div>

        </div>

    `;


    setupCopyButtons();

}


/* =========================================================
   QUIZ
   ========================================================= */

function renderQuiz(
    lesson
) {

    const container =
        $("#quizContent");

    if (!container) return;


    const questions =
        lesson.quiz || [];


    if (!questions.length) {

        container.innerHTML = `

            <div class="empty-state">

                <div class="empty-state-icon">
                    🧠
                </div>

                <h3>
                    Knowledge Check
                </h3>

                <p>
                    Quiz for this lesson
                    will be available soon.
                </p>

            </div>

        `;

        return;

    }


    container.innerHTML = "";


    questions.forEach(
        (question, questionIndex) => {

            const wrapper =
                document.createElement("div");

            wrapper.className =
                "quiz-question";


            const questionText =
                getLocalized(
                    question.question
                );


            let html = `

                <h3>
                    ${questionIndex + 1}.
                    ${escapeHTML(
                        questionText
                    )}
                </h3>

            `;


            const options =
                question.options || [];


            options.forEach(
                (option, optionIndex) => {

                    html += `

                        <button
                            class="quiz-option"
                            data-question="${questionIndex}"
                            data-option="${optionIndex}"
                        >
                            ${escapeHTML(
                                getLocalized(
                                    option
                                )
                            )}
                        </button>

                    `;

                }
            );


            wrapper.innerHTML =
                html;


            container.appendChild(
                wrapper
            );

        }
    );


    setupQuiz();

}


/* =========================================================
   QUIZ ENGINE
   ========================================================= */

function setupQuiz() {

    $$(".quiz-option").forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    const questionIndex =
                        Number(
                            button.dataset.question
                        );

                    const optionIndex =
                        Number(
                            button.dataset.option
                        );


                    const lesson =
                        CodeNexa.modules[
                            CodeNexa.currentModule
                        ].lessons[
                            CodeNexa.currentLesson
                        ];


                    const question =
                        lesson.quiz[
                            questionIndex
                        ];


                    const buttons =
                        $$(
                            `.quiz-option[data-question="${questionIndex}"]`
                        );


                    buttons.forEach(
                        btn => {

                            btn.disabled =
                                true;

                        }
                    );


                    const correct =
                        Number(
                            question.answer
                        );


                    if (
                        optionIndex === correct
                    ) {

                        button.classList.add(
                            "correct"
                        );

                        showQuizFeedback(
                            button.parentElement,
                            true,
                            question.explanation
                        );

                    }

                    else {

                        button.classList.add(
                            "incorrect"
                        );

                        showQuizFeedback(
                            button.parentElement,
                            false,
                            question.explanation
                        );

                    }

                }
            );

        }
    );

}


/* =========================================================
   QUIZ FEEDBACK
   ========================================================= */

function showQuizFeedback(
    parent,
    correct,
    explanation
) {

    const feedback =
        document.createElement("div");


    feedback.className =
        "quiz-feedback " +
        (
            correct
                ? "success"
                : "error"
        );


    const message =
        correct
            ? "✓ Correct! Excellent work."
            : "✗ Incorrect. Review the concept and try again.";


    feedback.innerHTML = `

        <strong>
            ${message}
        </strong>

        ${
            explanation
                ? `<br>${escapeHTML(
                    getLocalized(
                        explanation
                    )
                )}`
                : ""
        }

    `;


    parent.appendChild(
        feedback
    );

}


/* =========================================================
   TABS
   ========================================================= */

function setupTabs() {

    $$(".lesson-tab").forEach(
        tab => {

            tab.addEventListener(
                "click",
                () => {

                    const tabName =
                        tab.dataset.tab;


                    $$(".lesson-tab")
                        .forEach(
                            item =>
                                item.classList.remove(
                                    "active"
                                )
                        );


                    tab.classList.add(
                        "active"
                    );


                    showTab(
                        tabName
                    );

                }
            );

        }
    );

}


function showTab(
    tabName
) {

    const panels = {

        theory: $("#theoryPanel"),

        lab: $("#labPanel"),

        quiz: $("#quizPanel")

    };


    Object.entries(
        panels
    ).forEach(
        ([name, panel]) => {

            if (!panel) return;

            panel.style.display =
                name === tabName
                    ? "block"
                    : "none";

        }
    );

}


/* =========================================================
   COPY CODE
   ========================================================= */

function setupCopyButtons() {

    $$(".copy-code").forEach(
        button => {

            button.addEventListener(
                "click",
                async () => {

                    const code =
                        decodeURIComponent(
                            button.dataset.code
                        );


                    try {

                        await navigator.clipboard.writeText(
                            code
                        );

                        button.textContent =
                            "Copied ✓";


                        setTimeout(
                            () => {

                                button.textContent =
                                    "Copy";

                            },
                            1500
                        );

                    }

                    catch (error) {

                        console.error(
                            "Copy failed:",
                            error
                        );

                    }

                }
            );

        }
    );

}


/* =========================================================
   NAVIGATION BUTTONS
   ========================================================= */

function setupNavigationButtons() {

    const previous =
        $("#previousLesson");

    const next =
        $("#nextLesson");

    const complete =
        $("#completeLesson");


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


    if (complete) {

        complete.addEventListener(
            "click",
            completeCurrentLesson
        );

    }

}


function previousLesson() {

    if (
        CodeNexa.currentLesson > 0
    ) {

        openLesson(
            CodeNexa.currentModule,
            CodeNexa.currentLesson - 1
        );

        return;

    }


    if (
        CodeNexa.currentModule > 0
    ) {

        const previousModule =
            CodeNexa.currentModule - 1;


        const lastLesson =
            CodeNexa.modules[
                previousModule
            ].lessons.length - 1;


        openLesson(
            previousModule,
            lastLesson
        );

    }

}


function nextLesson() {

    const module =
        CodeNexa.modules[
            CodeNexa.currentModule
        ];


    if (
        CodeNexa.currentLesson
        <
        module.lessons.length - 1
    ) {

        openLesson(
            CodeNexa.currentModule,
            CodeNexa.currentLesson + 1
        );

        return;

    }


    if (
        CodeNexa.currentModule
        <
        CodeNexa.modules.length - 1
    ) {

        openLesson(
            CodeNexa.currentModule + 1,
            0
        );

    }

}


/* =========================================================
   COMPLETE LESSON
   ========================================================= */

function completeCurrentLesson() {

    const key =
        getLessonKey(
            CodeNexa.currentModule,
            CodeNexa.currentLesson
        );


    CodeNexa.progress[key] =
        true;


    saveProgress();


    updateProgress();

    renderLessonNavigation();


    const footer =
        $("#lessonFooter");


    if (footer) {

        let message =
            footer.querySelector(
                ".lesson-complete-message"
            );


        if (!message) {

            message =
                document.createElement(
                    "div"
                );

            message.className =
                "lesson-complete-message";

            footer.prepend(
                message
            );

        }


        message.textContent =
            "✓ Lesson completed successfully.";

    }


    updateNavigationButtons();

}


/* =========================================================
   PROGRESS
   ========================================================= */

function updateProgress() {

    const total =
        CodeNexa.modules.reduce(
            (sum, module) =>
                sum +
                (module.lessons?.length || 0),
            0
        );


    if (!total) return;


    let completed = 0;


    CodeNexa.modules.forEach(
        (module, moduleIndex) => {

            module.lessons.forEach(
                (lesson, lessonIndex) => {

                    if (
                        isLessonCompleted(
                            moduleIndex,
                            lessonIndex
                        )
                    ) {

                        completed++;

                    }

                }
            );

        }
    );


    const percentage =
        Math.round(
            (completed / total) * 100
        );


    const bar =
        $("#progressBar");


    const text =
        $("#progressPercent");


    if (bar) {

        bar.style.width =
            `${percentage}%`;

    }


    if (text) {

        text.textContent =
            `${percentage}%`;

    }

}


/* =========================================================
   PROGRESS STORAGE
   ========================================================= */

function getLessonKey(
    moduleIndex,
    lessonIndex
) {

    return `module_${moduleIndex}_lesson_${lessonIndex}`;

}


function isLessonCompleted(
    moduleIndex,
    lessonIndex
) {

    return Boolean(
        CodeNexa.progress[
            getLessonKey(
                moduleIndex,
                lessonIndex
            )
        ]
    );

}


function saveProgress() {

    localStorage.setItem(
        "codenexa_progress",
        JSON.stringify(
            CodeNexa.progress
        )
    );

}


function saveLastPosition(
    moduleIndex,
    lessonIndex
) {

    CodeNexa.progress.lastPosition = {

        module: moduleIndex,

        lesson: lessonIndex

    };


    saveProgress();

}


/* =========================================================
   LANGUAGE SYSTEM
   ========================================================= */

function setupLanguageSelector() {

    const selector =
        $("#languageSelector");

    if (!selector) return;


    selector.value =
        CodeNexa.currentLanguage;


    selector.addEventListener(
        "change",
        () => {

            CodeNexa.currentLanguage =
                selector.value;


            localStorage.setItem(
                "codenexa_language",
                selector.value
            );


            renderModuleNavigation();

            renderLessonNavigation();


            const module =
                CodeNexa.modules[
                    CodeNexa.currentModule
                ];


            const lesson =
                module?.lessons?.[
                    CodeNexa.currentLesson
                ];


            if (module && lesson) {

                updateCourseHeader(
                    module,
                    lesson
                );

                renderTheory(
                    lesson
                );

                renderLab(
                    lesson
                );

                renderQuiz(
                    lesson
                );

            }

        }
    );

}


/* =========================================================
   LOCALIZATION HELPER
   ========================================================= */

function getLocalized(
    value
) {

    if (
        value === undefined ||
        value === null
    ) {

        return "";

    }


    if (
        typeof value === "string"
    ) {

        return value;

    }


    if (
        typeof value !== "object"
    ) {

        return String(value);

    }


    return (
        value[
            CodeNexa.currentLanguage
        ]
        ||
        value.hinglish
        ||
        value.english
        ||
        value.hindi
        ||
        Object.values(value)[0]
        ||
        ""
    );

}


/* =========================================================
   UI STATES
   ========================================================= */

function showLoading() {

    const content =
        $("#lessonContent");

    if (!content) return;


    content.innerHTML = `

        <div class="loading-state">

            <span class="loading-spinner"></span>

            Loading CodeNexa Academy...

        </div>

    `;

}


function hideLoading() {

    /*
       Loading content is replaced
       automatically when lesson opens.
    */

}


function showLessonInterface() {

    const welcome =
        $(".welcome-card");


    if (welcome) {

        welcome.style.display =
            "none";

    }


    const tabs =
        $("#lessonTabs");


    const footer =
        $("#lessonFooter");


    if (tabs) {

        tabs.style.display =
            "flex";

    }


    if (footer) {

        footer.style.display =
            "flex";

    }


    showTab("theory");

}


/* =========================================================
   NAVIGATION BUTTON STATE
   ========================================================= */

function updateNavigationButtons() {

    const previous =
        $("#previousLesson");

    const next =
        $("#nextLesson");

    const complete =
        $("#completeLesson");


    const module =
        CodeNexa.modules[
            CodeNexa.currentModule
        ];


    if (!module) return;


    if (previous) {

        previous.disabled =
            CodeNexa.currentModule === 0
            &&
            CodeNexa.currentLesson === 0;

    }


    if (next) {

        const lastModule =
            CodeNexa.currentModule ===
            CodeNexa.modules.length - 1;


        const lastLesson =
            CodeNexa.currentLesson ===
            module.lessons.length - 1;


        next.disabled =
            lastModule && lastLesson;

    }


    if (complete) {

        complete.textContent =
            isLessonCompleted(
                CodeNexa.currentModule,
                CodeNexa.currentLesson
            )
                ? "✓ Lesson Completed"
                : "Mark Lesson Complete ✓";

    }

}


/* =========================================================
   ERROR HANDLING
   ========================================================= */

function showError(
    message
) {

    const content =
        $("#lessonContent");


    if (!content) return;


    content.innerHTML = `

        <div class="empty-state">

            <div class="empty-state-icon">
                ⚠️
            </div>

            <h3>
                CodeNexa Error
            </h3>

            <p>
                ${escapeHTML(message)}
            </p>

        </div>

    `;

}


/* =========================================================
   SECURITY / HTML ESCAPING
   ========================================================= */

function escapeHTML(
    value
) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        String(value ?? "");


    return div.innerHTML;

}


/* =========================================================
   EXPOSE ENGINE
   ========================================================= */

window.CodeNexa =
    CodeNexa;

