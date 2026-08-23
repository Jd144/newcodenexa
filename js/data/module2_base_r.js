/* =========================================================
   CODENEXA ACADEMY
   MODULE 2 — DEEP BASE R & DATA STRUCTURES
   ========================================================= */

window.CodeNexaModules = window.CodeNexaModules || {};

window.CodeNexaModules.module2_base_r = {

    id: "module2_base_r",

    title: {
        hinglish: "Module 2: Deep Base R & Data Structures",
        hindi: "मॉड्यूल 2: Base R और Data Structures",
        english: "Module 2: Deep Base R & Data Structures"
    },

    description: {
        hinglish: "R ke core data structures aur programming concepts ko deeply samjho.",
        hindi: "R के core data structures और programming concepts को गहराई से समझें।",
        english: "Master R's core data structures and programming concepts."
    },

    lessons: [

        {
            id: "m2_l1",

            title: {
                hinglish: "R Data Types",
                hindi: "R Data Types",
                english: "R Data Types"
            },

            description: {
                hinglish: "R ke fundamental data types ko samjho.",
                hindi: "R के fundamental data types को समझें।",
                english: "Understand the fundamental data types in R."
            },

            theory: {
                hinglish: `
                    <h2>R Data Types</h2>

                    <p>
                        R mein data ko different types mein represent kiya jaata hai.
                        Correct data type samajhna statistical analysis ke liye
                        bahut important hai.
                    </p>

                    <h3>Main Atomic Data Types</h3>

                    <ul>
                        <li><strong>Numeric:</strong> Decimal numbers</li>
                        <li><strong>Integer:</strong> Whole numbers</li>
                        <li><strong>Character:</strong> Text</li>
                        <li><strong>Logical:</strong> TRUE / FALSE</li>
                        <li><strong>Complex:</strong> Complex numbers</li>
                        <li><strong>Raw:</strong> Raw bytes</li>
                    </ul>

                    <h3>Example</h3>

                    <pre><code>
x <- 25.5
y <- 25L
name <- "CodeNexa"
active <- TRUE
                    </code></pre>

                    <p>
                        R mein <strong>typeof()</strong> se underlying
                        storage type inspect kar sakte hain.
                    </p>
                `,

                hindi: `
                    <h2>R Data Types</h2>

                    <p>
                        R में data को अलग-अलग types में store किया जाता है।
                    </p>

                    <ul>
                        <li>Numeric</li>
                        <li>Integer</li>
                        <li>Character</li>
                        <li>Logical</li>
                        <li>Complex</li>
                        <li>Raw</li>
                    </ul>

                    <p>
                        <strong>typeof()</strong> से किसी object का
                        underlying type देखा जा सकता है।
                    </p>
                `,

                english: `
                    <h2>R Data Types</h2>

                    <p>
                        R represents information using several fundamental
                        atomic data types.
                    </p>

                    <ul>
                        <li>Numeric</li>
                        <li>Integer</li>
                        <li>Character</li>
                        <li>Logical</li>
                        <li>Complex</li>
                        <li>Raw</li>
                    </ul>

                    <p>
                        The <strong>typeof()</strong> function can be used
                        to inspect an object's underlying storage type.
                    </p>
                `
            },

            code: {
                hinglish: `
x <- 25.5
y <- 25L
name <- "CodeNexa"
active <- TRUE

typeof(x)
typeof(y)
typeof(name)
typeof(active)
`,

                hindi: `
x <- 25.5
y <- 25L
name <- "CodeNexa"
active <- TRUE

typeof(x)
typeof(y)
typeof(name)
typeof(active)
`,

                english: `
x <- 25.5
y <- 25L
name <- "CodeNexa"
active <- TRUE

typeof(x)
typeof(y)
typeof(name)
typeof(active)
`
            },

            output: {
                hinglish: `
[1] "double"
[1] "integer"
[1] "character"
[1] "logical"
`,

                hindi: `
[1] "double"
[1] "integer"
[1] "character"
[1] "logical"
`,

                english: `
[1] "double"
[1] "integer"
[1] "character"
[1] "logical"
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "TRUE aur FALSE kis data type ke examples hain?",
                        hindi: "TRUE और FALSE किस data type के examples हैं?",
                        english: "TRUE and FALSE are examples of which data type?"
                    },

                    options: {
                        hinglish: [
                            "Character",
                            "Numeric",
                            "Logical",
                            "Integer"
                        ],
                        hindi: [
                            "Character",
                            "Numeric",
                            "Logical",
                            "Integer"
                        ],
                        english: [
                            "Character",
                            "Numeric",
                            "Logical",
                            "Integer"
                        ]
                    },

                    answer: 2,

                    explanation: {
                        hinglish: "TRUE aur FALSE logical values hain.",
                        hindi: "TRUE और FALSE logical values हैं।",
                        english: "TRUE and FALSE are logical values."
                    }
                }
            ]
        },


        {
            id: "m2_l2",

            title: {
                hinglish: "Vectors — R ka Fundamental Structure",
                hindi: "Vectors — R का Fundamental Structure",
                english: "Vectors — The Fundamental R Structure"
            },

            description: {
                hinglish: "Atomic vectors aur vectorized operations ko samjho.",
                hindi: "Atomic vectors और vectorized operations को समझें।",
                english: "Understand atomic vectors and vectorized operations."
            },

            theory: {
                hinglish: `
                    <h2>Vectors</h2>

                    <p>
                        Vector R ka sabse important aur fundamental data structure hai.
                        Ek atomic vector ke saare elements generally same basic type
                        ke hote hain.
                    </p>

                    <h3>Vector create karna</h3>

                    <pre><code>
scores <- c(80, 75, 92, 88)
                    </code></pre>

                    <h3>Indexing</h3>

                    <p>
                        R indexing normally <strong>1 se start</strong> hoti hai.
                    </p>

                    <pre><code>
scores[1]
scores[2:4]
                    </code></pre>

                    <h3>Vectorized computation</h3>

                    <pre><code>
scores + 5
scores * 2
                    </code></pre>

                    <div class="callout tip">
                        💡 Vectorization R ki major strengths mein se ek hai.
                        Loop likhne ke bajay ek operation poore vector par
                        apply kiya ja sakta hai.
                    </div>
                `,

                hindi: `
                    <h2>Vectors</h2>

                    <p>
                        Vector R का सबसे fundamental data structure है।
                        Atomic vector के elements एक basic type के होते हैं।
                    </p>

                    <p>
                        R में indexing 1 से शुरू होती है।
                    </p>

                    <pre><code>
scores <- c(80, 75, 92, 88)

scores[1]
scores[2:4]
                    </code></pre>
                `,

                english: `
                    <h2>Vectors</h2>

                    <p>
                        A vector is one of the most fundamental data structures
                        in R. Atomic vectors generally contain elements of
                        one basic type.
                    </p>

                    <p>
                        R uses one-based indexing.
                    </p>

                    <pre><code>
scores <- c(80, 75, 92, 88)

scores[1]
scores[2:4]
                    </code></pre>

                    <div class="callout tip">
                        💡 Vectorization allows operations to be applied
                        efficiently to entire vectors.
                    </div>
                `
            },

            code: {
                hinglish: `
scores <- c(80, 75, 92, 88)

scores[1]

scores[2:4]

scores + 5

mean(scores)
`,

                hindi: `
scores <- c(80, 75, 92, 88)

scores[1]

scores[2:4]

scores + 5

mean(scores)
`,

                english: `
scores <- c(80, 75, 92, 88)

scores[1]

scores[2:4]

scores + 5

mean(scores)
`
            },

            output: {
                hinglish: `
[1] 80

[1] 75 92 88

[1] 85 80 97 93

[1] 83.75
`,

                hindi: `
[1] 80

[1] 75 92 88

[1] 85 80 97 93

[1] 83.75
`,

                english: `
[1] 80

[1] 75 92 88

[1] 85 80 97 93

[1] 83.75
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "R vector indexing kis number se start hoti hai?",
                        hindi: "R vector indexing किस number से शुरू होती है?",
                        english: "What number does R vector indexing start from?"
                    },

                    options: {
                        hinglish: ["0", "1", "-1", "2"],
                        hindi: ["0", "1", "-1", "2"],
                        english: ["0", "1", "-1", "2"]
                    },

                    answer: 1,

                    explanation: {
                        hinglish: "R one-based indexing use karta hai.",
                        hindi: "R one-based indexing का उपयोग करता है।",
                        english: "R uses one-based indexing."
                    }
                }
            ]
        },


        {
            id: "m2_l3",

            title: {
                hinglish: "Matrices",
                hindi: "Matrices",
                english: "Matrices"
            },

            description: {
                hinglish: "Rows aur columns ke form mein data organize karna.",
                hindi: "Rows और columns के रूप में data organize करना।",
                english: "Organize data using rows and columns."
            },

            theory: {
                hinglish: `
                    <h2>Matrices</h2>

                    <p>
                        Matrix ek two-dimensional homogeneous data structure hai.
                        Isme rows aur columns hote hain.
                    </p>

                    <pre><code>
m <- matrix(
    1:6,
    nrow = 2,
    ncol = 3
)
                    </code></pre>

                    <h3>Matrix indexing</h3>

                    <pre><code>
m[1, 2]
m[2, ]
m[, 3]
                    </code></pre>

                    <p>
                        Matrix ka use mathematical operations,
                        numerical computing aur statistical algorithms mein
                        extensively hota hai.
                    </p>
                `,

                hindi: `
                    <h2>Matrices</h2>

                    <p>
                        Matrix एक two-dimensional homogeneous data structure है।
                    </p>

                    <pre><code>
m <- matrix(1:6, nrow = 2, ncol = 3)
                    </code></pre>

                    <p>
                        Matrix में rows और columns के द्वारा elements access किए जाते हैं।
                    </p>
                `,

                english: `
                    <h2>Matrices</h2>

                    <p>
                        A matrix is a two-dimensional homogeneous data structure
                        consisting of rows and columns.
                    </p>

                    <pre><code>
m <- matrix(1:6, nrow = 2, ncol = 3)
                    </code></pre>

                    <p>
                        Matrices are widely used in mathematical and
                        statistical computing.
                    </p>
                `
            },

            code: {
                hinglish: `
m <- matrix(
    1:6,
    nrow = 2,
    byrow = TRUE
)

m

m[1, 2]

m[2, ]

m[, 3]
`,

                hindi: `
m <- matrix(
    1:6,
    nrow = 2,
    byrow = TRUE
)

m

m[1, 2]

m[2, ]

m[, 3]
`,

                english: `
m <- matrix(
    1:6,
    nrow = 2,
    byrow = TRUE
)

m

m[1, 2]

m[2, ]

m[, 3]
`
            },

            output: {
                hinglish: `
     [,1] [,2] [,3]
[1,]    1    2    3
[2,]    4    5    6

[1] 2

[1] 4 5 6

[1] 3 6
`,

                hindi: `
     [,1] [,2] [,3]
[1,]    1    2    3
[2,]    4    5    6

[1] 2

[1] 4 5 6

[1] 3 6
`,

                english: `
     [,1] [,2] [,3]
[1,]    1    2    3
[2,]    4    5    6

[1] 2

[1] 4 5 6

[1] 3 6
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Matrix mein data kitni dimensions mein organized hota hai?",
                        hindi: "Matrix में data कितनी dimensions में organized होता है?",
                        english: "How many dimensions does a matrix have?"
                    },

                    options: {
                        hinglish: ["1", "2", "3", "Unlimited"],
                        hindi: ["1", "2", "3", "Unlimited"],
                        english: ["1", "2", "3", "Unlimited"]
                    },

                    answer: 1,

                    explanation: {
                        hinglish: "Matrix rows aur columns ke saath two-dimensional structure hai.",
                        hindi: "Matrix rows और columns वाला two-dimensional structure है।",
                        english: "A matrix is a two-dimensional structure of rows and columns."
                    }
                }
            ]
        },


        {
            id: "m2_l4",

            title: {
                hinglish: "Lists — Heterogeneous Data",
                hindi: "Lists — अलग-अलग प्रकार का Data",
                english: "Lists — Heterogeneous Data"
            },

            description: {
                hinglish: "Different types ke objects ko ek container mein rakhna.",
                hindi: "अलग-अलग प्रकार के objects को एक container में रखना।",
                english: "Store different types of objects in one container."
            },

            theory: {
                hinglish: `
                    <h2>Lists</h2>

                    <p>
                        List ek flexible R data structure hai jo different
                        types aur sizes ke objects ko ek saath contain kar sakti hai.
                    </p>

                    <pre><code>
student <- list(
    name = "CodeNexa",
    age = 22,
    scores = c(80, 90, 85),
    active = TRUE
)
                    </code></pre>

                    <h3>Elements access karna</h3>

                    <pre><code>
student$name
student[["scores"]]
student[1]
                    </code></pre>

                    <p>
                        Lists advanced R programming aur model objects ke
                        liye extremely important hain.
                    </p>
                `,

                hindi: `
                    <h2>Lists</h2>

                    <p>
                        List एक flexible structure है जिसमें अलग-अलग types
                        के objects रखे जा सकते हैं।
                    </p>

                    <pre><code>
student <- list(
    name = "CodeNexa",
    age = 22,
    scores = c(80, 90, 85)
)
                    </code></pre>
                `,

                english: `
                    <h2>Lists</h2>

                    <p>
                        A list is a flexible R structure capable of storing
                        objects of different types and sizes.
                    </p>

                    <pre><code>
student <- list(
    name = "CodeNexa",
    age = 22,
    scores = c(80, 90, 85)
)
                    </code></pre>
                `
            },

            code: {
                hinglish: `
student <- list(
    name = "CodeNexa",
    age = 22,
    scores = c(80, 90, 85),
    active = TRUE
)

student$name

student[["scores"]]

length(student)
`,

                hindi: `
student <- list(
    name = "CodeNexa",
    age = 22,
    scores = c(80, 90, 85),
    active = TRUE
)

student$name

student[["scores"]]

length(student)
`,

                english: `
student <- list(
    name = "CodeNexa",
    age = 22,
    scores = c(80, 90, 85),
    active = TRUE
)

student$name

student[["scores"]]

length(student)
`
            },

            output: {
                hinglish: `
[1] "CodeNexa"

[1] 80 90 85

[1] 4
`,

                hindi: `
[1] "CodeNexa"

[1] 80 90 85

[1] 4
`,

                english: `
[1] "CodeNexa"

[1] 80 90 85

[1] 4
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Kaunsa R structure different types ke objects ko store kar sakta hai?",
                        hindi: "कौन-सा R structure अलग-अलग types के objects store कर सकता है?",
                        english: "Which R structure can store objects of different types?"
                    },

                    options: {
                        hinglish: [
                            "Atomic vector",
                            "List",
                            "Integer",
                            "Factor only"
                        ],
                        hindi: [
                            "Atomic vector",
                            "List",
                            "Integer",
                            "Factor only"
                        ],
                        english: [
                            "Atomic vector",
                            "List",
                            "Integer",
                            "Factor only"
                        ]
                    },

                    answer: 1,

                    explanation: {
                        hinglish: "List heterogeneous objects contain kar sakti hai.",
                        hindi: "List heterogeneous objects को contain कर सकती है।",
                        english: "Lists can contain heterogeneous objects."
                    }
                }
            ]
        },


        {
            id: "m2_l5",

            title: {
                hinglish: "Data Frames",
                hindi: "Data Frames",
                english: "Data Frames"
            },

            description: {
                hinglish: "Research datasets ka sabse common Base R structure.",
                hindi: "Research datasets का सबसे common Base R structure.",
                english: "The most common Base R structure for tabular research data."
            },

            theory: {
                hinglish: `
                    <h2>Data Frame</h2>

                    <p>
                        Data frame tabular data structure hai jisme rows
                        observations ko aur columns variables ko represent
                        karte hain.
                    </p>

                    <pre><code>
data <- data.frame(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)
                    </code></pre>

                    <h3>Column access</h3>

                    <pre><code>
data$gene
data[["expression"]]
data[, "gene"]
                    </code></pre>

                    <h3>Dimensions</h3>

                    <pre><code>
nrow(data)
ncol(data)
dim(data)
                    </code></pre>

                    <div class="callout tip">
                        💡 Data frames bioinformatics, clinical datasets,
                        experiments aur machine learning workflows mein
                        extremely common hain.
                    </div>
                `,

                hindi: `
                    <h2>Data Frame</h2>

                    <p>
                        Data frame एक tabular structure है जिसमें rows
                        observations और columns variables को represent करते हैं।
                    </p>

                    <pre><code>
data <- data.frame(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)
                    </code></pre>
                `,

                english: `
                    <h2>Data Frames</h2>

                    <p>
                        A data frame is a tabular data structure where rows
                        represent observations and columns represent variables.
                    </p>

                    <pre><code>
data <- data.frame(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)
                    </code></pre>
                `
            },

            code: {
                hinglish: `
data <- data.frame(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

data

data$gene

nrow(data)

ncol(data)

dim(data)
`,

                hindi: `
data <- data.frame(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

data

data$gene

nrow(data)

ncol(data)

dim(data)
`,

                english: `
data <- data.frame(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

data

data$gene

nrow(data)

ncol(data)

dim(data)
`
            },

            output: {
                hinglish: `
   gene expression
1  TP53       10.5
2 BRCA1        8.2
3  EGFR       12.4

[1] "TP53" "BRCA1" "EGFR"

[1] 3

[1] 2

[1] 3 2
`,

                hindi: `
   gene expression
1  TP53       10.5
2 BRCA1        8.2
3  EGFR       12.4

[1] "TP53" "BRCA1" "EGFR"

[1] 3

[1] 2

[1] 3 2
`,

                english: `
   gene expression
1  TP53       10.5
2 BRCA1        8.2
3  EGFR       12.4

[1] "TP53" "BRCA1" "EGFR"

[1] 3

[1] 2

[1] 3 2
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Data frame mein columns generally kya represent karte hain?",
                        hindi: "Data frame में columns generally क्या represent करते हैं?",
                        english: "What do columns generally represent in a data frame?"
                    },

                    options: {
                        hinglish: [
                            "Variables",
                            "Operating systems",
                            "Functions only",
                            "Packages"
                        ],
                        hindi: [
                            "Variables",
                            "Operating systems",
                            "Functions only",
                            "Packages"
                        ],
                        english: [
                            "Variables",
                            "Operating systems",
                            "Functions only",
                            "Packages"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Data frame ke columns variables ko represent karte hain.",
                        hindi: "Data frame के columns variables को represent करते हैं।",
                        english: "Data-frame columns generally represent variables."
                    }
                }
            ]
        },


        {
            id: "m2_l6",

            title: {
                hinglish: "Factors aur Categorical Data",
                hindi: "Factors और Categorical Data",
                english: "Factors and Categorical Data"
            },

            description: {
                hinglish: "Categorical variables ko correctly represent karna.",
                hindi: "Categorical variables को correctly represent करना।",
                english: "Represent categorical variables correctly."
            },

            theory: {
                hinglish: `
                    <h2>Factors</h2>

                    <p>
                        Factor categorical data ko represent karne ke liye
                        design kiya gaya R structure hai.
                    </p>

                    <pre><code>
group <- factor(
    c("Control", "Treatment", "Control", "Treatment")
)
                    </code></pre>

                    <p>
                        Factor ke possible categories ko
                        <strong>levels</strong> kaha jaata hai.
                    </p>

                    <pre><code>
levels(group)
                    </code></pre>

                    <p>
                        Statistical modelling mein categorical predictors
                        ko correctly represent karna important hota hai.
                    </p>

                    <div class="callout warning">
                        ⚠️ Factor ko numeric samajhna common beginner mistake hai.
                        Factor ka internal representation aur displayed
                        category alag concepts hain.
                    </div>
                `,

                hindi: `
                    <h2>Factors</h2>

                    <p>
                        Factor categorical data को represent करने के लिए
                        उपयोग किया जाता है।
                    </p>

                    <p>
                        Factor की possible categories को <strong>levels</strong>
                        कहा जाता है।
                    </p>
                `,

                english: `
                    <h2>Factors</h2>

                    <p>
                        Factors are designed to represent categorical data
                        in R.
                    </p>

                    <p>
                        The possible categories of a factor are called
                        <strong>levels</strong>.
                    </p>
                `
            },

            code: {
                hinglish: `
group <- factor(
    c("Control", "Treatment", "Control", "Treatment")
)

group

levels(group)

table(group)
`,

                hindi: `
group <- factor(
    c("Control", "Treatment", "Control", "Treatment")
)

group

levels(group)

table(group)
`,

                english: `
group <- factor(
    c("Control", "Treatment", "Control", "Treatment")
)

group

levels(group)

table(group)
`
            },

            output: {
                hinglish: `
[1] Control   Treatment Control   Treatment
Levels: Control Treatment

[1] "Control" "Treatment"

group
  Control Treatment
        2         2
`,

                hindi: `
[1] Control   Treatment Control   Treatment
Levels: Control Treatment

[1] "Control" "Treatment"

group
  Control Treatment
        2         2
`,

                english: `
[1] Control   Treatment Control   Treatment
Levels: Control Treatment

[1] "Control" "Treatment"

group
  Control Treatment
        2         2
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Factor ka primary use kya hai?",
                        hindi: "Factor का primary use क्या है?",
                        english: "What is the primary use of a factor?"
                    },

                    options: {
                        hinglish: [
                            "Categorical data",
                            "Images",
                            "Operating systems",
                            "HTML pages"
                        ],
                        hindi: [
                            "Categorical data",
                            "Images",
                            "Operating systems",
                            "HTML pages"
                        ],
                        english: [
                            "Categorical data",
                            "Images",
                            "Operating systems",
                            "HTML pages"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Factors categorical variables ko represent karte hain.",
                        hindi: "Factors categorical variables को represent करते हैं।",
                        english: "Factors represent categorical variables."
                    }
                }
            ]
        },


        {
            id: "m2_l7",

            title: {
                hinglish: "Subsetting: [], [[]] aur $",
                hindi: "Subsetting: [], [[]] और $",
                english: "Subsetting: [], [[]] and $"
            },

            description: {
                hinglish: "R objects se exact data select karna.",
                hindi: "R objects से exact data select करना।",
                english: "Select specific data from R objects."
            },

            theory: {
                hinglish: `
                    <h2>Subsetting</h2>

                    <p>
                        R mein data extraction ke liye
                        <strong>[]</strong>, <strong>[[]]</strong> aur
                        <strong>$</strong> extremely important operators hain.
                    </p>

                    <h3>[]</h3>

                    <p>
                        Subset return karta hai aur dimensions ko
                        preserve kar sakta hai.
                    </p>

                    <h3>[[]]</h3>

                    <p>
                        List ya data-frame se ek single element extract
                        karne ke liye useful hai.
                    </p>

                    <h3>$</h3>

                    <p>
                        Named element ya column ko convenient way se access
                        karne ke liye use hota hai.
                    </p>

                    <pre><code>
df["gene"]
df[["gene"]]
df$gene
                    </code></pre>
                `,

                hindi: `
                    <h2>Subsetting</h2>

                    <p>
                        R में data extraction के लिए
                        <strong>[]</strong>, <strong>[[]]</strong> और
                        <strong>$</strong> बहुत महत्वपूर्ण हैं।
                    </p>

                    <ul>
                        <li><strong>[]</strong> — subset</li>
                        <li><strong>[[]]</strong> — single element extraction</li>
                        <li><strong>$</strong> — named column/element access</li>
                    </ul>
                `,

                english: `
                    <h2>Subsetting</h2>

                    <p>
                        The operators <strong>[]</strong>,
                        <strong>[[]]</strong> and <strong>$</strong>
                        are central to data extraction in R.
                    </p>

                    <ul>
                        <li><strong>[]</strong> — subset</li>
                        <li><strong>[[]]</strong> — extract a single element</li>
                        <li><strong>$</strong> — access a named element or column</li>
                    </ul>
                `
            },

            code: {
                hinglish: `
df <- data.frame(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10, 20, 30)
)

df["gene"]

df[["gene"]]

df$gene

df[1, ]
`,

                hindi: `
df <- data.frame(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10, 20, 30)
)

df["gene"]

df[["gene"]]

df$gene

df[1, ]
`,

                english: `
df <- data.frame(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10, 20, 30)
)

df["gene"]

df[["gene"]]

df$gene

df[1, ]
`
            },

            output: {
                hinglish: `
   gene
1  TP53
2 BRCA1
3  EGFR

[1] "TP53" "BRCA1" "EGFR"

[1] "TP53" "BRCA1" "EGFR"

  gene expression
1 TP53         10
`,

                hindi: `
   gene
1  TP53
2 BRCA1
3  EGFR

[1] "TP53" "BRCA1" "EGFR"

[1] "TP53" "BRCA1" "EGFR"

  gene expression
1 TP53         10
`,

                english: `
   gene
1  TP53
2 BRCA1
3  EGFR

[1] "TP53" "BRCA1" "EGFR"

[1] "TP53" "BRCA1" "EGFR"

  gene expression
1 TP53         10
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Data frame ka named column conveniently access karne ke liye kya use kar sakte hain?",
                        hindi: "Data frame का named column conveniently access करने के लिए क्या use कर सकते हैं?",
                        english: "Which operator conveniently accesses a named data-frame column?"
                    },

                    options: {
                        hinglish: ["$", "@@", "##", "=>"],
                        hindi: ["$", "@@", "##", "=>"],
                        english: ["$", "@@", "##", "=>"]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "df$column syntax named column access karne ka convenient method hai.",
                        hindi: "df$column syntax named column access करने का convenient तरीका है।",
                        english: "df$column is a convenient way to access a named column."
                    }
                }
            ]
        },


        {
            id: "m2_l8",

            title: {
                hinglish: "Missing Values: NA, NaN aur NULL",
                hindi: "Missing Values: NA, NaN और NULL",
                english: "Missing Values: NA, NaN and NULL"
            },

            description: {
                hinglish: "Missing aur undefined data ko correctly handle karna.",
                hindi: "Missing और undefined data को correctly handle करना।",
                english: "Understand and handle missing and undefined values."
            },

            theory: {
                hinglish: `
                    <h2>Missing Data</h2>

                    <h3>NA</h3>

                    <p>
                        <strong>NA</strong> missing value ko represent karta hai.
                    </p>

                    <h3>NaN</h3>

                    <p>
                        <strong>NaN</strong> ka meaning "Not a Number" hota hai.
                        Ye undefined numerical result se aa sakta hai.
                    </p>

                    <h3>NULL</h3>

                    <p>
                        <strong>NULL</strong> absence of an object/value
                        ko represent karta hai.
                    </p>

                    <pre><code>
x <- c(10, NA, 30)

is.na(x)

mean(x, na.rm = TRUE)
                    </code></pre>

                    <div class="callout warning">
                        ⚠️ NA ko ignore karke calculation karni ho to
                        function ke na.rm argument ko samjho.
                    </div>
                `,

                hindi: `
                    <h2>Missing Data</h2>

                    <ul>
                        <li><strong>NA:</strong> Missing value</li>
                        <li><strong>NaN:</strong> Not a Number</li>
                        <li><strong>NULL:</strong> Object/value की absence</li>
                    </ul>
                `,

                english: `
                    <h2>Missing Data</h2>

                    <ul>
                        <li><strong>NA:</strong> Missing value</li>
                        <li><strong>NaN:</strong> Not a Number</li>
                        <li><strong>NULL:</strong> Absence of an object/value</li>
                    </ul>
                `
            },

            code: {
                hinglish: `
x <- c(10, NA, 30)

is.na(x)

mean(x)

mean(x, na.rm = TRUE)
`,

                hindi: `
x <- c(10, NA, 30)

is.na(x)

mean(x)

mean(x, na.rm = TRUE)
`,

                english: `
x <- c(10, NA, 30)

is.na(x)

mean(x)

mean(x, na.rm = TRUE)
`
            },

            output: {
                hinglish: `
[1] FALSE TRUE FALSE

[1] NA

[1] 20
`,

                hindi: `
[1] FALSE TRUE FALSE

[1] NA

[1] 20
`,

                english: `
[1] FALSE TRUE FALSE

[1] NA

[1] 20
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "NA ka use kisliye hota hai?",
                        hindi: "NA का use किसलिए होता है?",
                        english: "What does NA represent?"
                    },

                    options: {
                        hinglish: [
                            "Missing value",
                            "A package",
                            "A loop",
                            "A matrix"
                        ],
                        hindi: [
                            "Missing value",
                            "A package",
                            "A loop",
                            "A matrix"
                        ],
                        english: [
                            "Missing value",
                            "A package",
                            "A loop",
                            "A matrix"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "NA missing value ko represent karta hai.",
                        hindi: "NA missing value को represent करता है।",
                        english: "NA represents a missing value."
                    }
                }
            ]
        },


        {
            id: "m2_l9",

            title: {
                hinglish: "Functions in R",
                hindi: "R में Functions",
                english: "Functions in R"
            },

            description: {
                hinglish: "Reusable aur modular R code likhna.",
                hindi: "Reusable और modular R code लिखना।",
                english: "Write reusable and modular R code."
            },

            theory: {
                hinglish: `
                    <h2>Functions</h2>

                    <p>
                        Function ek reusable block of code hai jo inputs
                        leta hai aur output produce kar sakta hai.
                    </p>

                    <pre><code>
square <- function(x) {
    x ^ 2
}
                    </code></pre>

                    <p>
                        Function call:
                    </p>

                    <pre><code>
square(5)
                    </code></pre>

                    <h3>Multiple arguments</h3>

                    <pre><code>
add_numbers <- function(a, b) {
    a + b
}
                    </code></pre>

                    <div class="callout tip">
                        💡 Modular programming ka foundation functions hain.
                        Research pipelines mein repeated analysis ko functions
                        mein convert karna reproducibility improve karta hai.
                    </div>
                `,

                hindi: `
                    <h2>Functions</h2>

                    <p>
                        Function reusable code block है जो inputs लेकर
                        output दे सकता है।
                    </p>

                    <pre><code>
square <- function(x) {
    x ^ 2
}
                    </code></pre>
                `,

                english: `
                    <h2>Functions</h2>

                    <p>
                        A function is a reusable block of code that can
                        accept inputs and produce an output.
                    </p>

                    <pre><code>
square <- function(x) {
    x ^ 2
}
                    </code></pre>
                `
            },

            code: {
                hinglish: `
square <- function(x) {
    x ^ 2
}

square(5)

add_numbers <- function(a, b) {
    a + b
}

add_numbers(10, 20)
`,

                hindi: `
square <- function(x) {
    x ^ 2
}

square(5)

add_numbers <- function(a, b) {
    a + b
}

add_numbers(10, 20)
`,

                english: `
square <- function(x) {
    x ^ 2
}

square(5)

add_numbers <- function(a, b) {
    a + b
}

add_numbers(10, 20)
`
            },

            output: {
                hinglish: `
[1] 25

[1] 30
`,

                hindi: `
[1] 25

[1] 30
`,

                english: `
[1] 25

[1] 30
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "R mein function define karne ke liye kya use hota hai?",
                        hindi: "R में function define करने के लिए क्या use होता है?",
                        english: "What is used to define a function in R?"
                    },

                    options: {
                        hinglish: [
                            "function()",
                            "def()",
                            "func{}",
                            "create.function()"
                        ],
                        hindi: [
                            "function()",
                            "def()",
                            "func{}",
                            "create.function()"
                        ],
                        english: [
                            "function()",
                            "def()",
                            "func{}",
                            "create.function()"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "R functions function() syntax se define hote hain.",
                        hindi: "R functions function() syntax से define होते हैं।",
                        english: "R functions are defined using function()."
                    }
                }
            ]
        },


        {
            id: "m2_l10",

            title: {
                hinglish: "S3 Classes",
                hindi: "S3 Classes",
                english: "S3 Classes"
            },

            description: {
                hinglish: "R ke informal object-oriented system ko samjho.",
                hindi: "R के informal object-oriented system को समझें।",
                english: "Understand R's informal S3 object-oriented system."
            },

            theory: {
                hinglish: `
                    <h2>S3 Object System</h2>

                    <p>
                        S3 R ka lightweight aur flexible object-oriented
                        system hai.
                    </p>

                    <p>
                        S3 class assign karne ke liye
                        <strong>class()</strong> use kar sakte hain.
                    </p>

                    <pre><code>
person <- list(
    name = "Student",
    age = 22
)

class(person) <- "person"
                    </code></pre>

                    <h3>Generic Functions</h3>

                    <p>
                        S3 ka powerful concept method dispatch hai.
                        Generic function object ki class ke basis par
                        appropriate method select kar sakta hai.
                    </p>

                    <pre><code>
print.person <- function(x) {
    cat("Name:", x$name, "\\n")
    cat("Age:", x$age, "\\n")
}
                    </code></pre>

                    <div class="callout tip">
                        💡 Bahut se familiar R objects aur methods
                        S3 system ka use karte hain.
                    </div>
                `,

                hindi: `
                    <h2>S3 Classes</h2>

                    <p>
                        S3 R का lightweight और flexible object-oriented system है।
                    </p>

                    <p>
                        इसमें class attribute के माध्यम से objects को
                        अलग behavior दिया जा सकता है।
                    </p>
                `,

                english: `
                    <h2>S3 Classes</h2>

                    <p>
                        S3 is R's lightweight and flexible object-oriented
                        system.
                    </p>

                    <p>
                        S3 commonly relies on class attributes and
                        generic-function method dispatch.
                    </p>
                `
            },

            code: {
                hinglish: `
person <- list(
    name = "CodeNexa Student",
    age = 22
)

class(person) <- "person"

print.person <- function(x) {
    cat("Name:", x$name, "\\n")
    cat("Age:", x$age, "\\n")
}

print(person)
`,

                hindi: `
person <- list(
    name = "CodeNexa Student",
    age = 22
)

class(person) <- "person"

print.person <- function(x) {
    cat("Name:", x$name, "\\n")
    cat("Age:", x$age, "\\n")
}

print(person)
`,

                english: `
person <- list(
    name = "CodeNexa Student",
    age = 22
)

class(person) <- "person"

print.person <- function(x) {
    cat("Name:", x$name, "\\n")
    cat("Age:", x$age, "\\n")
}

print(person)
`
            },

            output: {
                hinglish: `
Name: CodeNexa Student
Age: 22
`,

                hindi: `
Name: CodeNexa Student
Age: 22
`,

                english: `
Name: CodeNexa Student
Age: 22
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "S3 R mein kis concept se related hai?",
                        hindi: "S3 R में किस concept से related है?",
                        english: "What concept is S3 associated with in R?"
                    },

                    options: {
                        hinglish: [
                            "Object-oriented programming",
                            "HTML",
                            "Operating systems",
                            "Database servers"
                        ],
                        hindi: [
                            "Object-oriented programming",
                            "HTML",
                            "Operating systems",
                            "Database servers"
                        ],
                        english: [
                            "Object-oriented programming",
                            "HTML",
                            "Operating systems",
                            "Database servers"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "S3 R ka object-oriented system hai.",
                        hindi: "S3 R का object-oriented system है।",
                        english: "S3 is one of R's object-oriented systems."
                    }
                }
            ]
        },


        {
            id: "m2_l11",

            title: {
                hinglish: "S4 Classes",
                hindi: "S4 Classes",
                english: "S4 Classes"
            },

            description: {
                hinglish: "Formal aur strict object-oriented programming in R.",
                hindi: "R में formal और strict object-oriented programming.",
                english: "Learn R's formal and structured S4 object system."
            },

            theory: {
                hinglish: `
                    <h2>S4 Object System</h2>

                    <p>
                        S4 R ka more formal object-oriented system hai.
                        Isme class definition, slots aur validity rules
                        explicitly define kiye ja sakte hain.
                    </p>

                    <h3>Class definition</h3>

                    <pre><code>
setClass(
    "Researcher",
    slots = list(
        name = "character",
        publications = "numeric"
    )
)
                    </code></pre>

                    <h3>Object create karna</h3>

                    <pre><code>
r <- new(
    "Researcher",
    name = "Student",
    publications = 5
)
                    </code></pre>

                    <p>
                        S4 ka use complex scientific software aur
                        specialized Bioconductor objects mein frequently
                        dekha jaata hai.
                    </p>

                    <div class="callout tip">
                        💡 S3 flexible hai, S4 comparatively formal aur
                        strict structure provide karta hai.
                    </div>
                `,

                hindi: `
                    <h2>S4 Object System</h2>

                    <p>
                        S4 R का formal object-oriented system है।
                        इसमें classes और slots explicitly define किए जाते हैं।
                    </p>
                `,

                english: `
                    <h2>S4 Object System</h2>

                    <p>
                        S4 is a more formal object-oriented system in R.
                        It supports explicit class definitions, slots and
                        structured method dispatch.
                    </p>

                    <p>
                        S4 is particularly important in complex scientific
                        software and Bioconductor ecosystems.
                    </p>
                `
            },

            code: {
                hinglish: `
setClass(
    "Researcher",
    slots = list(
        name = "character",
        publications = "numeric"
    )
)

r <- new(
    "Researcher",
    name = "CodeNexa Student",
    publications = 5
)

r@name
r@publications
`,

                hindi: `
setClass(
    "Researcher",
    slots = list(
        name = "character",
        publications = "numeric"
    )
)

r <- new(
    "Researcher",
    name = "CodeNexa Student",
    publications = 5
)

r@name
r@publications
`,

                english: `
setClass(
    "Researcher",
    slots = list(
        name = "character",
        publications = "numeric"
    )
)

r <- new(
    "Researcher",
    name = "CodeNexa Student",
    publications = 5
)

r@name
r@publications
`
            },

            output: {
                hinglish: `
[1] "CodeNexa Student"

[1] 5
`,

                hindi: `
[1] "CodeNexa Student"

[1] 5
`,

                english: `
[1] "CodeNexa Student"

[1] 5
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "S4 class define karne ke liye kaunsa function use hota hai?",
                        hindi: "S4 class define करने के लिए कौन-सा function use होता है?",
                        english: "Which function is used to define an S4 class?"
                    },

                    options: {
                        hinglish: [
                            "setClass()",
                            "makeClass()",
                            "class.new()",
                            "defineS4()"
                        ],
                        hindi: [
                            "setClass()",
                            "makeClass()",
                            "class.new()",
                            "defineS4()"
                        ],
                        english: [
                            "setClass()",
                            "makeClass()",
                            "class.new()",
                            "defineS4()"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "S4 class definition ke liye setClass() use hota hai.",
                        hindi: "S4 class definition के लिए setClass() use होता है।",
                        english: "setClass() is used to define an S4 class."
                    }
                }
            ]
        },


        {
            id: "m2_l12",

            title: {
                hinglish: "Base R Control Flow",
                hindi: "Base R Control Flow",
                english: "Base R Control Flow"
            },

            description: {
                hinglish: "Conditions aur loops se program ka flow control karna.",
                hindi: "Conditions और loops से program flow control करना।",
                english: "Control program flow using conditions and loops."
            },

            theory: {
                hinglish: `
                    <h2>Control Flow</h2>

                    <h3>if / else</h3>

                    <pre><code>
score <- 85

if (score >= 50) {
    print("Pass")
} else {
    print("Fail")
}
                    </code></pre>

                    <h3>for loop</h3>

                    <pre><code>
for (i in 1:5) {
    print(i)
}
                    </code></pre>

                    <h3>while loop</h3>

                    <pre><code>
i <- 1

while (i <= 5) {
    print(i)
    i <- i + 1
}
                    </code></pre>

                    <p>
                        Modern R programming mein vectorization aur
                        apply-family functions bhi important hain, lekin
                        control flow fundamentals samajhna zaroori hai.
                    </p>
                `,

                hindi: `
                    <h2>Control Flow</h2>

                    <p>
                        if/else और loops program के execution flow को control करते हैं।
                    </p>
                `,

                english: `
                    <h2>Control Flow</h2>

                    <p>
                        Control-flow constructs determine which parts of
                        a program execute and how repeatedly they execute.
                    </p>

                    <ul>
                        <li>if / else</li>
                        <li>for</li>
                        <li>while</li>
                    </ul>
                `
            },

            code: {
                hinglish: `
score <- 85

if (score >= 50) {
    print("Pass")
} else {
    print("Fail")
}

for (i in 1:5) {
    print(i)
}
`,

                hindi: `
score <- 85

if (score >= 50) {
    print("Pass")
} else {
    print("Fail")
}

for (i in 1:5) {
    print(i)
}
`,

                english: `
score <- 85

if (score >= 50) {
    print("Pass")
} else {
    print("Fail")
}

for (i in 1:5) {
    print(i)
}
`
            },

            output: {
                hinglish: `
[1] "Pass"
[1] 1
[1] 2
[1] 3
[1] 4
[1] 5
`,

                hindi: `
[1] "Pass"
[1] 1
[1] 2
[1] 3
[1] 4
[1] 5
`,

                english: `
[1] "Pass"
[1] 1
[1] 2
[1] 3
[1] 4
[1] 5
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Condition check karne ke liye kaunsa construct use hota hai?",
                        hindi: "Condition check करने के लिए कौन-सा construct use होता है?",
                        english: "Which construct is used to check a condition?"
                    },

                    options: {
                        hinglish: [
                            "if",
                            "loop",
                            "package",
                            "matrix"
                        ],
                        hindi: [
                            "if",
                            "loop",
                            "package",
                            "matrix"
                        ],
                        english: [
                            "if",
                            "loop",
                            "package",
                            "matrix"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "if condition ko evaluate karta hai.",
                        hindi: "if condition को evaluate करता है।",
                        english: "if evaluates a condition."
                    }
                }
            ]
        }

    ]
};
