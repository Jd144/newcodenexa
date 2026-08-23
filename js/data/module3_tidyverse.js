/* =========================================================
   CODENEXA ACADEMY
   MODULE 3 — ADVANCED TIDYVERSE & VISUALIZATION
   ========================================================= */

window.CodeNexaModules = window.CodeNexaModules || {};

window.CodeNexaModules.module3_tidyverse = {

    id: "module3_tidyverse",

    title: {
        hinglish: "Module 3: Advanced Tidyverse & Visualization",
        hindi: "मॉड्यूल 3: Advanced Tidyverse और Visualization",
        english: "Module 3: Advanced Tidyverse & Visualization"
    },

    description: {
        hinglish: "Real research datasets ko clean, transform, analyze aur publication-quality graphs mein convert karna seekho.",
        hindi: "Research datasets को clean, transform और publication-quality graphs में बदलना सीखें।",
        english: "Learn to clean, transform, analyze and visualize research datasets."
    },

    lessons: [

        {
            id: "m3_l1",

            title: {
                hinglish: "Tidyverse Introduction",
                hindi: "Tidyverse का परिचय",
                english: "Introduction to Tidyverse"
            },

            theory: {
                hinglish: `
                    <h2>Tidyverse kya hai?</h2>

                    <p>
                        Tidyverse R packages ka ek ecosystem hai jo data science,
                        data cleaning, transformation aur visualization ko
                        simple aur consistent banata hai.
                    </p>

                    <h3>Major Packages</h3>

                    <ul>
                        <li><strong>dplyr</strong> — Data manipulation</li>
                        <li><strong>tidyr</strong> — Data reshaping</li>
                        <li><strong>ggplot2</strong> — Visualization</li>
                        <li><strong>readr</strong> — Data import</li>
                        <li><strong>tibble</strong> — Modern data frames</li>
                        <li><strong>stringr</strong> — String manipulation</li>
                        <li><strong>forcats</strong> — Categorical data</li>
                    </ul>

                    <div class="callout tip">
                        💡 Tidyverse ka goal sirf short code likhna nahi hai.
                        Iska major advantage consistent grammar aur readable
                        data-analysis workflow hai.
                    </div>
                `,

                hindi: `
                    <h2>Tidyverse क्या है?</h2>

                    <p>
                        Tidyverse R packages का ecosystem है जो data analysis,
                        cleaning और visualization को आसान बनाता है।
                    </p>

                    <ul>
                        <li>dplyr — Data manipulation</li>
                        <li>tidyr — Data reshaping</li>
                        <li>ggplot2 — Visualization</li>
                        <li>readr — Data import</li>
                    </ul>
                `,

                english: `
                    <h2>What is Tidyverse?</h2>

                    <p>
                        Tidyverse is an ecosystem of R packages designed
                        around a consistent approach to data science.
                    </p>

                    <ul>
                        <li>dplyr — Data manipulation</li>
                        <li>tidyr — Data reshaping</li>
                        <li>ggplot2 — Visualization</li>
                        <li>readr — Data import</li>
                    </ul>
                `
            },

            code: {
                hinglish: `
library(tidyverse)

data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

data
`,

                hindi: `
library(tidyverse)

data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

data
`,

                english: `
library(tidyverse)

data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

data
`
            },

            output: {
                hinglish: `
# A tibble: 3 × 2
  gene  expression
  <chr>      <dbl>
1 TP53        10.5
2 BRCA1        8.2
3 EGFR        12.4
`,

                hindi: `
# A tibble: 3 × 2
  gene  expression
  <chr>      <dbl>
1 TP53        10.5
2 BRCA1        8.2
3 EGFR        12.4
`,

                english: `
# A tibble: 3 × 2
  gene  expression
  <chr>      <dbl>
1 TP53        10.5
2 BRCA1        8.2
3 EGFR        12.4
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Data visualization ke liye Tidyverse ka kaunsa package famous hai?",
                        hindi: "Data visualization के लिए Tidyverse का कौन-सा package famous है?",
                        english: "Which Tidyverse package is primarily used for visualization?"
                    },

                    options: {
                        hinglish: [
                            "ggplot2",
                            "dplyr",
                            "tidyr",
                            "readr"
                        ],
                        hindi: [
                            "ggplot2",
                            "dplyr",
                            "tidyr",
                            "readr"
                        ],
                        english: [
                            "ggplot2",
                            "dplyr",
                            "tidyr",
                            "readr"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "ggplot2 R ka powerful grammar-of-graphics visualization package hai.",
                        hindi: "ggplot2 visualization के लिए प्रमुख R package है।",
                        english: "ggplot2 is the major Tidyverse visualization package."
                    }
                }
            ]
        },


        {
            id: "m3_l2",

            title: {
                hinglish: "dplyr: filter()",
                hindi: "dplyr: filter()",
                english: "dplyr: filter()"
            },

            theory: {
                hinglish: `
                    <h2>filter()</h2>

                    <p>
                        <strong>filter()</strong> rows ko conditions ke basis
                        par select karta hai.
                    </p>

                    <pre><code>
data %>%
    filter(expression > 10)
                    </code></pre>

                    <p>
                        Multiple conditions ke liye
                        <strong>&</strong> aur <strong>|</strong> use kiye ja sakte hain.
                    </p>

                    <pre><code>
data %>%
    filter(expression > 10 & gene != "TP53")
                    </code></pre>
                `,

                hindi: `
                    <h2>filter()</h2>

                    <p>
                        filter() conditions के आधार पर rows select करता है।
                    </p>
                `,

                english: `
                    <h2>filter()</h2>

                    <p>
                        filter() selects rows based on logical conditions.
                    </p>
                `
            },

            code: {
                hinglish: `
library(dplyr)

data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR", "MYC"),
    expression = c(10.5, 8.2, 12.4, 15.8)
)

data %>%
    filter(expression > 10)
`,

                hindi: `
library(dplyr)

data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR", "MYC"),
    expression = c(10.5, 8.2, 12.4, 15.8)
)

data %>%
    filter(expression > 10)
`,

                english: `
library(dplyr)

data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR", "MYC"),
    expression = c(10.5, 8.2, 12.4, 15.8)
)

data %>%
    filter(expression > 10)
`
            },

            output: {
                hinglish: `
# A tibble: 3 × 2
  gene  expression
  <chr>      <dbl>
1 TP53        10.5
2 EGFR        12.4
3 MYC         15.8
`,

                hindi: `
# A tibble: 3 × 2
  gene  expression
  <chr>      <dbl>
1 TP53        10.5
2 EGFR        12.4
3 MYC         15.8
`,

                english: `
# A tibble: 3 × 2
  gene  expression
  <chr>      <dbl>
1 TP53        10.5
2 EGFR        12.4
3 MYC         15.8
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "dplyr ka filter() primarily kya karta hai?",
                        hindi: "dplyr का filter() primarily क्या करता है?",
                        english: "What does dplyr's filter() primarily do?"
                    },

                    options: {
                        hinglish: [
                            "Rows select karta hai",
                            "Graph banata hai",
                            "Package install karta hai",
                            "Columns rename karta hai"
                        ],
                        hindi: [
                            "Rows select करता है",
                            "Graph बनाता है",
                            "Package install करता है",
                            "Columns rename करता है"
                        ],
                        english: [
                            "Selects rows",
                            "Creates graphs",
                            "Installs packages",
                            "Renames columns"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "filter() logical conditions ke basis par rows select karta hai.",
                        hindi: "filter() conditions के आधार पर rows select करता है।",
                        english: "filter() selects rows based on logical conditions."
                    }
                }
            ]
        },


        {
            id: "m3_l3",

            title: {
                hinglish: "select() aur rename()",
                hindi: "select() और rename()",
                english: "select() and rename()"
            },

            theory: {
                hinglish: `
                    <h2>Columns Select aur Rename karna</h2>

                    <p>
                        <strong>select()</strong> required columns ko choose karta hai.
                    </p>

                    <p>
                        <strong>rename()</strong> existing column names ko change karta hai.
                    </p>

                    <pre><code>
data %>%
    select(gene, expression)

data %>%
    rename(
        gene_name = gene
    )
                    </code></pre>
                `,

                hindi: `
                    <h2>select() और rename()</h2>

                    <p>
                        select() columns choose करता है और rename()
                        column names बदलता है।
                    </p>
                `,

                english: `
                    <h2>select() and rename()</h2>

                    <p>
                        select() chooses columns while rename() changes
                        their names.
                    </p>
                `
            },

            code: {
                hinglish: `
library(dplyr)

data <- tibble(
    gene = c("TP53", "BRCA1"),
    expression = c(10.5, 8.2),
    p_value = c(0.01, 0.04)
)

data %>%
    select(gene, expression)

data %>%
    rename(
        gene_name = gene
    )
`,

                hindi: `
library(dplyr)

data <- tibble(
    gene = c("TP53", "BRCA1"),
    expression = c(10.5, 8.2),
    p_value = c(0.01, 0.04)
)

data %>%
    select(gene, expression)

data %>%
    rename(
        gene_name = gene
    )
`,

                english: `
library(dplyr)

data <- tibble(
    gene = c("TP53", "BRCA1"),
    expression = c(10.5, 8.2),
    p_value = c(0.01, 0.04)
)

data %>%
    select(gene, expression)

data %>%
    rename(
        gene_name = gene
    )
`
            },

            output: {
                hinglish: `
# A tibble: 2 × 2
  gene  expression
  <chr>      <dbl>
1 TP53        10.5
2 BRCA1        8.2
`,

                hindi: `
# A tibble: 2 × 2
  gene  expression
  <chr>      <dbl>
1 TP53        10.5
2 BRCA1        8.2
`,

                english: `
# A tibble: 2 × 2
  gene  expression
  <chr>      <dbl>
1 TP53        10.5
2 BRCA1        8.2
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Columns choose karne ke liye kaunsa function use hota hai?",
                        hindi: "Columns choose करने के लिए कौन-सा function use होता है?",
                        english: "Which function is used to choose columns?"
                    },

                    options: {
                        hinglish: ["select()", "filter()", "mutate()", "summarise()"],
                        hindi: ["select()", "filter()", "mutate()", "summarise()"],
                        english: ["select()", "filter()", "mutate()", "summarise()"]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "select() columns choose karta hai.",
                        hindi: "select() columns को choose करता है।",
                        english: "select() chooses columns."
                    }
                }
            ]
        },


        {
            id: "m3_l4",

            title: {
                hinglish: "mutate(): New Variables banana",
                hindi: "mutate(): New Variables बनाना",
                english: "mutate(): Creating New Variables"
            },

            theory: {
                hinglish: `
                    <h2>mutate()</h2>

                    <p>
                        <strong>mutate()</strong> existing columns ke basis par
                        naye variables create ya existing variables modify karta hai.
                    </p>

                    <pre><code>
data %>%
    mutate(
        log_expression = log2(expression + 1)
    )
                    </code></pre>

                    <p>
                        Research data transformation mein mutate() extremely
                        common hai.
                    </p>
                `,

                hindi: `
                    <h2>mutate()</h2>

                    <p>
                        mutate() नए variables create या existing variables
                        modify करने के लिए use होता है।
                    </p>
                `,

                english: `
                    <h2>mutate()</h2>

                    <p>
                        mutate() creates new variables or transforms
                        existing variables.
                    </p>
                `
            },

            code: {
                hinglish: `
library(dplyr)

data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

data %>%
    mutate(
        log_expression = log2(expression + 1)
    )
`,

                hindi: `
library(dplyr)

data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

data %>%
    mutate(
        log_expression = log2(expression + 1)
    )
`,

                english: `
library(dplyr)

data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

data %>%
    mutate(
        log_expression = log2(expression + 1)
    )
`
            },

            output: {
                hinglish: `
# A tibble: 3 × 3
  gene  expression log_expression
  <chr>      <dbl>          <dbl>
1 TP53        10.5           3.52
2 BRCA1        8.2           3.20
3 EGFR        12.4           3.74
`,

                hindi: `
# A tibble: 3 × 3
  gene  expression log_expression
  <chr>      <dbl>          <dbl>
1 TP53        10.5           3.52
2 BRCA1        8.2           3.20
3 EGFR        12.4           3.74
`,

                english: `
# A tibble: 3 × 3
  gene  expression log_expression
  <chr>      <dbl>          <dbl>
1 TP53        10.5           3.52
2 BRCA1        8.2           3.20
3 EGFR        12.4           3.74
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "New variable create karne ke liye dplyr mein kya use hota hai?",
                        hindi: "New variable create करने के लिए dplyr में क्या use होता है?",
                        english: "Which dplyr function is commonly used to create a new variable?"
                    },

                    options: {
                        hinglish: ["mutate()", "filter()", "select()", "arrange()"],
                        hindi: ["mutate()", "filter()", "select()", "arrange()"],
                        english: ["mutate()", "filter()", "select()", "arrange()"]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "mutate() new columns/variables create karta hai.",
                        hindi: "mutate() new columns/variables create करता है।",
                        english: "mutate() creates or transforms variables."
                    }
                }
            ]
        },


        {
            id: "m3_l5",

            title: {
                hinglish: "arrange() aur Sorting",
                hindi: "arrange() और Sorting",
                english: "arrange() and Sorting"
            },

            theory: {
                hinglish: `
                    <h2>Sorting Data</h2>

                    <p>
                        <strong>arrange()</strong> rows ko specified variable
                        ke according sort karta hai.
                    </p>

                    <pre><code>
data %>%
    arrange(expression)

data %>%
    arrange(desc(expression))
                    </code></pre>

                    <p>
                        desc() descending order ke liye use hota hai.
                    </p>
                `,

                hindi: `
                    <h2>Sorting Data</h2>

                    <p>
                        arrange() data को sort करने के लिए use होता है।
                    </p>
                `,

                english: `
                    <h2>Sorting Data</h2>

                    <p>
                        arrange() sorts rows according to one or more variables.
                    </p>
                `
            },

            code: {
                hinglish: `
library(dplyr)

data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

data %>%
    arrange(desc(expression))
`,

                hindi: `
library(dplyr)

data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

data %>%
    arrange(desc(expression))
`,

                english: `
library(dplyr)

data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

data %>%
    arrange(desc(expression))
`
            },

            output: {
                hinglish: `
# A tibble: 3 × 2
  gene  expression
  <chr>      <dbl>
1 EGFR        12.4
2 TP53        10.5
3 BRCA1        8.2
`,

                hindi: `
# A tibble: 3 × 2
  gene  expression
  <chr>      <dbl>
1 EGFR        12.4
2 TP53        10.5
3 BRCA1        8.2
`,

                english: `
# A tibble: 3 × 2
  gene  expression
  <chr>      <dbl>
1 EGFR        12.4
2 TP53        10.5
3 BRCA1        8.2
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Descending order ke liye kya use hota hai?",
                        hindi: "Descending order के लिए क्या use होता है?",
                        english: "What is used for descending order?"
                    },

                    options: {
                        hinglish: ["desc()", "down()", "reverse()", "sortDown()"],
                        hindi: ["desc()", "down()", "reverse()", "sortDown()"],
                        english: ["desc()", "down()", "reverse()", "sortDown()"]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "arrange(desc(variable)) descending order deta hai.",
                        hindi: "arrange(desc(variable)) descending order देता है।",
                        english: "arrange(desc(variable)) sorts in descending order."
                    }
                }
            ]
        },


        {
            id: "m3_l6",

            title: {
                hinglish: "group_by() + summarise()",
                hindi: "group_by() + summarise()",
                english: "group_by() + summarise()"
            },

            theory: {
                hinglish: `
                    <h2>Grouped Analysis</h2>

                    <p>
                        Research datasets mein often humein groups ke
                        according statistics calculate karni hoti hain.
                    </p>

                    <pre><code>
data %>%
    group_by(group) %>%
    summarise(
        mean_expression = mean(expression),
        n = n()
    )
                    </code></pre>

                    <p>
                        Ye workflow experimental groups,
                        patients, tissues, conditions aur batches
                        analyze karne mein useful hai.
                    </p>
                `,

                hindi: `
                    <h2>Grouped Analysis</h2>

                    <p>
                        group_by() data को groups में divide करता है और
                        summarise() हर group के लिए summary statistics
                        calculate कर सकता है।
                    </p>
                `,

                english: `
                    <h2>Grouped Analysis</h2>

                    <p>
                        group_by() defines groups and summarise() calculates
                        summary statistics within those groups.
                    </p>
                `
            },

            code: {
                hinglish: `
library(dplyr)

data <- tibble(
    group = c(
        "Control",
        "Control",
        "Treatment",
        "Treatment"
    ),
    expression = c(
        10,
        12,
        18,
        20
    )
)

data %>%
    group_by(group) %>%
    summarise(
        mean_expression = mean(expression),
        n = n()
    )
`,

                hindi: `
library(dplyr)

data <- tibble(
    group = c(
        "Control",
        "Control",
        "Treatment",
        "Treatment"
    ),
    expression = c(
        10,
        12,
        18,
        20
    )
)

data %>%
    group_by(group) %>%
    summarise(
        mean_expression = mean(expression),
        n = n()
    )
`,

                english: `
library(dplyr)

data <- tibble(
    group = c(
        "Control",
        "Control",
        "Treatment",
        "Treatment"
    ),
    expression = c(
        10,
        12,
        18,
        20
    )
)

data %>%
    group_by(group) %>%
    summarise(
        mean_expression = mean(expression),
        n = n()
    )
`
            },

            output: {
                hinglish: `
# A tibble: 2 × 3
  group     mean_expression     n
  <chr>                <dbl> <int>
1 Control                 11     2
2 Treatment               19     2
`,

                hindi: `
# A tibble: 2 × 3
  group     mean_expression     n
  <chr>                <dbl> <int>
1 Control                 11     2
2 Treatment               19     2
`,

                english: `
# A tibble: 2 × 3
  group     mean_expression     n
  <chr>                <dbl> <int>
1 Control                 11     2
2 Treatment               19     2
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Grouped summary analysis mein group_by() ke baad commonly kya use hota hai?",
                        hindi: "Grouped summary analysis में group_by() के बाद commonly क्या use होता है?",
                        english: "What is commonly used after group_by() for grouped summaries?"
                    },

                    options: {
                        hinglish: ["summarise()", "plot()", "install()", "library()"],
                        hindi: ["summarise()", "plot()", "install()", "library()"],
                        english: ["summarise()", "plot()", "install()", "library()"]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "summarise() grouped summary statistics calculate karta hai.",
                        hindi: "summarise() grouped summary statistics calculate करता है।",
                        english: "summarise() calculates grouped summary statistics."
                    }
                }
            ]
        },


        {
            id: "m3_l7",

            title: {
                hinglish: "Joins: Data Tables ko Combine karna",
                hindi: "Joins: Data Tables को Combine करना",
                english: "Joins: Combining Data Tables"
            },

            theory: {
                hinglish: `
                    <h2>Data Joins</h2>

                    <p>
                        Multiple datasets ko common key ke basis par combine
                        karna data science aur bioinformatics mein extremely
                        important hai.
                    </p>

                    <h3>Common Joins</h3>

                    <ul>
                        <li>left_join()</li>
                        <li>inner_join()</li>
                        <li>right_join()</li>
                        <li>full_join()</li>
                    </ul>

                    <pre><code>
result <- left_join(
    expression_data,
    annotation,
    by = "gene"
)
                    </code></pre>

                    <p>
                        <strong>left_join()</strong> left table ki rows ko
                        preserve karta hai aur matching information right
                        table se add karta hai.
                    </p>
                `,

                hindi: `
                    <h2>Data Joins</h2>

                    <p>
                        Common key के आधार पर multiple datasets को combine
                        करने के लिए joins use किए जाते हैं।
                    </p>
                `,

                english: `
                    <h2>Data Joins</h2>

                    <p>
                        Joins combine multiple datasets using one or more
                        common keys.
                    </p>

                    <p>
                        Common joins include left_join(), inner_join(),
                        right_join() and full_join().
                    </p>
                `
            },

            code: {
                hinglish: `
library(dplyr)

expression_data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

annotation <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    chromosome = c("17", "17", "7")
)

left_join(
    expression_data,
    annotation,
    by = "gene"
)
`,

                hindi: `
library(dplyr)

expression_data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

annotation <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    chromosome = c("17", "17", "7")
)

left_join(
    expression_data,
    annotation,
    by = "gene"
)
`,

                english: `
library(dplyr)

expression_data <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    expression = c(10.5, 8.2, 12.4)
)

annotation <- tibble(
    gene = c("TP53", "BRCA1", "EGFR"),
    chromosome = c("17", "17", "7")
)

left_join(
    expression_data,
    annotation,
    by = "gene"
)
`
            },

            output: {
                hinglish: `
# A tibble: 3 × 3
  gene  expression chromosome
  <chr>      <dbl> <chr>
1 TP53        10.5 17
2 BRCA1        8.2 17
3 EGFR        12.4 7
`,

                hindi: `
# A tibble: 3 × 3
  gene  expression chromosome
  <chr>      <dbl> <chr>
1 TP53        10.5 17
2 BRCA1        8.2 17
3 EGFR        12.4 7
`,

                english: `
# A tibble: 3 × 3
  gene  expression chromosome
  <chr>      <dbl> <chr>
1 TP53        10.5 17
2 BRCA1        8.2 17
3 EGFR        12.4 7
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "left_join() kis purpose ke liye use hota hai?",
                        hindi: "left_join() किस purpose के लिए use होता है?",
                        english: "What is left_join() used for?"
                    },

                    options: {
                        hinglish: [
                            "Datasets combine karne ke liye",
                            "Graph banane ke liye",
                            "Package install karne ke liye",
                            "Rows delete karne ke liye"
                        ],
                        hindi: [
                            "Datasets combine करने के लिए",
                            "Graph बनाने के लिए",
                            "Package install करने के लिए",
                            "Rows delete करने के लिए"
                        ],
                        english: [
                            "Combining datasets",
                            "Creating graphs",
                            "Installing packages",
                            "Deleting rows"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Joins common keys ke basis par datasets combine karte hain.",
                        hindi: "Joins common keys के आधार पर datasets combine करते हैं।",
                        english: "Joins combine datasets using common keys."
                    }
                }
            ]
        },


        {
            id: "m3_l8",

            title: {
                hinglish: "tidyr: pivot_longer()",
                hindi: "tidyr: pivot_longer()",
                english: "tidyr: pivot_longer()"
            },

            theory: {
                hinglish: `
                    <h2>Wide se Long Format</h2>

                    <p>
                        Research data mein kabhi dataset wide format mein hota hai,
                        jabki visualization aur statistical workflows ko
                        long/tidy format zyada convenient hota hai.
                    </p>

                    <pre><code>
pivot_longer(
    data,
    cols = c(Control, Treatment),
    names_to = "condition",
    values_to = "expression"
)
                    </code></pre>

                    <p>
                        Is process ko data reshaping kehte hain.
                    </p>
                `,

                hindi: `
                    <h2>Wide से Long Format</h2>

                    <p>
                        pivot_longer() wide data को long/tidy format में
                        convert करता है।
                    </p>
                `,

                english: `
                    <h2>Wide to Long Format</h2>

                    <p>
                        pivot_longer() reshapes wide data into a longer,
                        tidy representation.
                    </p>
                `
            },

            code: {
                hinglish: `
library(tidyr)

data <- tibble(
    gene = c("TP53", "BRCA1"),
    Control = c(10, 8),
    Treatment = c(18, 15)
)

data %>%
    pivot_longer(
        cols = c(Control, Treatment),
        names_to = "condition",
        values_to = "expression"
    )
`,

                hindi: `
library(tidyr)

data <- tibble(
    gene = c("TP53", "BRCA1"),
    Control = c(10, 8),
    Treatment = c(18, 15)
)

data %>%
    pivot_longer(
        cols = c(Control, Treatment),
        names_to = "condition",
        values_to = "expression"
    )
`,

                english: `
library(tidyr)

data <- tibble(
    gene = c("TP53", "BRCA1"),
    Control = c(10, 8),
    Treatment = c(18, 15)
)

data %>%
    pivot_longer(
        cols = c(Control, Treatment),
        names_to = "condition",
        values_to = "expression"
    )
`
            },

            output: {
                hinglish: `
# A tibble: 4 × 3
  gene  condition expression
  <chr> <chr>          <dbl>
1 TP53  Control           10
2 TP53  Treatment         18
3 BRCA1 Control            8
4 BRCA1 Treatment         15
`,

                hindi: `
# A tibble: 4 × 3
  gene  condition expression
  <chr> <chr>          <dbl>
1 TP53  Control           10
2 TP53  Treatment         18
3 BRCA1 Control            8
4 BRCA1 Treatment         15
`,

                english: `
# A tibble: 4 × 3
  gene  condition expression
  <chr> <chr>          <dbl>
1 TP53  Control           10
2 TP53  Treatment         18
3 BRCA1 Control            8
4 BRCA1 Treatment         15
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "pivot_longer() ka main purpose kya hai?",
                        hindi: "pivot_longer() का main purpose क्या है?",
                        english: "What is the main purpose of pivot_longer()?"
                    },

                    options: {
                        hinglish: [
                            "Wide data ko long format mein convert karna",
                            "Graph banana",
                            "Rows sort karna",
                            "Model train karna"
                        ],
                        hindi: [
                            "Wide data को long format में convert करना",
                            "Graph बनाना",
                            "Rows sort करना",
                            "Model train करना"
                        ],
                        english: [
                            "Convert wide data to long format",
                            "Create graphs",
                            "Sort rows",
                            "Train models"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "pivot_longer() wide columns ko rows mein reshape karta hai.",
                        hindi: "pivot_longer() wide columns को rows में reshape करता है।",
                        english: "pivot_longer() reshapes wide columns into rows."
                    }
                }
            ]
        },


        {
            id: "m3_l9",

            title: {
                hinglish: "tidyr: pivot_wider()",
                hindi: "tidyr: pivot_wider()",
                english: "tidyr: pivot_wider()"
            },

            theory: {
                hinglish: `
                    <h2>Long se Wide Format</h2>

                    <p>
                        <strong>pivot_wider()</strong> long/tidy data ko
                        wider structure mein convert karta hai.
                    </p>

                    <pre><code>
data %>%
    pivot_wider(
        names_from = condition,
        values_from = expression
    )
                    </code></pre>
                `,

                hindi: `
                    <h2>Long से Wide Format</h2>

                    <p>
                        pivot_wider() long data को wide format में convert करता है।
                    </p>
                `,

                english: `
                    <h2>Long to Wide Format</h2>

                    <p>
                        pivot_wider() converts long data into a wider representation.
                    </p>
                `
            },

            code: {
                hinglish: `
library(tidyr)

data <- tibble(
    gene = c(
        "TP53",
        "TP53",
        "BRCA1",
        "BRCA1"
    ),
    condition = c(
        "Control",
        "Treatment",
        "Control",
        "Treatment"
    ),
    expression = c(
        10,
        18,
        8,
        15
    )
)

data %>%
    pivot_wider(
        names_from = condition,
        values_from = expression
    )
`,

                hindi: `
library(tidyr)

data <- tibble(
    gene = c(
        "TP53",
        "TP53",
        "BRCA1",
        "BRCA1"
    ),
    condition = c(
        "Control",
        "Treatment",
        "Control",
        "Treatment"
    ),
    expression = c(
        10,
        18,
        8,
        15
    )
)

data %>%
    pivot_wider(
        names_from = condition,
        values_from = expression
    )
`,

                english: `
library(tidyr)

data <- tibble(
    gene = c(
        "TP53",
        "TP53",
        "BRCA1",
        "BRCA1"
    ),
    condition = c(
        "Control",
        "Treatment",
        "Control",
        "Treatment"
    ),
    expression = c(
        10,
        18,
        8,
        15
    )
)

data %>%
    pivot_wider(
        names_from = condition,
        values_from = expression
    )
`
            },

            output: {
                hinglish: `
# A tibble: 2 × 3
  gene  Control Treatment
  <chr>   <dbl>     <dbl>
1 TP53       10        18
2 BRCA1       8        15
`,

                hindi: `
# A tibble: 2 × 3
  gene  Control Treatment
  <chr>   <dbl>     <dbl>
1 TP53       10        18
2 BRCA1       8        15
`,

                english: `
# A tibble: 2 × 3
  gene  Control Treatment
  <chr>   <dbl>     <dbl>
1 TP53       10        18
2 BRCA1       8        15
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Long data ko wide format mein convert karne ke liye kya use hota hai?",
                        hindi: "Long data को wide format में convert करने के लिए क्या use होता है?",
                        english: "Which function converts long data into wide format?"
                    },

                    options: {
                        hinglish: ["pivot_wider()", "pivot_longer()", "spread_rows()", "wide_data()"],
                        hindi: ["pivot_wider()", "pivot_longer()", "spread_rows()", "wide_data()"],
                        english: ["pivot_wider()", "pivot_longer()", "spread_rows()", "wide_data()"]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "pivot_wider() long data ko wide format mein reshape karta hai.",
                        hindi: "pivot_wider() long data को wide format में reshape करता है।",
                        english: "pivot_wider() reshapes long data into wide format."
                    }
                }
            ]
        },


        {
            id: "m3_l10",

            title: {
                hinglish: "ggplot2 Fundamentals",
                hindi: "ggplot2 Fundamentals",
                english: "ggplot2 Fundamentals"
            },

            theory: {
                hinglish: `
                    <h2>Grammar of Graphics</h2>

                    <p>
                        ggplot2 ka foundation <strong>Grammar of Graphics</strong>
                        concept hai.
                    </p>

                    <p>
                        Basic structure:
                    </p>

                    <pre><code>
ggplot(data, aes(x = variable, y = value)) +
    geom_point()
                    </code></pre>

                    <h3>Important Components</h3>

                    <ul>
                        <li>Data</li>
                        <li>Aesthetics — aes()</li>
                        <li>Geometries — geom_*()</li>
                        <li>Scales</li>
                        <li>Facets</li>
                        <li>Coordinates</li>
                        <li>Theme</li>
                    </ul>

                    <div class="callout tip">
                        💡 ggplot2 mein graph ko layers ke form mein build kiya jaata hai.
                    </div>
                `,

                hindi: `
                    <h2>ggplot2</h2>

                    <p>
                        ggplot2 Grammar of Graphics approach पर आधारित है।
                    </p>

                    <p>
                        Graph data, aesthetics और geometric layers से बनाया जाता है।
                    </p>
                `,

                english: `
                    <h2>ggplot2</h2>

                    <p>
                        ggplot2 is based on the Grammar of Graphics.
                        Plots are constructed using data, aesthetic mappings
                        and graphical layers.
                    </p>
                `
            },

            code: {
                hinglish: `
library(ggplot2)

data <- data.frame(
    gene = c("TP53", "BRCA1", "EGFR", "MYC"),
    expression = c(10, 8, 12, 16)
)

ggplot(
    data,
    aes(
        x = gene,
        y = expression
    )
) +
    geom_col()
`,

                hindi: `
library(ggplot2)

data <- data.frame(
    gene = c("TP53", "BRCA1", "EGFR", "MYC"),
    expression = c(10, 8, 12, 16)
)

ggplot(
    data,
    aes(
        x = gene,
        y = expression
    )
) +
    geom_col()
`,

                english: `
library(ggplot2)

data <- data.frame(
    gene = c("TP53", "BRCA1", "EGFR", "MYC"),
    expression = c(10, 8, 12, 16)
)

ggplot(
    data,
    aes(
        x = gene,
        y = expression
    )
) +
    geom_col()
`
            },

            output: {
                hinglish: `
A bar chart is produced showing expression
for TP53, BRCA1, EGFR and MYC.
`,

                hindi: `
एक bar chart produce होगा जिसमें
TP53, BRCA1, EGFR और MYC की expression दिखाई जाएगी।
`,

                english: `
A bar chart is produced showing expression
for TP53, BRCA1, EGFR and MYC.
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "ggplot2 mein aesthetic mappings kis function se define hoti hain?",
                        hindi: "ggplot2 में aesthetic mappings किस function से define होती हैं?",
                        english: "Which function defines aesthetic mappings in ggplot2?"
                    },

                    options: {
                        hinglish: ["aes()", "map()", "style()", "axis()"],
                        hindi: ["aes()", "map()", "style()", "axis()"],
                        english: ["aes()", "map()", "style()", "axis()"]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "aes() variables ko visual properties se map karta hai.",
                        hindi: "aes() variables को visual properties से map करता है।",
                        english: "aes() maps variables to visual properties."
                    }
                }
            ]
        },


        {
            id: "m3_l11",

            title: {
                hinglish: "Scatter Plots & Relationships",
                hindi: "Scatter Plots और Relationships",
                english: "Scatter Plots and Relationships"
            },

            theory: {
                hinglish: `
                    <h2>Scatter Plot</h2>

                    <p>
                        Scatter plot do continuous variables ke relationship
                        ko visualize karne ke liye useful hai.
                    </p>

                    <pre><code>
ggplot(
    data,
    aes(x = expression, y = activity)
) +
    geom_point()
                    </code></pre>

                    <p>
                        Iska use correlation, trends aur possible outliers
                        identify karne mein kiya ja sakta hai.
                    </p>
                `,

                hindi: `
                    <h2>Scatter Plot</h2>

                    <p>
                        Scatter plot दो continuous variables के relationship
                        को visualize करता है।
                    </p>
                `,

                english: `
                    <h2>Scatter Plot</h2>

                    <p>
                        Scatter plots visualize relationships between
                        quantitative variables.
                    </p>
                `
            },

            code: {
                hinglish: `
library(ggplot2)

data <- data.frame(
    expression = c(5, 8, 10, 12, 15, 18),
    activity = c(4, 7, 9, 11, 14, 17)
)

ggplot(
    data,
    aes(
        x = expression,
        y = activity
    )
) +
    geom_point(size = 3) +
    labs(
        x = "Gene Expression",
        y = "Biological Activity"
    )
`,

                hindi: `
library(ggplot2)

data <- data.frame(
    expression = c(5, 8, 10, 12, 15, 18),
    activity = c(4, 7, 9, 11, 14, 17)
)

ggplot(
    data,
    aes(
        x = expression,
        y = activity
    )
) +
    geom_point(size = 3)
`,

                english: `
library(ggplot2)

data <- data.frame(
    expression = c(5, 8, 10, 12, 15, 18),
    activity = c(4, 7, 9, 11, 14, 17)
)

ggplot(
    data,
    aes(
        x = expression,
        y = activity
    )
) +
    geom_point(size = 3) +
    labs(
        x = "Gene Expression",
        y = "Biological Activity"
    )
`
            },

            output: {
                hinglish: `
A scatter plot showing a positive relationship
between gene expression and biological activity.
`,

                hindi: `
एक scatter plot gene expression और biological activity
के बीच positive relationship दिखाएगा।
`,

                english: `
A scatter plot showing a positive relationship
between gene expression and biological activity.
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Scatter plot primarily kisliye use hota hai?",
                        hindi: "Scatter plot primarily किसलिए use होता है?",
                        english: "What is a scatter plot primarily used for?"
                    },

                    options: {
                        hinglish: [
                            "Two quantitative variables ka relationship",
                            "Package installation",
                            "Text formatting",
                            "File compression"
                        ],
                        hindi: [
                            "Two quantitative variables का relationship",
                            "Package installation",
                            "Text formatting",
                            "File compression"
                        ],
                        english: [
                            "Relationship between two quantitative variables",
                            "Package installation",
                            "Text formatting",
                            "File compression"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Scatter plots quantitative variables ke relationship ko show karte hain.",
                        hindi: "Scatter plots quantitative variables के relationship को दिखाते हैं।",
                        english: "Scatter plots visualize relationships between quantitative variables."
                    }
                }
            ]
        },


        {
            id: "m3_l12",

            title: {
                hinglish: "Publication-Quality Graphs",
                hindi: "Publication-Quality Graphs",
                english: "Publication-Quality Graphs"
            },

            theory: {
                hinglish: `
                    <h2>Scientific Visualization</h2>

                    <p>
                        Research publication ke liye graph sirf attractive
                        hona enough nahi hai. Graph accurate, readable,
                        reproducible aur scientifically interpretable hona chahiye.
                    </p>

                    <h3>Important Principles</h3>

                    <ul>
                        <li>Clear axis labels</li>
                        <li>Meaningful units</li>
                        <li>Appropriate scales</li>
                        <li>Readable text</li>
                        <li>Minimal unnecessary decoration</li>
                        <li>Correct statistical representation</li>
                        <li>Reproducible code</li>
                    </ul>

                    <pre><code>
ggplot(
    data,
    aes(x = group, y = expression)
) +
    geom_boxplot() +
    labs(
        title = "Gene Expression",
        x = "Experimental Group",
        y = "Expression Level"
    ) +
    theme_classic()
                    </code></pre>

                    <div class="callout warning">
                        ⚠️ Graph ko visually impressive banane ke chakkar mein
                        misleading scales, inappropriate transformations ya
                        unnecessary 3D effects avoid karo.
                    </div>
                `,

                hindi: `
                    <h2>Scientific Visualization</h2>

                    <p>
                        Scientific graph accurate, readable और reproducible होना चाहिए।
                    </p>
                `,

                english: `
                    <h2>Publication-Quality Visualization</h2>

                    <p>
                        Publication-quality figures should prioritize
                        accuracy, readability, appropriate scales and
                        reproducibility rather than decoration.
                    </p>
                `
            },

            code: {
                hinglish: `
library(ggplot2)

data <- data.frame(
    group = c(
        "Control", "Control", "Control",
        "Treatment", "Treatment", "Treatment"
    ),
    expression = c(
        10, 11, 12,
        18, 20, 19
    )
)

ggplot(
    data,
    aes(
        x = group,
        y = expression
    )
) +
    geom_boxplot() +
    labs(
        title = "Gene Expression",
        x = "Experimental Group",
        y = "Expression Level"
    ) +
    theme_classic()
`,

                hindi: `
library(ggplot2)

data <- data.frame(
    group = c(
        "Control", "Control", "Control",
        "Treatment", "Treatment", "Treatment"
    ),
    expression = c(
        10, 11, 12,
        18, 20, 19
    )
)

ggplot(
    data,
    aes(
        x = group,
        y = expression
    )
) +
    geom_boxplot() +
    labs(
        title = "Gene Expression",
        x = "Experimental Group",
        y = "Expression Level"
    ) +
    theme_classic()
`,

                english: `
library(ggplot2)

data <- data.frame(
    group = c(
        "Control", "Control", "Control",
        "Treatment", "Treatment", "Treatment"
    ),
    expression = c(
        10, 11, 12,
        18, 20, 19
    )
)

ggplot(
    data,
    aes(
        x = group,
        y = expression
    )
) +
    geom_boxplot() +
    labs(
        title = "Gene Expression",
        x = "Experimental Group",
        y = "Expression Level"
    ) +
    theme_classic()
`
            },

            output: {
                hinglish: `
A publication-style boxplot comparing
Control and Treatment gene expression.
`,

                hindi: `
Control और Treatment gene expression की
publication-style boxplot तैयार होगी।
`,

                english: `
A publication-style boxplot comparing
Control and Treatment gene expression.
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Scientific publication graph mein sabse important kya hai?",
                        hindi: "Scientific publication graph में सबसे important क्या है?",
                        english: "What is most important in a scientific publication figure?"
                    },

                    options: {
                        hinglish: [
                            "Accuracy and readability",
                            "Maximum decoration",
                            "3D effects",
                            "Random colors"
                        ],
                        hindi: [
                            "Accuracy और readability",
                            "Maximum decoration",
                            "3D effects",
                            "Random colors"
                        ],
                        english: [
                            "Accuracy and readability",
                            "Maximum decoration",
                            "3D effects",
                            "Random colors"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Scientific visualization ka primary goal accurate aur interpretable information dena hai.",
                        hindi: "Scientific visualization का primary goal accurate और interpretable information देना है।",
                        english: "Scientific visualization should communicate accurate and interpretable information."
                    }
                }
            ]
        }

    ]
};
