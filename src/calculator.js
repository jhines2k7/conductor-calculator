(function (root, factory) {
    if (typeof define === 'function' && define.amd) {
        define([], factory);
    } else if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.Calculator = factory();
    }
}(typeof self !== 'undefined' ? self : this, function () {
    /**
     * Adds two numbers.
     */
    function add(a, b) {
        return a + b;
    }

    /**
     * Subtracts the second number from the first.
     */
    function subtract(a, b) {
        return a - b;
    }

    /**
     * Multiplies two numbers.
     */
    function multiply(a, b) {
        return a * b;
    }

    /**
     * Divides the first number by the second.
     */
    function divide(a, b) {
        if (b === 0) {
            throw new Error('Division by zero');
        }
        return a / b;
    }

    return { add, subtract, multiply, divide };
}));
