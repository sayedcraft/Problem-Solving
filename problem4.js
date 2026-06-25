function isPalindrome(str) {
    let reversed = str.split('').reverse().join('');
    return str === reversed ? "Palindrome" : "Not a Palindrome";
}

console.log("Palindrome:", isPalindrome("madam"));