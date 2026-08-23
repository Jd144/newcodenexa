window.CodeNexaModules = window.CodeNexaModules || {};

window.CodeNexaModules.module5_ml = {
    id: 5,
    title: "Machine Learning & Biotech AI",
    description: "From machine learning fundamentals to regression, classification, model evaluation, cross-validation and research-oriented biotech/genomics applications.",

    lessons: [

        {
            id: "m5-l1",
            title: "What is Machine Learning?",
            concept: `
                <h2>Machine Learning</h2>

                <p>
                    Machine Learning computational methods ka field hai jahan
                    algorithms data se patterns learn karte hain aur un patterns
                    ka use prediction, classification ya decision-making ke liye karte hain.
                </p>

                <h3>Traditional Programming</h3>
                <pre>
Rules + Data ? Output
                </pre>

                <h3>Machine Learning</h3>
                <pre>
Data + Examples ? Learned Model ? Prediction
                </pre>

                <h3>Major Categories</h3>
                <ul>
                    <li>Supervised Learning</li>
                    <li>Unsupervised Learning</li>
                    <li>Reinforcement Learning</li>
                </ul>
            `,
            code: `
x <- c(1, 2, 3, 4, 5)
y <- c(2, 4, 6, 8, 10)

model <- lm(y ~ x)

predict(model, data.frame(x = 6))
`,
            output: `
A learned linear relationship is used
to generate a prediction for x = 6.
`,
            quiz: [
                {
                    question: "Machine Learning ka core idea kya hai?",
                    options: [
                        "Data se patterns learn karke predictions/decisions karna",
                        "Only manual calculations",
                        "Only database storage",
                        "Only website design"
                    ],
                    answer: 0,
                    explanation: "ML algorithms data se relationships/patterns learn karke new observations par apply karte hain."
                }
            ]
        },

        {
            id: "m5-l2",
            title: "Supervised vs Unsupervised Learning",
            concept: `
                <h2>Learning Paradigms</h2>

                <h3>Supervised Learning</h3>
                <p>
                    Training data mein target/outcome available hota hai.
                </p>

                <ul>
                    <li>Regression</li>
                    <li>Classification</li>
                </ul>

                <h3>Unsupervised Learning</h3>
                <p>
                    Target labels available nahi hote aur algorithm data structure
                    identify karne ki koshish karta hai.
                </p>

                <ul>
                    <li>Clustering</li>
                    <li>Dimensionality reduction</li>
                </ul>
            `,
            code: `
# Supervised example
x <- c(1, 2, 3, 4)
y <- c(10, 20, 30, 40)

model <- lm(y ~ x)

# Unsupervised example
data_matrix <- scale(USArrests)

clusters <- kmeans(
    data_matrix,
    centers = 3
)

clusters$cluster
`,
            output: `
Supervised learning uses known target values.

kmeans() assigns observations to
unsupervised clusters.
`,
            quiz: [
                {
                    question: "Supervised learning mein kya available hota hai?",
                    options: [
                        "Target/outcome labels",
                        "No data",
                        "Only images",
                        "Only metadata"
                    ],
                    answer: 0,
                    explanation: "Supervised learning training observations ke saath known target/outcome use karta hai."
                }
            ]
        },

        {
            id: "m5-l3",
            title: "Features, Targets & Observations",
            concept: `
                <h2>ML Dataset Anatomy</h2>

                <p>
                    Machine learning dataset ko generally observations,
                    features aur target mein conceptualize kiya ja sakta hai.
                </p>

                <ul>
                    <li><strong>Observation:</strong> ek sample/case</li>
                    <li><strong>Feature:</strong> input variable</li>
                    <li><strong>Target:</strong> predicted outcome</li>
                </ul>

                <div class="callout">
                    <strong>?? Biotech Example</strong>
                    <p>
                        Gene expression values features ho sakti hain,
                        jabki disease status target ho sakta hai.
                    </p>
                </div>
            `,
            code: `
df <- data.frame(
    gene1 = c(2.1, 4.2, 3.1, 5.4),
    gene2 = c(8.1, 7.2, 6.1, 9.4),
    disease = c(
        "Control",
        "Disease",
        "Control",
        "Disease"
    )
)

head(df)
`,
            output: `
  gene1 gene2 disease
1   2.1   8.1 Control
2   4.2   7.2 Disease
3   3.1   6.1 Control
4   5.4   9.4 Disease
`,
            quiz: [
                {
                    question: "ML mein feature kya hota hai?",
                    options: [
                        "Input/predictor variable",
                        "Always the final prediction",
                        "A package",
                        "A file extension"
                    ],
                    answer: 0,
                    explanation: "Features model ko prediction karne ke liye input information provide karte hain."
                }
            ]
        },

        {
            id: "m5-l4",
            title: "Training, Validation & Test Sets",
            concept: `
                <h2>Data Splitting</h2>

                <p>
                    Model ko evaluate karne ke liye same data par training aur testing
                    karna misleading ho sakta hai.
                </p>

                <h3>Common Split</h3>
                <ul>
                    <li>Training set — model fitting</li>
                    <li>Validation set — model selection/tuning</li>
                    <li>Test set — final generalization evaluation</li>
                </ul>

                <div class="callout">
                    <strong>?? Data Leakage</strong>
                    <p>
                        Test information ko training process mein accidentally use karna
                        evaluation ko artificially optimistic bana sakta hai.
                    </p>
                </div>
            `,
            code: `
set.seed(42)

n <- nrow(mtcars)

train_id <- sample(
    seq_len(n),
    size = floor(0.8 * n)
)

train <- mtcars[train_id, ]
test  <- mtcars[-train_id, ]

nrow(train)
nrow(test)
`,
            output: `
The dataset is divided into
training and test observations.
`,
            quiz: [
                {
                    question: "Test set ka primary purpose kya hai?",
                    options: [
                        "Final unseen-data generalization evaluate karna",
                        "Model ko train karna",
                        "Features delete karna",
                        "Package install karna"
                    ],
                    answer: 0,
                    explanation: "Test set ideally model development ke baad final unbiased-ish evaluation ke liye reserved hota hai."
                }
            ]
        },

        {
            id: "m5-l5",
            title: "Linear Regression for Prediction",
            concept: `
                <h2>Linear Regression</h2>

                <p>
                    Linear regression continuous target ko predictors ke basis par model karta hai.
                </p>

                <pre>
Y = ß0 + ß1X1 + ß2X2 + ... + e
                </pre>

                <h3>Applications</h3>
                <ul>
                    <li>Concentration prediction</li>
                    <li>Phenotype modeling</li>
                    <li>Continuous biomarker prediction</li>
                    <li>Experimental response prediction</li>
                </ul>
            `,
            code: `
model <- lm(
    mpg ~ wt + hp,
    data = mtcars
)

summary(model)

predict(
    model,
    newdata = data.frame(
        wt = 3,
        hp = 120
    )
)
`,
            output: `
The fitted model estimates mpg
using vehicle weight and horsepower.

predict() returns the estimated
response for new input values.
`,
            quiz: [
                {
                    question: "Linear regression ka common target type kya hai?",
                    options: [
                        "Continuous numerical outcome",
                        "Only text",
                        "Only images",
                        "Only file names"
                    ],
                    answer: 0,
                    explanation: "Linear regression commonly continuous numerical responses model karta hai."
                }
            ]
        },

        {
            id: "m5-l6",
            title: "Logistic Regression & Classification",
            concept: `
                <h2>Logistic Regression</h2>

                <p>
                    Logistic regression binary ya appropriately encoded categorical
                    outcome ke probability modeling ke liye commonly use hoti hai.
                </p>

                <h3>Example</h3>
                <p>
                    Disease vs Control.
                </p>

                <pre>
logit(p) = ß0 + ß1X1 + ß2X2
                </pre>

                <p>
                    Model probability estimate karta hai, jise classification
                    threshold ke through class prediction mein convert kiya ja sakta hai.
                </p>
            `,
            code: `
df <- data.frame(
    disease = c(0, 0, 0, 1, 1, 1),
    marker = c(1, 2, 3, 6, 7, 8)
)

model <- glm(
    disease ~ marker,
    data = df,
    family = binomial()
)

probability <- predict(
    model,
    type = "response"
)

probability
`,
            output: `
A probability between 0 and 1
is returned for each observation.
`,
            quiz: [
                {
                    question: "Logistic regression commonly kya model karti hai?",
                    options: [
                        "Outcome probability",
                        "Only continuous raw measurements",
                        "Images directly",
                        "File permissions"
                    ],
                    answer: 0,
                    explanation: "Logistic regression specified outcome categories ki probability model kar sakti hai."
                }
            ]
        },

        {
            id: "m5-l7",
            title: "Classification Metrics",
            concept: `
                <h2>Confusion Matrix</h2>

                <p>
                    Binary classification ko evaluate karne ke liye confusion matrix
                    predicted aur actual classes ko compare karti hai.
                </p>

                <ul>
                    <li>True Positive</li>
                    <li>True Negative</li>
                    <li>False Positive</li>
                    <li>False Negative</li>
                </ul>

                <h3>Metrics</h3>
                <ul>
                    <li>Accuracy</li>
                    <li>Precision</li>
                    <li>Recall/Sensitivity</li>
                    <li>Specificity</li>
                    <li>F1 Score</li>
                </ul>
            `,
            code: `
actual <- c(
    "Disease", "Disease", "Control",
    "Control", "Disease", "Control"
)

predicted <- c(
    "Disease", "Control", "Control",
    "Control", "Disease", "Disease"
)

table(
    Actual = actual,
    Predicted = predicted
)
`,
            output: `
          Predicted
Actual     Control Disease
Control         2       1
Disease         1       2
`,
            quiz: [
                {
                    question: "Recall kis cheez ko measure karta hai?",
                    options: [
                        "Actual positives mein se correctly identified positives",
                        "All observations only",
                        "Only true negatives",
                        "Dataset size"
                    ],
                    answer: 0,
                    explanation: "Recall = TP / (TP + FN), yani actual positive cases mein se kitne identify hue."
                }
            ]
        },

        {
            id: "m5-l8",
            title: "ROC Curve & AUC",
            concept: `
                <h2>ROC & AUC</h2>

                <p>
                    ROC curve different classification thresholds par
                    sensitivity aur false-positive rate ke relationship ko visualize karti hai.
                </p>

                <p>
                    AUC ROC curve ke under area ka summary measure hai.
                    Higher AUC generally better ranking discrimination indicate karta hai,
                    but interpretation context-dependent hai.
                </p>
            `,
            code: `
actual <- c(0, 0, 0, 1, 1, 1)
score <- c(0.1, 0.2, 0.4, 0.7, 0.8, 0.9)

# In a full project, ROC/AUC can be calculated
# using packages such as pROC.
`,
            output: `
ROC analysis evaluates classifier discrimination
across multiple probability thresholds.
`,
            quiz: [
                {
                    question: "ROC curve kis relationship ko show karti hai?",
                    options: [
                        "True-positive rate vs false-positive rate across thresholds",
                        "Mean vs median",
                        "Rows vs columns",
                        "CPU vs RAM"
                    ],
                    answer: 0,
                    explanation: "ROC curve threshold change hone par TPR aur FPR ke trade-off ko visualize karti hai."
                }
            ]
        },

        {
            id: "m5-l9",
            title: "Decision Trees",
            concept: `
                <h2>Decision Trees</h2>

                <p>
                    Decision tree recursive splitting ke through observations ko
                    increasingly homogeneous groups mein divide karta hai.
                </p>

                <h3>Advantages</h3>
                <ul>
                    <li>Interpretability</li>
                    <li>Nonlinear relationships capture kar sakta hai</li>
                    <li>Feature interactions capture kar sakta hai</li>
                </ul>

                <h3>Risk</h3>
                <p>
                    Deep trees training data ko overfit kar sakte hain.
                </p>
            `,
            code: `
# Example structure using rpart

library(rpart)

model <- rpart(
    mpg ~ wt + hp + cyl,
    data = mtcars,
    method = "anova"
)

print(model)
`,
            output: `
A decision tree model is fitted
using selected predictors.
`,
            quiz: [
                {
                    question: "Decision tree ka major risk kya hai?",
                    options: [
                        "Overfitting",
                        "It cannot use numerical data",
                        "It always requires neural networks",
                        "It cannot split observations"
                    ],
                    answer: 0,
                    explanation: "Uncontrolled tree depth training data ke noise ko learn kar sakti hai."
                }
            ]
        },

        {
            id: "m5-l10",
            title: "Random Forest",
            concept: `
                <h2>Random Forest</h2>

                <p>
                    Random Forest multiple decision trees ko combine karke
                    ensemble prediction banata hai.
                </p>

                <h3>Key Ideas</h3>
                <ul>
                    <li>Bootstrap samples</li>
                    <li>Random feature selection</li>
                    <li>Many decision trees</li>
                    <li>Aggregated predictions</li>
                </ul>

                <p>
                    Ensemble methods individual tree ki instability aur
                    overfitting tendency ko reduce kar sakte hain.
                </p>
            `,
            code: `
# Example using randomForest package

library(randomForest)

model <- randomForest(
    mpg ~ wt + hp + cyl,
    data = mtcars,
    ntree = 200
)

model
`,
            output: `
A random forest ensemble containing
multiple decision trees is fitted.
`,
            quiz: [
                {
                    question: "Random Forest kis principle par based hai?",
                    options: [
                        "Multiple decision trees ka ensemble",
                        "Only one linear equation",
                        "Only clustering",
                        "Only PCA"
                    ],
                    answer: 0,
                    explanation: "Random Forest multiple randomized decision trees ki predictions combine karta hai."
                }
            ]
        },

        {
            id: "m5-l11",
            title: "Overfitting & Underfitting",
            concept: `
                <h2>Generalization</h2>

                <h3>Overfitting</h3>
                <p>
                    Model training data ke patterns ke saath noise bhi learn kar leta hai,
                    jisse unseen data performance deteriorate ho sakti hai.
                </p>

                <h3>Underfitting</h3>
                <p>
                    Model underlying relationship ko sufficiently capture nahi kar pata.
                </p>

                <h3>Goal</h3>
                <p>
                    Aisa model develop karna jo unseen data par reliably generalize kare.
                </p>
            `,
            code: `
train_error <- c(
    0.05, 0.04, 0.02
)

test_error <- c(
    0.10, 0.08, 0.20
)

data.frame(
    model = 1:3,
    train_error,
    test_error
)
`,
            output: `
The example illustrates that
very low training error does not automatically
mean strong generalization.
`,
            quiz: [
                {
                    question: "Overfitting ka typical sign kya ho sakta hai?",
                    options: [
                        "Excellent training performance but substantially worse unseen-data performance",
                        "Poor training and test performance always equal",
                        "No model",
                        "No features"
                    ],
                    answer: 0,
                    explanation: "Overfit model training data par excellent ho sakta hai lekin unseen observations par poor perform kar sakta hai."
                }
            ]
        },

        {
            id: "m5-l12",
            title: "Cross-Validation",
            concept: `
                <h2>Cross-Validation</h2>

                <p>
                    Cross-validation training data ko multiple folds mein divide
                    karke model performance ko repeated resampling ke through estimate karti hai.
                </p>

                <h3>Common Method</h3>

                <p>
                    k-fold cross-validation mein data k folds mein divide hota hai.
                    Har iteration mein ek fold validation ke liye aur remaining folds
                    training ke liye use hote hain.
                </p>

                <div class="callout">
                    <strong>?? Benefit</strong>
                    <p>
                        Single train/validation split ke comparison mein model
                        performance ka more stable estimate mil sakta hai.
                    </p>
                </div>
            `,
            code: `
library(caret)

set.seed(42)

control <- trainControl(
    method = "cv",
    number = 5
)

model <- train(
    mpg ~ wt + hp,
    data = mtcars,
    method = "lm",
    trControl = control
)

model
`,
            output: `
A 5-fold cross-validation procedure
is used during model training.
`,
            quiz: [
                {
                    question: "5-fold cross-validation mein kitne folds use hote hain?",
                    options: [
                        "5",
                        "2",
                        "10",
                        "50"
                    ],
                    answer: 0,
                    explanation: "5-fold CV dataset ko 5 folds mein partition karke repeated training/validation cycles run karti hai."
                }
            ]
        },

        {
            id: "m5-l13",
            title: "Feature Scaling & Normalization",
            concept: `
                <h2>Feature Scaling</h2>

                <p>
                    Different predictors different numerical ranges mein ho sakte hain.
                    Scaling kuch ML algorithms ke liye important hoti hai.
                </p>

                <h3>Standardization</h3>

                <pre>
z = (x - mean(x)) / sd(x)
                </pre>

                <p>
                    Distance-based aur optimization-based methods mein scaling
                    particularly important ho sakti hai.
                </p>
            `,
            code: `
x <- c(10, 20, 30, 40, 50)

scaled_x <- scale(x)

scaled_x
`,
            output: `
The values are transformed
to approximately zero mean and unit variance.
`,
            quiz: [
                {
                    question: "Standardization ka common result kya hota hai?",
                    options: [
                        "Approximately zero mean and unit standard deviation",
                        "All values become exactly zero",
                        "All values become integers",
                        "Rows disappear"
                    ],
                    answer: 0,
                    explanation: "Standardization variable ko center aur scale karke approximately mean 0 aur SD 1 banati hai."
                }
            ]
        },

        {
            id: "m5-l14",
            title: "Dimensionality Reduction & PCA",
            concept: `
                <h2>Principal Component Analysis</h2>

                <p>
                    High-dimensional data mein correlated variables ko fewer
                    orthogonal components mein summarize karne ke liye PCA use ki ja sakti hai.
                </p>

                <h3>Applications</h3>
                <ul>
                    <li>Gene expression exploration</li>
                    <li>Sample visualization</li>
                    <li>Noise reduction</li>
                    <li>Feature compression</li>
                </ul>

                <div class="callout">
                    <strong>?? Genomics Connection</strong>
                    <p>
                        Hundreds ya thousands of molecular measurements ko
                        low-dimensional space mein visualize karna exploratory genomics
                        workflows mein common hai.
                    </p>
                </div>
            `,
            code: `
data <- scale(
    mtcars[, c("mpg", "disp", "hp", "wt")]
)

pca <- prcomp(data)

summary(pca)

pca$x[, 1:2]
`,
            output: `
PCA returns principal components
and the proportion of variance
associated with each component.
`,
            quiz: [
                {
                    question: "PCA ka major purpose kya ho sakta hai?",
                    options: [
                        "High-dimensional data ko fewer components mein summarize karna",
                        "Only delete missing values",
                        "Only create passwords",
                        "Only sort rows"
                    ],
                    answer: 0,
                    explanation: "PCA correlated variables ki variation ko fewer principal components mein summarize kar sakti hai."
                }
            ]
        },

        {
            id: "m5-l15",
            title: "Clustering",
            concept: `
                <h2>Unsupervised Clustering</h2>

                <p>
                    Clustering unlabeled observations ko similarity ke basis par
                    groups mein organize karne ki technique hai.
                </p>

                <h3>Common Methods</h3>
                <ul>
                    <li>k-means</li>
                    <li>Hierarchical clustering</li>
                    <li>Density-based methods</li>
                </ul>

                <p>
                    Cluster ko automatically meaningful biological category
                    samajhna dangerous ho sakta hai; external validation aur
                    domain knowledge important hain.
                </p>
            `,
            code: `
data <- scale(
    mtcars[, c("mpg", "disp", "hp", "wt")]
)

set.seed(42)

km <- kmeans(
    data,
    centers = 3
)

km$cluster
`,
            output: `
Each observation receives
a cluster assignment from 1 to 3.
`,
            quiz: [
                {
                    question: "Clustering mein training labels generally hote hain?",
                    options: [
                        "No, clustering is typically unsupervised",
                        "Always yes",
                        "Only two labels",
                        "Only text labels"
                    ],
                    answer: 0,
                    explanation: "Clustering generally unlabeled data ke structure ko discover karne ki koshish karta hai."
                }
            ]
        },

        {
            id: "m5-l16",
            title: "Hyperparameters & Model Tuning",
            concept: `
                <h2>Hyperparameters</h2>

                <p>
                    Hyperparameters model training se pehle specified settings hoti hain
                    jo model behavior ko control karti hain.
                </p>

                <h3>Examples</h3>
                <ul>
                    <li>Tree depth</li>
                    <li>Number of trees</li>
                    <li>Regularization strength</li>
                    <li>Number of neighbors</li>
                    <li>Learning rate</li>
                </ul>

                <p>
                    Hyperparameter tuning ko validation/cross-validation framework
                    ke andar perform karna chahiye.
                </p>
            `,
            code: `
settings <- data.frame(
    trees = c(100, 200, 500),
    depth = c(3, 5, 8)
)

settings
`,
            output: `
A candidate hyperparameter grid
is created for model tuning.
`,
            quiz: [
                {
                    question: "Hyperparameter kya hota hai?",
                    options: [
                        "Model training/configuration ko control karne wali setting",
                        "Always the target variable",
                        "Only a row",
                        "A file type"
                    ],
                    answer: 0,
                    explanation: "Hyperparameters model architecture ya training behavior ko control karne wali predefined settings hoti hain."
                }
            ]
        },

        {
            id: "m5-l17",
            title: "Feature Importance & Model Interpretation",
            concept: `
                <h2>Interpretable Machine Learning</h2>

                <p>
                    High predictive performance ke saath ye samajhna bhi important
                    ho sakta hai ki model predictions kin variables se influenced hain.
                </p>

                <h3>Methods</h3>
                <ul>
                    <li>Model coefficients</li>
                    <li>Permutation importance</li>
                    <li>Tree-based importance</li>
                    <li>Partial dependence</li>
                    <li>SHAP-style explanations</li>
                </ul>

                <div class="callout">
                    <strong>?? Important</strong>
                    <p>
                        Feature importance automatically causality prove nahi karti.
                        Predictive association aur biological mechanism ko separate rakhna zaroori hai.
                    </p>
                </div>
            `,
            code: `
model <- lm(
    mpg ~ wt + hp + cyl,
    data = mtcars
)

coef(model)
`,
            output: `
Regression coefficients provide
model-specific information about
predictor-response relationships.
`,
            quiz: [
                {
                    question: "Feature importance automatically kya prove nahi karti?",
                    options: [
                        "Causality",
                        "Predictive relevance",
                        "Model information",
                        "Variable contribution estimate"
                    ],
                    answer: 0,
                    explanation: "Predictive importance ko causal biological mechanism ke equivalent nahi samajhna chahiye."
                }
            ]
        },

        {
            id: "m5-l18",
            title: "Biotech AI: Gene Expression Classification",
            concept: `
                <h2>Gene Expression Classification</h2>

                <p>
                    Gene expression data ko supervised ML ke saath disease,
                    treatment response ya phenotype classification ke liye use kiya ja sakta hai.
                </p>

                <h3>Typical Workflow</h3>
                <ol>
                    <li>Expression matrix obtain karo</li>
                    <li>Quality control</li>
                    <li>Normalization/appropriate preprocessing</li>
                    <li>Feature selection</li>
                    <li>Train/test strategy define karo</li>
                    <li>Classifier train karo</li>
                    <li>Cross-validation</li>
                    <li>Independent evaluation</li>
                </ol>

                <div class="callout">
                    <strong>?? Research Warning</strong>
                    <p>
                        High-dimensional genomic datasets mein data leakage,
                        batch effects aur small-sample bias major concerns ho sakte hain.
                    </p>
                </div>
            `,
            code: `
# Simplified conceptual example

gene1 <- c(2, 3, 2, 8, 9, 10)
gene2 <- c(1, 2, 2, 7, 8, 9)

disease <- factor(
    c(
        "Control",
        "Control",
        "Control",
        "Disease",
        "Disease",
        "Disease"
    )
)

df <- data.frame(
    gene1,
    gene2,
    disease
)

model <- glm(
    disease ~ gene1 + gene2,
    data = df,
    family = binomial()
)

summary(model)
`,
            output: `
A logistic classification model
is fitted using gene-expression features.
`,
            quiz: [
                {
                    question: "Genomic ML mein data leakage kyun dangerous hai?",
                    options: [
                        "It can produce unrealistically optimistic performance estimates",
                        "It improves scientific validity automatically",
                        "It removes all noise",
                        "It guarantees causal discovery"
                    ],
                    answer: 0,
                    explanation: "Leakage model ko information de sakti hai jo genuinely unseen prediction setting mein available nahi hogi."
                }
            ]
        },

        {
            id: "m5-l19",
            title: "Biotech AI: Biomarker Prediction Project",
            concept: `
                <h2>Research Project: Biomarker Prediction</h2>

                <p>
                    Is project mein learner biological measurements ko use karke
                    continuous biomarker ya phenotype value predict karega.
                </p>

                <h3>Project Pipeline</h3>
                <pre>
Raw Data
   ?
Quality Control
   ?
Exploratory Analysis
   ?
Feature Engineering
   ?
Train/Test Split
   ?
Model Training
   ?
Cross-Validation
   ?
Prediction
   ?
RMSE / MAE / R²
   ?
Biological Interpretation
                </pre>
            `,
            code: `
set.seed(42)

df <- data.frame(
    biomarker = rnorm(100, 50, 8),
    geneA = rnorm(100),
    geneB = rnorm(100),
    age = rnorm(100, 40, 10)
)

model <- lm(
    biomarker ~ geneA + geneB + age,
    data = df
)

summary(model)
`,
            output: `
A regression model estimates
biomarker variation from selected features.
`,
            quiz: [
                {
                    question: "Continuous biomarker prediction ke liye kaunsa model appropriate ho sakta hai?",
                    options: [
                        "Regression",
                        "Only clustering",
                        "Only PCA",
                        "Only file sorting"
                    ],
                    answer: 0,
                    explanation: "Continuous outcome prediction ke liye regression models commonly appropriate starting point hote hain."
                }
            ]
        },

        {
            id: "m5-l20",
            title: "Final ML Research Pipeline",
            concept: `
                <h2>End-to-End Machine Learning Research Workflow</h2>

                <pre>
Research Question
       ?
Data Acquisition
       ?
Quality Control
       ?
Exploratory Analysis
       ?
Preprocessing
       ?
Feature Engineering
       ?
Train / Validation / Test Strategy
       ?
Model Selection
       ?
Cross-Validation
       ?
Hyperparameter Tuning
       ?
Final Evaluation
       ?
Interpretation
       ?
Independent Validation
       ?
Scientific Reporting
                </pre>

                <h3>Key Principles</h3>

                <ul>
                    <li>Never optimize blindly for one metric.</li>
                    <li>Prevent data leakage.</li>
                    <li>Keep test data isolated.</li>
                    <li>Report uncertainty where appropriate.</li>
                    <li>Compare against meaningful baselines.</li>
                    <li>Validate biological conclusions independently.</li>
                    <li>Reproduce the entire workflow through code.</li>
                </ul>

                <div class="callout">
                    <strong>?? CodeNexa Final Outcome</strong>
                    <p>
                        Learner ab R ke through statistical analysis se machine
                        learning workflow tak ja sakta hai — aur biological datasets
                        ko research-oriented predictive problems mein apply karne ki
                        foundation develop kar sakta hai.
                    </p>
                </div>
            `,
            code: `
library(tidyverse)

set.seed(42)

df <- tibble(
    feature1 = rnorm(120),
    feature2 = rnorm(120),
    feature3 = rnorm(120),
    outcome = rnorm(120)
)

train_id <- sample(
    seq_len(nrow(df)),
    size = floor(0.8 * nrow(df))
)

train <- df[train_id, ]
test <- df[-train_id, ]

model <- lm(
    outcome ~ feature1 + feature2 + feature3,
    data = train
)

pred <- predict(
    model,
    newdata = test
)

rmse <- sqrt(
    mean(
        (test$outcome - pred)^2
    )
)

rmse
`,
            output: `
The workflow:
1. creates a dataset,
2. splits training/test data,
3. trains a regression model,
4. predicts unseen observations,
5. calculates RMSE.
`,
            quiz: [
                {
                    question: "Final ML pipeline ka most important principle kya hai?",
                    options: [
                        "Reliable generalization to unseen data",
                        "Lowest training error at any cost",
                        "Maximum number of features",
                        "Maximum number of graphs"
                    ],
                    answer: 0,
                    explanation: "ML ka ultimate objective useful generalization hai, sirf training data ko fit karna nahi."
                }
            ]
        }
    ]
};
