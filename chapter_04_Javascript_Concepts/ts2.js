function test() {
    var a = 10;
    let b = 20;
    const c = 30;
}
test();

console.log(a); // ReferenceError
console.log(b); // ReferenceError
console.log(c); // ReferenceError