function isValidPassword(pw) {
    if (pw.length >= 8 && pw.includes(" ") === false) {
        return true;
    }else {
        return false;
    }
}

console.log(isValidPassword("opposss2026"));
console.log(isValidPassword("posss"));
console.log(isValidPassword("op possssssssss"));
console.log(isValidPassword("123456789"))
console.log(isValidPassword("isfalsemaybe"))