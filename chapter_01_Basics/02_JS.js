// stage 1 --> Tokenization + Lexical Analysis + AST + Interpreter 
let a = 9;
console.log(a);

// stage 2 --> Optimization is req so understand Profiler + JIT + Hotcode + Turbofan 
for (let a = 0; a < 100000; a++){
    console.log(a);
    print();
}
function print ()
{
    console.log("Hello");
}