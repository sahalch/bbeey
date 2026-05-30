function login(callback) {
    console.log("Login success");
    callback();
}

function fetchData(callback) {
    console.log("Fetching data");
    callback();
}

function displayData() {
    console.log("Displaying data");
}

login(function () {
    fetchData(function () {
        displayData();
    });
});