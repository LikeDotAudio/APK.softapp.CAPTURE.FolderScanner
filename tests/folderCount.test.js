// node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const { countFolders } = require('../folderCount.js');

test('empty pick counts nothing', () => {
    assert.deepStrictEqual(countFolders([]), { root: null, folders: [], loose: 0, total: 0 });
});

test('groups by first sub-folder, sorts, badges the family prefix', () => {
    const r = countFolders([
        'Softapps/CAPTURE.OCR/README.md',
        'Softapps/CAPTURE.OCR/Documentation/a.md',
        'Softapps/AUDIO.Sampler/index.html',
        'Softapps/plain/x.txt',
        'Softapps/top.txt',
    ]);
    assert.strictEqual(r.root, 'Softapps');
    assert.strictEqual(r.total, 5);
    assert.strictEqual(r.loose, 1);
    assert.deepStrictEqual(r.folders, [
        { name: 'AUDIO.Sampler', count: 1, family: 'AUDIO' },
        { name: 'CAPTURE.OCR', count: 2, family: 'CAPTURE' },
        { name: 'plain', count: 1, family: null },
    ]);
});
