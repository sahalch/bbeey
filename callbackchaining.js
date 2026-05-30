function login(callback) {
    console.log("Login");
    callback();
}

function fetchData(callback) {
    console.log("Fetch data");
    callback();
}

function displayData() {
    console.log("Display data");
}

login(function () {
    fetchData(function () {
        displayData();
    });
});