// let -- Block Scoped

let a=10;

let retryCount=0;
retryCount = retryCount + 1;
retryCount = retryCount + 1;
retryCount = retryCount + 1;
retryCount = retryCount + 1;
retryCount = retryCount + 1;
console.log("Retry Attempt Value:" ,retryCount);


// let retryCount = 5; SyntaxError: Identifier 'retryCount' has already been declared

let testStatus="pending";
if(testStatus === "pending"){
    let executionTime=1200;
    console.log("Inside Block:", executionTime);
}

// console.log(executionTime); ReferenceError: executionTime is not defined 
// {} :- Block example
// if (){} :- Block example
// function name (){} :- Block example


// let = loyal (the same variable name cannot be declared more than once in the same block)
// var=variable/triator