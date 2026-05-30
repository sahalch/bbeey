const checkPassword = function(password) {
    if (password.length >= 8 && password) {
        return "Strong Password";
    } else {
        return "Weak Password";
    }
};

console.log(checkPassword("abcd1234"));