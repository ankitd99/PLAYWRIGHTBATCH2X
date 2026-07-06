var v = 10;
let c = 18;
const d = 3.14;

var browser = "Chrome";
var browser = "Firefox"; // redeclartion allowed
browser = "Edge"; // reassignment allowed

var testcases =["login", "logout","signup"];

for (var i=0; i<testcases.length; i++){
    console.log("Running Test:",testcases[i]);
}
console.log("Loop counter leak outside:", i);


//how to create function

/*console.log("Hi Ankit");
console.log("Hi Ankit");
console.log("Hi Ankit");
*/
// instead of calling every line again and again we will create function 

function say(){
 console.log("Hi Ankit");   
}

say();
say();
say();
say();
say();