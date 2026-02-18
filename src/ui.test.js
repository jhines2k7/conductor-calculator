const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');

describe('Calculator UI Scaffolding', () => {
    test('index.html has a display', () => {
        expect(html).toMatch(/id="display"/);
    });

    test('index.html has number buttons', () => {
        expect(html).toMatch(/data-number="1"/);
        expect(html).toMatch(/data-number="9"/);
    });

    test('index.html has operator buttons', () => {
        expect(html).toMatch(/data-operator="add"/);
    });
});
