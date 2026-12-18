// best practice use variable name in lowercase
var name ="Ankit";

// ============================================================
// 1. CAMEL CASE
// ------------------------------------------------------------
// Starts with lowercase, each subsequent word starts with uppercase.
// No underscores, no spaces, no hyphens.
// Most commonly used for variables and functions in JavaScript.
// Example: firstName, lastName, getUserData, isLoggedIn
// ============================================================
var firstName="Ankit";
var lastName="Dwivedi"; // Camel Case

// ============================================================
// 2. SNAKE CASE
// ------------------------------------------------------------
// All lowercase letters with underscores between words.
// Commonly used in Python, PHP, and sometimes in JS constants/config.
// Not the standard convention for JS variables/functions but valid.
// Example: full_name, user_id, total_amount
// ============================================================
var full_Name= "Ankit Dwivedi"; // Snake Case

// ============================================================
// 3. PASCAL CASE (Upper Camel Case)
// ------------------------------------------------------------
// Starts with uppercase, each subsequent word starts with uppercase.
// Used primarily for Class names, Constructor functions, React Components.
// Example: Person, UserProfile, HttpRequest, MyComponent
// ============================================================
var FullName = "Ankit Dwivedi"; // Pascal Case

// ============================================================
// 4. SCREAMING SNAKE CASE (UPPER CASE WITH UNDERSCORES)
// ------------------------------------------------------------
// All uppercase letters with underscores between words.
// Conventionally used for constants and environment variables.
// Values that should not change during execution.
// Example: MAX_SIZE, API_KEY, PI_VALUE, DATABASE_URL
// ============================================================
var FULL_NAME = "Ankit Dwivedi"; // Screaming Snake Case (Constants)

// ============================================================
// 5. LOWER CASE / FLAT CASE
// ------------------------------------------------------------
// All lowercase, no separators between words.
// Harder to read for multi-word identifiers.
// Rarely used for multi-word identifiers, common for single words.
// Example: name, count, totalamount, productcategory
// ============================================================
var fullname = "ankitdwivedi"; // Lower Case / Flat Case

// ============================================================
// 6. CAMEL CASE (ALTERNATE EXAMPLES)
// ------------------------------------------------------------
// Same as section 1 — just additional examples showing the pattern.
// The JavaScript community standard for naming variables and functions.
// ============================================================
var userName = "Ankit Dwivedi"; // camelCase

// ============================================================
// 7. PASCAL CASE (ALTERNATE EXAMPLES)
// ------------------------------------------------------------
// Same as section 3 — additional examples.
// Always start with a capital letter.
// ============================================================
var UserName = "Ankit Dwivedi"; // PascalCase

// ============================================================
// 8. UNDERSCORE PREFIX (PRIVATE BY CONVENTION)
// ------------------------------------------------------------
// Leading underscore indicates "private" or "internal" by convention.
// JavaScript does NOT enforce privacy; it's just a developer agreement.
// Tells other developers: "Don't use this directly from outside."
// Common in classes and modules.
// Example: _count, _internalMethod, _cacheData
// ============================================================
var _privateVar = "private"; // Underscore Prefix (private by convention)

// ============================================================
// 9. DOLLAR PREFIX ($)
// ------------------------------------------------------------
// Historically used for jQuery objects and DOM elements.
// Also used by some libraries (Angular, Vue) for reactive variables.
// Valid in JS identifiers: can be first character or anywhere inside.
// Example: $button, $container, $scope, $$v (Vue internal)
// ============================================================
var $jqueryVar = "jquery"; // Dollar Prefix (jQuery convention)

// ============================================================
// 10. KEBAB CASE (NOT VALID AS JS IDENTIFIER)
// ------------------------------------------------------------
// Lowercase words separated by hyphens.
// Commonly used in CSS class names, HTML attributes, file names, URLs.
// NOT VALID in JavaScript variable/function names because hyphen is
// interpreted as the subtraction operator.
// Example (CSS): .my-class, #main-header, data-user-id
// ============================================================
// var full-name = "Ankit Dwivedi"; // Kebab Case — NOT VALID as JS identifier

// ============================================================
// 11. HUNGARIAN NOTATION
// ------------------------------------------------------------
// Variable name is prefixed with one or more lowercase letters
// indicating the data type or kind of variable.
// System Hungarian: prefix denotes the actual data type.
// Apps Hungarian: prefix denotes the logical purpose or content.
// Rarely used in modern JavaScript but still seen in legacy code.
// Examples: strName (string), bIsReady (boolean), nCount (number),
// aItems (array), oUser (object), elButton (DOM element)
// ============================================================
var strName = "Ankit";          // str = string
var nAge = 30;                    // n = number
var bIsActive = true;             // b = boolean
var aColors = ["red", "blue"];    // a = array
var oPerson = { name: "Ankit" };  // o = object
var elHeader = null;              // el = DOM element
var fnCallback = function() {};   // fn = function
