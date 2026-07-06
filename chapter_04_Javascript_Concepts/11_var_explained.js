var a =10; //Global Scope

// var is function scoped

console.log(a); //Global Scope

function printHello(){
    console.log("Hello Ankit");
    var a=20; //Local Scope
    console.log(a);

    if(true){
        var a = 30;
        console.log(a);
    }
}

printHello();

//var :- is not trust worthy,dual faced 