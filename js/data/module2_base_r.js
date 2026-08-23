window.CodeNexaModules = window.CodeNexaModules || {};

window.CodeNexaModules[2] = {
    id: 2,
    title: "Deep Base R & Data Structures",
    description: "Base R ke core objects, vectors, matrices, lists, data frames, factors, subsetting, attributes aur S3/S4 systems.",

    lessons: [

        {
            id: "m2-l1",
            title: "The R Object Model",
            description: "R mein objects kaise represent hote hain aur typeof(), class(), mode() kya batate hain.",

            concept: `
                <h2>The R Object Model</h2>

                <p>
                    R mein data aur computational structures ko broadly
                    <strong>objects</strong> ke form mein represent kiya jata hai.
                    Har object ke properties aur behavior ko inspect kiya ja sakta hai.
                </p>

                <h3>Important Inspection Functions</h3>

                <ul>
                    <li><strong>typeof()</strong> — internal storage type</li>
                    <li><strong>class()</strong> — object ki class</li>
                    <li><strong>length()</strong> — object ki length</li>
                    <li><strong>str()</strong> — compact structure</li>
                    <li><strong>attributes()</strong> — attached attributes</li>
                </ul>

                <div class="callout">
                    <strong>💡 Deep Concept</strong>
                    <p>
                        typeof() aur class() same cheez nahi hain.
                        R ka object internally ek type store kar sakta hai,
                        lekin uske upar class-based behavior bhi defined ho sakta hai.
                    </p>
                </div>
            `,

            code: `
x <- c(10, 20, 30)

typeof(x)
class(x)
length(x)
str(x)
`,

            output: `
[1] "double"

[1] "numeric"

[1] 3

 num [1:3] 10 20 30
`,

            quiz: [
                {
                    question: "class(x) generally kya batata hai?",
                    options: [
                        "Object ki class",
                        "Computer ki class",
                        "File size",
                        "RAM size"
                    ],
                    answer: 0,
                    explanation: "class() object ki class information provide karta hai."
                }
            ]
        },

        {
            id: "m2-l2",
            title: "Atomic Vectors",
            description: "R ke most fundamental data structures mein se ek: atomic vectors.",

            concept: `
                <h2>Atomic Vectors</h2>

                <p>
                    Atomic vector same basic type ke elements ka one-dimensional
                    collection hota hai.
                </p>

                <h3>Common Atomic Types</h3>

                <ul>
                    <li>logical</li>
                    <li>integer</li>
                    <li>double</li>
                    <li>character</li>
                    <li>complex</li>
                    <li>raw</li>
                </ul>

                <h3>Creating Vectors</h3>

                <pre>
numeric_vector <- c(10, 20, 30)
character_vector <- c("A", "B", "C")
logical_vector <- c(TRUE, FALSE, TRUE)
integer_vector <- c(1L, 2L, 3L)
                </pre>

                <div class="callout">
                    <strong>🧠 Important</strong>
                    <p>
                        R vectors generally homogeneous hote hain.
                        Agar incompatible types combine kiye jaate hain,
                        R coercion kar sakta hai.
                    </p>
                </div>
            `,

            code: `
x <- c(1, 2, 3)
y <- c(1, "two", TRUE)

typeof(x)
typeof(y)
y
`,

            output: `
[1] "double"

[1] "character"

[1] "1" "two" "TRUE"
`,

            quiz: [
                {
                    question: "Atomic vector ki key property kya hai?",
                    options: [
                        "Elements generally same basic type ke hote hain",
                        "Sirf strings store karta hai",
                        "Sirf numbers store karta hai",
                        "Hamesha two-dimensional hota hai"
                    ],
                    answer: 0,
                    explanation: "Atomic vectors homogeneous basic type ke elements ko store karte hain."
                }
            ]
        },

        {
            id: "m2-l3",
            title: "Vectorized Operations & Recycling",
            description: "R ka vectorized computing model aur recycling rule.",

            concept: `
                <h2>Vectorized Computing</h2>

                <p>
                    R mein operations ko individual elements par manually loop karne
                    ke bajay poore vectors par apply kiya ja sakta hai.
                </p>

                <pre>
x <- c(1, 2, 3)
x * 2
                </pre>

                <p>
                    R har element ko 2 se multiply karega.
                </p>

                <h3>Recycling Rule</h3>

                <p>
                    Agar vectors ki lengths different hain, shorter vector ke
                    elements repeat kiye ja sakte hain.
                </p>

                <div class="callout">
                    <strong>⚠️ Warning</strong>
                    <p>
                        Recycling convenient hai, lekin incompatible lengths
                        accidentally incorrect calculations produce kar sakti hain.
                        Warnings ko ignore mat karo.
                    </p>
                </div>
            `,

            code: `
x <- c(10, 20, 30, 40)
y <- c(1, 2)

x + y

a <- c(1, 2, 3)
b <- c(10, 20)

a + b
`,

            output: `
[1] 11 22 31 42

[1] 11 22 13
Warning message:
longer object length is not a multiple of shorter object length
`,

            quiz: [
                {
                    question: "Vectorized operation ka major benefit kya hai?",
                    options: [
                        "Repeated element-wise operations ko concise banata hai",
                        "Internet speed badhata hai",
                        "Files automatically delete karta hai",
                        "R install karta hai"
                    ],
                    answer: 0,
                    explanation: "Vectorization R mein data operations ko concise aur efficient banane mein help karti hai."
                }
            ]
        },

        {
            id: "m2-l4",
            title: "Matrices & Arrays",
            description: "Two-dimensional matrices aur higher-dimensional arrays.",

            concept: `
                <h2>Matrices & Arrays</h2>

                <p>
                    Matrix ek two-dimensional atomic vector hai jisme rows aur columns
                    hote hain.
                </p>

                <h3>Matrix Creation</h3>

                <pre>
matrix(
    1:6,
    nrow = 2,
    ncol = 3
)
                </pre>

                <h3>Matrix Properties</h3>

                <ul>
                    <li>dim()</li>
                    <li>nrow()</li>
                    <li>ncol()</li>
                    <li>rownames()</li>
                    <li>colnames()</li>
                </ul>

                <p>
                    Arrays matrices ka generalized form hain aur two se zyada
                    dimensions represent kar sakte hain.
                </p>
            `,

            code: `
m <- matrix(1:6, nrow = 2, byrow = TRUE)

m
dim(m)
m[1, 2]
`,

            output: `
     [,1] [,2] [,3]
[1,]    1    2    3
[2,]    4    5    6

[1] 2 3

[1] 2
`,

            quiz: [
                {
                    question: "Matrix ki dimensions kya hoti hain?",
                    options: [
                        "Rows aur columns",
                        "Only length",
                        "Only names",
                        "Only classes"
                    ],
                    answer: 0,
                    explanation: "Matrix two-dimensional structure hai: rows × columns."
                }
            ]
        },

        {
            id: "m2-l5",
            title: "Lists: Heterogeneous Data",
            description: "Lists ka use different types aur structures ko ek object mein store karne ke liye.",

            concept: `
                <h2>Lists</h2>

                <p>
                    Atomic vectors ke opposite, R lists heterogeneous objects ko
                    ek single container mein store kar sakti hain.
                </p>

                <pre>
person <- list(
    name = "Aman",
    age = 24,
    scores = c(80, 91, 88)
)
                </pre>

                <p>
                    Is list mein character, numeric aur vector sab ek saath hain.
                </p>

                <h3>Access</h3>

                <ul>
                    <li><strong>$</strong> — named component</li>
                    <li><strong>[[]]</strong> — single component</li>
                    <li><strong>[]</strong> — sub-list</li>
                </ul>

                <div class="callout">
                    <strong>🧠 Important</strong>
                    <p>
                        [] aur [[]] ka difference R programming ka extremely important concept hai.
                    </p>
                </div>
            `,

            code: `
person <- list(
    name = "Aman",
    age = 24,
    scores = c(80, 91, 88)
)

person$name
person[[2]]
person["scores"]
`,

            output: `
[1] "Aman"

[1] 24

$scores
[1] 80 91 88
`,

            quiz: [
                {
                    question: "List ki key property kya hai?",
                    options: [
                        "Different types ke objects contain kar sakti hai",
                        "Sirf numbers contain karti hai",
                        "Sirf characters contain karti hai",
                        "Hamesha matrix hoti hai"
                    ],
                    answer: 0,
                    explanation: "Lists heterogeneous objects ko store kar sakti hain."
                }
            ]
        },

        {
            id: "m2-l6",
            title: "Data Frames",
            description: "Tabular data ka core Base R structure.",

            concept: `
                <h2>Data Frames</h2>

                <p>
                    Data frame tabular data represent karne ke liye use hota hai.
                    Columns different data types rakh sakte hain, lekin har column
                    khud ek vector jaisa structure hota hai.
                </p>

                <pre>
students <- data.frame(
    name = c("A", "B", "C"),
    age = c(20, 21, 22),
    score = c(85, 91, 78)
)
                </pre>

                <h3>Important Functions</h3>

                <ul>
                    <li>head()</li>
                    <li>tail()</li>
                    <li>str()</li>
                    <li>summary()</li>
                    <li>names()</li>
                    <li>dim()</li>
                </ul>
            `,

            code: `
students <- data.frame(
    name = c("A", "B", "C"),
    age = c(20, 21, 22),
    score = c(85, 91, 78)
)

str(students)
students$score
students[students$score > 80, ]
`,

            output: `
'data.frame': 3 obs. of 3 variables:
 $ name : chr
 $ age  : num
 $ score: num

[1] 85 91 78

  name age score
1    A  20    85
2    B  21    91
`,

            quiz: [
                {
                    question: "Data frame kis type ke data ke liye especially useful hai?",
                    options: [
                        "Tabular data",
                        "Only images",
                        "Only audio",
                        "Operating system files"
                    ],
                    answer: 0,
                    explanation: "Data frames rows aur columns wali tabular datasets represent karne ke liye useful hain."
                }
            ]
        },

        {
            id: "m2-l7",
            title: "Factors & Categorical Data",
            description: "Categorical variables, levels aur factor representation.",

            concept: `
                <h2>Factors</h2>

                <p>
                    Factors categorical data represent karne ke liye designed
                    R structure hain.
                </p>

                <pre>
gender <- factor(
    c("Male", "Female", "Female", "Male")
)
                </pre>

                <h3>Levels</h3>

                <p>
                    Factor ke possible categories ko <strong>levels</strong> kaha jata hai.
                </p>

                <pre>
levels(gender)
                </pre>

                <div class="callout">
                    <strong>💡 Statistical Importance</strong>
                    <p>
                        Categorical variables statistical models mein special treatment
                        require karte hain. Factors un categories ko explicitly represent karne mein help karte hain.
                    </p>
                </div>
            `,

            code: `
group <- factor(
    c("Control", "Treatment", "Control", "Treatment")
)

group
levels(group)
nlevels(group)
`,

            output: `
[1] Control   Treatment Control   Treatment
Levels: Control Treatment

[1] "Control"   "Treatment"

[1] 2
`,

            quiz: [
                {
                    question: "Factor mainly kis type ke data ke liye useful hai?",
                    options: [
                        "Categorical data",
                        "Raw images",
                        "Audio files",
                        "Operating system commands"
                    ],
                    answer: 0,
                    explanation: "Factors categorical variables aur unke levels represent karte hain."
                }
            ]
        },

        {
            id: "m2-l8",
            title: "Missing Values: NA, NaN & NULL",
            description: "Missing aur undefined values ko correctly handle karna.",

            concept: `
                <h2>Missing Values</h2>

                <h3>NA</h3>
                <p>
                    NA generally missing/unknown value represent karta hai.
                </p>

                <h3>NaN</h3>
                <p>
                    NaN ka meaning Not a Number hai. Ye undefined numeric result
                    ke context mein appear kar sakta hai.
                </p>

                <h3>NULL</h3>
                <p>
                    NULL absence of an object/value ko represent kar sakta hai
                    aur data structures mein special role play karta hai.
                </p>

                <div class="callout">
                    <strong>⚠️ Important</strong>
                    <p>
                        is.na(), is.nan() aur is.null() different questions answer karte hain.
                    </p>
                </div>
            `,

            code: `
x <- c(10, NA, 30)

is.na(x)
mean(x)
mean(x, na.rm = TRUE)

0 / 0
is.nan(0 / 0)
`,

            output: `
[1] FALSE TRUE FALSE

[1] NA

[1] 20

[1] NaN

[1] TRUE
`,

            quiz: [
                {
                    question: "NA commonly kya represent karta hai?",
                    options: [
                        "Missing/unknown value",
                        "Always zero",
                        "Always false",
                        "File path"
                    ],
                    answer: 0,
                    explanation: "NA missing ya unknown value ko represent karta hai."
                }
            ]
        },

        {
            id: "m2-l9",
            title: "Subsetting: [, [[ and $",
            description: "R objects ke andar se precise data extract karna.",

            concept: `
                <h2>Subsetting in R</h2>

                <p>
                    R mein subsetting extremely powerful hai.
                    Common operators:
                </p>

                <ul>
                    <li><strong>[]</strong> — subset</li>
                    <li><strong>[[]]</strong> — single element/component extract</li>
                    <li><strong>$</strong> — named component access</li>
                </ul>

                <h3>Vector</h3>

                <pre>
x <- c(10, 20, 30)
x[2]
                </pre>

                <h3>Data Frame</h3>

                <pre>
df$score
df[1, ]
df[, "score"]
                </pre>

                <div class="callout">
                    <strong>🧠 Master This</strong>
                    <p>
                        R programming mein [, [[ aur $ ko correctly understand karna
                        advanced data manipulation ke liye foundational skill hai.
                    </p>
                </div>
            `,

            code: `
x <- c(10, 20, 30)

x[2]
x[c(1, 3)]

person <- list(
    name = "Aman",
    age = 24
)

person$name
person[["age"]]
person["age"]
`,

            output: `
[1] 20

[1] 10 30

[1] "Aman"

[1] 24

$age
[1] 24
`,

            quiz: [
                {
                    question: "person[['age']] aur person['age'] mein important difference kya hai?",
                    options: [
                        "Pehla component extract karta hai, doosra sub-list deta hai",
                        "Dono hamesha identical hote hain",
                        "Dono file delete karte hain",
                        "Dono package install karte hain"
                    ],
                    answer: 0,
                    explanation: "[[]] component ko extract karta hai, jabki [] subset/sub-list preserve kar sakta hai."
                }
            ]
        },

        {
            id: "m2-l10",
            title: "Attributes, Names & Dimensions",
            description: "Objects ke metadata aur structure ko attributes ke through samjho.",

            concept: `
                <h2>Attributes</h2>

                <p>
                    R objects ke saath additional metadata attach kiya ja sakta hai.
                    Is metadata ko attributes ke through represent kiya jata hai.
                </p>

                <h3>Examples</h3>

                <ul>
                    <li>names</li>
                    <li>dim</li>
                    <li>dimnames</li>
                    <li>class</li>
                </ul>

                <p>
                    Matrix ka dim attribute uski rows aur columns define karta hai.
                    Named vector ke names attribute mein labels store hote hain.
                </p>
            `,

            code: `
x <- c(90, 80, 70)

names(x) <- c("A", "B", "C")

x
attributes(x)

m <- matrix(1:6, nrow = 2)

attributes(m)
`,

            output: `
 A  B  C
90 80 70

$names
[1] "A" "B" "C"

$dim
[1] 2 3
`,

            quiz: [
                {
                    question: "names(x) kya provide kar sakta hai?",
                    options: [
                        "Vector elements ke labels",
                        "Operating system",
                        "RStudio version",
                        "Internet connection"
                    ],
                    answer: 0,
                    explanation: "names attribute vector elements ko labels provide karta hai."
                }
            ]
        },

        {
            id: "m2-l11",
            title: "S3 Object System",
            description: "R ka flexible informal object-oriented system.",

            concept: `
                <h2>S3 Classes</h2>

                <p>
                    S3 R ka lightweight aur flexible object-oriented system hai.
                    Ismein class generally object ke class attribute ke through define hoti hai.
                </p>

                <h3>Creating an S3 Object</h3>

                <pre>
person <- list(
    name = "Aman",
    age = 24
)

class(person) <- "Person"
                </pre>

                <h3>Generic Functions</h3>

                <p>
                    S3 systems mein generic functions different classes ke according
                    different methods dispatch kar sakte hain.
                </p>

                <pre>
print.Person <- function(x) {
    cat("Name:", x$name, "\\n")
    cat("Age:", x$age, "\\n")
}
                </pre>

                <div class="callout">
                    <strong>🧠 Advanced Idea</strong>
                    <p>
                        Method dispatch ka matlab hai function ko object ki class
                        ke according appropriate implementation choose karne dena.
                    </p>
                </div>
            `,

            code: `
person <- list(
    name = "Aman",
    age = 24
)

class(person) <- "Person"

print.Person <- function(x) {
    cat("Name:", x$name, "\\n")
    cat("Age:", x$age, "\\n")
}

print(person)
`,

            output: `
Name: Aman
Age: 24
`,

            quiz: [
                {
                    question: "S3 class commonly kaise assign ki ja sakti hai?",
                    options: [
                        "class(x) <- 'ClassName'",
                        "install.class(x)",
                        "makeClass(x)",
                        "newClassOnly(x)"
                    ],
                    answer: 0,
                    explanation: "S3 objects ke class attribute ko class(x) <- 'ClassName' ke through set kiya ja sakta hai."
                }
            ]
        },

        {
            id: "m2-l12",
            title: "S4 Classes",
            description: "Formal class definitions, slots aur validity checking.",

            concept: `
                <h2>S4 Object System</h2>

                <p>
                    S4 R ka more formal object-oriented system hai.
                    Ismein class definition explicit hoti hai.
                </p>

                <h3>Key Concepts</h3>

                <ul>
                    <li>Class definitions</li>
                    <li>Slots</li>
                    <li>Formal validity</li>
                    <li>Methods</li>
                </ul>

                <pre>
setClass(
    "Person",
    slots = list(
        name = "character",
        age = "numeric"
    )
)
                </pre>

                <p>
                    S4 objects ke slots ko <strong>@</strong> operator ke through access kiya jata hai.
                </p>

                <div class="callout">
                    <strong>🎓 Research Connection</strong>
                    <p>
                        Formal object systems large scientific software,
                        Bioconductor aur complex research workflows mein especially useful ho sakte hain.
                    </p>
                </div>
            `,

            code: `
setClass(
    "Person",
    slots = list(
        name = "character",
        age = "numeric"
    )
)

p <- new(
    "Person",
    name = "Aman",
    age = 24
)

p@name
p@age
`,

            output: `
[1] "Aman"

[1] 24
`,

            quiz: [
                {
                    question: "S4 object ke slot ko access karne ke liye commonly kya use hota hai?",
                    options: [
                        "@",
                        "#",
                        "%",
                        "&"
                    ],
                    answer: 0,
                    explanation: "S4 slots ko commonly @ operator se access kiya jata hai."
                }
            ]
        },

        {
            id: "m2-l13",
            title: "Environments & Scoping",
            description: "R lexical scoping, environments aur variable lookup ko samjho.",

            concept: `
                <h2>Environments</h2>

                <p>
                    Environment names ko values se associate karta hai.
                    R ke scoping model ko understand karne ke liye environments fundamental hain.
                </p>

                <h3>Function Scoping</h3>

                <p>
                    Jab function kisi variable ko use karta hai, R variable ko
                    current environment se search karna start karta hai aur
                    enclosing environments ke through lookup continue kar sakta hai.
                </p>

                <h3>Why Important?</h3>

                <ul>
                    <li>Functions</li>
                    <li>Closures</li>
                    <li>Packages</li>
                    <li>Namespaces</li>
                    <li>Advanced programming</li>
                </ul>

                <div class="callout">
                    <strong>🧠 Deep R</strong>
                    <p>
                        R mein function ke behavior ko deeply understand karne ke liye
                        lexical scoping aur environments ko samajhna essential hai.
                    </p>
                </div>
            `,

            code: `
x <- 100

f <- function() {
    x <- 10
    x + 5
}

f()
x
`,

            output: `
[1] 15

[1] 100
`,

            quiz: [
                {
                    question: "Function ke andar x <- 10 karne se global x automatically change hota hai?",
                    options: [
                        "Normally nahi",
                        "Hamesha hota hai",
                        "Only Windows par",
                        "Only Linux par"
                    ],
                    answer: 0,
                    explanation: "Local assignment function ke local environment mein object create/update kar sakta hai."
                }
            ]
        },

        {
            id: "m2-l14",
            title: "Base R Apply Family",
            description: "apply(), lapply(), sapply(), vapply() aur tapply() ka conceptual framework.",

            concept: `
                <h2>Apply Family</h2>

                <p>
                    R ki apply family repetitive operations ko concise form mein
                    express karne ke liye powerful tools provide karti hai.
                </p>

                <h3>Major Functions</h3>

                <ul>
                    <li><strong>apply()</strong> — arrays/matrices par margins ke along</li>
                    <li><strong>lapply()</strong> — list-like output</li>
                    <li><strong>sapply()</strong> — simplified output when possible</li>
                    <li><strong>vapply()</strong> — expected return type explicitly specify karta hai</li>
                    <li><strong>tapply()</strong> — groups ke according function apply karta hai</li>
                </ul>

                <div class="callout">
                    <strong>💡 Best Practice</strong>
                    <p>
                        vapply() explicit output type enforce karne ke karan
                        predictable programming workflows mein useful ho sakta hai.
                    </p>
                </div>
            `,

            code: `
x <- list(
    a = 1:3,
    b = 4:6,
    c = 7:9
)

lapply(x, mean)
sapply(x, mean)

values <- c(10, 20, 30, 40)
groups <- c("A", "A", "B", "B")

tapply(values, groups, mean)
`,

            output: `
$a
[1] 2

$b
[1] 5

$c
[1] 8

a b c
2 5 8

 A  B
15 35
`,

            quiz: [
                {
                    question: "lapply() generally kya return karta hai?",
                    options: [
                        "List",
                        "Always matrix",
                        "Always character",
                        "Operating system"
                    ],
                    answer: 0,
                    explanation: "lapply() generally list return karta hai."
                }
            ]
        },

        {
            id: "m2-l15",
            title: "Base R Data Manipulation Challenge",
            description: "Vectors, data frames, factors aur subsetting ko ek practical workflow mein combine karo.",

            concept: `
                <h2>Integrated Base R Workflow</h2>

                <p>
                    Ab hum multiple Base R concepts ko combine karenge.
                    Ye workflow future Tidyverse aur Statistics modules ke liye foundation banega.
                </p>

                <h3>Example Dataset</h3>

                <pre>
students <- data.frame(
    name = c("A", "B", "C", "D"),
    group = factor(c("Control", "Treatment", "Control", "Treatment")),
    score = c(72, 91, 84, 88)
)
                </pre>

                <h3>Typical Questions</h3>

                <ul>
                    <li>Average score kya hai?</li>
                    <li>Treatment group ka average kya hai?</li>
                    <li>80 se greater scores kaunse hain?</li>
                    <li>Highest score kis student ka hai?</li>
                </ul>

                <div class="callout">
                    <strong>🎯 Goal</strong>
                    <p>
                        Base R mein data ko inspect, subset aur summarize karna
                        confidently aana chahiye before moving to advanced data wrangling.
                    </p>
                </div>
            `,

            code: `
students <- data.frame(
    name = c("A", "B", "C", "D"),
    group = factor(c("Control", "Treatment", "Control", "Treatment")),
    score = c(72, 91, 84, 88)
)

mean(students$score)

students[students$score > 80, ]

tapply(
    students$score,
    students$group,
    mean
)

students[which.max(students$score), ]
`,

            output: `
[1] 83.75

  name     group score
2    B Treatment    91
3    C   Control    84
4    D Treatment    88

Control Treatment
   78       89.5

  name     group score
2    B Treatment    91
`,

            quiz: [
                {
                    question: "which.max(students$score) kya identify karta hai?",
                    options: [
                        "Maximum value ka index",
                        "Minimum value",
                        "Mean value",
                        "Factor levels"
                    ],
                    answer: 0,
                    explanation: "which.max() maximum value ka first matching index return karta hai."
                }
            ]
        }
    ]
};
