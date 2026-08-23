/* =========================================================
   CODENEXA ACADEMY
   MODULE 0 — TERMINAL & OPERATING SYSTEMS
   Absolute Beginner Level
   ========================================================= */

window.CodeNexaModules = window.CodeNexaModules || {};

window.CodeNexaModules.module0_cmd = {

    id: "module0_cmd",

    title: {
        hinglish: "Module 0: Terminal & OS Basics",
        hindi: "मॉड्यूल 0: टर्मिनल और ऑपरेटिंग सिस्टम की मूल बातें",
        english: "Module 0: Terminal & Operating Systems Basics"
    },

    description: {
        hinglish: "Bilkul zero se Command Line aur Operating System ko samjho.",
        hindi: "बिल्कुल शुरुआत से कमांड लाइन और ऑपरेटिंग सिस्टम को समझें।",
        english: "Learn Command Line and Operating System fundamentals from absolute zero."
    },

    lessons: [

        /* =====================================================
           LESSON 1
           ===================================================== */

        {
            id: "m0_l1",

            title: {
                hinglish: "Terminal kya hota hai?",
                hindi: "टर्मिनल क्या होता है?",
                english: "What is a Terminal?"
            },

            description: {
                hinglish: "Terminal, CMD, PowerShell aur CLI ka basic introduction.",
                hindi: "टर्मिनल, CMD, PowerShell और CLI का मूल परिचय।",
                english: "Introduction to Terminal, CMD, PowerShell and CLI."
            },

            theory: {
                hinglish: `
                    <h2>Terminal ko bilkul zero se samjho</h2>

                    <p>
                        Terminal ek text-based interface hai jiske through
                        hum computer ko commands de sakte hain.
                        Normal graphical interface mein hum folders,
                        files aur applications ko mouse se operate karte hain,
                        lekin terminal mein hum text commands use karte hain.
                    </p>

                    <h3>CLI kya hai?</h3>

                    <p>
                        CLI ka full form <strong>Command Line Interface</strong>
                        hai. Isme user keyboard se commands type karta hai
                        aur computer un commands ko execute karta hai.
                    </p>

                    <div class="callout tip">
                        💡 <strong>Easy analogy:</strong>
                        GUI mein aap folder par double-click karte ho.
                        CLI mein aap command likhkar us folder ko open karte ho.
                    </div>

                    <h3>CMD aur PowerShell</h3>

                    <p>
                        Windows mein commonly <strong>Command Prompt (CMD)</strong>
                        aur <strong>PowerShell</strong> use kiye jaate hain.
                        PowerShell modern aur zyada powerful command-line
                        environment hai.
                    </p>

                    <div class="callout warning">
                        ⚠️ Terminal mein command execute karne se pehle
                        samajhna important hai ki command kya karegi.
                    </div>
                `,

                hindi: `
                    <h2>टर्मिनल को बिल्कुल शुरुआत से समझें</h2>

                    <p>
                        टर्मिनल एक टेक्स्ट आधारित इंटरफेस है जिसके माध्यम से
                        हम कंप्यूटर को कमांड दे सकते हैं।
                    </p>

                    <h3>CLI क्या है?</h3>

                    <p>
                        CLI का पूरा नाम
                        <strong>Command Line Interface</strong> है।
                        इसमें उपयोगकर्ता कीबोर्ड से कमांड लिखता है
                        और कंप्यूटर उसे चलाता है।
                    </p>

                    <div class="callout tip">
                        💡 <strong>उदाहरण:</strong>
                        GUI में आप फोल्डर पर डबल-क्लिक करते हैं,
                        जबकि CLI में आप कमांड लिखकर फोल्डर खोलते हैं।
                    </div>
                `,

                english: `
                    <h2>Understanding the Terminal</h2>

                    <p>
                        A terminal is a text-based interface that allows
                        users to communicate with a computer by entering
                        commands.
                    </p>

                    <h3>What is CLI?</h3>

                    <p>
                        CLI stands for
                        <strong>Command Line Interface</strong>.
                        Instead of clicking graphical elements,
                        users type commands using the keyboard.
                    </p>

                    <div class="callout tip">
                        💡 <strong>Analogy:</strong>
                        GUI lets you open a folder by clicking it.
                        CLI lets you open or inspect it using commands.
                    </div>
                `
            },

            code: {
                hinglish: `# Current folder dekhne ke liye
pwd

# Windows PowerShell mein
Get-Location

# Folder ki files dekhne ke liye
dir`,

                hindi: `# वर्तमान folder देखने के लिए
pwd

# Windows PowerShell
Get-Location

# Files देखने के लिए
dir`,

                english: `# Show current directory
pwd

# PowerShell
Get-Location

# List files
dir`
            },

            output: {
                hinglish: `Path
----
C:\\Users\\Student\\newcodenexa`,

                hindi: `Path
----
C:\\Users\\Student\\newcodenexa`,

                english: `Path
----
C:\\Users\\Student\\newcodenexa`
            },

            quiz: [

                {
                    question: {
                        hinglish: "CLI ka full form kya hai?",
                        hindi: "CLI का पूरा नाम क्या है?",
                        english: "What does CLI stand for?"
                    },

                    options: {
                        hinglish: [
                            "Computer Learning Interface",
                            "Command Line Interface",
                            "Code Level Internet",
                            "Computer Link Input"
                        ],

                        hindi: [
                            "Computer Learning Interface",
                            "Command Line Interface",
                            "Code Level Internet",
                            "Computer Link Input"
                        ],

                        english: [
                            "Computer Learning Interface",
                            "Command Line Interface",
                            "Code Level Internet",
                            "Computer Link Input"
                        ]
                    },

                    answer: 1,

                    explanation: {
                        hinglish: "CLI ka matlab Command Line Interface hota hai.",
                        hindi: "CLI का अर्थ Command Line Interface होता है।",
                        english: "CLI stands for Command Line Interface."
                    }
                }

            ]
        },


        /* =====================================================
           LESSON 2
           ===================================================== */

        {
            id: "m0_l2",

            title: {
                hinglish: "Files aur Folders",
                hindi: "फाइल और फोल्डर",
                english: "Files and Folders"
            },

            description: {
                hinglish: "Folders banana, location change karna aur files dekhna.",
                hindi: "फोल्डर बनाना, स्थान बदलना और फाइलें देखना।",
                english: "Create folders, change directories and inspect files."
            },

            theory: {
                hinglish: `
                    <h2>Files aur Folders ka structure</h2>

                    <p>
                        Computer mein data generally files ke andar store hota hai.
                        Files ko organize karne ke liye folders/directories use kiye
                        jaate hain.
                    </p>

                    <h3>Directory kya hoti hai?</h3>

                    <p>
                        Directory basically ek folder hota hai jisme files aur
                        doosre folders ho sakte hain.
                    </p>

                    <div class="callout tip">
                        💡 Socho ek folder ek cupboard hai aur files us cupboard
                        ke andar rakhi books hain.
                    </div>

                    <h3>Path</h3>

                    <p>
                        Path computer ko batata hai ki koi file ya folder
                        exactly kahan located hai.
                    </p>

                    <p>
                        Example:
                        <strong>C:\\Users\\Student\\Documents</strong>
                    </p>
                `,

                hindi: `
                    <h2>फाइल और फोल्डर की संरचना</h2>

                    <p>
                        कंप्यूटर में डेटा सामान्यतः फाइलों में संग्रहित होता है।
                        फाइलों को व्यवस्थित करने के लिए फोल्डर का उपयोग किया जाता है।
                    </p>

                    <h3>Path क्या है?</h3>

                    <p>
                        Path कंप्यूटर को बताता है कि कोई फाइल या फोल्डर
                        किस स्थान पर मौजूद है।
                    </p>
                `,

                english: `
                    <h2>Files and Folders</h2>

                    <p>
                        Files are used to store data, while folders or
                        directories are used to organize files.
                    </p>

                    <h3>What is a Path?</h3>

                    <p>
                        A path tells the operating system the exact
                        location of a file or directory.
                    </p>
                `
            },

            code: {
                hinglish: `# Current location
Get-Location

# Files aur folders dekho
Get-ChildItem

# Short version
dir`,

                hindi: `# वर्तमान location
Get-Location

# Files और folders
Get-ChildItem

# छोटा command
dir`,

                english: `# Current location
Get-Location

# List files and directories
Get-ChildItem

# Short form
dir`
            },

            output: {
                hinglish: `Directory: C:\\Users\\Student\\newcodenexa

Mode   Name
----   ----
d      css
d      js
-a     index.html
-a     course.html`,

                hindi: `Directory: C:\\Users\\Student\\newcodenexa

css
js
index.html
course.html`,

                english: `Directory: C:\\Users\\Student\\newcodenexa

css
js
index.html
course.html`
            },

            quiz: [

                {
                    question: {
                        hinglish: "Folder ka doosra common naam kya hai?",
                        hindi: "Folder का दूसरा सामान्य नाम क्या है?",
                        english: "What is another common name for a folder?"
                    },

                    options: {
                        hinglish: [
                            "Directory",
                            "Compiler",
                            "Variable",
                            "Browser"
                        ],

                        hindi: [
                            "Directory",
                            "Compiler",
                            "Variable",
                            "Browser"
                        ],

                        english: [
                            "Directory",
                            "Compiler",
                            "Variable",
                            "Browser"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Directory aur folder commonly same concept ko represent karte hain.",
                        hindi: "Directory और folder सामान्यतः एक ही concept को दर्शाते हैं।",
                        english: "Directory and folder commonly refer to the same concept."
                    }
                }

            ]
        },


        /* =====================================================
           LESSON 3
           ===================================================== */

        {
            id: "m0_l3",

            title: {
                hinglish: "cd Command aur Navigation",
                hindi: "cd कमांड और नेविगेशन",
                english: "The cd Command and Navigation"
            },

            description: {
                hinglish: "Terminal mein ek folder se doosre folder mein jaana.",
                hindi: "टर्मिनल में एक फोल्डर से दूसरे फोल्डर में जाना।",
                english: "Navigate between directories using the cd command."
            },

            theory: {
                hinglish: `
                    <h2>cd command</h2>

                    <p>
                        <strong>cd</strong> ka matlab
                        <strong>Change Directory</strong> hota hai.
                        Is command ka use current folder/location change
                        karne ke liye hota hai.
                    </p>

                    <h3>Example</h3>

                    <p>
                        Agar current location mein
                        <strong>js</strong> naam ka folder hai,
                        toh hum:
                    </p>

                    <div class="code-container">
                        <pre><code>cd js</code></pre>
                    </div>

                    <p>
                        likhkar us folder ke andar ja sakte hain.
                    </p>

                    <h3>Ek level peeche</h3>

                    <div class="code-container">
                        <pre><code>cd ..</code></pre>
                    </div>

                    <div class="callout tip">
                        💡 <strong>Important:</strong>
                        <code>..</code> ka matlab parent directory hota hai.
                    </div>
                `,

                hindi: `
                    <h2>cd कमांड</h2>

                    <p>
                        <strong>cd</strong> का अर्थ
                        <strong>Change Directory</strong> है।
                        इसका उपयोग वर्तमान directory बदलने के लिए किया जाता है।
                    </p>

                    <div class="callout tip">
                        💡 <strong>याद रखें:</strong>
                        <code>cd ..</code> आपको parent directory में वापस ले जाता है।
                    </div>
                `,

                english: `
                    <h2>The cd Command</h2>

                    <p>
                        <strong>cd</strong> stands for
                        <strong>Change Directory</strong>.
                        It is used to navigate between directories.
                    </p>

                    <div class="callout tip">
                        💡 <strong>Remember:</strong>
                        <code>cd ..</code> moves to the parent directory.
                    </div>
                `
            },

            code: {
                hinglish: `# js folder ke andar jao
cd js

# Current location dekho
pwd

# Ek folder peeche jao
cd ..`,

                hindi: `# js folder में जाएँ
cd js

# वर्तमान location देखें
pwd

# एक folder पीछे जाएँ
cd ..`,

                english: `# Enter the js directory
cd js

# Show current directory
pwd

# Move to parent directory
cd ..`
            },

            output: {
                hinglish: `Current location:
C:\\Users\\Student\\newcodenexa\\js`,

                hindi: `वर्तमान location:
C:\\Users\\Student\\newcodenexa\\js`,

                english: `Current location:
C:\\Users\\Student\\newcodenexa\\js`
            },

            quiz: [

                {
                    question: {
                        hinglish: "cd ka use kisliye hota hai?",
                        hindi: "cd का उपयोग किसलिए होता है?",
                        english: "What is the purpose of cd?"
                    },

                    options: {
                        hinglish: [
                            "File delete karne ke liye",
                            "Directory change karne ke liye",
                            "Computer shutdown karne ke liye",
                            "Internet open karne ke liye"
                        ],

                        hindi: [
                            "File delete करने के लिए",
                            "Directory बदलने के लिए",
                            "Computer बंद करने के लिए",
                            "Internet खोलने के लिए"
                        ],

                        english: [
                            "To delete a file",
                            "To change directory",
                            "To shut down the computer",
                            "To open the internet"
                        ]
                    },

                    answer: 1,

                    explanation: {
                        hinglish: "cd ka matlab Change Directory hai.",
                        hindi: "cd का अर्थ Change Directory है।",
                        english: "cd stands for Change Directory."
                    }
                }

            ]
        },


        /* =====================================================
           LESSON 4
           ===================================================== */

        {
            id: "m0_l4",

            title: {
                hinglish: "mkdir aur New-Item",
                hindi: "mkdir और New-Item",
                english: "mkdir and New-Item"
            },

            description: {
                hinglish: "Terminal se naye folders aur files banana.",
                hindi: "टर्मिनल से नए फोल्डर और फाइल बनाना।",
                english: "Create new folders and files from the terminal."
            },

            theory: {
                hinglish: `
                    <h2>Naye folders aur files banana</h2>

                    <p>
                        Terminal se hum graphical interface use kiye bina
                        folders aur files create kar sakte hain.
                    </p>

                    <h3>mkdir</h3>

                    <p>
                        <strong>mkdir</strong> ka use new directory/folder
                        banane ke liye kiya jaata hai.
                    </p>

                    <h3>PowerShell mein New-Item</h3>

                    <p>
                        PowerShell mein
                        <strong>New-Item</strong> command se folders aur
                        files dono create kiye ja sakte hain.
                    </p>

                    <div class="callout tip">
                        💡 CodeNexa project mein humne isi concept ka use
                        <code>js\\data</code> folder create karne ke liye kiya.
                    </div>
                `,

                hindi: `
                    <h2>नए फोल्डर और फाइल बनाना</h2>

                    <p>
                        Terminal से हम बिना mouse के नए folders और files
                        बना सकते हैं।
                    </p>

                    <p>
                        <strong>mkdir</strong> नया folder बनाने के लिए
                        commonly इस्तेमाल होता है।
                    </p>

                    <p>
                        PowerShell में <strong>New-Item</strong> से
                        folder और file दोनों बनाए जा सकते हैं।
                    </p>
                `,

                english: `
                    <h2>Creating Files and Directories</h2>

                    <p>
                        The terminal allows us to create directories
                        and files without using a graphical interface.
                    </p>

                    <p>
                        <strong>mkdir</strong> is commonly used to create
                        directories.
                    </p>

                    <p>
                        PowerShell's <strong>New-Item</strong> can create
                        both directories and files.
                    </p>
                `
            },

            code: {
                hinglish: `# Folder create karo
mkdir practice

# PowerShell alternative
New-Item -ItemType Directory practice

# File create karo
New-Item notes.txt`,

                hindi: `# Folder बनाएँ
mkdir practice

# PowerShell
New-Item -ItemType Directory practice

# File बनाएँ
New-Item notes.txt`,

                english: `# Create a directory
mkdir practice

# PowerShell alternative
New-Item -ItemType Directory practice

# Create a file
New-Item notes.txt`
            },

            output: {
                hinglish: `Directory: practice
File: notes.txt`,

                hindi: `Directory: practice
File: notes.txt`,

                english: `Directory: practice
File: notes.txt`
            },

            quiz: [

                {
                    question: {
                        hinglish: "mkdir ka primary purpose kya hai?",
                        hindi: "mkdir का मुख्य उपयोग क्या है?",
                        english: "What is the primary purpose of mkdir?"
                    },

                    options: {
                        hinglish: [
                            "Folder banana",
                            "File print karna",
                            "Internet connect karna",
                            "Computer restart karna"
                        ],

                        hindi: [
                            "Folder बनाना",
                            "File print करना",
                            "Internet connect करना",
                            "Computer restart करना"
                        ],

                        english: [
                            "Create a directory",
                            "Print a file",
                            "Connect to the internet",
                            "Restart the computer"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "mkdir ka use directory/folder create karne ke liye hota hai.",
                        hindi: "mkdir का उपयोग directory/folder बनाने के लिए होता है।",
                        english: "mkdir is used to create a directory."
                    }
                }

            ]
        },


        /* =====================================================
           LESSON 5
           ===================================================== */

        {
            id: "m0_l5",

            title: {
                hinglish: "Files aur Folders ko Manage Karna",
                hindi: "फाइल और फोल्डर को मैनेज करना",
                english: "Managing Files and Folders"
            },

            description: {
                hinglish: "Copy, move, rename aur delete operations samjho.",
                hindi: "कॉपी, मूव, rename और delete operations समझें।",
                english: "Learn copy, move, rename and delete operations."
            },

            theory: {
                hinglish: `
                    <h2>File Management</h2>

                    <p>
                        Real-world projects mein files ko organize karna
                        bahut important hota hai.
                    </p>

                    <h3>Important PowerShell commands</h3>

                    <ul>
                        <li><strong>Copy-Item</strong> — file/folder copy</li>
                        <li><strong>Move-Item</strong> — file/folder move</li>
                        <li><strong>Rename-Item</strong> — rename</li>
                        <li><strong>Remove-Item</strong> — delete</li>
                    </ul>

                    <div class="callout warning">
                        ⚠️ Remove-Item jaise delete commands ko carefully
                        use karo. Important files delete karne se pehle
                        path verify karo.
                    </div>
                `,

                hindi: `
                    <h2>फाइल मैनेजमेंट</h2>

                    <p>
                        Projects में files को व्यवस्थित रखना बहुत महत्वपूर्ण है।
                    </p>

                    <ul>
                        <li><strong>Copy-Item</strong> — copy</li>
                        <li><strong>Move-Item</strong> — move</li>
                        <li><strong>Rename-Item</strong> — rename</li>
                        <li><strong>Remove-Item</strong> — delete</li>
                    </ul>

                    <div class="callout warning">
                        ⚠️ Delete command इस्तेमाल करने से पहले path जरूर verify करें।
                    </div>
                `,

                english: `
                    <h2>File Management</h2>

                    <p>
                        Organizing files correctly is an important part
                        of working with software projects.
                    </p>

                    <ul>
                        <li><strong>Copy-Item</strong> — copy</li>
                        <li><strong>Move-Item</strong> — move</li>
                        <li><strong>Rename-Item</strong> — rename</li>
                        <li><strong>Remove-Item</strong> — delete</li>
                    </ul>

                    <div class="callout warning">
                        ⚠️ Always verify the path before using a delete command.
                    </div>
                `
            },

            code: {
                hinglish: `# File copy
Copy-Item notes.txt backup.txt

# Rename
Rename-Item backup.txt old-notes.txt

# Move
Move-Item old-notes.txt practice\\

# Delete
Remove-Item notes.txt`,

                hindi: `# File copy
Copy-Item notes.txt backup.txt

# Rename
Rename-Item backup.txt old-notes.txt

# Move
Move-Item old-notes.txt practice\\

# Delete
Remove-Item notes.txt`,

                english: `# Copy a file
Copy-Item notes.txt backup.txt

# Rename
Rename-Item backup.txt old-notes.txt

# Move
Move-Item old-notes.txt practice\\

# Delete
Remove-Item notes.txt`
            },

            output: {
                hinglish: `File operations completed successfully.`,

                hindi: `File operations सफलतापूर्वक complete हो गए।`,

                english: `File operations completed successfully.`
            },

            quiz: [

                {
                    question: {
                        hinglish: "PowerShell mein file rename karne ke liye kaunsi command use hoti hai?",
                        hindi: "PowerShell में file rename करने के लिए कौन-सी command उपयोग होती है?",
                        english: "Which PowerShell command is used to rename a file?"
                    },

                    options: {
                        hinglish: [
                            "Move-Item",
                            "Copy-Item",
                            "Rename-Item",
                            "Get-Item"
                        ],

                        hindi: [
                            "Move-Item",
                            "Copy-Item",
                            "Rename-Item",
                            "Get-Item"
                        ],

                        english: [
                            "Move-Item",
                            "Copy-Item",
                            "Rename-Item",
                            "Get-Item"
                        ]
                    },

                    answer: 2,

                    explanation: {
                        hinglish: "Rename-Item file ya folder ka naam change karta hai.",
                        hindi: "Rename-Item file या folder का नाम बदलता है।",
                        english: "Rename-Item changes the name of a file or directory."
                    }
                }

            ]
        },


        /* =====================================================
           LESSON 6
           ===================================================== */

        {
            id: "m0_l6",

            title: {
                hinglish: "Absolute aur Relative Paths",
                hindi: "Absolute और Relative Paths",
                english: "Absolute and Relative Paths"
            },

            description: {
                hinglish: "Paths ko correctly samajhna aur use karna.",
                hindi: "Paths को सही तरीके से समझना और उपयोग करना।",
                english: "Understand and use absolute and relative paths."
            },

            theory: {
                hinglish: `
                    <h2>Absolute vs Relative Path</h2>

                    <h3>Absolute Path</h3>

                    <p>
                        Absolute path kisi file/folder ki complete location
                        batata hai.
                    </p>

                    <p>
                        Example:
                        <strong>C:\\Users\\Student\\newcodenexa\\js</strong>
                    </p>

                    <h3>Relative Path</h3>

                    <p>
                        Relative path current directory ko reference point
                        maan kar location batata hai.
                    </p>

                    <p>
                        Example:
                        <strong>js\\data</strong>
                    </p>

                    <div class="callout tip">
                        💡 Web development mein relative paths bahut common hain.
                        Isi wajah se HTML mein hum
                        <code>css/style.css</code> jaise paths use karte hain.
                    </div>
                `,

                hindi: `
                    <h2>Absolute और Relative Path</h2>

                    <p>
                        Absolute path पूरी location बताता है,
                        जबकि relative path current directory के आधार पर
                        location बताता है।
                    </p>
                `,

                english: `
                    <h2>Absolute vs Relative Paths</h2>

                    <p>
                        An absolute path describes the complete location
                        of a resource.
                    </p>

                    <p>
                        A relative path describes a location relative
                        to the current directory.
                    </p>
                `
            },

            code: {
                hinglish: `# Current directory
Get-Location

# Relative path
cd js\\data

# Parent directory
cd ..`,

                hindi: `# वर्तमान directory
Get-Location

# Relative path
cd js\\data

# Parent directory
cd ..`,

                english: `# Current directory
Get-Location

# Relative path
cd js\\data

# Parent directory
cd ..`
            },

            output: {
                hinglish: `C:\\Users\\Student\\newcodenexa\\js\\data`,

                hindi: `C:\\Users\\Student\\newcodenexa\\js\\data`,

                english: `C:\\Users\\Student\\newcodenexa\\js\\data`
            },

            quiz: [

                {
                    question: {
                        hinglish: "Relative path kis cheez ko reference karta hai?",
                        hindi: "Relative path किस चीज़ को reference करता है?",
                        english: "What does a relative path use as its reference?"
                    },

                    options: {
                        hinglish: [
                            "Current directory",
                            "Internet",
                            "CPU",
                            "RAM"
                        ],

                        hindi: [
                            "Current directory",
                            "Internet",
                            "CPU",
                            "RAM"
                        ],

                        english: [
                            "Current directory",
                            "Internet",
                            "CPU",
                            "RAM"
                        ]
                    },

                    answer: 0,

                    explanation: {
                        hinglish: "Relative path current working directory ko reference point maanta hai.",
                        hindi: "Relative path current working directory को reference point मानता है।",
                        english: "A relative path uses the current working directory as its reference."
                    }
                }

            ]
        }

    ]

};
