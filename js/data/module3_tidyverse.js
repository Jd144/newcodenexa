window.CodeNexaModules = window.CodeNexaModules || {};

window.CodeNexaModules[3] = {
    id: 3,
    title: "Advanced Tidyverse & Visualization",
    description: "Modern R data science workflow: dplyr, tidyr, joins, data cleaning, grouped analysis aur publication-quality ggplot2 visualization.",

    lessons: [

        {
            id: "m3-l1",
            title: "What is the Tidyverse?",
            description: "Tidyverse ecosystem aur modern R data workflow ka foundation.",

            concept: `
                <h2>Tidyverse</h2>

                <p>
                    Tidyverse R packages ka ecosystem hai jo data import,
                    transformation, visualization aur programming workflows ko
                    consistent syntax ke saath simplify karta hai.
                </p>

                <h3>Major Packages</h3>

                <ul>
                    <li><strong>dplyr</strong> — data manipulation</li>
                    <li><strong>tidyr</strong> — data reshaping and tidying</li>
                    <li><strong>ggplot2</strong> — visualization</li>
                    <li><strong>readr</strong> — rectangular data import</li>
                    <li><strong>stringr</strong> — string manipulation</li>
                    <li><strong>forcats</strong> — categorical variables</li>
                    <li><strong>purrr</strong> — functional programming</li>
                </ul>

                <div class="callout">
                    <strong>💡 Core Philosophy</strong>
                    <p>
                        Tidyverse ka major idea consistent data structures aur
                        readable workflows ke through analysis ko easier banana hai.
                    </p>
                </div>
            `,

            code: `
library(tidyverse)

df <- tibble(
    name = c("A", "B", "C"),
    score = c(80, 91, 76)
)

df
`,

            output: `
# A tibble: 3 × 2
  name  score
  <chr> <dbl>
1 A        80
2 B        91
3 C        76
`,

            quiz: [
                {
                    question: "dplyr ka primary purpose kya hai?",
                    options: [
                        "Data manipulation",
                        "Operating system management",
                        "Image editing",
                        "Web hosting"
                    ],
                    answer: 0,
                    explanation: "dplyr data transformation aur manipulation ke liye widely used package hai."
                }
            ]
        },

        {
            id: "m3-l2",
            title: "The Pipe Operator",
            description: "Sequential data workflows ko readable banana.",

            concept: `
                <h2>Pipes</h2>

                <p>
                    Pipe operator ek operation ke result ko next operation
                    mein pass karne ka readable way provide karta hai.
                </p>

                <h3>Modern R Pipe</h3>

                <pre>
df |>
    filter(score > 80) |>
    arrange(desc(score))
                </pre>

                <p>
                    Tidyverse workflows mein historically <strong>%&gt;%</strong>
                    bhi widely used raha hai.
                </p>

                <div class="callout">
                    <strong>💡 Readability</strong>
                    <p>
                        Pipe ka goal code ko English-like sequence mein readable banana hai:
                        filter → arrange → summarize.
                    </p>
                </div>
            `,

            code: `
df <- data.frame(
    name = c("A", "B", "C", "D"),
    score = c(75, 92, 84, 67)
)

df |>
    dplyr::filter(score > 80) |>
    dplyr::arrange(dplyr::desc(score))
`,

            output: `
  name score
1    B    92
2    C    84
`,

            quiz: [
                {
                    question: "Pipe ka major benefit kya hai?",
                    options: [
                        "Sequential operations ko readable banana",
                        "RAM install karna",
                        "R update karna",
                        "File encrypt karna"
                    ],
                    answer: 0,
                    explanation: "Pipes chained transformations ko readable aur structured banate hain."
                }
            ]
        },

        {
            id: "m3-l3",
            title: "select(), filter(), arrange()",
            description: "Rows aur columns ko efficiently select aur organize karna.",

            concept: `
                <h2>Core dplyr Verbs</h2>

                <h3>select()</h3>
                <p>Specific columns choose karta hai.</p>

                <h3>filter()</h3>
                <p>Conditions ke basis par rows select karta hai.</p>

                <h3>arrange()</h3>
                <p>Rows ko specified columns ke according sort karta hai.</p>

                <pre>
df |>
    select(name, score) |>
    filter(score >= 80) |>
    arrange(desc(score))
                </pre>
            `,

            code: `
df <- tibble(
    name = c("A", "B", "C", "D"),
    age = c(20, 21, 22, 20),
    score = c(72, 95, 84, 91)
)

df |>
    select(name, score) |>
    filter(score >= 80) |>
    arrange(desc(score))
`,

            output: `
# A tibble: 3 × 2
  name  score
  <chr> <dbl>
1 B        95
2 D        91
3 C        84
`,

            quiz: [
                {
                    question: "filter() ka main use kya hai?",
                    options: [
                        "Rows ko condition ke basis par select karna",
                        "Columns rename karna",
                        "Graph banana",
                        "Package install karna"
                    ],
                    answer: 0,
                    explanation: "filter() logical conditions ke basis par rows return karta hai."
                }
            ]
        },

        {
            id: "m3-l4",
            title: "mutate() & Feature Engineering",
            description: "Existing columns se new variables create karna.",

            concept: `
                <h2>mutate()</h2>

                <p>
                    mutate() existing variables se new variables create ya
                    existing variables modify karne ke liye use hota hai.
                </p>

                <h3>Example</h3>

                <pre>
df |>
    mutate(
        percentage = score / 100 * 100,
        passed = score >= 50
    )
                </pre>

                <p>
                    Machine learning mein isi concept ko broader sense mein
                    <strong>feature engineering</strong> kehte hain.
                </p>
            `,

            code: `
df <- tibble(
    name = c("A", "B", "C"),
    score = c(45, 72, 91)
)

df |>
    mutate(
        passed = score >= 50,
        grade = case_when(
            score >= 80 ~ "A",
            score >= 60 ~ "B",
            TRUE ~ "C"
        )
    )
`,

            output: `
# A tibble: 3 × 4
  name  score passed grade
  <chr> <dbl> <lgl>  <chr>
1 A        45 FALSE  C
2 B        72 TRUE   B
3 C        91 TRUE   A
`,

            quiz: [
                {
                    question: "mutate() ka use kya hai?",
                    options: [
                        "New variables create/modify karna",
                        "Rows delete karna only",
                        "Package install karna",
                        "Graph save karna"
                    ],
                    answer: 0,
                    explanation: "mutate() variables ko create ya transform karne ke liye use hota hai."
                }
            ]
        },

        {
            id: "m3-l5",
            title: "summarise() & Grouped Analysis",
            description: "Grouped statistics aur aggregation.",

            concept: `
                <h2>Grouped Analysis</h2>

                <p>
                    Data science aur research mein grouped summaries extremely common hain.
                </p>

                <p>
                    Typical workflow:
                </p>

                <pre>
group_by() → summarise()
                </pre>

                <p>
                    Example: experimental groups ka mean score calculate karna.
                </p>

                <div class="callout">
                    <strong>🎓 Research Connection</strong>
                    <p>
                        Biological experiments mein treatment, genotype,
                        condition ya tissue type ke according summary statistics
                        frequently calculate ki jaati hain.
                    </p>
                </div>
            `,

            code: `
df <- tibble(
    group = c("Control", "Control", "Treatment", "Treatment"),
    score = c(70, 80, 90, 94)
)

df |>
    group_by(group) |>
    summarise(
        mean_score = mean(score),
        sd_score = sd(score),
        n = n()
    )
`,

            output: `
# A tibble: 2 × 4
  group     mean_score sd_score     n
  <chr>          <dbl>    <dbl> <int>
1 Control           75     7.07     2
2 Treatment         92     2.83     2
`,

            quiz: [
                {
                    question: "group_by() + summarise() ka common use kya hai?",
                    options: [
                        "Grouped statistics calculate karna",
                        "Operating system update karna",
                        "Images compress karna",
                        "RStudio install karna"
                    ],
                    answer: 0,
                    explanation: "Ye combination group-wise summaries calculate karne ke liye fundamental hai."
                }
            ]
        },

        {
            id: "m3-l6",
            title: "Handling Missing Data",
            description: "NA values identify, remove aur replace karna.",

            concept: `
                <h2>Missing Data</h2>

                <p>
                    Real datasets almost kabhi perfectly complete nahi hote.
                    Missing values ko identify aur appropriately handle karna zaroori hai.
                </p>

                <h3>Common Approaches</h3>

                <ul>
                    <li>Identify missing observations</li>
                    <li>Remove incomplete observations when justified</li>
                    <li>Impute missing values when scientifically appropriate</li>
                    <li>Report the missing-data strategy</li>
                </ul>

                <div class="callout">
                    <strong>⚠️ Warning</strong>
                    <p>
                        Missing values ko blindly zero se replace karna scientifically
                        incorrect ho sakta hai. Missingness ka meaning samajhna zaroori hai.
                    </p>
                </div>
            `,

            code: `
df <- tibble(
    id = 1:5,
    score = c(80, NA, 91, 75, NA)
)

df |>
    filter(!is.na(score))

df |>
    summarise(
        missing = sum(is.na(score)),
        available = sum(!is.na(score))
    )
`,

            output: `
# A tibble: 3 × 2
     id score
  <int> <dbl>
1     1    80
2     3    91
3     4    75

# A tibble: 1 × 2
  missing available
    <int>     <int>
1       2         3
`,

            quiz: [
                {
                    question: "Missing data handling mein sabse important kya hai?",
                    options: [
                        "Scientific context samajhna",
                        "Har NA ko zero banana",
                        "Har row delete karna",
                        "Missing values ignore karna"
                    ],
                    answer: 0,
                    explanation: "Missingness ka reason aur scientific context determine karta hai ki appropriate strategy kya hogi."
                }
            ]
        },

        {
            id: "m3-l7",
            title: "tidyr: pivot_longer()",
            description: "Wide data ko tidy long format mein convert karna.",

            concept: `
                <h2>Wide to Long Data</h2>

                <p>
                    Scientific datasets kabhi-kabhi wide format mein hote hain,
                    jahan repeated measurements separate columns mein stored hote hain.
                </p>

                <p>
                    <strong>pivot_longer()</strong> wide data ko long/tidy format mein
                    transform karta hai.
                </p>
            `,

            code: `
library(tidyr)

df <- tibble(
    sample = c("A", "B"),
    day1 = c(10, 20),
    day2 = c(15, 25),
    day3 = c(18, 30)
)

df |>
    pivot_longer(
        cols = starts_with("day"),
        names_to = "day",
        values_to = "value"
    )
`,

            output: `
# A tibble: 6 × 3
  sample day   value
  <chr>  <chr> <dbl>
1 A      day1     10
2 A      day2     15
3 A      day3     18
4 B      day1     20
5 B      day2     25
6 B      day3     30
`,

            quiz: [
                {
                    question: "pivot_longer() kya karta hai?",
                    options: [
                        "Wide data ko long format mein convert karta hai",
                        "Graph banata hai",
                        "Rows sort karta hai",
                        "Package install karta hai"
                    ],
                    answer: 0,
                    explanation: "pivot_longer() columns ko observations ke form mein reshape karta hai."
                }
            ]
        },

        {
            id: "m3-l8",
            title: "tidyr: pivot_wider()",
            description: "Long data ko analytical wide format mein reshape karna.",

            concept: `
                <h2>Long to Wide Data</h2>

                <p>
                    <strong>pivot_wider()</strong> long/tidy data ko wider representation
                    mein transform karta hai.
                </p>

                <p>
                    Ye repeated observations ko separate columns mein organize karne
                    ke liye useful hai.
                </p>
            `,

            code: `
df <- tibble(
    sample = c("A", "A", "B", "B"),
    day = c("day1", "day2", "day1", "day2"),
    value = c(10, 15, 20, 25)
)

df |>
    pivot_wider(
        names_from = day,
        values_from = value
    )
`,

            output: `
# A tibble: 2 × 3
  sample  day1  day2
  <chr>  <dbl> <dbl>
1 A         10    15
2 B         20    25
`,

            quiz: [
                {
                    question: "pivot_wider() ka opposite conceptual operation kya hai?",
                    options: [
                        "pivot_longer()",
                        "filter()",
                        "arrange()",
                        "summarise()"
                    ],
                    answer: 0,
                    explanation: "pivot_longer() wide-to-long aur pivot_wider() long-to-wide transformation karta hai."
                }
            ]
        },

        {
            id: "m3-l9",
            title: "Joins: Combining Datasets",
            description: "left_join, inner_join, right_join aur full_join.",

            concept: `
                <h2>Relational Data & Joins</h2>

                <p>
                    Research projects mein information aksar multiple tables mein
                    distributed hoti hai. Joins in tables ko common key ke basis par combine karte hain.
                </p>

                <h3>Common Joins</h3>

                <ul>
                    <li><strong>left_join()</strong></li>
                    <li><strong>inner_join()</strong></li>
                    <li><strong>right_join()</strong></li>
                    <li><strong>full_join()</strong></li>
                </ul>

                <div class="callout">
                    <strong>💡 Database Connection</strong>
                    <p>
                        Joins ka concept relational databases ke SQL JOIN operations
                        se closely related hai.
                    </p>
                </div>
            `,

            code: `
students <- tibble(
    id = c(1, 2, 3),
    name = c("A", "B", "C")
)

scores <- tibble(
    id = c(1, 2, 3),
    score = c(80, 91, 76)
)

left_join(students, scores, by = "id")
`,

            output: `
# A tibble: 3 × 3
     id name  score
  <dbl> <chr> <dbl>
1     1 A        80
2     2 B        91
3     3 C        76
`,

            quiz: [
                {
                    question: "left_join() mein left table ki rows ka kya hota hai?",
                    options: [
                        "Left table ki rows retain hoti hain",
                        "Sab delete hoti hain",
                        "Sirf right table retain hota hai",
                        "Only duplicate rows retain hoti hain"
                    ],
                    answer: 0,
                    explanation: "left_join() left table ke observations retain karta hai aur matching right-side information add karta hai."
                }
            ]
        },

        {
            id: "m3-l10",
            title: "String & Categorical Data Cleaning",
            description: "Text variables aur categorical values ko clean karna.",

            concept: `
                <h2>Data Cleaning</h2>

                <p>
                    Real-world datasets mein spelling differences, whitespace,
                    inconsistent capitalization aur category naming problems common hain.
                </p>

                <h3>Useful Packages</h3>

                <ul>
                    <li><strong>stringr</strong> — text manipulation</li>
                    <li><strong>forcats</strong> — factor manipulation</li>
                </ul>

                <h3>Typical Cleaning</h3>

                <ul>
                    <li>Trim whitespace</li>
                    <li>Standardize case</li>
                    <li>Detect patterns</li>
                    <li>Recode categories</li>
                    <li>Combine rare categories when justified</li>
                </ul>
            `,

            code: `
library(stringr)

x <- c(
    " Control",
    "control ",
    "TREATMENT",
    "Treatment"
)

str_trim(x)
str_to_lower(x)
str_to_upper(x)
`,

            output: `
[1] "Control"   "control"   "TREATMENT" "Treatment"

[1] " control" "control " "treatment" "treatment"

[1] " CONTROL" "CONTROL " "TREATMENT" "TREATMENT"
`,

            quiz: [
                {
                    question: "str_trim() ka purpose kya hai?",
                    options: [
                        "Leading/trailing whitespace remove karna",
                        "Numbers calculate karna",
                        "Graphs banana",
                        "Data join karna"
                    ],
                    answer: 0,
                    explanation: "str_trim() string ke beginning aur end ke whitespace ko remove karta hai."
                }
            ]
        },

        {
            id: "m3-l11",
            title: "ggplot2 Grammar of Graphics",
            description: "Layered scientific visualization ka conceptual foundation.",

            concept: `
                <h2>Grammar of Graphics</h2>

                <p>
                    ggplot2 visualization ko independent components/layers ke through
                    construct karta hai.
                </p>

                <h3>Core Components</h3>

                <ul>
                    <li>Data</li>
                    <li>Aesthetics</li>
                    <li>Geometries</li>
                    <li>Scales</li>
                    <li>Facets</li>
                    <li>Coordinates</li>
                    <li>Themes</li>
                </ul>

                <pre>
ggplot(data, aes(x, y)) +
    geom_point()
                </pre>

                <p>
                    Is layered model ki wajah se same dataset ko different
                    visual encodings ke through explore kiya ja sakta hai.
                </p>
            `,

            code: `
library(ggplot2)

df <- data.frame(
    x = 1:5,
    y = c(2, 4, 3, 7, 8)
)

ggplot(df, aes(x = x, y = y)) +
    geom_point()
`,

            output: `
A scatter plot with x on the horizontal axis
and y on the vertical axis is generated.
`,

            quiz: [
                {
                    question: "ggplot2 mein aes() kya define karta hai?",
                    options: [
                        "Aesthetic mappings",
                        "Package installation",
                        "File path",
                        "Operating system"
                    ],
                    answer: 0,
                    explanation: "aes() data variables ko visual properties ke saath map karta hai."
                }
            ]
        },

        {
            id: "m3-l12",
            title: "Scientific Plots: Points, Lines & Distributions",
            description: "Common research plots banana.",

            concept: `
                <h2>Scientific Visualizations</h2>

                <h3>Scatter Plot</h3>
                <p>Continuous variables ke relationship ko visualize karta hai.</p>

                <h3>Line Plot</h3>
                <p>Time series ya ordered observations ke liye useful hai.</p>

                <h3>Box Plot</h3>
                <p>Distribution aur group comparisons ke liye useful hai.</p>

                <h3>Histogram</h3>
                <p>Single continuous variable ki distribution explore karta hai.</p>
            `,

            code: `
library(ggplot2)

ggplot(mtcars, aes(x = wt, y = mpg)) +
    geom_point() +
    geom_smooth(method = "lm", se = FALSE)

ggplot(mtcars, aes(x = factor(cyl), y = mpg)) +
    geom_boxplot()

ggplot(mtcars, aes(x = mpg)) +
    geom_histogram(bins = 10)
`,

            output: `
Three plots are generated:
1. Scatter plot with fitted linear trend
2. Box plot of mpg by cylinder group
3. Histogram of mpg
`,

            quiz: [
                {
                    question: "Box plot commonly kis cheez ke liye useful hai?",
                    options: [
                        "Distribution aur group comparison",
                        "File compression",
                        "Package installation",
                        "Terminal commands"
                    ],
                    answer: 0,
                    explanation: "Box plots distributions aur groups ke comparative summaries ke liye useful hote hain."
                }
            ]
        },

        {
            id: "m3-l13",
            title: "Faceting & Multidimensional Visualization",
            description: "Same visualization ko groups ke across compare karna.",

            concept: `
                <h2>Faceting</h2>

                <p>
                    Faceting ek dataset ko categorical variables ke according
                    multiple panels mein divide karta hai.
                </p>

                <pre>
ggplot(df, aes(x, y)) +
    geom_point() +
    facet_wrap(~ group)
                </pre>

                <p>
                    Ye biological experiments mein treatment, tissue,
                    genotype ya experimental condition compare karne mein useful hai.
                </p>
            `,

            code: `
df <- data.frame(
    x = rep(1:5, 2),
    y = c(2, 4, 3, 7, 8, 1, 3, 5, 6, 9),
    group = rep(c("Control", "Treatment"), each = 5)
)

ggplot(df, aes(x = x, y = y)) +
    geom_point() +
    facet_wrap(~ group)
`,

            output: `
A faceted scatter plot with separate panels
for Control and Treatment is generated.
`,

            quiz: [
                {
                    question: "facet_wrap() ka purpose kya hai?",
                    options: [
                        "Data ko multiple visualization panels mein divide karna",
                        "Rows delete karna",
                        "Package install karna",
                        "Model train karna"
                    ],
                    answer: 0,
                    explanation: "Faceting categorical groups ke according separate panels generate karta hai."
                }
            ]
        },

        {
            id: "m3-l14",
            title: "Publication-Quality Graphs",
            description: "Scientific figures ko clear, reproducible aur publication-ready banana.",

            concept: `
                <h2>Publication-Quality Visualization</h2>

                <p>
                    Scientific figure ka objective sirf beautiful hona nahi hai.
                    Figure scientifically accurate, readable aur interpretable honi chahiye.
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

                <div class="callout">
                    <strong>⚠️ Scientific Integrity</strong>
                    <p>
                        Visualization ko result exaggerate ya distort nahi karna chahiye.
                        Axis manipulation aur misleading scales se scientific interpretation change ho sakti hai.
                    </p>
                </div>
            `,

            code: `
library(ggplot2)

p <- ggplot(
    mtcars,
    aes(x = wt, y = mpg)
) +
    geom_point() +
    labs(
        title = "Fuel Efficiency vs Vehicle Weight",
        x = "Vehicle Weight",
        y = "Miles per Gallon"
    ) +
    theme_classic()

p
`,

            output: `
A clean scientific-style scatter plot
with informative title and axis labels is generated.
`,

            quiz: [
                {
                    question: "Publication-quality figure ka most important goal kya hai?",
                    options: [
                        "Scientific information ko clearly communicate karna",
                        "Maximum colors use karna",
                        "Figure ko unnecessarily complex banana",
                        "Data hide karna"
                    ],
                    answer: 0,
                    explanation: "Scientific figure ka primary goal accurate aur clear communication hai."
                }
            ]
        },

        {
            id: "m3-l15",
            title: "Integrated Tidyverse Research Workflow",
            description: "Cleaning, transformation, summary aur visualization ko ek workflow mein combine karo.",

            concept: `
                <h2>End-to-End Tidyverse Workflow</h2>

                <p>
                    Real analysis usually ek single function se nahi hoti.
                    Multiple steps logically sequence kiye jaate hain.
                </p>

                <pre>
Import
  ↓
Inspect
  ↓
Clean
  ↓
Transform
  ↓
Group
  ↓
Summarise
  ↓
Visualise
  ↓
Interpret
                </pre>

                <p>
                    Is workflow ka goal raw data se defensible scientific insight tak pahunchna hai.
                </p>

                <div class="callout">
                    <strong>🎯 Module Goal</strong>
                    <p>
                        Module complete karne ke baad tum Base R aur Tidyverse dono approaches
                        se tabular scientific data ko clean, transform, summarize aur visualize
                        karne ki foundation rakh chuke hoge.
                    </p>
                </div>
            `,

            code: `
library(tidyverse)

df <- tibble(
    group = c(
        "Control", "Control",
        "Treatment", "Treatment",
        "Treatment"
    ),
    expression = c(10, 12, 18, 20, 22)
)

summary_df <- df |>
    group_by(group) |>
    summarise(
        mean_expression = mean(expression),
        sd_expression = sd(expression),
        n = n()
    )

summary_df

ggplot(
    df,
    aes(x = group, y = expression)
) +
    geom_boxplot() +
    geom_jitter(width = 0.08) +
    labs(
        x = "Experimental Group",
        y = "Expression"
    ) +
    theme_classic()
`,

            output: `
# A tibble: 2 × 4
  group     mean_expression sd_expression     n
  <chr>               <dbl>         <dbl> <int>
1 Control              11.0          1.41     2
2 Treatment            20.0          2.00     3

A box plot with individual observations
for Control and Treatment is generated.
`,

            quiz: [
                {
                    question: "Scientific data workflow mein visualization se pehle kya important hai?",
                    options: [
                        "Data inspect aur clean karna",
                        "Data ko blindly delete karna",
                        "Graph ko manually draw karna",
                        "Computer restart karna"
                    ],
                    answer: 0,
                    explanation: "Reliable visualization ke liye data ko inspect, clean aur appropriately transform karna important hai."
                }
            ]
        }
    ]
};
