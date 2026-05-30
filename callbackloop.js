function show(arr, callback) {
    arr.forEach(callback);
}

function callback(item) {
    console.log("Number:", item);
}
show([1, 2, 3], callback);