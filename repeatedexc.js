function repeat(times, callback) {
    for (let i = 0; i < times; i++) {
        callback();
    }
}

function hello() {
    console.log("Hello");
}

repeat(3, hello);