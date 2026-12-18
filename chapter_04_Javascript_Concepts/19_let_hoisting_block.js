// Let is Block-Scoped

let x ="Global";
if(true){
    //console.log(x); ReferenceError: Cannot access 'x' before initialization -> here "GLobal" will not be printed because we are using block
    
    let x ="block";

    console.log(x);
    
}
