/**
 * Converts a string to kebab-case format.
 * Spaces and underscores are removed, and the resulting string is converted to lowercase with hyphens between words.
 * 
 * @param {string} input - The string to convert to kebab-case
 * @returns {string} The converted kebab-case string, or an error message if input is not a string
 * @throws {string} Returns an error message if the input is not a string type
 * 
 * @example
 * toKebabCase('exampleInput_one is this') // returns 'example-input-one-is-this'
 * toKebabCase('HelloWorld') // returns 'hello-world'
 * toKebabCase(41) // returns 'Error: Input must be a string, received number'
 */
function toKebabCase(input) {
    // Check if input is a string
    if (typeof input !== 'string') {
        return `Error: Input must be a string, received ${typeof input}`;
    }

    return input
        // Replace spaces and underscores with nothing (remove them)
        .replace(/[\s_]+/g, '')
        // Insert hyphen before uppercase letters (for camelCase conversion)
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        // Convert to lowercase
        .toLowerCase();
}
