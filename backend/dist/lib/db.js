"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDb = void 0;
const serverless_1 = require("@neondatabase/serverless");
let _sql = null;
function getDb() {
    if (!_sql) {
        const url = process.env.DATABASE_URL;
        if (!url)
            throw new Error('DATABASE_URL not set');
        _sql = (0, serverless_1.neon)(url);
    }
    return _sql;
}
exports.getDb = getDb;
