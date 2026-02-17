/**
 * Converts a string to camelCase format.
 * 
 * This function takes a string with various separators (spaces, hyphens, underscores)
 * and converts it to camelCase, where the first word is lowercase and subsequent words
 * have their first letter capitalized.
 * 
 * @function toCamelCase
 * @param {string} input - The input string to convert. Must be a non-empty string.
 * @returns {string} The converted camelCase string.
 * @throws {Error} If input is a number.
 * @throws {Error} If input is not a string.
 * @throws {Error} If input is an empty string.
 * 
 * @example
 * toCamelCase('firstname'); // Returns: 'firstname'
 * toCamelCase('another Example of a_given_String'); // Returns: 'anotherExampleOfAGivenString'
 * toCamelCase('hello-world'); // Returns: 'helloWorld'
 */

/**
 * Converts a string to dot.case format.
 * 
 * This function takes a string with various separators (spaces, hyphens, underscores)
 * and converts it to dot.case, where words are separated by dots and all letters
 * are lowercase.
 * 
 * @function toDotCase
 * @param {string} input - The input string to convert. Must be a non-empty string.
 * @returns {string} The converted dot.case string.
 * @throws {Error} If input is a number.
 * @throws {Error} If input is not a string.
 * @throws {Error} If input is an empty string.
 * 
 * @example
 * toDotCase('firstname'); // Returns: 'firstname'
 * toDotCase('another Example of a_given_String'); // Returns: 'another.example.of.a.given.string'
 * toDotCase('hello-world'); // Returns: 'hello.world'
 */
function toCamelCase(input) {
    // Error handling for numeric inputs
    if (typeof input === 'number') {
        throw new Error('Input must be a string, not a number');
    }

    // Check if input is a string
    if (typeof input !== 'string') {
        throw new Error('Input must be a string');
    }

    // Check if string is empty
    if (input.trim().length === 0) {
        throw new Error('Input cannot be an empty string');
    }

    // Replace spaces, hyphens, and underscores with spaces for splitting
    const words = input.split(/[\s\-_]+/).filter(word => word.length > 0);

    // Convert to camelCase
    return words
        .map((word, index) => {
            const lowerWord = word.toLowerCase();
            // Capitalize first letter of all words except the first one
            return index === 0
                ? lowerWord
                : lowerWord.charAt(0).toUpperCase() + lowerWord.slice(1);
        })
        .join('');
}

// Example usage:
console.log(toCamelCase('firstname')); // firstName
console.log(toCamelCase('another Example of a_given_String')); // anotherExampleOfAGivenString
console.log(toCamelCase('hello-world')); // helloWorld

try {
    toCamelCase(4);
} catch (error) {
    console.error(error.message); // Input must be a string, not a number
}

function toDotCase(input) {
    // Error handling for numeric inputs
    if (typeof input === 'number') {
        throw new Error('Input must be a string, not a number');
    }

    // Check if input is a string
    if (typeof input !== 'string') {
        throw new Error('Input must be a string');
    }

    // Check if string is empty
    if (input.trim().length === 0) {
        throw new Error('Input cannot be an empty string');
    }

    // Replace spaces, hyphens, and underscores with spaces for splitting
    const words = input.split(/[\s\-_]+/).filter(word => word.length > 0);

    // Convert to dot.case
    return words
        .map(word => word.toLowerCase())
        .join('.');
}

// Example usage:
console.log(toDotCase('firstname')); // firstname
console.log(toDotCase('another Example of a_given_String')); // another.example.of.a.given.string
console.log(toDotCase('hello-world')); // hello.world

try {
    toDotCase(4);
} catch (error) {
    console.error(error.message); // Input must be a string, not a number
}



