// Pure counting rule of the Folder Scanner page, kept apart from the DOM so it
// can be tested (node --test tests/). Input: the webkitRelativePath of every
// file the user picked ("<picked>/<sub>/.../<file>"). Output: per first-level
// sub-folder counts, the family badge (name prefix before the first dot), and
// the files lying directly in the picked folder. Refusal over fabrication:
// nothing here is guessed -- every number is a count of the paths passed in.
(function (root) {
    function countFolders(paths) {
        const list = Array.from(paths || []);
        if (list.length === 0) return { root: null, folders: [], loose: 0, total: 0 };
        const top = list[0].split('/')[0];
        const perFolder = new Map();
        let loose = 0;
        for (const p of list) {
            const parts = p.split('/');
            if (parts.length <= 2) { loose++; continue; }
            perFolder.set(parts[1], (perFolder.get(parts[1]) || 0) + 1);
        }
        const folders = Array.from(perFolder.keys())
            .sort((a, b) => a.localeCompare(b))
            .map(name => ({ name, count: perFolder.get(name),
                            family: name.includes('.') ? name.split('.')[0] : null }));
        return { root: top, folders, loose, total: list.length };
    }
    if (typeof module === 'object' && module.exports) module.exports = { countFolders };
    else root.FolderCount = { countFolders };
})(typeof self !== 'undefined' ? self : this);
