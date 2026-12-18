var a=10; //GLobal Scope
console.log(a);
//Definiton of Function

function printHello(){
    console.log("Hello Ankit");
    var a =20; //Local Scope
    console.log(a);
    if (true){
        var a =30;
        console.log(a);
    }
    console.log("F :-",a);
}
console.log("G :-",a);
printHello();



// why "F :- 30" is printed because it picks latest value assigned strange concept and the reason var is not used more 