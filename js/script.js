const MODULE_FILES = [
    "js/data/module0_cmd.js",
    "js/data/module1_rstudio.js",
    "js/data/module2_base_r.js",
    "js/data/module3_tidyverse.js",
    "js/data/module4_stats.js",
    "js/data/module5_ml.js"
];

const MODULE_META = [
    {
        id: 0,
        title: "Terminal & OS Basics",
        description: "CLI, GUI, files, directories and essential command-line skills."
    },
    {
        id: 1,
        title: "RStudio IDE Mastery",
        description: "R, RStudio, projects, environments, scripts and CRAN."
    },
    {
        id: 2,
        title: "Deep Base R",
        description: "Vectors, matrices, lists, data frames, factors and S3/S4."
    },
    {
        id: 3,
        title: "Tidyverse & Visualization",
        description: "Data wrangling, cleaning and publication-grade visualization."
    },
    {
        id: 4,
        title: "Statistics for AI",
        description: "Distributions, hypothesis testing, p-values, t-tests and ANOVA."
    },
    {
        id: 5,
        title: "Machine Learning",
        description: "Regression, classification, evaluation and biotech AI."
    }
];

const DEFAULT_LESSON = {
    id: "welcome",
    title: "Welcome to CodeNexa",
    description: "Your journey from absolute beginner to advanced AI and R programming starts here.",
    concept: `
        <h2>Welcome to CodeNexa Academy</h2>
        <p>CodeNexa is a free, structured learning environment designed to take you from absolute beginner to advanced R, statistics and machine learning concepts.</p>

        <h3>How the LMS works</h3>
        <ul>
            <li><strong>Concept & Theory:</strong> Learn the underlying idea before writing code.</li>
            <li><strong>Code & Terminal Lab:</strong> Practice with runnable examples.</li>
            <li><strong>Knowledge Check:</strong> Test whether you understood the lesson.</li>
        </ul>

        <h3>Your progress is saved</h3>
        <p>CodeNexa uses your browser's LocalStorage. No compulsory account or database is required for basic progress tracking.</p>
    `,
    code: "# Your CodeNexa journey starts here",
    output: "Select a module lesson to begin.",
    quiz: []
};

const I18N = {
    hinglish: {
        navCourse: "Start Learning",
        heroEyebrow: "100% FREE • ZERO TO RESEARCH LEVEL",
        heroTitle: "Absolute Beginner to AI & R Programming Expert.",
        heroDescription: "Terminal, R, Statistics, Data Science aur Machine Learning ko structured institute-style platform par seekho.",
        startLearning: "Start Learning Free",
        exploreCurriculum: "Explore Curriculum",
        modules: "Modules",
        days: "Day Curriculum",
        languages: "Languages",
        cost: "Cost",
        curriculumTitle: "Zero se Research-Level Skills tak",
        curriculumDescription: "Har concept previous concept par build hota hai, taaki learning structured aur practical rahe."
    },

    hindi: {
        navCourse: "सीखना शुरू करें",
        heroEyebrow: "100% निःशुल्क • शुरुआती से रिसर्च स्तर तक",
        heroTitle: "पूर्ण शुरुआती से AI और R प्रोग्रामिंग विशेषज्ञ तक।",
        heroDescription: "टर्मिनल, R, सांख्यिकी, डेटा साइंस और मशीन लर्निंग को एक व्यवस्थित शैक्षणिक प्लेटफ़ॉर्म पर सीखें।",
        startLearning: "निःशुल्क सीखना शुरू करें",
        exploreCurriculum: "पाठ्यक्रम देखें",
        modules: "मॉड्यूल",
        days: "दिन का पाठ्यक्रम",
        languages: "भाषाएँ",
        cost: "लागत",
        curriculumTitle: "शून्य से रिसर्च-स्तरीय कौशल तक",
        curriculumDescription: "हर अवधारणा पिछली अवधारणा पर आधारित है ताकि सीखना व्यवस्थित और व्यावहारिक रहे।"
    },

    english: {
        navCourse: "Start Learning",
        heroEyebrow: "100% FREE • ZERO TO RESEARCH LEVEL",
        heroTitle: "Absolute Beginner to AI & R Programming Expert.",
        heroDescription: "Learn Terminal, R, Statistics, Data Science and Machine Learning through a structured institute-style learning platform.",
        startLearning: "Start Learning Free",
        exploreCurriculum: "Explore Curriculum",
        modules: "Modules",
        days: "Day Curriculum",
        languages: "Languages",
        cost: "Cost",
        curriculumTitle: "From Zero to Research-Level Skills",
        curriculumDescription: "Every concept builds on the previous one to create a structured and practical learning journey."
    }
];

