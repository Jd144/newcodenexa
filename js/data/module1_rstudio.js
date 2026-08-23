window.CodeNexaModules = window.CodeNexaModules || {};

window.CodeNexaModules[1] = {
    id: 1,
    title: "RStudio IDE Mastery",
    description: "R language, RStudio, projects, environments, scripts, packages aur CRAN ko beginner se advanced workflow tak samjho.",

    lessons: [
        {
            id: "m1-l1",
            title: "R vs RStudio",
            description: "R programming language aur RStudio development environment ke beech actual difference.",

            concept: `
                <h2>R vs RStudio</h2>

                <p>
                    <strong>R</strong> ek programming language aur statistical computing
                    environment hai. Iska use statistics, data analysis, visualization,
                    scientific computing aur machine learning mein hota hai.
                </p>

                <p>
                    <strong>RStudio</strong> ek Integrated Development Environment (IDE) hai
                    jo R ke saath kaam karne ke liye tools, editor, console, plots,
                    files aur project management ko ek interface mein provide karta hai.
                </p>

                <h3>Simple Analogy</h3>

                <p>
                    R ko <strong>engine</strong> samjho aur RStudio ko
                    <strong>professional dashboard/workshop</strong>.
                    Engine R hai; RStudio us engine ke saath efficiently kaam karne
                    ke liye interface provide karta hai.
                </p>

                <div class="callout">
                    <strong>💡 Key Concept</strong>
                    <p>
                        RStudio ke bina bhi R use kiya ja sakta hai.
                        RStudio khud R language nahi hai.
                    </p>
                </div>
            `,

            code: `# R console mein
2 + 3

# R ka version check
R.version.string`,

            output: `[1] 5

[1] "R version x.x.x ..."

# Exact version installed R environment par depend karega.`,

            quiz: [
                {
                    question: "R kya hai?",
                    options: [
                        "Sirf ek text editor",
                        "Programming language aur statistical computing environment",
                        "Operating system",
                        "Web browser"
                    ],
                    answer: 1,
                    explanation: "R statistical computing, data analysis aur programming ke liye language/environment hai."
                },
                {
                    question: "RStudio kya provide karta hai?",
                    options: [
                        "R ka replacement",
                        "IDE aur development tools",
                        "Operating system",
                        "Database server"
                    ],
                    answer: 1,
                    explanation: "RStudio R ke saath development ke liye integrated tools provide karta hai."
                }
            ]
        },

        {
            id: "m1-l2",
            title: "The RStudio Four-Pane Interface",
            description: "Source, Console, Environment/History aur Files/Plots/Packages/Help panes.",

            concept: `
                <h2>The RStudio Interface</h2>

                <p>
                    RStudio ka interface multiple panes mein organized hota hai.
                    Exact layout version aur user settings ke according change ho sakta hai,
                    lekin commonly four major areas milte hain.
                </p>

                <h3>1. Source / Script Editor</h3>
                <p>
                    Yahan reusable R code likha aur save kiya jata hai.
                    Large analysis ko script file mein organize karna better practice hai.
                </p>

                <h3>2. Console</h3>
                <p>
                    Console mein R expressions immediately execute ki ja sakti hain.
                </p>

                <h3>3. Environment / History</h3>
                <p>
                    Environment current R session mein available objects ko show karta hai.
                    History previously executed commands ko inspect karne mein useful hai.
                </p>

                <h3>4. Files / Plots / Packages / Help</h3>
                <p>
                    Is area mein project files, generated plots, installed packages aur
                    documentation access ki ja sakti hai.
                </p>

                <div class="callout">
                    <strong>⚠️ Best Practice</strong>
                    <p>
                        Important analysis ko sirf Console mein type karke mat chhodo.
                        Code ko script mein save karo taaki workflow reproducible rahe.
                    </p>
                </div>
            `,

            code: `# Source editor mein likho
x <- 10
y <- 20

x + y

# Environment mein x aur y objects appear honge.`,

            output: `[1] 30

# Environment:
# x = 10
# y = 20`,

            quiz: [
                {
                    question: "Reusable R code normally kahan save karna best practice hai?",
                    options: [
                        "Console history only",
                        "R script",
                        "Calculator",
                        "Browser address bar"
                    ],
                    answer: 1,
                    explanation: "R script mein code save karne se workflow reproducible aur editable rehta hai."
                }
            ]
        },

        {
            id: "m1-l3",
            title: "R Scripts & Execution",
            description: "R scripts create, save, run aur organize karna.",

            concept: `
                <h2>R Scripts</h2>

                <p>
                    R script ek plain-text file hoti hai jisme R commands structured
                    form mein store hoti hain. Normally file extension
                    <strong>.R</strong> hoti hai.
                </p>

                <h3>Why Scripts Matter?</h3>

                <ul>
                    <li>Code reuse</li>
                    <li>Reproducibility</li>
                    <li>Debugging</li>
                    <li>Collaboration</li>
                    <li>Version control</li>
                    <li>Research documentation</li>
                </ul>

                <h3>Interactive vs Script Execution</h3>

                <p>
                    Console exploratory work ke liye useful hai.
                    Script long-term analysis aur reproducible workflow ke liye better hai.
                </p>

                <div class="callout">
                    <strong>💡 Research Principle</strong>
                    <p>
                        Agar tum analysis dobara exactly reproduce nahi kar sakte,
                        to research workflow incomplete ho sakta hai.
                    </p>
                </div>
            `,

            code: `# Save this as analysis.R

numbers <- c(10, 20, 30, 40, 50)

mean(numbers)
sd(numbers)`,

            output: `[1] 30

[1] 15.81139

# Floating-point display version ke according
# minor formatting difference possible hai.`,

            quiz: [
                {
                    question: "R script ka major advantage kya hai?",
                    options: [
                        "Code automatically correct karta hai",
                        "Reproducible code save karta hai",
                        "Internet speed badhata hai",
                        "RAM increase karta hai"
                    ],
                    answer: 1,
                    explanation: "Scripts analysis ko save, reproduce, review aur share karne mein help karti hain."
                }
            ]
        },

        {
            id: "m1-l4",
            title: "Working Directory & Paths",
            description: "R kis location mein files read/write karta hai aur paths kaise manage karein.",

            concept: `
                <h2>Working Directory</h2>

                <p>
                    Working directory ek default location hoti hai jahan R relative
                    file paths ke context mein files ko search ya write kar sakta hai.
                </p>

                <h3>Important Functions</h3>

                <ul>
                    <li><strong>getwd()</strong> — current working directory</li>
                    <li><strong>setwd()</strong> — working directory change</li>
                    <li><strong>list.files()</strong> — current location ki files list</li>
                </ul>

                <div class="callout">
                    <strong>⚠️ Project-Based Workflow</strong>
                    <p>
                        Modern RStudio projects ke saath unnecessarily hard-coded
                        setwd() commands use karne se bachna generally better hota hai.
                    </p>
                </div>
            `,

            code: `getwd()

list.files()`,

            output: `[1] "C:/Users/Student/project"

[1] "analysis.R" "data.csv" "results"`,

            quiz: [
                {
                    question: "getwd() kya return karta hai?",
                    options: [
                        "R version",
                        "Current working directory",
                        "Installed packages",
                        "RAM usage"
                    ],
                    answer: 1,
                    explanation: "getwd() current working directory ka path return karta hai."
                }
            ]
        },

        {
            id: "m1-l5",
            title: "RStudio Projects & .Rproj",
            description: "Projects se analysis ko organized, portable aur reproducible banana.",

            concept: `
                <h2>RStudio Projects</h2>

                <p>
                    RStudio Project ek analysis ya software project ke related files
                    ko ek organized workspace mein group karta hai.
                </p>

                <h3>.Rproj File</h3>

                <p>
                    Project create karne par RStudio ek <strong>.Rproj</strong> file
                    use karta hai jo project ko identify karti hai.
                </p>

                <h3>Typical Research Project</h3>

                <pre>
project/
├── project.Rproj
├── R/
├── data/
├── results/
├── figures/
└── README.md
                </pre>

                <div class="callout">
                    <strong>💡 Best Practice</strong>
                    <p>
                        Project-relative paths use karne se analysis ko another
                        computer par move karna easier hota hai.
                    </p>
                </div>
            `,

            code: `# Project ke andar current directory
getwd()

# Project files inspect karo
list.files()`,

            output: `[1] "C:/Users/Student/my_project"

[1] "my_project.Rproj" "R" "data" "results"`,

            quiz: [
                {
                    question: ".Rproj file kis cheez se related hai?",
                    options: [
                        "RStudio Project",
                        "Machine learning model",
                        "CSV database",
                        "Operating system"
                    ],
                    answer: 0,
                    explanation: ".Rproj RStudio project ko represent karne wali project file hoti hai."
                }
            ]
        },

        {
            id: "m1-l6",
            title: "R Objects & Environment",
            description: "Variables, objects, assignment aur R environment ko samjho.",

            concept: `
                <h2>R Objects & Environment</h2>

                <p>
                    R mein almost everything objects ke form mein represent hota hai.
                    Variables ko objects ke names ke through reference kiya jata hai.
                </p>

                <h3>Assignment</h3>

                <p>
                    Common assignment operator <strong>&lt;-</strong> hai.
                </p>

                <pre>x &lt;- 100</pre>

                <p>
                    Iska matlab hai ki value 100 ko object <strong>x</strong> mein assign karo.
                </p>

                <h3>Environment</h3>

                <p>
                    Current environment available objects ka context hota hai.
                    RStudio Environment pane mein in objects ko inspect kiya ja sakta hai.
                </p>

                <div class="callout">
                    <strong>🧠 Important</strong>
                    <p>
                        Object ka naam aur uske andar stored value alag concepts hain.
                    </p>
                </div>
            `,

            code: `age <- 21
name <- "Student"
passed <- TRUE

age
name
passed

ls()`,

            output: `[1] 21

[1] "Student"

[1] TRUE

[1] "age" "name" "passed"`,

            quiz: [
                {
                    question: "R mein object assignment ke liye commonly kya use hota hai?",
                    options: [
                        "<-",
                        "=>",
                        "==",
                        "::"
                    ],
                    answer: 0,
                    explanation: "<- R mein commonly used assignment operator hai."
                }
            ]
        },

        {
            id: "m1-l7",
            title: "Packages & CRAN",
            description: "R packages kya hain, CRAN kya hai aur package ecosystem kaise kaam karta hai.",

            concept: `
                <h2>R Packages</h2>

                <p>
                    R package reusable functions, datasets, documentation aur
                    other supporting files ka organized collection hota hai.
                </p>

                <h3>CRAN</h3>

                <p>
                    <strong>CRAN — Comprehensive R Archive Network</strong> R packages
                    ka major public repository/network hai.
                </p>

                <h3>Basic Package Workflow</h3>

                <ol>
                    <li>Package install karo.</li>
                    <li>Session mein package load karo.</li>
                    <li>Package ke functions use karo.</li>
                </ol>

                <p>
                    Example package installation:
                </p>

                <pre>install.packages("ggplot2")</pre>

                <p>
                    Installation generally ek baar karni hoti hai.
                    Session mein use karne ke liye:
                </p>

                <pre>library(ggplot2)</pre>

                <div class="callout">
                    <strong>⚠️ Important</strong>
                    <p>
                        install.packages() aur library() same kaam nahi karte.
                        Installation package ko system/library mein install karta hai;
                        library() current R session mein attach/load karta hai.
                    </p>
                </div>
            `,

            code: `# Installed packages list
installed.packages()[, "Package"]

# Package load
library(stats)`,

            output: `A list of installed packages is displayed.

# stats package is normally included with standard R installations.`,

            quiz: [
                {
                    question: "CRAN kya hai?",
                    options: [
                        "Operating system",
                        "R package repository/network",
                        "RStudio pane",
                        "Programming language"
                    ],
                    answer: 1,
                    explanation: "CRAN R packages distribute karne wala major repository/network hai."
                },
                {
                    question: "library(ggplot2) ka purpose kya hai?",
                    options: [
                        "Package delete karna",
                        "Package current session mein load karna",
                        "R uninstall karna",
                        "File rename karna"
                    ],
                    answer: 1,
                    explanation: "library() installed package ko current R session mein load/attach karta hai."
                }
            ]
        },

        {
            id: "m1-l8",
            title: "RStudio Workflow for Research",
            description: "Professional analysis workflow ko project, scripts aur documentation ke saath organize karna.",

            concept: `
                <h2>Research-Grade RStudio Workflow</h2>

                <p>
                    Ab tak tumne R, RStudio, scripts, projects, environments aur packages
                    samjhe. In concepts ko combine karke ek reproducible workflow banaya ja sakta hai.
                </p>

                <h3>Recommended Workflow</h3>

                <ol>
                    <li>Create a dedicated RStudio Project.</li>
                    <li>Keep raw data separate from processed data.</li>
                    <li>Write analysis in scripts instead of only Console.</li>
                    <li>Document assumptions and transformations.</li>
                    <li>Save generated results and figures systematically.</li>
                    <li>Use version control for important projects.</li>
                </ol>

                <h3>Example Structure</h3>

                <pre>
research_project/
├── research_project.Rproj
├── README.md
├── R/
│   ├── 01_import.R
│   ├── 02_clean.R
│   └── 03_analysis.R
├── data/
│   ├── raw/
│   └── processed/
├── figures/
└── results/
                </pre>

                <div class="callout">
                    <strong>🎓 Research Principle</strong>
                    <p>
                        Good scientific computing sirf correct result produce karna nahi hai.
                        Workflow ko understandable, reproducible aur auditable banana bhi important hai.
                    </p>
                </div>
            `,

            code: `# Example research workflow

raw_data <- read.csv("data/raw/sample.csv")

processed_data <- raw_data

summary(processed_data)`,

            output: `# Output dataset par depend karega.
# Summary statistics console mein display hongi.`,

            quiz: [
                {
                    question: "Research project mein raw aur processed data ko separate rakhna useful kyun hai?",
                    options: [
                        "Original data preserve karne ke liye",
                        "Computer ko faster banane ke liye",
                        "RStudio ko install karne ke liye",
                        "Internet connect karne ke liye"
                    ],
                    answer: 0,
                    explanation: "Raw data preserve karna transformations ko trace aur analysis ko reproducible banane mein help karta hai."
                }
            ]
        }
    ]
};
