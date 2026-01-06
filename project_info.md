#                    Applying Debugger in Many to Many Model Relations 
#                    =================================================

🟢 Many-to-Many Relation
------------------------

* Hum Many-to-Many Relation waale project mai debugger lagana seekh rhe hai.

==================================================================================

1. Lekin hmara ye project abhi filhal yhi "many_to_many" project hai 
   mtlb same hai kyuki humne copy kiya hai bas naam hi toh folder 
   ka change kr diya hai usse project thodi naa change ho jayega.

   Agr hum apne es project mai koi change krke ise deploy krenge toh 
   ye GITHUB pr same es 'many_to_many' waali repo mai push ho jayega.

   Lekin hum aisa nhi chahte hume ise alg se push krna hai.

* Toh iske liye sbse pehle hume es project mai se '.git' folder ko hatana 
  pdega kyuki abhi .git folder same hai, es project k liye hume new .git 
  folder banana hai toh pehle old waale ko remove krna padega.

  Toh uski command hai:

Command:
--------

=> rm -rf .git

=> git status

fatal: not a git repository (or any of the parent directories): .git

* Toh ab .git folder hat gaya hai yaani ab ye git repo nhi hai toh hum 
  ab ise starting se ek new git repo banayenge.

<-------------------------------------------------------------------------------->

* Ab hum apne es project ko git repo banayenge:

Commands:
---------

=> git init

=> git status

================================================================================

2. Lekin hume apne es project ke liye new DB chyiae toh uske liye ab hum
   kya krenge:

   .env file mai jayenge.

=> .env  // Or isme last mai ye name ('Applying_debugger_in_many_to_many') 
            add kr denge.

# URL of Local MongoDB Server
MONGODB_URL_LOCAL = mongodb://localhost:27017/Applying_debugger_in_many_to_many

================================================================================

3. Lekin hum debugger lagate kyu hai ???

🔥 Debugger kya hota hai ??
---------------------------
***IMP*** Debugger code ko pause karke values dekhne deta hai

* Ab hum debugger kitni tarah se lga sakte hai vo seekhenge:

----------------------------------------------------------------------------------

🟢 METHOD 1: SABSE SIMPLE (console.log) ✅
==========================================

(Debugger ka base ye hi hai)

enrolllmentRoutes.js file code:
-------------------------------
// GET ALL COURSES OF A STUDENT
router.get('/student/:studentId', async (req, res) => {

  console.log('params = ', req.params);
  console.log('studentId = ', req.params.studentId);
  
  const enrollments = await Enrollment.find({
    student: req.params.studentId
  }).populate('course');

console.log('enrollments = ', enrollments);
    
res.json(enrollments);
});

* Ab hum postman se es route ko hit krenge toh hume apne console mai data
  show ho jayega.

----------------------------------------------------------------------------------

🟢 METHOD 2: debugger; (NO VS CODE FEATURES REQUIRED)
=====================================================

Step 1: Code me likho
---------------------

enrolllmentRoutes.js file code:
-------------------------------
  // GET ALL COURSES OF A STUDENT
  router.get('/student/:studentId', async (req, res) => {

    debugger
    
    const enrollments = await Enrollment.find({
      student: req.params.studentId
    }).populate('course');

    res.json(enrollments);
  });

Step 2: Terminal se server aise chalao
--------------------------------------

Command:
--------
node inspect server.js

<---------------------------------------------------------->

🧠 Abhi kya situation hai? (Samjho pehle)
-----------------------------------------

* Tumne command chalayi:

=> node inspect server.js

* Node ne kaha:
---------------
. Debugger listening on ws://127.0.0.1:9229
. Debugger attached.
. Break on start in server.js:1

👉 Iska matlab:
---------------
. Node debug mode me start ho gaya
. Debugger server.js ki line 1 pe PAUSE ho gaya
. Ab program run nahi ho raha, wait kar raha hai

Aur isliye tumhe dikha:
-----------------------
debug>

Ye Node Debug Console hai.

🔴 IMPORTANT BAAT (yaad rakho)
------------------------------
Ab tumhara server abhi start hi nahi hua hai
Isliye Postman hit karoge toh kuch nahi hoga.

Pehle hume server ko continue karna padega.

▶️ 1: Program ko aage chalao
---------------------------

Terminal me yahi likho:

Command:
--------
c

( c = continue ) : Enter Dabao

Output aayega kuch aisa:
------------------------
Listening on port 3000

👉 Ab:
------
Server chal raha hai ✅
Debugger attached hai ✅

<---------------------------------------------------------->


Step 3: Browser/Postman se call karo
------------------------------------

=> GET => http://localhost:3000/enrollment/student/695b703a45f19e22a1224e83

=> Send

Aur tumhare code me agar ye line hai: 'debugger;', toh

🛑 Execution wahi ruk jaayega jahan debugger; likha hai.

<---------------------------------------------------------->

🔍 Values kaise dekhein?

1️⃣ REPL mode me jao:

Commands:
---------
=> repl
=> req.params
=> req.params.studentId

🎯 Yahin se tum confirm karte ho ki value aa rahi hai ya nahi

2️⃣ REPL se bahar aane ke liye
-----------------------------
=> Ctrl + C

<---------------------------------------------------------->

⏭️ Step 4: Line by line aage badho:

| Command    | Kaam            |
| ---------- | --------------- |
| `n`        | next line       |
| `c`        | continue        |
| `repl`     | variables check |
| `Ctrl + C` | repl se bahar   |

<---------------------------------------------------------->

🧠 Full Flow ek baar me (YAAD KAR LO)
-------------------------------------

=> node inspect server.js
# debugger line 1 pe rukega

=> c
# server start hoga

# Postman request maaro

# debugger; pe rukega

=> repl
=> req.params
=> req.params.studentId
=> Ctrl + C

=> c

----------------------------------------------------------------------------------

🟢 METHOD 3: VS Code WITHOUT fancy options (NO launch.json)
===========================================================

Step 1: Terminal open karo (VS Code ke andar)

<---------------------------------------------------------->

Step 2: Server start karo

Command:
--------
=> node --inspect server.js

Output:
-------
Debugger listening on ws://127.0.0.1:9229

<---------------------------------------------------------->

Step 3: VS Code me

. Left sidebar → 🧩 Extensions
. Search : JavaScript Debugger

(Usually already installed hota hai)

<---------------------------------------------------------->

Step 4: Code me breakpoint lagao

Line number ke left click karo 🔴

<---------------------------------------------------------->

Step 5: Postman se request

🛑 Execution ruk jaayega

==================================================================================

4. Ab GITHUB pr jaa kr new repo create krenge:

Ab local git repo ko remote se kaise connect kare ??

jaise GitHub se kyuki hume hmara code ab online kahi par rakhna 
hai or uske liye GitHub ek free hoisting service provide krta 
hai code ko save or manage karne ke liye:
   
STEPS:
------
=> google => github => signin => email
                                 password

* Ab hum ek new repo banayenge:
-------------------------------

=> new repository => Repository name => Applying_debugger_in_many_to_many

=> public => create repository

Command:
--------
git remote add origin https://github.com/IshanYadav1008/many_to_many.git

* Ab hmri local repo, remote repo se connect ho chuki hai.

==================================================================================

* Ab hum apni local repo ko push krenge:

Commands:
---------

=> git status

=> git add .

=> git commit -m "Applied debugger in many to many Relation Project" 

=> git push origin master