let courseData = [];
let currentLessonIndex = 0;
let currentModuleIndex = 0;

function getStoredProgress() {
    try {
        return JSON.parse(localStorage.getItem("codenexa_progress")) || [];
    } catch {
        return [];
    }
}

function saveProgress(progress) {
    localStorage.setItem("codenexa_progress", JSON.stringify(progress));
}

function markLessonComplete(lessonId) {
    const progress = getStoredProgress();

    if (!progress.includes(lessonId)) {
        progress.push(lessonId);
        saveProgress(progress);
    }

    updateProgressUI();
}

function isLessonComplete(lessonId) {
    return getStoredProgress().includes(lessonId);
}

function getAllLessons() {
    return courseData.flatMap(module => module.lessons || []);
}

function updateProgressUI() {
    const progress = getStoredProgress();
    const lessons = getAllLessons();

    const total = lessons.length;
    const completed = lessons.filter(lesson => progress.includes(lesson.id)).length;
    const percent = total ? Math.round((completed / total) * 100) : 0;

    const percentElement = document.getElementById("progressPercent");
    const fillElement = document.getElementById("progressFill");
    const textElement = document.getElementById("progressText");

    if (percentElement) percentElement.textContent = `${percent}%`;
    if (fillElement) fillElement.style.width = `${percent}%`;
    if (textElement) textElement.textContent = `${completed} lessons completed`;
}

function applyLanguage(language) {
    const translations = I18N[language] || I18N.english;

    localStorage.setItem("codenexa_language", language);

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (translations[key]) {
            element.textContent = translations[key];
        }
    });

    document.querySelectorAll("#languageSelect").forEach(select => {
        select.value = language;
    });
}

function setupLanguage() {
    const savedLanguage = localStorage.getItem("codenexa_language") || "hinglish";

    document.querySelectorAll("#languageSelect").forEach(select => {
        select.value = savedLanguage;

        select.addEventListener("change", event => {
            applyLanguage(event.target.value);
        });
    });

    applyLanguage(savedLanguage);
}

function openOnboarding() {
    const modal = document.getElementById("onboardingModal");
    if (!modal) return;

    modal.classList.remove("hidden");

    const step1 = document.getElementById("assessmentStep1");
    const step2 = document.getElementById("assessmentStep2");

    step1?.classList.remove("hidden");
    step2?.classList.add("hidden");
}

function closeOnboarding() {
    document.getElementById("onboardingModal")?.classList.add("hidden");
}

function setupOnboarding() {
    document.getElementById("startLearningBtn")?.addEventListener("click", openOnboarding);
    document.getElementById("ctaStartBtn")?.addEventListener("click", openOnboarding);

    document.querySelectorAll("[data-close-modal]").forEach(element => {
        element.addEventListener("click", closeOnboarding);
    });

    document.querySelectorAll("[data-experience]").forEach(button => {
        button.addEventListener("click", () => {
            localStorage.setItem("codenexa_experience", button.dataset.experience);

            document.getElementById("assessmentStep1")?.classList.add("hidden");
            document.getElementById("assessmentStep2")?.classList.remove("hidden");
        });
    });

    document.querySelectorAll("[data-language]").forEach(button => {
        button.addEventListener("click", () => {
            const language = button.dataset.language;

            applyLanguage(language);
            localStorage.setItem("codenexa_onboarding_complete", "true");

            window.location.href = "course.html";
        });
    });
}

