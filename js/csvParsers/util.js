"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateFileName = generateFileName;
function generateFileName(fileName) {
    return fileName
        .replace(/<[^>]+>/g, '')
        .replace(/\s/g, '_')
        .replace(/[^0-9a-zA-Z_]/g, '')
        .toLocaleLowerCase();
}
