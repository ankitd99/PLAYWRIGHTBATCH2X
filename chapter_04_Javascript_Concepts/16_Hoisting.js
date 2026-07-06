//JS Engine
//Line by Line execution as well as JIT

console.log(greeting);
var greeting= ("Hello");
console.log(greeting);


// Behind the Scenes

/*var greeting;  --> hoisted with undefined variable value (empty variable is created automatically)
console.log(greeting); -->undefined
greeting="Hello"; --> assignment stays in place
console.log(greeting); -->"Hello" will be printed
*/