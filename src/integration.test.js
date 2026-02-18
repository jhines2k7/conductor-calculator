const fs = require('fs');
const path = require('path');

describe('UI Integration Requirements', () => {
    test('ui.js exists', () => {
        expect(fs.existsSync(path.resolve(__dirname, 'ui.js'))).toBe(true);
    });

    test('ui.js implements event listeners', () => {
        const content = fs.readFileSync(path.resolve(__dirname, 'ui.js'), 'utf8');
        expect(content).toMatch(/addEventListener/);
        expect(content).toMatch(/data-number/);
        expect(content).toMatch(/data-operator/);
    });
});
