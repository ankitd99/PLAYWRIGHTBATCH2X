console.log(c);
console.log("hello I'm a string");
console.log("hello I'm a string");
console.log("hello I'm a string");
console.log("hello I'm a string");
console.log("hello I'm a string");
/* From line 2 to 8 "c" is in TDZ meaning we need to declare variable before using it in case of var --> undefined error is thrown &
in case of let --> reference error is thrown(intialization is must) */ 

let c = "ankit";
console.log(c);