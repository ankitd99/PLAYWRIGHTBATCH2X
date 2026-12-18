


//Here, the if block has its own let x, separate from the function's let x

function test() {
    let x = 10;

    if (true) {
        let x = 20;
        console.log(x); // 20
    }

    console.log(x); // 10
}

test();

let x = 100; // Global scope

function demo() {
    let x = 50; // Function scope

    if (true) {
        let x = 25; // New block variable
        x = 10;     // Reassign block variable

        console.log(x); // 10
    }

    console.log(x); // 50
}

demo();

console.log(x); // 100