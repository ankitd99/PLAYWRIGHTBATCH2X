var v = 10;
let c = 18;
const d = 3.14;

var browser = "Chrome";
var browser = "Firefox"; // redeclartion allowed
browser = "Edge"; // reassignment allowed

// for,functions
var testCases = [ "login", "logout", "signup" ];

for ( var i = 0; i < testCases.length; i++ ) {
    console.log( "Running Test:", testCases[ i ] );
}
console.log("Loop counter leak outside:", i);


//how to create function

/*console.log("Hi Ankit");
console.log("Hi Ankit");
console.log("Hi Ankit");
*/
// instead of calling every line again and again we will create function 
// below is how function is declared
function say(){
 console.log("Hi Ankit");   
}
// below is how function is called
say();
say();
say();
say();
say();