function loadModuleScripts() {
    if (!document.getElementById("moduleNavigation")) return;

    MODULE_FILES.forEach((file, index) => {
        const script = document.createElement("script");

        script.src = file;
        script.dataset.module = index;

        script.onload = () => {
            if (window.CodeNexaModules?.[index]) {
                courseData[index] = window.CodeNexaModules[index];
                renderModuleNavigation();

                if (index === MODULE_FILES.length - 1) {
                    initializeCourse();
                }
            }
        };

        script.onerror = () => {
            console.warn(`Unable to load ${file}`);
            courseData[index] = {
                ...MODULE_META[index],
                lessons: []
            };

            renderModuleNavigation();
        };

        document.body.appendChild(script);
    });
}

function renderModuleNavigation() {
    const navigation = document.getElementById("moduleNavigation");

    if (!navigation) return;

    navigation.innerHTML = "";

    courseData.forEach((module, moduleIndex) => {
        if (!module) return;

        const button = document.createElement("button");
        button.className = "module-nav-button";

        button.innerHTML = `
            <strong>Module ${String(moduleIndex).padStart(2, "0")}</strong>
            <small>${module.title || MODULE_META[moduleIndex].title}</small>
        `;

        button.addEventListener("click", () => {
            currentModuleIndex = moduleIndex;
            currentLessonIndex = 0;

            renderModuleNavigation();
            renderCurrentLesson();
        });

        if (moduleIndex === currentModuleIndex) {
            button.classList.add("active");
        }

        navigation.appendChild(button);
    });
}

function initializeCourse() {
    const lessons = getAllLessons();

    if (!lessons.length) {
        updateProgressUI();
        return;
    }

    const savedLastLesson = localStorage.getItem("codenexa_last_lesson");

    if (savedLastLesson) {
        const index = lessons.findIndex(lesson => lesson.id === savedLastLesson);

        if (index >= 0) {
            let counter = 0;

            for (let i = 0; i < courseData.length; i++) {
                const moduleLessons = courseData[i]?.lessons || [];

                if (index < counter + moduleLessons.length) {
                    currentModuleIndex = i;
                    currentLessonIndex = index - counter;
                    break;
                }

                counter += moduleLessons.length;
            }
        }
    }

    renderModuleNavigation();
    renderCurrentLesson();
    updateProgressUI();
}

function getCurrentLesson() {
    return courseData[currentModuleIndex]?.lessons?.[currentLessonIndex] || DEFAULT_LESSON;
}

function renderCurrentLesson() {
    const lesson = getCurrentLesson();

    localStorage.setItem("codenexa_last_lesson", lesson.id);

    const module = courseData[currentModuleIndex];

    const moduleLabel = document.getElementById("moduleLabel");
    const title = document.getElementById("lessonTitle");
    const description = document.getElementById("lessonDescription");
    const concept = document.getElementById("conceptContent");
    const code = document.getElementById("lessonCode");
    const output = document.getElementById("lessonOutput");
    const counter = document.getElementById("lessonCounter");
    const completeButton = document.getElementById("completeLessonBtn");

    if (moduleLabel) {
        moduleLabel.textContent = `MODULE ${String(currentModuleIndex).padStart(2, "0")}`;
    }

    if (title) title.textContent = lesson.title;
    if (description) description.textContent = lesson.description || "";

    if (concept) concept.innerHTML = lesson.concept || "<p>No theory available yet.</p>";
    if (code) code.textContent = lesson.code || "# No code available";
    if (output) output.textContent = lesson.output || "No expected output available.";

    const allLessons = getAllLessons();
    const globalIndex = allLessons.findIndex(item => item.id === lesson.id);

    if (counter) {
        counter.textContent = `Lesson ${globalIndex + 1} of ${allLessons.length}`;
    }

    if (completeButton) {
        completeButton.textContent = isLessonComplete(lesson.id)
            ? "✓ Completed"
            : "Mark Complete";
    }

    renderQuiz(lesson);
    renderModuleNavigation();
}

