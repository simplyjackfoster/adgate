"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serverError = exports.badRequest = exports.notFound = exports.created = exports.ok = void 0;
const CORS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
};
function ok(body) {
    return { statusCode: 200, headers: { ...CORS, 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
}
exports.ok = ok;
function created(body) {
    return { statusCode: 201, headers: { ...CORS, 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
}
exports.created = created;
function notFound(message = 'Not found') {
    return { statusCode: 404, headers: CORS, body: JSON.stringify({ error: message }) };
}
exports.notFound = notFound;
function badRequest(message) {
    return { statusCode: 400, headers: CORS, body: JSON.stringify({ error: message }) };
}
exports.badRequest = badRequest;
function serverError(err) {
    console.error(err);
    return { statusCode: 500, headers: CORS, body: JSON.stringify({ error: 'Internal server error' }) };
}
exports.serverError = serverError;
