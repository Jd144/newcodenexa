window.CodeNexaModules = window.CodeNexaModules || {};

window.CodeNexaModules[0] = {
    id: 0,
    title: "Terminal & Operating Systems",
    description: "Absolute beginner se command-line aur operating-system fundamentals tak.",

    lessons: [
        {
            id: "m0-l1",
            title: "What is an Operating System?",
            description: "Operating System kya hota hai aur computer ke andar actually kya karta hai.",

            concept: `
                <h2>Operating System (OS)</h2>

                <p>
                    Operating System ek fundamental software layer hai jo user,
                    applications aur computer hardware ke beech communication manage karta hai.
                </p>

                <h3>Simple Analogy</h3>

                <p>
                    Socho computer ek restaurant hai. Hardware kitchen hai,
                    applications customers hain, aur Operating System manager hai
                    jo decide karta hai ki kaunsa resource kisko milega.
                </p>

                <h3>Major Responsibilities</h3>

                <ul>
                    <li>Process management</li>
                    <li>Memory management</li>
                    <li>File and storage management</li>
                    <li>Device management</li>
                    <li>User and permission management</li>
                    <li>Security and resource allocation</li>
                </ul>

                <div class="callout">
                    <strong>💡 Key Idea</strong>
                    <p>
                        R, Python, browsers aur other applications directly hardware
                        ko normally control nahi karte. OS unke liye resources manage karta hai.
                    </p>
                </div>
            `,

            code: `# Windows PowerShell
Get-ComputerInfo | Select-Object WindowsProductName, WindowsVersion`,

            output: `WindowsProductName : Microsoft Windows
WindowsVersion     : Example-Version

# Exact values system ke according different ho sakte hain.`,

            quiz: [
                {
                    question: "Operating System ka primary role kya hai?",
                    options: [
                        "Sirf internet chalana",
                        "Hardware aur software resources manage karna",
                        "Sirf documents banana",
                        "Sirf programming karna"
                    ],
                    answer: 1,
                    explanation: "OS processes, memory, files, devices aur other resources manage karta hai."
                }
            ]
        },

        {
            id: "m0-l2",
            title: "CLI vs GUI",
            description: "Command Line Interface aur Graphical User Interface ka difference.",

            concept: `
                <h2>CLI vs GUI</h2>

                <p>
                    Computer ko interact karne ke do common approaches hain:
                    <strong>GUI</strong> aur <strong>CLI</strong>.
                </p>

                <h3>GUI — Graphical User Interface</h3>

                <p>
                    GUI mein windows, buttons, icons aur menus ke through computer
                    operate kiya jata hai.
                </p>

                <h3>CLI — Command Line Interface</h3>

                <p>
                    CLI mein text commands type karke operating system ko instructions
                    di jaati hain.
                </p>

                <h3>Why programmers use CLI?</h3>

                <ul>
                    <li>Fast repetitive operations</li>
                    <li>Automation</li>
                    <li>Remote servers</li>
                    <li>Reproducible workflows</li>
                    <li>Development tools</li>
                </ul>

                <div class="callout">
                    <strong>⚠️ Important</strong>
                    <p>
                        CLI difficult lag sakta hai, lekin basic commands samajhne ke
                        baad file management aur development workflows bahut powerful ho jaate hain.
                    </p>
                </div>
            `,

            code: `# PowerShell
Write-Host "Hello CodeNexa"

# Current directory
Get-Location`,

            output: `Hello CodeNexa

Path
----
C:\\Users\\YourName\\newcodenexa`,

            quiz: [
                {
                    question: "CLI ka full form kya hai?",
                    options: [
                        "Computer Language Interface",
                        "Command Line Interface",
                        "Code Learning Interface",
                        "Central Linux Interface"
                    ],
                    answer: 1,
                    explanation: "CLI ka full form Command Line Interface hai."
                }
            ]
        },

        {
            id: "m0-l3",
            title: "Understanding Files & Directories",
            description: "Files, folders, paths aur directory structure samjho.",

            concept: `
                <h2>Files & Directories</h2>

                <p>
                    Computer mein information files ke form mein store hoti hai.
                    Files ko organize karne ke liye directories/folders use hote hain.
                </p>

                <h3>Path kya hota hai?</h3>

                <p>
                    Path kisi file ya folder ka location describe karta hai.
                </p>

                <p>
                    Example:
                </p>

                <pre>C:\\Users\\Student\\Documents\\project\\data.csv</pre>

                <p>
                    Is path mein drive, folders aur final file identify ki ja sakti hai.
                </p>

                <h3>Absolute vs Relative Path</h3>

                <ul>
                    <li><strong>Absolute path:</strong> Complete location.</li>
                    <li><strong>Relative path:</strong> Current location ke respect mein path.</li>
                </ul>
            `,

            code: `# Current directory
Get-Location

# Files/folders list
Get-ChildItem

# Create a folder
New-Item -ItemType Directory -Name "practice"

# Enter folder
Set-Location practice`,

            output: `Path
----
C:\\Users\\Student\\newcodenexa

Directory: C:\\Users\\Student\\newcodenexa

Mode   Name
----   ----
d----  practice`,

            quiz: [
                {
                    question: "Directory ka common meaning kya hai?",
                    options: [
                        "Folder",
                        "Processor",
                        "RAM",
                        "Browser"
                    ],
                    answer: 0,
                    explanation: "Directory generally folder ko refer karta hai."
                }
            ]
        },

        {
            id: "m0-l4",
            title: "Essential Terminal Commands",
            description: "Daily development ke liye basic command-line commands.",

            concept: `
                <h2>Essential Terminal Commands</h2>

                <p>
                    Different operating systems mein commands ke naam differ kar sakte hain.
                    Windows PowerShell aur Linux/macOS shells mein kuch commands similar
                    hain aur kuch different.
                </p>

                <h3>Common Operations</h3>

                <ul>
                    <li><strong>pwd / Get-Location</strong> — current location</li>
                    <li><strong>ls / Get-ChildItem</strong> — files list</li>
                    <li><strong>cd / Set-Location</strong> — directory change</li>
                    <li><strong>mkdir / New-Item</strong> — directory create</li>
                    <li><strong>clear / Clear-Host</strong> — terminal clean</li>
                </ul>

                <div class="callout">
                    <strong>💡 Tip</strong>
                    <p>
                        Commands blindly memorize mat karo. Har command ka
                        purpose aur effect samajhna zyada important hai.
                    </p>
                </div>
            `,

            code: `# PowerShell examples

Get-Location
Get-ChildItem
New-Item -ItemType Directory -Name "demo"
Set-Location demo
Get-Location`,

            output: `Current location displayed
Directory listing displayed
demo directory created
Current location changed to:

...\\demo`,

            quiz: [
                {
                    question: "PowerShell mein current location dekhne ke liye kya use kar sakte hain?",
                    options: [
                        "Get-Location",
                        "Get-Memory",
                        "Open-Location",
                        "Show-Path"
                    ],
                    answer: 0,
                    explanation: "Get-Location current working location/path display karta hai."
                }
            ]
        },

        {
            id: "m0-l5",
            title: "Command-Line Mindset",
            description: "Commands ko safely, logically aur reproducibly use karna.",

            concept: `
                <h2>Command-Line Mindset</h2>

                <p>
                    Terminal seekhne ka objective sirf commands yaad karna nahi hai.
                    Objective hai computer ko precise instructions dena.
                </p>

                <h3>Three Golden Rules</h3>

                <ol>
                    <li>Command run karne se pehle samjho ki woh kya karegi.</li>
                    <li>Important files par destructive commands carefully use karo.</li>
                    <li>Errors ko failure nahi, diagnostic information samjho.</li>
                </ol>

                <h3>Error Reading</h3>

                <p>
                    Agar terminal error deta hai, usually usmein useful information hoti hai:
                    command kya thi, problem kya thi aur kabhi-kabhi solution ka hint bhi.
                </p>

                <div class="callout">
                    <strong>🧠 Research Mindset</strong>
                    <p>
                        Reproducibility ka concept aage R programming, statistics,
                        data science aur machine learning workflows mein extremely important hoga.
                    </p>
                </div>
            `,

            code: `# Deliberately inspect a directory safely
Get-Location
Get-ChildItem

# Ask PowerShell for command help
Get-Help Get-ChildItem`,

            output: `Current path displayed
Directory contents displayed
Help information for Get-ChildItem displayed`,

            quiz: [
                {
                    question: "Terminal error ko kaise approach karna chahiye?",
                    options: [
                        "Ignore kar dena",
                        "Computer restart kar dena",
                        "Error message ko diagnostic information ki tarah read karna",
                        "Terminal uninstall karna"
                    ],
                    answer: 2,
                    explanation: "Error messages problem identify karne mein useful diagnostic information provide karte hain."
                }
            ]
        }
    ]
};
