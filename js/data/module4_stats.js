/* =========================================================
   CODENEXA ACADEMY
   MODULE 4 — STATISTICS & HYPOTHESIS TESTING
   ========================================================= */

window.CodeNexaModules = window.CodeNexaModules || {};

window.CodeNexaModules.module4_stats = {

    id: "module4_stats",

    title: {
        hinglish: "Module 4: Statistics & Hypothesis Testing",
        hindi: "मॉड्यूल 4: Statistics और Hypothesis Testing",
        english: "Module 4: Statistics & Hypothesis Testing"
    },

    description: {
        hinglish: "Biotech aur AI research ke liye probability, distributions, hypothesis testing, p-values, confidence intervals, t-tests, ANOVA aur correlation ko deeply samjho.",
        hindi: "Biotech और AI research के लिए probability, distributions, hypothesis testing, p-values, confidence intervals, t-tests, ANOVA और correlation को गहराई से समझें।",
        english: "Master probability, distributions, hypothesis testing, p-values, confidence intervals, t-tests, ANOVA and correlation for biotech and AI research."
    },

    lessons: [

        {
            id: "m4_l1",

            title: {
                hinglish: "Statistics kya hai?",
                hindi: "Statistics क्या है?",
                english: "What is Statistics?"
            },

            theory: {
                hinglish: `
                    <h2>Statistics ka Foundation</h2>

                    <p>
                        Statistics data ko collect, organize, summarize, analyze
                        aur interpret karne ki science hai.
                    </p>

                    <p>
                        Research mein statistics ka main purpose sirf numbers
                        calculate karna nahi, balki uncertainty ke andar
                        scientifically meaningful conclusions nikalna hai.
                    </p>

                    <h3>Population vs Sample</h3>

                    <ul>
                        <li><strong>Population:</strong> Complete group of interest.</li>
                        <li><strong>Sample:</strong> Population ka selected subset.</li>
                        <li><strong>Parameter:</strong> Population ka numerical characteristic.</li>
                        <li><strong>Statistic:</strong> Sample se calculate kiya gaya numerical characteristic.</li>
                    </ul>

                    <div class="callout tip">
                        💡 Example: Agar ek hospital ke saare cancer patients
                        population hain, unmein se selected 100 patients
                        sample ho sakte hain.
                    </div>

                    <h3>Descriptive vs Inferential Statistics</h3>

                    <p>
                        <strong>Descriptive statistics</strong> observed data
                        ko summarize karti hain.
                    </p>

                    <p>
                        <strong>Inferential statistics</strong> sample data se
                        population ke baare mein conclusions draw karti hain.
                    </p>
                `,

                hindi: `
                    <h2>Statistics का Foundation</h2>

                    <p>
                        Statistics data को collect, organize, summarize,
                        analyze और interpret करने की science है।
                    </p>

                    <h3>Population और Sample</h3>

                    <ul>
                        <li>Population — पूरा group</li>
                        <li>Sample — Population का selected हिस्सा</li>
                        <li>Parameter — Population की numerical property</li>
                        <li>Statistic — Sample से calculated property</li>
                    </ul>
                `,

                english: `
                    <h2>Foundations of Statistics</h2>

                    <p>
                        Statistics is the science of collecting, organizing,
                        summarizing, analyzing and interpreting data.
                    </p>

                    <h3>Population and Sample</h3>

                    <ul>
                        <li>Population — complete group of interest</li>
                        <li>Sample — selected subset of the population</li>
                        <li>Parameter — numerical characteristic of a population</li>
                        <li>Statistic — numerical characteristic calculated from a sample</li>
                    </ul>
                `
            },

            code: {
                hinglish: `
# Sample data
expression <- c(
    10.2,
    11.5,
    9.8,
    12.1,
    10.9
)

mean(expression)
median(expression)
sd(expression)
`,

                hindi: `
expression <- c(
    10.2,
    11.5,
    9.8,
    12.1,
    10.9
)

mean(expression)
median(expression)
sd(expression)
`,

                english: `
expression <- c(
    10.2,
    11.5,
    9.8,
    12.1,
    10.9
)

mean(expression)
median(expression)
sd(expression)
`
            },

            output: {
                hinglish: `
Mean   ≈ 10.90
Median = 10.90
SD     ≈ 0.88
`,

                hindi: `
Mean   ≈ 10.90
Median = 10.90
SD     ≈ 0.88
`,

                english: `
Mean   ≈ 10.90
Median = 10.90
SD     ≈ 0.88
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Population ka selected subset kya kehlata hai?",
                        hindi: "Population का selected subset क्या कहलाता है?",
                        english: "What is a selected subset of a population called?"
                    },

                    options: {
                        hinglish: [
                            "Sample",
                            "Parameter",
                            "Variable",
                            "Distribution"
                        ],
                        hindi: [
                            "Sample",
                            "Parameter",
                            "Variable",
                            "Distribution"
                        ],
                        english: [
                            "Sample",
                            "Parameter",
                            "Variable",
                            "Distribution"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Sample population ka selected subset hota hai.",
                        hindi: "Sample population का selected subset होता है।",
                        english: "A sample is a selected subset of a population."
                    }
                }
            ]
        },


        {
            id: "m4_l2",

            title: {
                hinglish: "Measures of Central Tendency",
                hindi: "Central Tendency के Measures",
                english: "Measures of Central Tendency"
            },

            theory: {
                hinglish: `
                    <h2>Mean, Median aur Mode</h2>

                    <p>
                        Central tendency dataset ke typical ya central value
                        ko represent karti hai.
                    </p>

                    <h3>Mean</h3>

                    <p>
                        Mean = observations ka sum / number of observations.
                    </p>

                    <pre><code>
mean(x)
                    </code></pre>

                    <h3>Median</h3>

                    <p>
                        Ordered data ka middle value median hota hai.
                    </p>

                    <h3>Mode</h3>

                    <p>
                        Sabse frequently occurring value mode hoti hai.
                    </p>

                    <div class="callout warning">
                        ⚠️ Mean extreme outliers se strongly affected ho sakta hai,
                        jabki median generally outliers ke against zyada robust hota hai.
                    </div>
                `,

                hindi: `
                    <h2>Mean, Median और Mode</h2>

                    <p>
                        Central tendency dataset की typical या central value बताती है।
                    </p>

                    <ul>
                        <li>Mean — Average</li>
                        <li>Median — Middle value</li>
                        <li>Mode — Most frequent value</li>
                    </ul>
                `,

                english: `
                    <h2>Mean, Median and Mode</h2>

                    <p>
                        Measures of central tendency describe a typical
                        or central value in a dataset.
                    </p>

                    <ul>
                        <li>Mean — arithmetic average</li>
                        <li>Median — middle ordered value</li>
                        <li>Mode — most frequently occurring value</li>
                    </ul>
                `
            },

            code: {
                hinglish: `
x <- c(2, 4, 4, 5, 7, 8, 10)

mean(x)
median(x)

# Simple mode calculation
table(x)
`,

                hindi: `
x <- c(2, 4, 4, 5, 7, 8, 10)

mean(x)
median(x)
table(x)
`,

                english: `
x <- c(2, 4, 4, 5, 7, 8, 10)

mean(x)
median(x)
table(x)
`
            },

            output: {
                hinglish: `
Mean   = 5.71
Median = 5

Frequency table shows that 4 occurs most frequently.
`,

                hindi: `
Mean   = 5.71
Median = 5

Frequency table में 4 सबसे ज्यादा बार आता है।
`,

                english: `
Mean   = 5.71
Median = 5

The frequency table shows that 4 occurs most frequently.
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Outliers ke against kaunsa measure generally more robust hota hai?",
                        hindi: "Outliers के against कौन-सा measure generally more robust होता है?",
                        english: "Which measure is generally more robust to outliers?"
                    },

                    options: {
                        hinglish: [
                            "Median",
                            "Mean",
                            "Variance",
                            "Standard deviation"
                        ],
                        hindi: [
                            "Median",
                            "Mean",
                            "Variance",
                            "Standard deviation"
                        ],
                        english: [
                            "Median",
                            "Mean",
                            "Variance",
                            "Standard deviation"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Median extreme observations se mean ki comparison mein generally kam affected hota hai.",
                        hindi: "Median extreme observations से mean की तुलना में generally कम affected होता है।",
                        english: "Median is generally less sensitive to extreme observations than the mean."
                    }
                }
            ]
        },


        {
            id: "m4_l3",

            title: {
                hinglish: "Variance aur Standard Deviation",
                hindi: "Variance और Standard Deviation",
                english: "Variance and Standard Deviation"
            },

            theory: {
                hinglish: `
                    <h2>Data mein Spread</h2>

                    <p>
                        Central tendency humein center batati hai, lekin
                        variability humein batati hai ki observations
                        center ke around kitne spread hain.
                    </p>

                    <h3>Variance</h3>

                    <p>
                        Variance squared deviations ka average conceptually
                        represent karta hai.
                    </p>

                    <h3>Standard Deviation</h3>

                    <p>
                        Standard deviation variance ka square root hai.
                    </p>

                    <pre><code>
variance <- var(x)

standard_deviation <- sd(x)
                    </code></pre>

                    <p>
                        Standard deviation original variable ke same units
                        mein hota hai, isliye interpretation relatively easy hoti hai.
                    </p>
                `,

                hindi: `
                    <h2>Data में Spread</h2>

                    <p>
                        Variance और standard deviation data की variability
                        को measure करते हैं।
                    </p>
                `,

                english: `
                    <h2>Measuring Spread</h2>

                    <p>
                        Variance and standard deviation quantify the
                        variability of observations around a central value.
                    </p>
                `
            },

            code: {
                hinglish: `
x <- c(10, 12, 13, 15, 20)

var(x)
sd(x)
`,

                hindi: `
x <- c(10, 12, 13, 15, 20)

var(x)
sd(x)
`,

                english: `
x <- c(10, 12, 13, 15, 20)

var(x)
sd(x)
`
            },

            output: {
                hinglish: `
Variance ≈ 15.70
SD       ≈ 3.96
`,

                hindi: `
Variance ≈ 15.70
SD       ≈ 3.96
`,

                english: `
Variance ≈ 15.70
SD       ≈ 3.96
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Standard deviation kis quantity ka square root hota hai?",
                        hindi: "Standard deviation किस quantity का square root होता है?",
                        english: "The standard deviation is the square root of what?"
                    },

                    options: {
                        hinglish: [
                            "Variance",
                            "Mean",
                            "Median",
                            "p-value"
                        ],
                        hindi: [
                            "Variance",
                            "Mean",
                            "Median",
                            "p-value"
                        ],
                        english: [
                            "Variance",
                            "Mean",
                            "Median",
                            "p-value"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "SD = square root of variance.",
                        hindi: "SD variance का square root होता है।",
                        english: "Standard deviation is the square root of variance."
                    }
                }
            ]
        },


        {
            id: "m4_l4",

            title: {
                hinglish: "Probability Basics",
                hindi: "Probability Basics",
                english: "Probability Basics"
            },

            theory: {
                hinglish: `
                    <h2>Probability</h2>

                    <p>
                        Probability kisi event ke occur hone ki uncertainty
                        ko quantify karti hai.
                    </p>

                    <p>
                        Probability ki value generally 0 se 1 ke beech hoti hai.
                    </p>

                    <ul>
                        <li>0 → Event impossible</li>
                        <li>1 → Event certain</li>
                        <li>0.5 → Equal probability in a simple symmetric case</li>
                    </ul>

                    <h3>Conditional Probability</h3>

                    <p>
                        P(A|B) ka meaning hai event A ki probability given
                        that B already occurred.
                    </p>

                    <pre><code>
P(A | B) = P(A and B) / P(B)
                    </code></pre>

                    <p>
                        Conditional probability Bayesian statistics aur
                        machine learning mein fundamental concept hai.
                    </p>
                `,

                hindi: `
                    <h2>Probability</h2>

                    <p>
                        Probability किसी event के occur होने की uncertainty
                        को quantify करती है।
                    </p>

                    <p>
                        Conditional probability का अर्थ है B के occur होने
                        के बाद A की probability।
                    </p>
                `,

                english: `
                    <h2>Probability</h2>

                    <p>
                        Probability quantifies uncertainty about the
                        occurrence of an event.
                    </p>

                    <p>
                        Conditional probability P(A|B) describes the
                        probability of A given B.
                    </p>
                `
            },

            code: {
                hinglish: `
# Probability using simulation

set.seed(42)

flips <- sample(
    c("Heads", "Tails"),
    size = 1000,
    replace = TRUE
)

mean(flips == "Heads")
`,

                hindi: `
set.seed(42)

flips <- sample(
    c("Heads", "Tails"),
    size = 1000,
    replace = TRUE
)

mean(flips == "Heads")
`,

                english: `
set.seed(42)

flips <- sample(
    c("Heads", "Tails"),
    size = 1000,
    replace = TRUE
)

mean(flips == "Heads")
`
            },

            output: {
                hinglish: `
Approximately 0.50
`,

                hindi: `
लगभग 0.50
`,

                english: `
Approximately 0.50
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Probability ki standard range kya hai?",
                        hindi: "Probability की standard range क्या है?",
                        english: "What is the standard range of probability?"
                    },

                    options: {
                        hinglish: [
                            "0 to 1",
                            "-1 to 1",
                            "1 to 100",
                            "Any real number"
                        ],
                        hindi: [
                            "0 से 1",
                            "-1 से 1",
                            "1 से 100",
                            "कोई भी real number"
                        ],
                        english: [
                            "0 to 1",
                            "-1 to 1",
                            "1 to 100",
                            "Any real number"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Probability 0 se 1 ke beech hoti hai.",
                        hindi: "Probability 0 से 1 के बीच होती है।",
                        english: "Probability ranges from 0 to 1."
                    }
                }
            ]
        },


        {
            id: "m4_l5",

            title: {
                hinglish: "Normal Distribution",
                hindi: "Normal Distribution",
                english: "Normal Distribution"
            },

            theory: {
                hinglish: `
                    <h2>Normal Distribution</h2>

                    <p>
                        Normal distribution ek continuous probability
                        distribution hai jiska shape symmetric bell curve
                        jaisa hota hai.
                    </p>

                    <h3>Important Properties</h3>

                    <ul>
                        <li>Symmetric around the mean</li>
                        <li>Mean = Median = Mode for an ideal normal distribution</li>
                        <li>Total area under curve = 1</li>
                        <li>Empirical rule approximately 68–95–99.7%</li>
                    </ul>

                    <p>
                        Standard normal distribution ka mean 0 aur standard
                        deviation 1 hota hai.
                    </p>

                    <pre><code>
dnorm(0)

pnorm(1.96)
                    </code></pre>
                `,

                hindi: `
                    <h2>Normal Distribution</h2>

                    <p>
                        Normal distribution एक symmetric bell-shaped
                        continuous probability distribution है।
                    </p>
                `,

                english: `
                    <h2>Normal Distribution</h2>

                    <p>
                        The normal distribution is a symmetric continuous
                        probability distribution with a bell-shaped density.
                    </p>

                    <ul>
                        <li>Symmetric around the mean</li>
                        <li>Mean, median and mode coincide in the ideal case</li>
                        <li>Total probability is 1</li>
                    </ul>
                `
            },

            code: {
                hinglish: `
x <- seq(-4, 4, length.out = 100)

y <- dnorm(x)

plot(
    x,
    y,
    type = "l",
    main = "Standard Normal Distribution",
    xlab = "Z",
    ylab = "Density"
)
`,

                hindi: `
x <- seq(-4, 4, length.out = 100)

y <- dnorm(x)

plot(
    x,
    y,
    type = "l",
    main = "Standard Normal Distribution",
    xlab = "Z",
    ylab = "Density"
)
`,

                english: `
x <- seq(-4, 4, length.out = 100)

y <- dnorm(x)

plot(
    x,
    y,
    type = "l",
    main = "Standard Normal Distribution",
    xlab = "Z",
    ylab = "Density"
)
`
            },

            output: {
                hinglish: `
A symmetric bell-shaped density curve.
`,

                hindi: `
एक symmetric bell-shaped density curve।
`,

                english: `
A symmetric bell-shaped density curve.
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Ideal normal distribution mein mean, median aur mode ka relation kya hota hai?",
                        hindi: "Ideal normal distribution में mean, median और mode का relation क्या होता है?",
                        english: "What is the relationship between mean, median and mode in an ideal normal distribution?"
                    },

                    options: {
                        hinglish: [
                            "Teeno equal hote hain",
                            "Mean always largest hota hai",
                            "Median zero hota hai",
                            "Mode undefined hota hai"
                        ],
                        hindi: [
                            "तीनों equal होते हैं",
                            "Mean always largest होता है",
                            "Median zero होता है",
                            "Mode undefined होता है"
                        ],
                        english: [
                            "All three are equal",
                            "Mean is always largest",
                            "Median is zero",
                            "Mode is undefined"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Ideal symmetric normal distribution mein mean = median = mode.",
                        hindi: "Ideal symmetric normal distribution में mean = median = mode।",
                        english: "For an ideal symmetric normal distribution, mean = median = mode."
                    }
                }
            ]
        },


        {
            id: "m4_l6",

            title: {
                hinglish: "Hypothesis Testing",
                hindi: "Hypothesis Testing",
                english: "Hypothesis Testing"
            },

            theory: {
                hinglish: `
                    <h2>Hypothesis Testing</h2>

                    <p>
                        Hypothesis testing ek formal statistical framework hai
                        jisme sample evidence ka use karke statistical claim
                        evaluate kiya jaata hai.
                    </p>

                    <h3>Null Hypothesis (H₀)</h3>

                    <p>
                        Usually no effect, no difference ya specified relationship
                        ko represent karti hai.
                    </p>

                    <h3>Alternative Hypothesis (H₁ / Hₐ)</h3>

                    <p>
                        H₀ ke against competing claim represent karti hai.
                    </p>

                    <h3>General Workflow</h3>

                    <ol>
                        <li>Research question define karo</li>
                        <li>H₀ aur H₁ define karo</li>
                        <li>Suitable test choose karo</li>
                        <li>Test statistic calculate karo</li>
                        <li>p-value obtain karo</li>
                        <li>Predefined significance level ke against evaluate karo</li>
                    </ol>

                    <div class="callout warning">
                        ⚠️ Statistical significance scientific importance ke
                        equal nahi hoti. Effect size aur confidence interval
                        bhi consider karna important hai.
                    </div>
                `,

                hindi: `
                    <h2>Hypothesis Testing</h2>

                    <p>
                        Hypothesis testing sample evidence की मदद से
                        statistical claims evaluate करने की method है।
                    </p>

                    <ul>
                        <li>H₀ — Null hypothesis</li>
                        <li>H₁ — Alternative hypothesis</li>
                    </ul>
                `,

                english: `
                    <h2>Hypothesis Testing</h2>

                    <p>
                        Hypothesis testing provides a formal framework for
                        evaluating statistical claims using sample evidence.
                    </p>

                    <ul>
                        <li>H₀ — null hypothesis</li>
                        <li>H₁ — alternative hypothesis</li>
                    </ul>
                `
            },

            code: {
                hinglish: `
control <- c(10, 11, 9, 10, 12)

treatment <- c(15, 17, 16, 18, 17)

t.test(
    treatment,
    control
)
`,

                hindi: `
control <- c(10, 11, 9, 10, 12)

treatment <- c(15, 17, 16, 18, 17)

t.test(
    treatment,
    control
)
`,

                english: `
control <- c(10, 11, 9, 10, 12)

treatment <- c(15, 17, 16, 18, 17)

t.test(
    treatment,
    control
)
`
            },

            output: {
                hinglish: `
A t-test result containing:
- test statistic
- degrees of freedom
- p-value
- confidence interval
- group means
`,

                hindi: `
t-test result में:
- test statistic
- degrees of freedom
- p-value
- confidence interval
- group means
`,

                english: `
The t-test output contains:
- test statistic
- degrees of freedom
- p-value
- confidence interval
- group means
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Null hypothesis ko generally kis symbol se represent kiya jata hai?",
                        hindi: "Null hypothesis को generally किस symbol से represent किया जाता है?",
                        english: "Which symbol generally represents the null hypothesis?"
                    },

                    options: {
                        hinglish: ["H₀", "H₁", "X̄", "σ"],
                        hindi: ["H₀", "H₁", "X̄", "σ"],
                        english: ["H₀", "H₁", "X̄", "σ"]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "H₀ null hypothesis ko represent karta hai.",
                        hindi: "H₀ null hypothesis को represent करता है।",
                        english: "H₀ represents the null hypothesis."
                    }
                }
            ]
        },


        {
            id: "m4_l7",

            title: {
                hinglish: "p-value ko Sahi Tarah Samajhna",
                hindi: "p-value को सही तरह समझना",
                english: "Understanding the p-value Correctly"
            },

            theory: {
                hinglish: `
                    <h2>p-value</h2>

                    <p>
                        p-value hypothesis testing ka frequently misunderstood
                        concept hai.
                    </p>

                    <p>
                        Simplified interpretation mein p-value yeh quantify
                        karti hai ki H₀ ko assume karne par observed result ya
                        usse more extreme result kitna compatible hai.
                    </p>

                    <h3>Common Convention</h3>

                    <ul>
                        <li>α = 0.05 often used as significance threshold.</li>
                        <li>p &lt; α → evidence against H₀.</li>
                        <li>p ≥ α → H₀ reject karne ke liye sufficient evidence nahi.</li>
                    </ul>

                    <div class="callout warning">
                        ⚠️ p-value probability nahi hai ki H₀ true hai.
                        "p = 0.03 means H₀ ke true hone ki 3% probability"
                        kehna incorrect interpretation hai.
                    </div>
                `,

                hindi: `
                    <h2>p-value</h2>

                    <p>
                        p-value H₀ को assume करने पर observed या उससे अधिक
                        extreme result की compatibility को quantify करती है।
                    </p>

                    <div class="callout warning">
                        ⚠️ p-value H₀ के true होने की probability नहीं है।
                    </div>
                `,

                english: `
                    <h2>p-value</h2>

                    <p>
                        The p-value measures how compatible the observed data,
                        or something more extreme, is with the null hypothesis.
                    </p>

                    <div class="callout warning">
                        ⚠️ A p-value is not the probability that the null
                        hypothesis is true.
                    </div>
                `
            },

            code: {
                hinglish: `
x <- c(10, 11, 12, 15, 14)

t.test(
    x,
    mu = 10
)
`,

                hindi: `
x <- c(10, 11, 12, 15, 14)

t.test(
    x,
    mu = 10
)
`,

                english: `
x <- c(10, 11, 12, 15, 14)

t.test(
    x,
    mu = 10
)
`
            },

            output: {
                hinglish: `
The output includes a p-value that can be
evaluated against a predefined significance level.
`,

                hindi: `
Output में p-value मिलेगी जिसे predefined
significance level के against evaluate किया जा सकता है।
`,

                english: `
The output includes a p-value that can be
evaluated against a predefined significance level.
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "p-value kya represent nahi karti?",
                        hindi: "p-value क्या represent नहीं करती?",
                        english: "What does a p-value NOT represent?"
                    },

                    options: {
                        hinglish: [
                            "Probability that H₀ is true",
                            "Compatibility of data with H₀ under the test model",
                            "Evidence measure used in hypothesis testing",
                            "A quantity derived from a test statistic"
                        ],
                        hindi: [
                            "Probability कि H₀ true है",
                            "H₀ के under data की compatibility",
                            "Hypothesis testing में evidence measure",
                            "Test statistic से derived quantity"
                        ],
                        english: [
                            "Probability that H₀ is true",
                            "Compatibility of data with H₀ under the test model",
                            "An evidence measure used in hypothesis testing",
                            "A quantity derived from a test statistic"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "p-value H₀ ke true hone ki probability nahi hoti.",
                        hindi: "p-value H₀ के true होने की probability नहीं होती।",
                        english: "A p-value is not the probability that H₀ is true."
                    }
                }
            ]
        },


        {
            id: "m4_l8",

            title: {
                hinglish: "Confidence Intervals",
                hindi: "Confidence Intervals",
                english: "Confidence Intervals"
            },

            theory: {
                hinglish: `
                    <h2>Confidence Interval</h2>

                    <p>
                        Confidence interval parameter ke plausible values ki
                        range provide karta hai under a specified statistical
                        procedure.
                    </p>

                    <p>
                        Commonly 95% confidence interval report kiya jaata hai.
                    </p>

                    <pre><code>
t.test(
    x,
    conf.level = 0.95
)
                    </code></pre>

                    <div class="callout tip">
                        💡 Research reporting mein sirf p-value dene ke bajay
                        effect estimate aur confidence interval dena zyada
                        informative ho sakta hai.
                    </div>
                `,

                hindi: `
                    <h2>Confidence Interval</h2>

                    <p>
                        Confidence interval parameter के plausible values की
                        range provide करता है।
                    </p>
                `,

                english: `
                    <h2>Confidence Intervals</h2>

                    <p>
                        A confidence interval provides a range produced by a
                        statistical procedure that is intended to capture the
                        population parameter at the stated confidence level
                        over repeated sampling.
                    </p>
                `
            },

            code: {
                hinglish: `
x <- c(12, 14, 15, 13, 16, 14, 15)

t.test(
    x,
    conf.level = 0.95
)
`,

                hindi: `
x <- c(12, 14, 15, 13, 16, 14, 15)

t.test(
    x,
    conf.level = 0.95
)
`,

                english: `
x <- c(12, 14, 15, 13, 16, 14, 15)

t.test(
    x,
    conf.level = 0.95
)
`
            },

            output: {
                hinglish: `
A 95% confidence interval for the population mean
is returned along with the estimated mean.
`,

                hindi: `
Population mean के लिए 95% confidence interval
और estimated mean return होता है।
`,

                english: `
A 95% confidence interval for the population mean
is returned along with the estimated mean.
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Research reporting mein confidence interval kya provide karta hai?",
                        hindi: "Research reporting में confidence interval क्या provide करता है?",
                        english: "What does a confidence interval provide?"
                    },

                    options: {
                        hinglish: [
                            "Parameter estimate ke around a range",
                            "Only sample size",
                            "Only p-value",
                            "A programming error"
                        ],
                        hindi: [
                            "Parameter estimate के around a range",
                            "Only sample size",
                            "Only p-value",
                            "A programming error"
                        ],
                        english: [
                            "A range around a parameter estimate",
                            "Only sample size",
                            "Only a p-value",
                            "A programming error"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Confidence interval parameter ke plausible values ki range communicate karta hai.",
                        hindi: "Confidence interval parameter के plausible values की range communicate करता है।",
                        english: "A confidence interval communicates a range of plausible parameter values under the procedure."
                    }
                }
            ]
        },


        {
            id: "m4_l9",

            title: {
                hinglish: "t-test",
                hindi: "t-test",
                english: "t-test"
            },

            theory: {
                hinglish: `
                    <h2>Student's t-test</h2>

                    <p>
                        t-test commonly means compare karne ke liye use hota hai
                        when assumptions and study design make it appropriate.
                    </p>

                    <h3>Common Forms</h3>

                    <ul>
                        <li>One-sample t-test</li>
                        <li>Two-sample t-test</li>
                        <li>Paired t-test</li>
                    </ul>

                    <pre><code>
group_a <- c(10, 12, 11, 13, 12)

group_b <- c(15, 16, 14, 17, 16)

t.test(
    group_a,
    group_b
)
                    </code></pre>

                    <p>
                        Test choose karne se pehle study design, independence,
                        outcome type aur relevant assumptions check karna chahiye.
                    </p>
                `,

                hindi: `
                    <h2>Student's t-test</h2>

                    <p>
                        t-test suitable conditions में means compare करने के लिए
                        use किया जाता है।
                    </p>
                `,

                english: `
                    <h2>Student's t-test</h2>

                    <p>
                        A t-test can be used to compare means when the
                        study design and assumptions make it appropriate.
                    </p>

                    <ul>
                        <li>One-sample t-test</li>
                        <li>Two-sample t-test</li>
                        <li>Paired t-test</li>
                    </ul>
                `
            },

            code: {
                hinglish: `
control <- c(10, 12, 11, 13, 12)

treatment <- c(15, 16, 14, 17, 16)

t.test(
    control,
    treatment
)
`,

                hindi: `
control <- c(10, 12, 11, 13, 12)

treatment <- c(15, 16, 14, 17, 16)

t.test(
    control,
    treatment
)
`,

                english: `
control <- c(10, 12, 11, 13, 12)

treatment <- c(15, 16, 14, 17, 16)

t.test(
    control,
    treatment
)
`
            },

            output: {
                hinglish: `
The output reports the t-statistic,
degrees of freedom, p-value and confidence interval.
`,

                hindi: `
Output में t-statistic, degrees of freedom,
p-value और confidence interval मिलते हैं।
`,

                english: `
The output reports the t-statistic,
degrees of freedom, p-value and confidence interval.
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Do independent groups ke means compare karne ke liye commonly kya use kiya ja sakta hai?",
                        hindi: "दो independent groups के means compare करने के लिए commonly क्या use किया जा सकता है?",
                        english: "What can commonly be used to compare means of two independent groups?"
                    },

                    options: {
                        hinglish: [
                            "Two-sample t-test",
                            "ANOVA only",
                            "Chi-square only",
                            "PCA"
                        ],
                        hindi: [
                            "Two-sample t-test",
                            "Only ANOVA",
                            "Only Chi-square",
                            "PCA"
                        ],
                        english: [
                            "Two-sample t-test",
                            "ANOVA only",
                            "Chi-square only",
                            "PCA"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Suitable assumptions ke under two-sample t-test do independent groups ke means compare kar sakta hai.",
                        hindi: "Suitable assumptions के under two-sample t-test दो independent groups के means compare कर सकता है।",
                        english: "Under suitable assumptions, a two-sample t-test can compare means of two independent groups."
                    }
                }
            ]
        },


        {
            id: "m4_l10",

            title: {
                hinglish: "Chi-Square Test",
                hindi: "Chi-Square Test",
                english: "Chi-Square Test"
            },

            theory: {
                hinglish: `
                    <h2>Chi-Square Test</h2>

                    <p>
                        Chi-square procedures categorical data ke counts/frequencies
                        ke analysis mein commonly use hote hain.
                    </p>

                    <h3>Applications</h3>

                    <ul>
                        <li>Test of independence</li>
                        <li>Goodness-of-fit</li>
                    </ul>

                    <pre><code>
table_data <- matrix(
    c(
        30, 20,
        15, 35
    ),
    nrow = 2,
    byrow = TRUE
)

chisq.test(table_data)
                    </code></pre>

                    <p>
                        Expected counts aur design ke according exact test
                        ya alternative methods kabhi-kabhi appropriate hote hain.
                    </p>
                `,

                hindi: `
                    <h2>Chi-Square Test</h2>

                    <p>
                        Chi-square test categorical data के counts/frequencies
                        के लिए commonly use होता है।
                    </p>
                `,

                english: `
                    <h2>Chi-Square Test</h2>

                    <p>
                        Chi-square tests are commonly used for categorical
                        count data, including tests of independence and
                        goodness-of-fit.
                    </p>
                `
            },

            code: {
                hinglish: `
data <- matrix(
    c(
        30, 20,
        15, 35
    ),
    nrow = 2,
    byrow = TRUE
)

chisq.test(data)
`,

                hindi: `
data <- matrix(
    c(
        30, 20,
        15, 35
    ),
    nrow = 2,
    byrow = TRUE
)

chisq.test(data)
`,

                english: `
data <- matrix(
    c(
        30, 20,
        15, 35
    ),
    nrow = 2,
    byrow = TRUE
)

chisq.test(data)
`
            },

            output: {
                hinglish: `
Pearson's Chi-squared test
with a test statistic and p-value.
`,

                hindi: `
Pearson's Chi-squared test
के साथ test statistic और p-value।
`,

                english: `
Pearson's Chi-squared test
with a test statistic and p-value.
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Chi-square test commonly kis type ke data ke liye useful hai?",
                        hindi: "Chi-square test commonly किस type के data के लिए useful है?",
                        english: "Chi-square tests are commonly useful for what type of data?"
                    },

                    options: {
                        hinglish: [
                            "Categorical count data",
                            "Only continuous measurements",
                            "Images only",
                            "DNA sequences only"
                        ],
                        hindi: [
                            "Categorical count data",
                            "Only continuous measurements",
                            "Only images",
                            "Only DNA sequences"
                        ],
                        english: [
                            "Categorical count data",
                            "Only continuous measurements",
                            "Images only",
                            "DNA sequences only"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Chi-square procedures categorical counts/frequencies ke analysis mein commonly use hote hain.",
                        hindi: "Chi-square procedures categorical counts/frequencies के analysis में commonly use होते हैं।",
                        english: "Chi-square procedures are commonly used for categorical counts or frequencies."
                    }
                }
            ]
        },


        {
            id: "m4_l11",

            title: {
                hinglish: "ANOVA",
                hindi: "ANOVA",
                english: "ANOVA"
            },

            theory: {
                hinglish: `
                    <h2>Analysis of Variance</h2>

                    <p>
                        ANOVA multiple groups ke means compare karne ke liye
                        commonly used framework hai.
                    </p>

                    <p>
                        One-way ANOVA mein ek categorical factor ke multiple
                        levels ho sakte hain.
                    </p>

                    <pre><code>
group <- factor(
    c(
        "Control",
        "Control",
        "Treatment1",
        "Treatment1",
        "Treatment2",
        "Treatment2"
    )
)

value <- c(
    10,
    11,
    15,
    16,
    20,
    19
)

model <- aov(
    value ~ group
)

summary(model)
                    </code></pre>

                    <p>
                        Significant omnibus ANOVA ka matlab yeh ho sakta hai
                        ki groups mein differences hain, lekin kaunse groups
                        differ karte hain ye determine karne ke liye appropriate
                        post-hoc analysis ki zarurat ho sakti hai.
                    </p>
                `,

                hindi: `
                    <h2>ANOVA</h2>

                    <p>
                        ANOVA multiple groups के means compare करने के लिए
                        commonly use होता है।
                    </p>
                `,

                english: `
                    <h2>ANOVA</h2>

                    <p>
                        ANOVA is commonly used to compare means across
                        multiple groups.
                    </p>

                    <p>
                        If the omnibus test is significant, appropriate
                        post-hoc comparisons can help identify which groups differ.
                    </p>
                `
            },

            code: {
                hinglish: `
group <- factor(
    c(
        "Control",
        "Control",
        "Treatment1",
        "Treatment1",
        "Treatment2",
        "Treatment2"
    )
)

value <- c(
    10,
    11,
    15,
    16,
    20,
    19
)

model <- aov(
    value ~ group
)

summary(model)
`,

                hindi: `
group <- factor(
    c(
        "Control",
        "Control",
        "Treatment1",
        "Treatment1",
        "Treatment2",
        "Treatment2"
    )
)

value <- c(
    10,
    11,
    15,
    16,
    20,
    19
)

model <- aov(
    value ~ group
)

summary(model)
`,

                english: `
group <- factor(
    c(
        "Control",
        "Control",
        "Treatment1",
        "Treatment1",
        "Treatment2",
        "Treatment2"
    )
)

value <- c(
    10,
    11,
    15,
    16,
    20,
    19
)

model <- aov(
    value ~ group
)

summary(model)
`
            },

            output: {
                hinglish: `
ANOVA table containing:

Df
Sum Sq
Mean Sq
F value
Pr(>F)
`,

                hindi: `
ANOVA table में:

Df
Sum Sq
Mean Sq
F value
Pr(>F)
`,

                english: `
An ANOVA table containing:

Df
Sum Sq
Mean Sq
F value
Pr(>F)
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "ANOVA ka common purpose kya hai?",
                        hindi: "ANOVA का common purpose क्या है?",
                        english: "What is a common purpose of ANOVA?"
                    },

                    options: {
                        hinglish: [
                            "Multiple groups ke means compare karna",
                            "Only two numbers add karna",
                            "DNA sequence align karna",
                            "Files compress karna"
                        ],
                        hindi: [
                            "Multiple groups के means compare करना",
                            "Only two numbers add करना",
                            "DNA sequence align करना",
                            "Files compress करना"
                        ],
                        english: [
                            "Comparing means across multiple groups",
                            "Adding two numbers",
                            "Aligning DNA sequences",
                            "Compressing files"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "ANOVA multiple groups ke means ke overall comparison ke liye commonly use hota hai.",
                        hindi: "ANOVA multiple groups के means के overall comparison के लिए commonly use होता है।",
                        english: "ANOVA is commonly used for an overall comparison of means across multiple groups."
                    }
                }
            ]
        },


        {
            id: "m4_l12",

            title: {
                hinglish: "Correlation",
                hindi: "Correlation",
                english: "Correlation"
            },

            theory: {
                hinglish: `
                    <h2>Correlation</h2>

                    <p>
                        Correlation do variables ke association ki strength
                        aur direction ko quantify kar sakta hai.
                    </p>

                    <h3>Pearson Correlation</h3>

                    <p>
                        Pearson correlation linear association ko measure karta hai.
                        Iski value -1 se +1 ke beech hoti hai.
                    </p>

                    <ul>
                        <li>+1 → Perfect positive linear association</li>
                        <li>0 → No linear association</li>
                        <li>-1 → Perfect negative linear association</li>
                    </ul>

                    <pre><code>
x <- c(1, 2, 3, 4, 5)

y <- c(2, 4, 5, 8, 10)

cor(x, y)

cor.test(x, y)
                    </code></pre>

                    <div class="callout warning">
                        ⚠️ Correlation automatically causation prove nahi karta.
                    </div>
                `,

                hindi: `
                    <h2>Correlation</h2>

                    <p>
                        Correlation दो variables के association की strength
                        और direction को quantify करता है।
                    </p>

                    <div class="callout warning">
                        ⚠️ Correlation causation prove नहीं करता।
                    </div>
                `,

                english: `
                    <h2>Correlation</h2>

                    <p>
                        Correlation quantifies the strength and direction
                        of association between variables.
                    </p>

                    <div class="callout warning">
                        ⚠️ Correlation does not by itself establish causation.
                    </div>
                `
            },

            code: {
                hinglish: `
x <- c(1, 2, 3, 4, 5)

y <- c(2, 4, 5, 8, 10)

cor(x, y)

cor.test(
    x,
    y
)
`,

                hindi: `
x <- c(1, 2, 3, 4, 5)

y <- c(2, 4, 5, 8, 10)

cor(x, y)

cor.test(
    x,
    y
)
`,

                english: `
x <- c(1, 2, 3, 4, 5)

y <- c(2, 4, 5, 8, 10)

cor(x, y)

cor.test(
    x,
    y
)
`
            },

            output: {
                hinglish: `
A correlation coefficient close to +1,
indicating a strong positive linear association.
`,

                hindi: `
Correlation coefficient +1 के करीब,
strong positive linear association को indicate करता है।
`,

                english: `
A correlation coefficient close to +1,
indicating a strong positive linear association.
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Pearson correlation coefficient ki range kya hoti hai?",
                        hindi: "Pearson correlation coefficient की range क्या होती है?",
                        english: "What is the range of the Pearson correlation coefficient?"
                    },

                    options: {
                        hinglish: [
                            "-1 to +1",
                            "0 to 100",
                            "-100 to 0",
                            "1 to infinity"
                        ],
                        hindi: [
                            "-1 से +1",
                            "0 से 100",
                            "-100 से 0",
                            "1 से infinity"
                        ],
                        english: [
                            "-1 to +1",
                            "0 to 100",
                            "-100 to 0",
                            "1 to infinity"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Pearson correlation coefficient -1 se +1 ke beech hota hai.",
                        hindi: "Pearson correlation coefficient -1 से +1 के बीच होता है।",
                        english: "The Pearson correlation coefficient ranges from -1 to +1."
                    }
                }
            ]
        },


        {
            id: "m4_l13",

            title: {
                hinglish: "Linear Regression Basics",
                hindi: "Linear Regression Basics",
                english: "Linear Regression Basics"
            },

            theory: {
                hinglish: `
                    <h2>Linear Regression</h2>

                    <p>
                        Linear regression continuous outcome aur predictor
                        ke relationship ko model karne ka fundamental method hai.
                    </p>

                    <p>
                        Simple linear regression ka conceptual form:
                    </p>

                    <pre><code>
Y = β₀ + β₁X + ε
                    </code></pre>

                    <ul>
                        <li>β₀ — Intercept</li>
                        <li>β₁ — Slope</li>
                        <li>ε — Error term</li>
                    </ul>

                    <pre><code>
model <- lm(
    activity ~ expression,
    data = data
)

summary(model)
                    </code></pre>

                    <p>
                        Regression output mein coefficients, uncertainty,
                        model fit statistics aur residual information
                        available hoti hai.
                    </p>
                `,

                hindi: `
                    <h2>Linear Regression</h2>

                    <p>
                        Linear regression continuous outcome और predictor
                        के relationship को model करता है।
                    </p>
                `,

                english: `
                    <h2>Linear Regression</h2>

                    <p>
                        Linear regression models the relationship between
                        a continuous outcome and one or more predictors.
                    </p>

                    <pre><code>
Y = β₀ + β₁X + ε
                    </code></pre>
                `
            },

            code: {
                hinglish: `
data <- data.frame(
    expression = c(5, 8, 10, 12, 15, 18),
    activity = c(4, 7, 9, 11, 14, 17)
)

model <- lm(
    activity ~ expression,
    data = data
)

summary(model)
`,

                hindi: `
data <- data.frame(
    expression = c(5, 8, 10, 12, 15, 18),
    activity = c(4, 7, 9, 11, 14, 17)
)

model <- lm(
    activity ~ expression,
    data = data
)

summary(model)
`,

                english: `
data <- data.frame(
    expression = c(5, 8, 10, 12, 15, 18),
    activity = c(4, 7, 9, 11, 14, 17)
)

model <- lm(
    activity ~ expression,
    data = data
)

summary(model)
`
            },

            output: {
                hinglish: `
Regression output includes:

Coefficients
Residual standard error
R-squared
Adjusted R-squared
F-statistic
Coefficient tests
`,

                hindi: `
Regression output में:

Coefficients
Residual standard error
R-squared
Adjusted R-squared
F-statistic
Coefficient tests
`,

                english: `
Regression output includes:

Coefficients
Residual standard error
R-squared
Adjusted R-squared
F-statistic
Coefficient tests
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Simple linear regression mein slope kis symbol se commonly represent hota hai?",
                        hindi: "Simple linear regression में slope किस symbol से commonly represent होता है?",
                        english: "Which symbol commonly represents the slope in simple linear regression?"
                    },

                    options: {
                        hinglish: ["β₁", "β₀", "ε", "σ²"],
                        hindi: ["β₁", "β₀", "ε", "σ²"],
                        english: ["β₁", "β₀", "ε", "σ²"]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "β₁ predictor ke slope/coefficient ko represent karta hai.",
                        hindi: "β₁ predictor के slope/coefficient को represent करता है।",
                        english: "β₁ represents the slope/coefficient of the predictor."
                    }
                }
            ]
        },


        {
            id: "m4_l14",

            title: {
                hinglish: "Multiple Testing & False Discoveries",
                hindi: "Multiple Testing और False Discoveries",
                english: "Multiple Testing and False Discoveries"
            },

            theory: {
                hinglish: `
                    <h2>Multiple Comparisons</h2>

                    <p>
                        Genomics aur high-throughput biology mein thousands
                        ya millions hypotheses simultaneously test ho sakti hain.
                    </p>

                    <p>
                        Agar har test ko independently α = 0.05 threshold se
                        judge kiya jaye, toh false positives accumulate ho sakte hain.
                    </p>

                    <h3>False Discovery Rate</h3>

                    <p>
                        Benjamini-Hochberg procedure p-values ko adjust karke
                        false discovery rate control karne mein commonly use hota hai.
                    </p>

                    <pre><code>
p_values <- c(
    0.001,
    0.01,
    0.03,
    0.20,
    0.50
)

p.adjust(
    p_values,
    method = "BH"
)
                    </code></pre>

                    <div class="callout tip">
                        💡 RNA-seq, proteomics aur other high-dimensional
                        experiments mein multiple-testing correction extremely important hai.
                    </div>
                `,

                hindi: `
                    <h2>Multiple Comparisons</h2>

                    <p>
                        High-throughput experiments में बहुत सारे hypotheses
                        एक साथ test किए जा सकते हैं, जिससे false discoveries
                        बढ़ सकती हैं।
                    </p>

                    <p>
                        Benjamini-Hochberg method false discovery rate control
                        करने के लिए commonly use होती है।
                    </p>
                `,

                english: `
                    <h2>Multiple Testing</h2>

                    <p>
                        High-throughput experiments may involve testing
                        thousands of hypotheses simultaneously, increasing
                        the expected number of false positives.
                    </p>

                    <p>
                        The Benjamini-Hochberg procedure is commonly used
                        to control the false discovery rate.
                    </p>
                `
            },

            code: {
                hinglish: `
p_values <- c(
    0.001,
    0.01,
    0.03,
    0.20,
    0.50
)

adjusted <- p.adjust(
    p_values,
    method = "BH"
)

adjusted
`,

                hindi: `
p_values <- c(
    0.001,
    0.01,
    0.03,
    0.20,
    0.50
)

adjusted <- p.adjust(
    p_values,
    method = "BH"
)

adjusted
`,

                english: `
p_values <- c(
    0.001,
    0.01,
    0.03,
    0.20,
    0.50
)

adjusted <- p.adjust(
    p_values,
    method = "BH"
)

adjusted
`
            },

            output: {
                hinglish: `
Adjusted p-values are returned
for false-discovery-rate control.
`,

                hindi: `
False-discovery-rate control के लिए
adjusted p-values return होती हैं।
`,

                english: `
Adjusted p-values are returned
for false-discovery-rate control.
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "High-throughput genomics mein multiple testing correction kyun important hai?",
                        hindi: "High-throughput genomics में multiple testing correction क्यों important है?",
                        english: "Why is multiple-testing correction important in high-throughput genomics?"
                    },

                    options: {
                        hinglish: [
                            "False discoveries control karne ke liye",
                            "CPU temperature kam karne ke liye",
                            "Images resize karne ke liye",
                            "Files rename karne ke liye"
                        ],
                        hindi: [
                            "False discoveries control करने के लिए",
                            "CPU temperature कम करने के लिए",
                            "Images resize करने के लिए",
                            "Files rename करने के लिए"
                        ],
                        english: [
                            "To control false discoveries",
                            "To reduce CPU temperature",
                            "To resize images",
                            "To rename files"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Multiple testing false positives ko increase kar sakti hai, isliye correction important hai.",
                        hindi: "Multiple testing false positives बढ़ा सकती है, इसलिए correction important है।",
                        english: "Multiple testing can increase false positives, making correction important."
                    }
                }
            ]
        },


        {
            id: "m4_l15",

            title: {
                hinglish: "Statistical Thinking for Research",
                hindi: "Research के लिए Statistical Thinking",
                english: "Statistical Thinking for Research"
            },

            theory: {
                hinglish: `
                    <h2>Statistical Thinking</h2>

                    <p>
                        PhD-level research mein statistical test yaad karna
                        enough nahi hai. Sabse important hai correct question,
                        correct design aur correct interpretation.
                    </p>

                    <h3>Research Workflow</h3>

                    <ol>
                        <li>Scientific question define karo.</li>
                        <li>Experimental unit identify karo.</li>
                        <li>Outcome aur predictors define karo.</li>
                        <li>Study design select karo.</li>
                        <li>Sample size aur power consider karo.</li>
                        <li>Data quality aur assumptions evaluate karo.</li>
                        <li>Appropriate statistical model/test choose karo.</li>
                        <li>Effect size aur uncertainty report karo.</li>
                        <li>Multiple testing where relevant address karo.</li>
                        <li>Biological relevance interpret karo.</li>
                    </ol>

                    <div class="callout tip">
                        💡 Statistical significance ek result ka sirf ek aspect hai.
                        Scientific conclusion ke liye effect size, uncertainty,
                        experimental design, reproducibility aur biological context
                        ko saath mein consider karna chahiye.
                    </div>

                    <h3>Final Principle</h3>

                    <p>
                        "Data se answer nikalna" aur "data se scientifically
                        justified answer nikalna" dono alag cheezein hain.
                    </p>
                `,

                hindi: `
                    <h2>Statistical Thinking</h2>

                    <p>
                        Research में सिर्फ statistical tests याद करना पर्याप्त नहीं है।
                        सही question, design, assumptions और interpretation ज्यादा important हैं।
                    </p>
                `,

                english: `
                    <h2>Statistical Thinking</h2>

                    <p>
                        Advanced research requires more than memorizing statistical
                        tests. Correct study design, assumptions, effect sizes,
                        uncertainty and scientific interpretation are essential.
                    </p>
                `
            },

            code: {
                hinglish: `
# Example research workflow

data <- data.frame(
    group = factor(
        c(
            "Control",
            "Control",
            "Treatment",
            "Treatment"
        )
    ),
    response = c(
        10,
        11,
        17,
        18
    )
)

model <- lm(
    response ~ group,
    data = data
)

summary(model)
`,

                hindi: `
data <- data.frame(
    group = factor(
        c(
            "Control",
            "Control",
            "Treatment",
            "Treatment"
        )
    ),
    response = c(
        10,
        11,
        17,
        18
    )
)

model <- lm(
    response ~ group,
    data = data
)

summary(model)
`,

                english: `
data <- data.frame(
    group = factor(
        c(
            "Control",
            "Control",
            "Treatment",
            "Treatment"
        )
    ),
    response = c(
        10,
        11,
        17,
        18
    )
)

model <- lm(
    response ~ group,
    data = data
)

summary(model)
`
            },

            output: {
                hinglish: `
A statistical model summary containing
coefficient estimates and uncertainty information.
`,

                hindi: `
Statistical model summary जिसमें coefficient
estimates और uncertainty information होगी।
`,

                english: `
A statistical model summary containing
coefficient estimates and uncertainty information.
`
            },

            quiz: [
                {
                    question: {
                        hinglish: "Research interpretation mein p-value ke alawa kya consider karna important hai?",
                        hindi: "Research interpretation में p-value के अलावा क्या consider करना important है?",
                        english: "Besides a p-value, what is important to consider in research interpretation?"
                    },

                    options: {
                        hinglish: [
                            "Effect size, uncertainty and scientific context",
                            "Only font size",
                            "Only file name",
                            "Only computer speed"
                        ],
                        hindi: [
                            "Effect size, uncertainty और scientific context",
                            "Only font size",
                            "Only file name",
                            "Only computer speed"
                        ],
                        english: [
                            "Effect size, uncertainty and scientific context",
                            "Only font size",
                            "Only file name",
                            "Only computer speed"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Strong research interpretation mein effect size, uncertainty, design aur biological context important hote hain.",
                        hindi: "Strong research interpretation में effect size, uncertainty, design और biological context important होते हैं।",
                        english: "Strong research interpretation considers effect size, uncertainty, design and scientific context."
                    }
                }
            ]
        }

    ]
};
