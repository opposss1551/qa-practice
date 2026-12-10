function add(a,b) {
    return a + b;
}

function isValidPassword(pw) {
    if (pw.length >= 8 && pw.includes(" ") === false) {
        return true;
    }else {
        return false;
    }
}

function check(actual, expected, label) {
    if (actual === expected) {
        console.log(`PASS ${label}`)
    }else {
        console.log(`FAIL ${label}`)
    }
}

check(add(2,3), 5, "add 2+3")
check(add(-1,3), 2, "add -1+3")
check(add(0,3), 99, "add 0+3")

check(isValidPassword("opposss123"), true, "opposss123")
check(isValidPassword("oo12"), false, "oo12")
check(isValidPassword("1234567"), false,"1234567")
check(isValidPassword("12345678"), false,"12345678")