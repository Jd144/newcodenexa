window.CodeNexaModules = window.CodeNexaModules || {};

window.CodeNexaModules[4] = {
    id: 4,
    title: "Statistics & Hypothesis Testing for AI",
    description: "Research-level statistical thinking: descriptive statistics, probability, distributions, confidence intervals, hypothesis testing, p-values, t-tests, chi-square, correlation and ANOVA.",

    lessons: [

        {
            id: "m4-l1",
            title: "Why Statistics Matters in AI & Research",
            concept: `
                <h2>Statistics as Scientific Reasoning</h2>

                <p>
                    Statistics sirf formulas ka collection nahi hai.
                    Iska main purpose uncertainty ke under data se reliable conclusions
                    nikalna hai.
                </p>

                <h3>Statistics ke major roles</h3>
                <ul>
                    <li>Data ko summarize karna</li>
                    <li>Patterns identify karna</li>
                    <li>Uncertainty quantify karna</li>
                    <li>Hypotheses test karna</li>
                    <li>Groups compare karna</li>
                    <li>Relationships model karna</li>
                    <li>Predictions evaluate karna</li>
                </ul>

                <div class="callout">
                    <strong>💡 Research Mindset</strong>
                    <p>
                        Observed difference aur statistically supported difference
                        ek hi cheez nahi hote.
                    </p>
                </div>
            `,
            code: `
x <- c(10, 12, 15, 18, 20)

mean(x)
median(x)
sd(x)
var(x)
`,
            output: `
[1] 15

[1] 15

[1] 4.301163

[1] 18.5
`,
            quiz: [
                {
                    question: "Statistics ka primary purpose kya hai?",
                    options: [
                        "Data aur uncertainty se scientifically reliable conclusions nikalna",
                        "Sirf graphs banana",
                        "Sirf programming karna",
                        "Files manage karna"
                    ],
                    answer: 0,
                    explanation: "Statistics data ko summarize aur uncertainty ko quantify karke scientific inference support karti hai."
                }
            ]
        },

        {
            id: "m4-l2",
            title: "Population, Sample & Parameters",
            concept: `
                <h2>Population vs Sample</h2>

                <p>
                    <strong>Population</strong> woh complete set hai jiske baare mein
                    hum inference karna chahte hain.
                </p>

                <p>
                    <strong>Sample</strong> population ka observed subset hota hai.
                </p>

                <h3>Parameter</h3>
                <p>
                    Population ki numerical characteristic ko parameter kehte hain.
                </p>

                <h3>Statistic</h3>
                <p>
                    Sample se calculated numerical quantity statistic hoti hai.
                </p>

                <div class="callout">
                    <strong>🎓 Example</strong>
                    <p>
                        Agar kisi disease ke 10,000 patients target population hain
                        aur hum 200 patients study karte hain, toh 200 patients sample hain.
                    </p>
                </div>
            `,
            code: `
population <- 1:10000

sample <- sample(population, 200)

length(population)
length(sample)
`,
            output: `
[1] 10000
[1] 200
`,
            quiz: [
                {
                    question: "Sample kya hota hai?",
                    options: [
                        "Population ka observed subset",
                        "Population ka mathematical formula",
                        "Graph ka type",
                        "Statistical software"
                    ],
                    answer: 0,
                    explanation: "Sample population se selected observations ka subset hota hai."
                }
            ]
        },

        {
            id: "m4-l3",
            title: "Measures of Central Tendency",
            concept: `
                <h2>Mean, Median & Mode</h2>

                <h3>Mean</h3>
                <p>
                    Mean observations ka arithmetic average hai.
                </p>

                <h3>Median</h3>
                <p>
                    Ordered observations ka middle value median hota hai.
                </p>

                <h3>Mode</h3>
                <p>
                    Sabse frequently occurring value mode hoti hai.
                </p>

                <div class="callout">
                    <strong>⚠️ Outliers</strong>
                    <p>
                        Mean extreme observations se strongly affected ho sakta hai,
                        jabki median comparatively robust hota hai.
                    </p>
                </div>
            `,
            code: `
x <- c(2, 3, 3, 4, 5, 100)

mean(x)
median(x)
`,
            output: `
[1] 19.5
[1] 3.5
`,
            quiz: [
                {
                    question: "Outlier ke against mean aur median mein generally kaun zyada robust hai?",
                    options: [
                        "Median",
                        "Mean",
                        "Dono exactly same",
                        "Neither"
                    ],
                    answer: 0,
                    explanation: "Median extreme values se mean ke comparison mein generally less affected hota hai."
                }
            ]
        },

        {
            id: "m4-l4",
            title: "Variance & Standard Deviation",
            concept: `
                <h2>Measuring Variability</h2>

                <p>
                    Central tendency batati hai data center ke around kahan hai,
                    jabki variability batati hai observations kitne spread hain.
                </p>

                <h3>Variance</h3>
                <p>
                    Mean se squared deviations ka average-based measure hai.
                </p>

                <h3>Standard Deviation</h3>
                <p>
                    Variance ka square root hai aur original variable ki units mein
                    interpret kiya ja sakta hai.
                </p>
            `,
            code: `
x <- c(10, 12, 14, 16, 18)

var(x)
sd(x)
`,
            output: `
[1] 10
[1] 3.162278
`,
            quiz: [
                {
                    question: "Standard deviation ki units kya hoti hain?",
                    options: [
                        "Original variable ki units",
                        "Squared units",
                        "Always percentage",
                        "No units"
                    ],
                    answer: 0,
                    explanation: "Standard deviation original measurement ki same units mein hoti hai."
                }
            ]
        },

        {
            id: "m4-l5",
            title: "Probability Fundamentals",
            concept: `
                <h2>Probability</h2>

                <p>
                    Probability kisi event ke occur hone ki uncertainty ko quantify karti hai.
                </p>

                <p>
                    Probability ki value 0 se 1 ke beech hoti hai.
                </p>

                <h3>Important Concepts</h3>
                <ul>
                    <li>Sample space</li>
                    <li>Event</li>
                    <li>Conditional probability</li>
                    <li>Independence</li>
                    <li>Joint probability</li>
                </ul>
            `,
            code: `
probability <- 3 / 10

probability
`,
            output: `
[1] 0.3
`,
            quiz: [
                {
                    question: "Probability ki valid range kya hai?",
                    options: [
                        "0 to 1",
                        "-1 to 1",
                        "1 to 1000",
                        "Any value"
                    ],
                    answer: 0,
                    explanation: "Probability 0 aur 1 ke beech hoti hai."
                }
            ]
        },

        {
            id: "m4-l6",
            title: "Normal Distribution",
            concept: `
                <h2>Normal Distribution</h2>

                <p>
                    Normal distribution continuous probability distribution hai
                    jo many biological and measurement processes ko approximately
                    model kar sakti hai.
                </p>

                <h3>Properties</h3>
                <ul>
                    <li>Symmetric shape</li>
                    <li>Mean = Median = Mode for an ideal normal distribution</li>
                    <li>Defined by mean and standard deviation</li>
                    <li>Empirical rule: approximately 68%, 95%, 99.7%</li>
                </ul>
            `,
            code: `
x <- seq(-4, 4, length.out = 100)

y <- dnorm(x)

head(y)
`,
            output: `
The dnorm() function returns
normal probability density values.
`,
            quiz: [
                {
                    question: "Ideal normal distribution mein mean, median aur mode ka relation kya hota hai?",
                    options: [
                        "Equal",
                        "Always different",
                        "Median is always zero",
                        "Mode does not exist"
                    ],
                    answer: 0,
                    explanation: "Symmetric ideal normal distribution mein mean, median aur mode equal hote hain."
                }
            ]
        },

        {
            id: "m4-l7",
            title: "Sampling Distribution & Central Limit Theorem",
            concept: `
                <h2>Central Limit Theorem</h2>

                <p>
                    Central Limit Theorem statistics ka foundational concept hai.
                    Under common conditions, sufficiently large random samples ke
                    sample means ki distribution approximately normal ho sakti hai,
                    even when the original population distribution normal na ho.
                </p>

                <div class="callout">
                    <strong>💡 Why It Matters</strong>
                    <p>
                        CLT sampling-based inference, confidence intervals aur
                        many classical statistical procedures ke foundation mein hai.
                    </p>
                </div>
            `,
            code: `
set.seed(42)

population <- rexp(100000)

sample_means <- replicate(
    1000,
    mean(sample(population, 50))
)

mean(sample_means)
sd(sample_means)
`,
            output: `
The distribution of repeated sample means
is approximately bell-shaped for sufficiently
large samples under common conditions.
`,
            quiz: [
                {
                    question: "CLT kis quantity ki distribution ko commonly describe karta hai?",
                    options: [
                        "Sample means",
                        "File sizes",
                        "Package versions",
                        "Only raw observations"
                    ],
                    answer: 0,
                    explanation: "Central Limit Theorem sample means ki sampling distribution ke behavior ko explain karta hai."
                }
            ]
        },

        {
            id: "m4-l8",
            title: "Standard Error & Confidence Intervals",
            concept: `
                <h2>Standard Error</h2>

                <p>
                    Standard error kisi estimator ki sampling variability ko quantify karta hai.
                </p>

                <p>
                    Sample mean ke liye commonly:
                </p>

                <pre>
SE = s / sqrt(n)
                </pre>

                <h2>Confidence Interval</h2>

                <p>
                    Confidence interval parameter ke plausible values ki uncertainty
                    ko express karne ka method hai.
                </p>

                <div class="callout">
                    <strong>⚠️ Interpretation</strong>
                    <p>
                        95% confidence interval ko simply "parameter ke 95% chance"
                        ke statement ke roop mein interpret nahi karna chahiye.
                    </p>
                </div>
            `,
            code: `
x <- c(10, 12, 14, 16, 18)

mean_x <- mean(x)
se <- sd(x) / sqrt(length(x))

mean_x
se
`,
            output: `
[1] 14
[1] 1.414214
`,
            quiz: [
                {
                    question: "Standard error kya quantify karta hai?",
                    options: [
                        "Estimator ki sampling variability",
                        "Raw data ka maximum",
                        "Number of columns",
                        "Graph resolution"
                    ],
                    answer: 0,
                    explanation: "SE estimator ki sampling variability ka measure hai."
                }
            ]
        },

        {
            id: "m4-l9",
            title: "Null & Alternative Hypotheses",
            concept: `
                <h2>Hypothesis Testing</h2>

                <p>
                    Hypothesis testing observed data ko competing statistical
                    hypotheses ke context mein evaluate karta hai.
                </p>

                <h3>Null Hypothesis (H₀)</h3>
                <p>
                    Usually no effect, no difference ya specified relationship ko represent karti hai.
                </p>

                <h3>Alternative Hypothesis (H₁)</h3>
                <p>
                    H₀ ke against scientific/statistical alternative represent karti hai.
                </p>
            `,
            code: `
control_mean <- 10
treatment_mean <- 14

difference <- treatment_mean - control_mean

difference
`,
            output: `
[1] 4
`,
            quiz: [
                {
                    question: "Null hypothesis commonly kya represent karti hai?",
                    options: [
                        "No effect/no difference under the tested model",
                        "Always a large effect",
                        "The final scientific truth",
                        "A graph"
                    ],
                    answer: 0,
                    explanation: "H0 usually tested no-effect/no-difference proposition ko represent karti hai."
                }
            ]
        },

        {
            id: "m4-l10",
            title: "p-values & Statistical Significance",
            concept: `
                <h2>Understanding p-values</h2>

                <p>
                    p-value observed data ya usse zyada extreme data ki probability
                    ko quantify karti hai under the null hypothesis and the specified test/model.
                </p>

                <p>
                    Common threshold 0.05 historically use hota raha hai,
                    lekin p &lt; 0.05 ko automatic scientific importance nahi maana jaana chahiye.
                </p>

                <div class="callout">
                    <strong>⚠️ Important</strong>
                    <p>
                        p-value effect size nahi hai. Statistical significance aur
                        practical/biological significance alag concepts hain.
                    </p>
                </div>
            `,
            code: `
x <- c(10, 11, 12, 13, 14)

t.test(x, mu = 0)
`,
            output: `
One Sample t-test

t = ...
df = 4
p-value = ...
alternative hypothesis:
true mean is not equal to 0
`,
            quiz: [
                {
                    question: "p-value kya nahi hota?",
                    options: [
                        "Effect size",
                        "A quantity evaluated under H0",
                        "Evidence measure used in hypothesis testing",
                        "Test output"
                    ],
                    answer: 0,
                    explanation: "p-value effect size nahi hota; effect magnitude ko separately report karna chahiye."
                }
            ]
        },

        {
            id: "m4-l11",
            title: "Type I & Type II Errors",
            concept: `
                <h2>Statistical Decision Errors</h2>

                <h3>Type I Error</h3>
                <p>
                    True null hypothesis ko reject karna.
                </p>

                <h3>Type II Error</h3>
                <p>
                    False null hypothesis ko reject na kar pana.
                </p>

                <h3>Power</h3>
                <p>
                    Statistical power false null hypothesis ko correctly reject
                    karne ki probability hai.
                </p>
            `,
            code: `
alpha <- 0.05

alpha
`,
            output: `
[1] 0.05
`,
            quiz: [
                {
                    question: "Type I error kya hai?",
                    options: [
                        "True H0 ko reject karna",
                        "False H0 ko reject karna",
                        "Data import failure",
                        "Graph error"
                    ],
                    answer: 0,
                    explanation: "Type I error false positive type decision error hai."
                }
            ]
        },

        {
            id: "m4-l12",
            title: "One-Sample & Two-Sample t-tests",
            concept: `
                <h2>t-tests</h2>

                <p>
                    t-tests means compare karne ke liye commonly used inferential procedures hain.
                </p>

                <h3>One-sample</h3>
                <p>
                    Sample mean ko specified reference value se compare karta hai.
                </p>

                <h3>Two-sample</h3>
                <p>
                    Do groups ke means compare karta hai under the assumptions
                    of the selected procedure.
                </p>

                <h3>Paired t-test</h3>
                <p>
                    Matched/repeated measurements ke differences analyze karta hai.
                </p>
            `,
            code: `
control <- c(10, 12, 11, 13, 12)
treatment <- c(14, 15, 16, 15, 17)

t.test(control, treatment)

t.test(
    treatment,
    mu = 10
)

before <- c(10, 12, 14, 13, 15)
after <- c(12, 14, 15, 15, 17)

t.test(
    before,
    after,
    paired = TRUE
)
`,
            output: `
t.test() returns:
- test statistic
- degrees of freedom
- p-value
- confidence interval
- estimated means
`,
            quiz: [
                {
                    question: "Paired t-test kab appropriate ho sakta hai?",
                    options: [
                        "Matched or repeated measurements",
                        "Completely unrelated groups only",
                        "Only categorical variables",
                        "Only images"
                    ],
                    answer: 0,
                    explanation: "Paired tests matched observations ya repeated measurements ke differences ko analyze karte hain."
                }
            ]
        },

        {
            id: "m4-l13",
            title: "Chi-Square Tests & Categorical Data",
            concept: `
                <h2>Chi-Square</h2>

                <p>
                    Chi-square procedures categorical count data ke relationships
                    ya distributions ko evaluate karne ke liye commonly used hain.
                </p>

                <h3>Common Uses</h3>
                <ul>
                    <li>Test of independence</li>
                    <li>Goodness-of-fit</li>
                </ul>

                <p>
                    Expected counts aur test assumptions ko check karna important hai.
                </p>
            `,
            code: `
observed <- matrix(
    c(30, 20,
      15, 35),
    nrow = 2,
    byrow = TRUE
)

chisq.test(observed)
`,
            output: `
Pearson's Chi-squared test

A test statistic and p-value are returned.
`,
            quiz: [
                {
                    question: "Chi-square test commonly kis type ke data ke liye useful hai?",
                    options: [
                        "Categorical count data",
                        "Only continuous measurements",
                        "Only images",
                        "Source code"
                    ],
                    answer: 0,
                    explanation: "Chi-square tests categorical frequency/count data ke relationships ya fit ko assess kar sakte hain."
                }
            ]
        },

        {
            id: "m4-l14",
            title: "Correlation & Association",
            concept: `
                <h2>Correlation</h2>

                <p>
                    Correlation do quantitative variables ke association ko summarize kar sakti hai.
                </p>

                <p>
                    Pearson correlation coefficient r commonly -1 se +1 ke range mein hota hai.
                </p>

                <ul>
                    <li>Positive association</li>
                    <li>Negative association</li>
                    <li>Near-zero linear association</li>
                </ul>

                <div class="callout">
                    <strong>⚠️ Correlation ≠ Causation</strong>
                    <p>
                        Correlation alone causal relationship prove nahi karti.
                    </p>
                </div>
            `,
            code: `
x <- c(1, 2, 3, 4, 5)
y <- c(2, 4, 5, 8, 10)

cor(x, y)
cor.test(x, y)
`,
            output: `
A correlation coefficient and
cor.test() inferential results are returned.
`,
            quiz: [
                {
                    question: "Correlation kya prove nahi karti?",
                    options: [
                        "Causation",
                        "Association measure",
                        "Direction of linear association",
                        "A numerical relationship"
                    ],
                    answer: 0,
                    explanation: "Correlation association quantify karti hai, causality establish nahi karti."
                }
            ]
        },

        {
            id: "m4-l15",
            title: "Simple Linear Regression",
            concept: `
                <h2>Linear Regression</h2>

                <p>
                    Linear regression response variable aur predictors ke relationship
                    ko model karne ke liye use hoti hai.
                </p>

                <pre>
Y = β₀ + β₁X + ε
                </pre>

                <h3>Important Components</h3>
                <ul>
                    <li>Intercept</li>
                    <li>Slope</li>
                    <li>Residuals</li>
                    <li>R-squared</li>
                    <li>Confidence intervals</li>
                    <li>Model assumptions</li>
                </ul>
            `,
            code: `
df <- data.frame(
    x = 1:10,
    y = c(2, 4, 5, 7, 9, 11, 12, 15, 16, 19)
)

model <- lm(y ~ x, data = df)

summary(model)
`,
            output: `
Call:
lm(formula = y ~ x, data = df)

Coefficients:
(Intercept) ...
x           ...

Residual standard error: ...
Multiple R-squared: ...
`,
            quiz: [
                {
                    question: "Linear regression mein slope kya describe karta hai?",
                    options: [
                        "Predictor ke change ke saath expected response change",
                        "Number of rows",
                        "Missing values",
                        "Graph size"
                    ],
                    answer: 0,
                    explanation: "Slope predictor ke one-unit change ke associated expected response change ko represent karta hai."
                }
            ]
        },

        {
            id: "m4-l16",
            title: "ANOVA",
            concept: `
                <h2>Analysis of Variance</h2>

                <p>
                    ANOVA multiple groups ke means ke overall differences ko
                    evaluate karne ke liye commonly used framework hai.
                </p>

                <h3>Core Idea</h3>

                <p>
                    Total variability ko between-group aur within-group components
                    mein partition kiya jata hai.
                </p>

                <pre>
F = Between-group variability
    -------------------------
    Within-group variability
                </pre>

                <div class="callout">
                    <strong>⚠️ Important</strong>
                    <p>
                        Significant omnibus ANOVA result directly ye nahi batata
                        ki kaunse specific pairs different hain. Follow-up comparisons
                        appropriate multiple-comparison procedures ke through kiye ja sakte hain.
                    </p>
                </div>
            `,
            code: `
df <- data.frame(
    group = factor(
        rep(c("Control", "DrugA", "DrugB"), each = 5)
    ),
    response = c(
        10, 11, 12, 10, 11,
        14, 15, 13, 16, 15,
        18, 17, 19, 18, 20
    )
)

model <- aov(response ~ group, data = df)

summary(model)
`,
            output: `
            Df Sum Sq Mean Sq F value Pr(>F)
group        ...    ...     ...     ...
Residuals    ...    ...     ...     ...
`,
            quiz: [
                {
                    question: "ANOVA ka primary purpose kya hai?",
                    options: [
                        "Multiple groups ke means ke overall differences evaluate karna",
                        "Only two characters compare karna",
                        "Files rename karna",
                        "Graphs export karna"
                    ],
                    answer: 0,
                    explanation: "ANOVA multiple groups ke mean differences ko omnibus framework mein test karta hai."
                }
            ]
        },

        {
            id: "m4-l17",
            title: "Multiple Comparisons",
            concept: `
                <h2>Multiple Testing</h2>

                <p>
                    Jab multiple hypotheses simultaneously test ki jaati hain,
                    false-positive risk increase ho sakta hai.
                </p>

                <h3>Common Approaches</h3>
                <ul>
                    <li>Bonferroni adjustment</li>
                    <li>Holm adjustment</li>
                    <li>False Discovery Rate procedures</li>
                    <li>Tukey HSD for suitable ANOVA settings</li>
                </ul>

                <p>
                    Correction strategy analysis design aur scientific question
                    par depend karti hai.
                </p>
            `,
            code: `
p_values <- c(
    0.001,
    0.012,
    0.03,
    0.20
)

p.adjust(p_values, method = "BH")
`,
            output: `
Adjusted p-values are returned
using the Benjamini-Hochberg procedure.
`,
            quiz: [
                {
                    question: "Multiple testing correction kyun use ki ja sakti hai?",
                    options: [
                        "False-positive error control improve karne ke liye",
                        "Graphs ko colorful banane ke liye",
                        "Data import ke liye",
                        "R install karne ke liye"
                    ],
                    answer: 0,
                    explanation: "Multiple comparisons mein error-rate control ke liye adjustment procedures useful hain."
                }
            ]
        },

        {
            id: "m4-l18",
            title: "Effect Size & Practical Significance",
            concept: `
                <h2>Effect Size</h2>

                <p>
                    Statistical significance alone insufficient ho sakti hai.
                    Effect size observed difference ya association ki magnitude
                    ko communicate karti hai.
                </p>

                <h3>Examples</h3>
                <ul>
                    <li>Mean difference</li>
                    <li>Standardized mean difference</li>
                    <li>Correlation coefficient</li>
                    <li>Odds ratio</li>
                    <li>Regression coefficients</li>
                </ul>

                <div class="callout">
                    <strong>🎓 Research Rule</strong>
                    <p>
                        Results report karte waqt estimate, uncertainty aur effect magnitude
                        ko context ke saath interpret karna zyada informative hai than
                        sirf p-value report karna.
                    </p>
                </div>
            `,
            code: `
group_a <- c(10, 11, 12, 10, 11)
group_b <- c(14, 15, 13, 16, 15)

mean(group_b) - mean(group_a)
`,
            output: `
[1] 4
`,
            quiz: [
                {
                    question: "Effect size kya communicate karti hai?",
                    options: [
                        "Observed effect ki magnitude",
                        "Only sample size",
                        "Only p-value",
                        "Computer speed"
                    ],
                    answer: 0,
                    explanation: "Effect size observed difference ya association ki magnitude ko quantify karti hai."
                }
            ]
        },

        {
            id: "m4-l19",
            title: "Statistical Assumptions & Diagnostics",
            concept: `
                <h2>Assumptions</h2>

                <p>
                    Statistical test ko mechanically apply karna enough nahi hai.
                    Selected model ki assumptions aur data structure evaluate karna zaroori hai.
                </p>

                <h3>Common Considerations</h3>
                <ul>
                    <li>Independence</li>
                    <li>Distributional assumptions</li>
                    <li>Variance structure</li>
                    <li>Outliers</li>
                    <li>Linearity</li>
                    <li>Model specification</li>
                </ul>

                <p>
                    Diagnostics ko scientific context ke saath interpret karna chahiye.
                </p>
            `,
            code: `
model <- lm(mpg ~ wt, data = mtcars)

par(mfrow = c(2, 2))
plot(model)
`,
            output: `
Four standard diagnostic plots
for the linear regression model are generated.
`,
            quiz: [
                {
                    question: "Statistical model fit karne ke baad diagnostics kyun important hain?",
                    options: [
                        "Model assumptions aur problematic patterns evaluate karne ke liye",
                        "Only colors change karne ke liye",
                        "File rename karne ke liye",
                        "Package uninstall karne ke liye"
                    ],
                    answer: 0,
                    explanation: "Diagnostics residual patterns, influential observations aur assumptions ke possible violations identify karne mein help karte hain."
                }
            ]
        },

        {
            id: "m4-l20",
            title: "Research-Level Statistical Workflow",
            concept: `
                <h2>Complete Statistical Workflow</h2>

                <pre>
Research Question
       ↓
Study Design
       ↓
Data Collection
       ↓
Data Cleaning
       ↓
Exploratory Analysis
       ↓
Model / Test Selection
       ↓
Assumption Diagnostics
       ↓
Statistical Analysis
       ↓
Effect Size + Uncertainty
       ↓
Multiple Testing if Needed
       ↓
Scientific Interpretation
                </pre>

                <p>
                    Statistical method ko research question ke according select karna
                    chahiye, na ki sirf isliye kyunki koi test familiar hai.
                </p>

                <div class="callout">
                    <strong>🎯 Module 4 Outcome</strong>
                    <p>
                        Is module ke baad learner statistical summaries, probability,
                        inference, hypothesis testing, p-values, regression aur ANOVA
                        ko research context mein samajhne ki foundation develop karega.
                    </p>
                </div>
            `,
            code: `
library(tidyverse)

df <- tibble(
    group = factor(
        rep(c("Control", "Treatment"), each = 10)
    ),
    response = c(
        10, 11, 12, 10, 13, 11, 12, 9, 10, 11,
        15, 16, 14, 17, 15, 16, 18, 14, 17, 16
    )
)

summary_stats <- df |>
    group_by(group) |>
    summarise(
        n = n(),
        mean = mean(response),
        sd = sd(response),
        se = sd / sqrt(n)
    )

summary_stats

test <- t.test(
    response ~ group,
    data = df
)

test
`,
            output: `
Grouped descriptive statistics are produced,
followed by a two-group inferential comparison.

The analysis returns:
- group means
- standard deviations
- standard errors
- test statistic
- confidence interval
- p-value
`,
            quiz: [
                {
                    question: "Research-level analysis mein test choose karne se pehle kya consider karna chahiye?",
                    options: [
                        "Research question, study design, data aur assumptions",
                        "Sirf p-value",
                        "Sirf graph ka color",
                        "Computer specifications"
                    ],
                    answer: 0,
                    explanation: "Appropriate statistical analysis research question, design, data structure aur assumptions par depend karti hai."
                }
            ]
        }
    ]
};
