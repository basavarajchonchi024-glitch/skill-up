// ---------- DATA (stored in browser localStorage, like the report's local SQLite/Room DB) ----------
const SKILLS={
Java:{icon:"☕",topics:[["Java Basics","Variables, data types, operators"],["Control Flow","If-else and loops"],["Object-Oriented Programming","Classes, objects, inheritance"],["Advanced Java","Collections, exception handling"]],
 res:[["Java Tutorial for Beginners","Video","https://www.youtube.com/results?search_query=java+tutorial+for+beginners"],["Java Official Documentation","Docs","https://docs.oracle.com/en/java/"]],
 quiz:[["What is the output of System.out.println(5 + 3);?",["8","53","5+3","Error"],0],["Which keyword creates a subclass?",["implements","extends","inherits","super"],1],["Which is NOT a primitive type?",["int","boolean","String","char"],2]]},
Python:{icon:"🐍",topics:[["Python Basics","Syntax, variables, input/output"],["Data Structures","Lists, dicts, sets, tuples"],["Functions & Modules","def, imports, packages"],["OOP in Python","Classes and objects"]],
 res:[["Python Tutorial","Docs","https://docs.python.org/3/tutorial/"],["Python for Beginners","Video","https://www.youtube.com/results?search_query=python+for+beginners"]],
 quiz:[["Which creates a list?",["(1,2)","[1,2]","{1,2}","<1,2>"],1],["Which keyword defines a function?",["func","function","def","fn"],2],["len('abc') returns?",["2","3","4","Error"],1]]},
"C Programming":{icon:"🔷",topics:[["C Basics","Syntax, data types, printf/scanf"],["Control & Loops","if, switch, for, while"],["Arrays & Strings","Memory layout"],["Pointers","Addresses and dereferencing"]],
 res:[["C Tutorial","Docs","https://www.w3schools.com/c/"],["C Programming Video","Video","https://www.youtube.com/results?search_query=c+programming+tutorial"]],
 quiz:[["Which symbol gets an address?",["*","&","#","@"],1],["Which header has printf?",["stdlib.h","string.h","stdio.h","math.h"],2],["Array index starts at?",["0","1","-1","Any"],0]]},
"Web Development":{icon:"🌐",topics:[["HTML","Structure of web pages"],["CSS","Styling and layout"],["JavaScript","Logic and DOM"],["Frameworks","React, backend basics"]],
 res:[["MDN Web Docs","Docs","https://developer.mozilla.org/"],["Web Dev Crash Course","Video","https://www.youtube.com/results?search_query=web+development+crash+course"]],
 quiz:[["Which tag makes a link?",["<a>","<p>","<div>","<img>"],0],["CSS stands for?",["Computer Style Sheets","Cascading Style Sheets","Creative Style System","Colorful Sheets"],1],["Which runs in the browser?",["JavaScript","MySQL","Spring Boot","Kotlin"],0]]},
"Database Management":{icon:"🗄️",topics:[["DBMS Basics","Tables, keys, ER model"],["SQL Queries","SELECT, WHERE, JOIN"],["Normalization","1NF to BCNF"],["Transactions","ACID properties"]],
 res:[["SQL Tutorial","Docs","https://www.w3schools.com/sql/"],["DBMS Full Course","Video","https://www.youtube.com/results?search_query=dbms+full+course"]],
 quiz:[["Which command reads data?",["INSERT","SELECT","DROP","ALTER"],1],["A primary key must be?",["Unique","Null","Repeated","Text"],0],["ACID: the 'A' means?",["Access","Atomicity","Array","Alias"],1]]}};
const BOOKS=[[1,"Clean Code","Robert C. Martin","Programming","A handbook of agile software craftsmanship that teaches clean coding principles."],
[2,"Design Patterns","Erich Gamma","Software Design","Classic catalogue of reusable object-oriented design solutions."],
[3,"Head First Java","Kathy Sierra","Programming","A visual, beginner-friendly guide to Java and OOP."],
[4,"Database System Concepts","Silberschatz","Database","Standard textbook covering relational databases and SQL."],
[5,"Eloquent JavaScript","Marijn Haverbeke","Web Development","A modern introduction to programming with JavaScript."],
[6,"The C Programming Language","Kernighan & Ritchie","Programming","The original, concise reference for C."]];
const INTERN=[["Software Development Intern","Google","Remote · 3 months","Java"],["Java Developer Intern","Microsoft","Remote · 3 months","Java"],["Full Stack Intern","Amazon","On-site · 6 months","Web Development"],["Python Data Intern","Infosys","Hybrid · 3 months","Python"],["Database Intern","Oracle","Remote · 2 months","Database Management"],["Embedded C Intern","Bosch","On-site · 6 months","C Programming"]];

