"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generatePassword = void 0;
const defaultConfig = {
    passwordLength: 8,
    includeLowerChar: true,
    includeUpperChar: true,
    includeNumbers: true,
    includeSymbols: true,
    excludeSimilar: true,
    excludeAmbiguous: true,
};
const generatePassword = (config = defaultConfig) => {
    const lowerChars = "abcdefghijklmnopqrstuvwxyz";
    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_-+=[]{}|;:,.<>?";
    const similars_lower = "il";
    const similars_upper = "IO";
    const similars_numbers = "01";
    const similars_symbols = "|";
    const ambiguous = "{}[]()/'\"`~,;:.<>";
    let password = "";
    let array = [];
    if (config.includeLowerChar) {
        array = array.concat([...lowerChars]);
    }
    if (config.includeUpperChar) {
        array = array.concat([...upperChars]);
    }
    if (config.includeNumbers) {
        array = array.concat([...numbers]);
    }
    if (config.includeSymbols) {
        array = array.concat([...symbols]);
    }
    if (!config.excludeSimilar) {
        if (config.includeLowerChar) {
            array = array.concat([...similars_lower]);
        }
        if (config.includeUpperChar) {
            array = array.concat([...similars_upper]);
        }
        if (config.includeNumbers) {
            array = array.concat([...similars_numbers]);
        }
        if (config.includeSymbols) {
            array = array.concat([...similars_symbols]);
        }
    }
    if (!config.excludeAmbiguous && config.includeSymbols) {
        array = array.concat([...ambiguous]);
    }
    const arrayLength = array.length;
    if (arrayLength > 1) {
        for (let i = 0; i < config.passwordLength; i++) {
            const randomIndex = Math.floor(Math.random() * arrayLength);
            password += array[randomIndex];
        }
    }
    return password;
};
exports.generatePassword = generatePassword;
//# sourceMappingURL=generatePassword.js.map