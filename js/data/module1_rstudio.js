/* =========================================================
   CODENEXA ACADEMY
   MODULE 1 — RSTUDIO IDE MASTERY
   ========================================================= */

window.CodeNexaModules = window.CodeNexaModules || {};

window.CodeNexaModules.module1_rstudio = {

    id: "module1_rstudio",

    title: {
        hinglish: "Module 1: RStudio IDE Mastery",
        hindi: "मॉड्यूल 1: RStudio IDE में महारत",
        english: "Module 1: RStudio IDE Mastery"
    },

    description: {
        hinglish: "R aur RStudio ko zero se samjho aur professional research environment setup karo.",
        hindi: "R और RStudio को शुरुआत से समझें और professional research environment तैयार करें।",
        english: "Learn R and RStudio from zero and build a professional research environment."
    },

    lessons: [

        /* =====================================================
           LESSON 1
           ===================================================== */

        {
            id: "m1_l1",

            title: {
                hinglish: "R kya hai aur RStudio kya hai?",
                hindi: "R क्या है और RStudio क्या है?",
                english: "What are R and RStudio?"
            },

            description: {
                hinglish: "R programming language aur RStudio IDE ke difference ko samjho.",
                hindi: "R programming language और RStudio IDE के अंतर को समझें।",
                english: "Understand the difference between the R language and RStudio IDE."
            },

            theory: {
                hinglish: `
                    <h2>R aur RStudio — Difference samjho</h2>

                    <p>
                        <strong>R</strong> ek programming language aur statistical
                        computing environment hai. Iska use statistics,
                        data analysis, visualization, bioinformatics aur
                        machine learning mein extensively hota hai.
                    </p>

                    <p>
                        <strong>RStudio</strong> ek IDE yani
                        <strong>Integrated Development Environment</strong> hai
                        jo R ke saath kaam karne ko easy banata hai.
                    </p>

                    <div class="callout tip">
                        💡 Easy analogy:
                        <strong>R = Engine</strong>
                        aur
                        <strong>RStudio = Car dashboard/workspace</strong>.
                    </div>

                    <h3>R se kya kar sakte hain?</h3>

                    <ul>
                        <li>Statistical analysis</li>
                        <li>Data visualization</li>
                        <li>Bioinformatics</li>
                        <li>Machine learning</li>
                        <li>Research data analysis</li>
                        <li>Publication-quality graphs</li>
                    </ul>

                    <h3>RStudio ke major components</h3>

                    <ul>
                        <li>Source / Script Editor</li>
                        <li>Console</li>
                        <li>Environment</li>
                        <li>Files</li>
                        <li>Plots</li>
                        <li>Packages</li>
                        <li>Help</li>
                    </ul>
                `,

                hindi: `
                    <h2>R और RStudio को समझें</h2>

                    <p>
                        <strong>R</strong> एक programming language है जिसका
                        उपयोग statistics, data analysis, visualization,
                        bioinformatics और machine learning में किया जाता है।
                    </p>

                    <p>
                        <strong>RStudio</strong> एक IDE है जो R programming
                        को लिखना, चलाना और manage करना आसान बनाता है।
                    </p>

                    <div class="callout tip">
                        💡 उदाहरण:
                        R को engine और RStudio को उसका workspace समझ सकते हैं।
                    </div>
                `,

                english: `
                    <h2>Understanding R and RStudio</h2>

                    <p>
                        <strong>R</strong> is a programming language and
                        statistical computing environment widely used for
                        statistics, data analysis, visualization,
                        bioinformatics and machine learning.
                    </p>

                    <p>
                        <strong>RStudio</strong> is an IDE that provides
                        a convenient environment for writing, running
                        and managing R code.
                    </p>

                    <div class="callout tip">
                        💡 Think of R as the engine and RStudio as the
                        workspace or dashboard used to operate it.
                    </div>
                `
            },

            code: {
                hinglish: `# R version check karo
R.version.string

# Basic calculation
10 + 20

# Simple message
print("Welcome to CodeNexa")`,

                hindi: `# R version check करें
R.version.string

# Calculation
10 + 20

# Message
print("Welcome to CodeNexa")`,

                english: `# Check R version
R.version.string

# Basic calculation
10 + 20

# Print a message
print("Welcome to CodeNexa")`
            },

            output: {
                hinglish: `[1] "R version 4.x.x"

[1] 30

[1] "Welcome to CodeNexa"`,

                hindi: `[1] "R version 4.x.x"

[1] 30

[1] "Welcome to CodeNexa"`,

                english: `[1] "R version 4.x.x"

[1] 30

[1] "Welcome to CodeNexa"`
            },

            quiz: [

                {
                    question: {
                        hinglish: "RStudio kya hai?",
                        hindi: "RStudio क्या है?",
                        english: "What is RStudio?"
                    },

                    options: {
                        hinglish: [
                            "Operating System",
                            "IDE",
                            "Database",
                            "Web Browser"
                        ],

                        hindi: [
                            "Operating System",
                            "IDE",
                            "Database",
                            "Web Browser"
                        ],

                        english: [
                            "Operating System",
                            "IDE",
                            "Database",
                            "Web Browser"
                        ]
                    },

                    answer: 1,

                    explanation: {
                        hinglish: "RStudio ek Integrated Development Environment hai.",
                        hindi: "RStudio एक Integrated Development Environment है।",
                        english: "RStudio is an Integrated Development Environment."
                    }
                }

            ]
        },


        /* =====================================================
           LESSON 2
           ===================================================== */

        {
            id: "m1_l2",

            title: {
                hinglish: "RStudio ke 4 Main Panes",
                hindi: "RStudio के 4 मुख्य पैन",
                english: "The Four Main RStudio Panes"
            },

            description: {
                hinglish: "Source, Console, Environment aur Files/Plots pane ko samjho.",
                hindi: "Source, Console, Environment और Files/Plots pane को समझें।",
                english: "Understand Source, Console, Environment and Files/Plots panes."
            },

            theory: {
                hinglish: `
                    <h2>RStudio Interface</h2>

                    <p>
                        RStudio ka interface normally multiple panes mein
                        divided hota hai. Har pane ka ek specific role hota hai.
                    </p>

                    <h3>1. Source Pane</h3>

                    <p>
                        Yahan hum apna R code scripts mein likhte hain.
                        Script ko baad mein save karke reproduce bhi kiya ja sakta hai.
                    </p>

                    <h3>2. Console Pane</h3>

                    <p>
                        Console mein R commands directly execute hoti hain.
                    </p>

                    <h3>3. Environment Pane</h3>

                    <p>
                        Environment current R session mein available
                        objects, variables aur datasets ko show karta hai.
                    </p>

                    <h3>4. Files / Plots / Packages / Help Pane</h3>

                    <p>
                        Is area mein project files, generated graphs,
                        installed packages aur documentation dekhi ja sakti hai.
                    </p>

                    <div class="callout tip">
                        💡 Professional workflow mein mostly code
                        Source pane mein likho aur Console se execute karo.
                    </div>
                `,

                hindi: `
                    <h2>RStudio Interface</h2>

                    <p>
                        RStudio interface कई अलग-अलग panes में विभाजित होता है।
                    </p>

                    <ul>
                        <li><strong>Source:</strong> Code लिखने के लिए</li>
                        <li><strong>Console:</strong> Code execute करने के लिए</li>
                        <li><strong>Environment:</strong> Objects और variables देखने के लिए</li>
                        <li><strong>Files/Plots/Packages/Help:</strong> Files, graphs और documentation</li>
                    </ul>
                `,

                english: `
                    <h2>The RStudio Interface</h2>

                    <p>
                        RStudio is commonly divided into several panes.
                        Each pane has a specific role.
                    </p>

                    <ul>
                        <li><strong>Source:</strong> Write and edit scripts</li>
                        <li><strong>Console:</strong> Execute R commands</li>
                        <li><strong>Environment:</strong> Inspect objects and variables</li>
                        <li><strong>Files/Plots/Packages/Help:</strong> Manage files, plots and documentation</li>
                    </ul>
                `
            },

            code: {
                hinglish: `# Environment mein variable create karo
student_name <- "CodeNexa"

score <- 95

# Environment dekho
ls()

# Variable print karo
student_name
score`,

                hindi: `# Variable बनाएँ
student_name <- "CodeNexa"

score <- 95

# Objects देखें
ls()

# Variables print करें
student_name
score`,

                english: `# Create objects
student_name <- "CodeNexa"

score <- 95

# List objects
ls()

# Print objects
student_name
score`
            },

            output: {
                hinglish: `[1] "student_name" "score"

[1] "CodeNexa"

[1] 95`,

                hindi: `[1] "student_name" "score"

[1] "CodeNexa"

[1] 95`,

                english: `[1] "student_name" "score"

[1] "CodeNexa"

[1] 95`
            },

            quiz: [

                {
                    question: {
                        hinglish: "RStudio ka kaunsa pane code scripts ke liye use hota hai?",
                        hindi: "RStudio का कौन-सा pane code scripts के लिए उपयोग होता है?",
                        english: "Which RStudio pane is used for writing scripts?"
                    },

                    options: {
                        hinglish: [
                            "Source",
                            "Environment",
                            "Plots",
                            "Help"
                        ],

                        hindi: [
                            "Source",
                            "Environment",
                            "Plots",
                            "Help"
                        ],

                        english: [
                            "Source",
                            "Environment",
                            "Plots",
                            "Help"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Source pane mein R scripts likhe aur edit kiye jaate hain.",
                        hindi: "Source pane में R scripts लिखी और edit की जाती हैं।",
                        english: "R scripts are written and edited in the Source pane."
                    }
                }

            ]
        },


        /* =====================================================
           LESSON 3
           ===================================================== */

        {
            id: "m1_l3",

            title: {
                hinglish: "Variables aur Assignment",
                hindi: "Variables और Assignment",
                english: "Variables and Assignment"
            },

            description: {
                hinglish: "R mein data ko variables ke andar store karna.",
                hindi: "R में data को variables के अंदर store करना।",
                english: "Store and manipulate data using R variables."
            },

            theory: {
                hinglish: `
                    <h2>R Variables</h2>

                    <p>
                        Variable ek naam hota hai jo kisi value ya object
                        ko reference karta hai.
                    </p>

                    <p>
                        R mein assignment ke liye commonly
                        <strong>&lt;-</strong> operator use kiya jaata hai.
                    </p>

                    <h3>Example</h3>

                    <pre><code>age <- 21</code></pre>

                    <p>
                        Yahan <strong>age</strong> variable hai aur
                        <strong>21</strong> uski value hai.
                    </p>

                    <h3>Multiple data types</h3>

                    <pre><code>
name <- "Jaydeep"
age <- 22
passed <- TRUE
                    </code></pre>

                    <div class="callout tip">
                        💡 R dynamically typed language hai.
                        Variable ko pehle se data type declare karna
                        mandatory nahi hota.
                    </div>
                `,

                hindi: `
                    <h2>R Variables</h2>

                    <p>
                        Variable एक नाम है जो किसी value या object को
                        reference करता है।
                    </p>

                    <p>
                        R में assignment के लिए
                        <strong>&lt;-</strong> operator commonly use होता है।
                    </p>
                `,

                english: `
                    <h2>R Variables</h2>

                    <p>
                        A variable is a name that refers to a value or object.
                    </p>

                    <p>
                        R commonly uses the
                        <strong>&lt;-</strong> operator for assignment.
                    </p>

                    <div class="callout tip">
                        💡 R is dynamically typed, so variables do not need
                        an explicit type declaration before assignment.
                    </div>
                `
            },

            code: {
                hinglish: `name <- "CodeNexa Student"
age <- 22
researcher <- TRUE

name
age
researcher`,

                hindi: `name <- "CodeNexa Student"
age <- 22
researcher <- TRUE

name
age
researcher`,

                english: `name <- "CodeNexa Student"
age <- 22
researcher <- TRUE

name
age
researcher`
            },

            output: {
                hinglish: `[1] "CodeNexa Student"
[1] 22
[1] TRUE`,

                hindi: `[1] "CodeNexa Student"
[1] 22
[1] TRUE`,

                english: `[1] "CodeNexa Student"
[1] 22
[1] TRUE`
            },

            quiz: [

                {
                    question: {
                        hinglish: "R mein common assignment operator kaunsa hai?",
                        hindi: "R में common assignment operator कौन-सा है?",
                        english: "Which is a common assignment operator in R?"
                    },

                    options: {
                        hinglish: [
                            "=>",
                            "<-",
                            "===",
                            "??"
                        ],

                        hindi: [
                            "=>",
                            "<-",
                            "===",
                            "??"
                        ],

                        english: [
                            "=>",
                            "<-",
                            "===",
                            "??"
                        ]
                    },

                    answer: 1,

                    explanation: {
                        hinglish: "R mein < - operator commonly assignment ke liye use hota hai.",
                        hindi: "R में <- operator commonly assignment के लिए उपयोग होता है।",
                        english: "The <- operator is commonly used for assignment in R."
                    }
                }

            ]
        },


        /* =====================================================
           LESSON 4
           ===================================================== */

        {
            id: "m1_l4",

            title: {
                hinglish: "Working Directory",
                hindi: "Working Directory",
                english: "Working Directory"
            },

            description: {
                hinglish: "R kis folder ko current workspace maan raha hai, ye samjho.",
                hindi: "R किस folder को current workspace मान रहा है, यह समझें।",
                english: "Understand and control R's current working directory."
            },

            theory: {
                hinglish: `
                    <h2>Working Directory</h2>

                    <p>
                        Working directory wo folder hota hai jise R current
                        working location ke roop mein use karta hai.
                    </p>

                    <h3>Current directory check</h3>

                    <pre><code>getwd()</code></pre>

                    <h3>Directory change</h3>

                    <pre><code>setwd("C:/Users/Student/Documents")</code></pre>

                    <div class="callout warning">
                        ⚠️ Research projects mein baar-baar setwd() manually
                        use karna avoid karna better hai. RStudio Projects
                        zyada reproducible workflow provide karte hain.
                    </div>

                    <h3>Best Practice</h3>

                    <p>
                        Har major project ke liye separate
                        <strong>RStudio Project</strong> create karo.
                    </p>
                `,

                hindi: `
                    <h2>Working Directory</h2>

                    <p>
                        Working directory वह folder है जिसे R current
                        working location मानता है।
                    </p>

                    <pre><code>getwd()</code></pre>

                    <pre><code>setwd("C:/Users/Student/Documents")</code></pre>

                    <div class="callout warning">
                        ⚠️ Reproducible research के लिए RStudio Projects
                        का उपयोग करना बेहतर है।
                    </div>
                `,

                english: `
                    <h2>Working Directory</h2>

                    <p>
                        The working directory is the current location
                        from which R reads and writes files by default.
                    </p>

                    <pre><code>getwd()</code></pre>

                    <pre><code>setwd("C:/Users/Student/Documents")</code></pre>

                    <div class="callout warning">
                        ⚠️ For reproducible research, RStudio Projects
                        are generally preferable to repeatedly changing
                        the working directory manually.
                    </div>
                `
            },

            code: {
                hinglish: `# Current working directory
getwd()

# Files dekho
list.files()`,

                hindi: `# Current working directory
getwd()

# Files देखें
list.files()`,

                english: `# Show current working directory
getwd()

# List files
list.files()`
            },

            output: {
                hinglish: `[1] "C:/Users/Student/Documents/CodeNexa"

[1] "analysis.R" "data.csv" "results"`,

                hindi: `[1] "C:/Users/Student/Documents/CodeNexa"

[1] "analysis.R" "data.csv" "results"`,

                english: `[1] "C:/Users/Student/Documents/CodeNexa"

[1] "analysis.R" "data.csv" "results"`
            },

            quiz: [

                {
                    question: {
                        hinglish: "Current working directory check karne ke liye kya use karte hain?",
                        hindi: "Current working directory check करने के लिए क्या उपयोग करते हैं?",
                        english: "Which function checks the current working directory?"
                    },

                    options: {
                        hinglish: [
                            "getwd()",
                            "getdir()",
                            "pwdR()",
                            "directory()"
                        ],

                        hindi: [
                            "getwd()",
                            "getdir()",
                            "pwdR()",
                            "directory()"
                        ],

                        english: [
                            "getwd()",
                            "getdir()",
                            "pwdR()",
                            "directory()"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "getwd() current working directory return karta hai.",
                        hindi: "getwd() current working directory return करता है।",
                        english: "getwd() returns the current working directory."
                    }
                }

            ]
        },


        /* =====================================================
           LESSON 5
           ===================================================== */

        {
            id: "m1_l5",

            title: {
                hinglish: "RStudio Projects aur .Rproj",
                hindi: "RStudio Projects और .Rproj",
                english: "RStudio Projects and .Rproj"
            },

            description: {
                hinglish: "Professional aur reproducible R project structure.",
                hindi: "Professional और reproducible R project structure.",
                english: "Build professional and reproducible R project structures."
            },

            theory: {
                hinglish: `
                    <h2>RStudio Project</h2>

                    <p>
                        RStudio Project ek project ko logically organize
                        karne ka mechanism hai.
                    </p>

                    <p>
                        Project create karne par ek
                        <strong>.Rproj</strong> file generate hoti hai.
                    </p>

                    <h3>Typical research project</h3>

                    <pre><code>
CodeNexaProject/
│
├── CodeNexaProject.Rproj
├── data/
├── scripts/
├── results/
├── figures/
└── README.md
                    </code></pre>

                    <h3>Benefits</h3>

                    <ul>
                        <li>Project-specific working directory</li>
                        <li>Better reproducibility</li>
                        <li>Cleaner file organization</li>
                        <li>Easy collaboration</li>
                        <li>Less dependency on absolute paths</li>
                    </ul>

                    <div class="callout tip">
                        💡 Scientific research mein reproducibility
                        bahut important concept hai. Project-based workflow
                        isko improve karta hai.
                    </div>
                `,

                hindi: `
                    <h2>RStudio Project</h2>

                    <p>
                        RStudio Project किसी research या analysis project
                        को व्यवस्थित रखने का तरीका है।
                    </p>

                    <p>
                        इसके साथ <strong>.Rproj</strong> file बनती है।
                    </p>

                    <ul>
                        <li>बेहतर organization</li>
                        <li>Reproducibility</li>
                        <li>Cleaner paths</li>
                        <li>Collaboration में सुविधा</li>
                    </ul>
                `,

                english: `
                    <h2>RStudio Projects</h2>

                    <p>
                        An RStudio Project provides a structured and
                        reproducible environment for an analysis or
                        research project.
                    </p>

                    <p>
                        A project typically contains an
                        <strong>.Rproj</strong> file.
                    </p>

                    <ul>
                        <li>Project-specific working directory</li>
                        <li>Better organization</li>
                        <li>Improved reproducibility</li>
                        <li>Easier collaboration</li>
                    </ul>
                `
            },

            code: {
                hinglish: `# Project ke andar current directory
getwd()

# Project files
list.files()`,

                hindi: `# Project directory
getwd()

# Project files
list.files()`,

                english: `# Check project working directory
getwd()

# List project files
list.files()`
            },

            output: {
                hinglish: `[1] "C:/Research/CodeNexaProject"

[1] "data" "scripts" "results"
[4] "CodeNexaProject.Rproj"`,

                hindi: `[1] "C:/Research/CodeNexaProject"

[1] "data" "scripts" "results"
[4] "CodeNexaProject.Rproj"`,

                english: `[1] "C:/Research/CodeNexaProject"

[1] "data" "scripts" "results"
[4] "CodeNexaProject.Rproj"`
            },

            quiz: [

                {
                    question: {
                        hinglish: ".Rproj file kis technology se associated hai?",
                        hindi: ".Rproj file किस technology से associated है?",
                        english: "What is an .Rproj file associated with?"
                    },

                    options: {
                        hinglish: [
                            "RStudio Project",
                            "Python Package",
                            "Linux Kernel",
                            "Git Image"
                        ],

                        hindi: [
                            "RStudio Project",
                            "Python Package",
                            "Linux Kernel",
                            "Git Image"
                        ],

                        english: [
                            "RStudio Project",
                            "Python Package",
                            "Linux Kernel",
                            "Git Image"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: ".Rproj RStudio Project configuration ko represent karti hai.",
                        hindi: ".Rproj RStudio Project configuration को represent करती है।",
                        english: ".Rproj represents an RStudio Project."
                    }
                }

            ]
        },


        /* =====================================================
           LESSON 6
           ===================================================== */

        {
            id: "m1_l6",

            title: {
                hinglish: "CRAN aur R Packages",
                hindi: "CRAN और R Packages",
                english: "CRAN and R Packages"
            },

            description: {
                hinglish: "Packages kya hote hain aur CRAN ecosystem kaise kaam karta hai.",
                hindi: "Packages क्या होते हैं और CRAN ecosystem कैसे काम करता है।",
                english: "Understand R packages and the CRAN ecosystem."
            },

            theory: {
                hinglish: `
                    <h2>R Packages</h2>

                    <p>
                        R package reusable functions, datasets,
                        documentation aur kabhi-kabhi compiled code ka
                        organized collection hota hai.
                    </p>

                    <h3>CRAN</h3>

                    <p>
                        <strong>CRAN</strong> ka full form
                        <strong>Comprehensive R Archive Network</strong> hai.
                        Ye R packages ka major repository/network hai.
                    </p>

                    <h3>Package install karna</h3>

                    <pre><code>install.packages("ggplot2")</code></pre>

                    <h3>Package load karna</h3>

                    <pre><code>library(ggplot2)</code></pre>

                    <p>
                        Install aur load same cheez nahi hain.
                    </p>

                    <ul>
                        <li><strong>install.packages()</strong> → package system mein install karta hai</li>
                        <li><strong>library()</strong> → current R session mein package attach/load karta hai</li>
                    </ul>

                    <div class="callout warning">
                        ⚠️ Package ko ek baar install karne ke baad har session
                        mein usually library() se load karna pad sakta hai.
                    </div>
                `,

                hindi: `
                    <h2>R Packages</h2>

                    <p>
                        R package reusable functions, datasets और documentation
                        का collection होता है।
                    </p>

                    <h3>CRAN</h3>

                    <p>
                        CRAN का पूरा नाम
                        <strong>Comprehensive R Archive Network</strong> है।
                    </p>

                    <pre><code>install.packages("ggplot2")</code></pre>

                    <pre><code>library(ggplot2)</code></pre>

                    <div class="callout tip">
                        💡 install.packages() package install करता है,
                        जबकि library() उसे current session में load करता है।
                    </div>
                `,

                english: `
                    <h2>R Packages</h2>

                    <p>
                        An R package is a structured collection of reusable
                        functions, datasets, documentation and sometimes
                        compiled code.
                    </p>

                    <h3>CRAN</h3>

                    <p>
                        <strong>CRAN</strong> stands for
                        <strong>Comprehensive R Archive Network</strong>.
                        It is a major repository for R packages.
                    </p>

                    <pre><code>install.packages("ggplot2")</code></pre>

                    <pre><code>library(ggplot2)</code></pre>

                    <div class="callout tip">
                        💡 Installation and loading are different operations.
                        install.packages() installs a package, while library()
                        loads it into the current session.
                    </div>
                `
            },

            code: {
                hinglish: `# Package install
install.packages("ggplot2")

# Package load
library(ggplot2)

# Installed packages dekho
installed.packages()`,

                hindi: `# Package install
install.packages("ggplot2")

# Package load
library(ggplot2)

# Installed packages देखें
installed.packages()`,

                english: `# Install package
install.packages("ggplot2")

# Load package
library(ggplot2)

# List installed packages
installed.packages()`
            },

            output: {
                hinglish: `Package successfully installed.

ggplot2 loaded successfully.`,

                hindi: `Package successfully installed.

ggplot2 successfully load हो गया।`,

                english: `Package successfully installed.

ggplot2 loaded successfully.`
            },

            quiz: [

                {
                    question: {
                        hinglish: "CRAN ka full form kya hai?",
                        hindi: "CRAN का पूरा नाम क्या है?",
                        english: "What does CRAN stand for?"
                    },

                    options: {
                        hinglish: [
                            "Comprehensive R Archive Network",
                            "Computer Research Analysis Network",
                            "Central R Application Node",
                            "Code Research Archive Network"
                        ],

                        hindi: [
                            "Comprehensive R Archive Network",
                            "Computer Research Analysis Network",
                            "Central R Application Node",
                            "Code Research Archive Network"
                        ],

                        english: [
                            "Comprehensive R Archive Network",
                            "Computer Research Analysis Network",
                            "Central R Application Node",
                            "Code Research Archive Network"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "CRAN ka full form Comprehensive R Archive Network hai.",
                        hindi: "CRAN का पूरा नाम Comprehensive R Archive Network है।",
                        english: "CRAN stands for Comprehensive R Archive Network."
                    }
                }

            ]
        },


        /* =====================================================
           LESSON 7
           ===================================================== */

        {
            id: "m1_l7",

            title: {
                hinglish: "R Scripts aur Comments",
                hindi: "R Scripts और Comments",
                english: "R Scripts and Comments"
            },

            description: {
                hinglish: "Clean, readable aur reproducible R code likhna.",
                hindi: "Clean, readable और reproducible R code लिखना।",
                english: "Write clean, readable and reproducible R code."
            },

            theory: {
                hinglish: `
                    <h2>R Script</h2>

                    <p>
                        R script ek text file hoti hai jisme R commands
                        save ki jaati hain. Usually iska extension
                        <strong>.R</strong> hota hai.
                    </p>

                    <h3>Comments</h3>

                    <p>
                        R mein <strong>#</strong> ke baad likha text
                        comment maana jaata hai aur execute nahi hota.
                    </p>

                    <pre><code>
# Ye ek comment hai

age <- 22

# Age ko print karo
print(age)
                    </code></pre>

                    <h3>Good research code</h3>

                    <ul>
                        <li>Meaningful variable names</li>
                        <li>Comments where necessary</li>
                        <li>Logical sections</li>
                        <li>Reproducible file paths</li>
                        <li>Version control</li>
                    </ul>

                    <div class="callout tip">
                        💡 Code sirf computer ke liye nahi,
                        future mein khud ko aur doosre researchers ko
                        samjhane ke liye bhi likha jaata hai.
                    </div>
                `,

                hindi: `
                    <h2>R Script</h2>

                    <p>
                        R script एक text file होती है जिसमें R commands
                        save की जाती हैं। इसका extension आमतौर पर
                        <strong>.R</strong> होता है।
                    </p>

                    <h3>Comments</h3>

                    <p>
                        <strong>#</strong> से शुरू होने वाला text comment होता है।
                    </p>
                `,

                english: `
                    <h2>R Scripts</h2>

                    <p>
                        An R script is a text file containing R commands.
                        R scripts commonly use the <strong>.R</strong> extension.
                    </p>

                    <h3>Comments</h3>

                    <p>
                        Text following <strong>#</strong> is treated as a comment
                        and is not executed as R code.
                    </p>

                    <div class="callout tip">
                        💡 Good code should be understandable not only by
                        the computer but also by your future self and other researchers.
                    </div>
                `
            },

            code: {
                hinglish: `# Student information

student <- "CodeNexa"

# Calculate age
birth_year <- 2004
current_year <- 2026

age <- current_year - birth_year

print(student)
print(age)`,

                hindi: `# Student information

student <- "CodeNexa"

# Age calculate करें
birth_year <- 2004
current_year <- 2026

age <- current_year - birth_year

print(student)
print(age)`,

                english: `# Student information

student <- "CodeNexa"

# Calculate age
birth_year <- 2004
current_year <- 2026

age <- current_year - birth_year

print(student)
print(age)`
            },

            output: {
                hinglish: `[1] "CodeNexa"
[1] 22`,

                hindi: `[1] "CodeNexa"
[1] 22`,

                english: `[1] "CodeNexa"
[1] 22`
            },

            quiz: [

                {
                    question: {
                        hinglish: "R mein comment kis symbol se start hota hai?",
                        hindi: "R में comment किस symbol से शुरू होता है?",
                        english: "Which symbol starts a comment in R?"
                    },

                    options: {
                        hinglish: [
                            "//",
                            "#",
                            "<!--",
                            "/*"
                        ],

                        hindi: [
                            "//",
                            "#",
                            "<!--",
                            "/*"
                        ],

                        english: [
                            "//",
                            "#",
                            "<!--",
                            "/*"
                        ]
                    },

                    answer: 1,

                    explanation: {
                        hinglish: "R mein # ke baad wala text comment hota hai.",
                        hindi: "R में # के बाद वाला text comment होता है।",
                        english: "In R, text following # is treated as a comment."
                    }
                }

            ]
        },


        /* =====================================================
           LESSON 8
           ===================================================== */

        {
            id: "m1_l8",

            title: {
                hinglish: "R Help System aur Documentation",
                hindi: "R Help System और Documentation",
                english: "R Help System and Documentation"
            },

            description: {
                hinglish: "Unknown functions ko khud research karna seekho.",
                hindi: "Unknown functions को स्वयं research करना सीखें।",
                english: "Learn how to research unfamiliar R functions yourself."
            },

            theory: {
                hinglish: `
                    <h2>R ka Help System</h2>

                    <p>
                        Advanced programmer ya researcher banne ke liye
                        har function yaad karna zaroori nahi hai.
                        Documentation read karna seekhna zyada important hai.
                    </p>

                    <h3>Help command</h3>

                    <pre><code>?mean</code></pre>

                    <p>
                        Ya:
                    </p>

                    <pre><code>help(mean)</code></pre>

                    <h3>Function ka structure</h3>

                    <pre><code>args(mean)</code></pre>

                    <h3>Search</h3>

                    <pre><code>??"linear regression"</code></pre>

                    <div class="callout tip">
                        💡 PhD-level programming ka ek important skill:
                        documentation ko efficiently read karna aur
                        trustworthy sources se verify karna.
                    </div>
                `,

                hindi: `
                    <h2>R Help System</h2>

                    <p>
                        हर function को याद करने की बजाय documentation पढ़ना
                        सीखना अधिक महत्वपूर्ण है।
                    </p>

                    <pre><code>?mean</code></pre>

                    <pre><code>help(mean)</code></pre>

                    <pre><code>args(mean)</code></pre>
                `,

                english: `
                    <h2>The R Help System</h2>

                    <p>
                        You do not need to memorize every R function.
                        Learning how to read documentation is a much more
                        valuable research skill.
                    </p>

                    <pre><code>?mean</code></pre>

                    <pre><code>help(mean)</code></pre>

                    <pre><code>args(mean)</code></pre>
                `
            },

            code: {
                hinglish: `# Mean function ki documentation
?mean

# Arguments dekho
args(mean)

# Function execute karo
mean(c(10, 20, 30))`,

                hindi: `# Mean documentation
?mean

# Arguments
args(mean)

# Function
mean(c(10, 20, 30))`,

                english: `# Documentation
?mean

# Inspect arguments
args(mean)

# Run function
mean(c(10, 20, 30))`
            },

            output: {
                hinglish: `Function: mean

Arguments:
x, trim = 0, na.rm = FALSE

[1] 20`,

                hindi: `Function: mean

Arguments:
x, trim = 0, na.rm = FALSE

[1] 20`,

                english: `Function: mean

Arguments:
x, trim = 0, na.rm = FALSE

[1] 20`
            },

            quiz: [

                {
                    question: {
                        hinglish: "R mein function ki help documentation kaise open kar sakte hain?",
                        hindi: "R में function की help documentation कैसे खोल सकते हैं?",
                        english: "How can you open help documentation for an R function?"
                    },

                    options: {
                        hinglish: [
                            "?function",
                            "help.function()",
                            "doc.open()",
                            "learn()"
                        ],

                        hindi: [
                            "?function",
                            "help.function()",
                            "doc.open()",
                            "learn()"
                        ],

                        english: [
                            "?function",
                            "help.function()",
                            "doc.open()",
                            "learn()"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "?mean jaise syntax se function ki documentation open ki ja sakti hai.",
                        hindi: "?mean जैसे syntax से function की documentation खोली जा सकती है।",
                        english: "Syntax such as ?mean opens documentation for an R function."
                    }
                }

            ]
        }

    ]

};
