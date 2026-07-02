// ============================================================
// JAVASCRIPT IDENTIFIERS: All Rules in One Example
// ============================================================

// ------------------------------------------------------------
// 1. MUST BEGIN with a letter, underscore, or dollar sign
// ------------------------------------------------------------
let name = "valid";       // begins with letter
let _name = "valid";      // begins with underscore
let $name = "valid";      // begins with dollar sign

// let 1name = "invalid"; // ERROR: cannot begin with a digit


// ------------------------------------------------------------
// 2. CANNOT BEGIN with a digit
// ------------------------------------------------------------
// let 2ndValue = 100;    // ERROR: starts with digit
let value2 = 100;         // OK: digit is NOT the first character


// ------------------------------------------------------------
// 3. CAN ONLY CONTAIN letters, digits, underscores, dollar signs
// ------------------------------------------------------------
let name1 = "ok";
let first_name = "ok";
let $price = 10;
let userName2 = "ok";

// let first-name = "bad"; // ERROR: hyphen is not allowed
// let user@name = "bad";  // ERROR: @ is not allowed
// let price# = 10;        // ERROR: # is not allowed
// let a%b = 1;            // ERROR: % is not allowed
// let x&y = 2;            // ERROR: & is not allowed


// ------------------------------------------------------------
// 4. CANNOT CONTAIN SPACES
// ------------------------------------------------------------
// let first name = "bad"; // ERROR: space is not allowed
let firstName = "ok";      // Use camelCase instead


// ------------------------------------------------------------
// 5. CANNOT CONTAIN HYPHENS
// ------------------------------------------------------------
// let full-name = "bad";  // ERROR: hyphen treated as minus operator
let fullName = "ok";


// ------------------------------------------------------------
// 6. CANNOT CONTAIN SPECIAL CHARACTERS
// ------------------------------------------------------------
// let total@amount = 10;  // ERROR: @ is not allowed
// let price$usd = 20;    // ERROR: $ is only allowed at start or middle
// Actually, $ IS allowed anywhere!
let price$usd = 20;        // $ is valid anywhere
// let total# = 5;         // ERROR: # is not allowed
// let name! = "bad";      // ERROR: ! is not allowed
// let rate% = 10;         // ERROR: % is not allowed
// let a&b = 1;            // ERROR: & is not allowed
// let x*y = 2;            // ERROR: * is not allowed
// let y+z = 3;            // ERROR: + is not allowed
// let val(1) = 4;         // ERROR: () are not allowed
// let arr[0] = 5;         // ERROR: [] are not allowed
// let obj.a = 6;          // ERROR: . is not allowed
// let a:b = 7;            // ERROR: : is not allowed
// let x;y = 8;            // ERROR: ; is not allowed
// let q'r = 9;            // ERROR: ' is not allowed
// let d"e = 10;           // ERROR: " is not allowed
// let f/g = 11;           // ERROR: / is not allowed
// let h\i = 12;           // ERROR: \ is not allowed
// let j<k = 13;           // ERROR: < is not allowed
// let m>n = 14;           // ERROR: > is not allowed
// let o?p = 15;           // ERROR: ? is not allowed
// let q=r = 16;           // ERROR: = is not allowed


// ------------------------------------------------------------
// 7. CASE-SENSITIVE
// ------------------------------------------------------------
let username = "lowercase";
let userName = "camelCase";
let USERNAME = "uppercase";
let UserName = "pascalCase";
// All four are DIFFERENT variables


// ------------------------------------------------------------
// 8. CANNOT BE A RESERVED KEYWORD
// ------------------------------------------------------------
// let let = 1;            // ERROR: 'let' is a keyword
// var const = 2;          // ERROR: 'const' is a keyword
// function class() {}    // ERROR: 'class' is a keyword
// let if = 3;             // ERROR: 'if' is a keyword
// let return = 4;         // ERROR: 'return' is a keyword


// ------------------------------------------------------------
// 9. UNICODE LETTERS ARE ALLOWED
// ------------------------------------------------------------
let имя = "Cyrillic is OK";       // Cyrillic letters allowed
let नाम = "Devanagari is OK";     // Devanagari allowed
let 姓名 = "Chinese is OK";       // Chinese characters allowed
let 이름 = "Korean is OK";        // Korean characters allowed
let nome = "Accented is OK";     // Accented Latin allowed


// ------------------------------------------------------------
// 10. UNICODE ESCAPE SEQUENCES ARE ALLOWED
// ------------------------------------------------------------
let \u0061 = "a";        // \u0061 is 'a' — valid identifier
let _\u0042 = "B";        // \u0042 is 'B' — valid identifier
let $x = 1;


// ------------------------------------------------------------
// SUMMARY: VALID vs INVALID
// ------------------------------------------------------------

// ✅ VALID
let a = 1;
let _a = 1;
let $a = 1;
let a1 = 1;
let a_b = 1;
let a$b = 1;
let A = 1;
let aA = 1;
let Aa = 1;
let имя = 1;
let \u0041 = 1;          // A

// ❌ INVALID (uncomment any to see SyntaxError)
// let 1a = 1;             // starts with digit
// let a-b = 1;            // contains hyphen
// let a b = 1;            // contains space
// let a@b = 1;            // contains special char @
// let a#b = 1;            // contains special char #
// let a!b = 1;            // contains special char !
// let a%b = 1;            // contains special char %
// let a&b = 1;            // contains special char &
// let a*b = 1;            // contains special char *
// let a+b = 1;            // contains special char +
// let a/b = 1;            // contains special char /
// let a=b = 1;            // contains special char =
// let a?b = 1;            // contains special char ?
// let a:b = 1;            // contains special char :
// let let = 1;            // reserved keyword
// let if = 1;             // reserved keyword
// let class = 1;          // reserved keyword