function renderQuiz(lesson) {
    const quizContainer = document.getElementById("quizContent");

    if (!quizContainer) return;

    if (!lesson.quiz || lesson.quiz.length === 0) {
        quizContainer.innerHTML = `
            <h2>Knowledge Check</h2>
            <p>This lesson does not have a quiz yet.</p>
        `;
        return;
    }

    quizContainer.innerHTML = `
        <h2>Knowledge Check</h2>
        <p>Answer the following questions.</p>
        ${lesson.quiz.map((question, questionIndex) => `
            <div class="quiz-question" data-question="${questionIndex}">
                <h3>${question.question}</h3>

                <div>
                    ${question.options.map((option, optionIndex) => `
                        <button
                            class="quiz-option"
                            data-question="${questionIndex}"
                            data-option="${optionIndex}">
                            ${option}
                        </button>
                    `).join("")}
                </div>

                <div class="quiz-feedback hidden" id="feedback-${questionIndex}"></div>
            </div>
        `).join("")}
    `;

    quizContainer.querySelectorAll(".quiz-option").forEach(button => {
        button.addEventListener("click", () => {
            const questionIndex = Number(button.dataset.question);
            const optionIndex = Number(button.dataset.option);
            const question = lesson.quiz[questionIndex];

            const options = quizContainer.querySelectorAll(
                `.quiz-option[data-question="${questionIndex}"]`
            );

            options.forEach(option => option.classList.remove("correct", "wrong"));

            const feedback = document.getElementById(`feedback-${questionIndex}`);

            if (optionIndex === question.answer) {
                button.classList.add("correct");
                feedback.textContent = `✓ Correct! ${question.explanation || ""}`;
                feedback.classList.remove("hidden");
            } else {
                button.classList.add("wrong");
                feedback.textContent = `✗ Try again. ${question.explanation || ""}`;
                feedback.classList.remove("hidden");
            }
        });
    });
}

function setupLessonControls() {
    document.querySelectorAll(".lesson-tab").forEach(tab => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".lesson-tab").forEach(item => {
                item.classList.remove("active");
            });

            document.querySelectorAll(".tab-panel").forEach(panel => {
                panel.classList.remove("active");
            });

            tab.classList.add("active");

            const target = document.getElementById(`${tab.dataset.tab}Panel`);

            target?.classList.add("active");
        });
    });

    document.getElementById("completeLessonBtn")?.addEventListener("click", () => {
        const lesson = getCurrentLesson();
        markLessonComplete(lesson.id);
        renderCurrentLesson();
    });

    document.getElementById("nextLessonBtn")?.addEventListener("click", () => {
        const moduleLessons = courseData[currentModuleIndex]?.lessons || [];

        if (currentLessonIndex < moduleLessons.length - 1) {
            currentLessonIndex++;
        } else if (currentModuleIndex < courseData.length - 1) {
            currentModuleIndex++;
            currentLessonIndex = 0;
        }

        renderCurrentLesson();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("previousLessonBtn")?.addEventListener("click", () => {
        if (currentLessonIndex > 0) {
            currentLessonIndex--;
        } else if (currentModuleIndex > 0) {
            currentModuleIndex--;
            currentLessonIndex = Math.max(
                0,
                (courseData[currentModuleIndex]?.lessons?.length || 1) - 1
            );
        }

        renderCurrentLesson();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("copyCodeBtn")?.addEventListener("click", async () => {
        const code = document.getElementById("lessonCode")?.textContent || "";

        try {
            await navigator.clipboard.writeText(code);

            const button = document.getElementById("copyCodeBtn");
            button.textContent = "Copied!";

            setTimeout(() => {
                button.textContent = "Copy Code";
            }, 1500);
        } catch {
            console.warn("Clipboard access unavailable.");
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    setupLanguage();
    setupOnboarding();
    setupLessonControls();
    loadModuleScripts();
});
