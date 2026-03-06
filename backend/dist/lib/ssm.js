"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getConfig = void 0;
const client_ssm_1 = require("@aws-sdk/client-ssm");
const ssm = new client_ssm_1.SSM({});
let _config = null;
async function getConfig() {
    if (_config)
        return _config;
    const prefix = process.env.SSM_PREFIX || '/adgate/prod/';
    const { Parameters } = await ssm.getParametersByPath({
        Path: prefix,
        WithDecryption: true,
    });
    const parameters = Object.fromEntries((Parameters ?? []).map((p) => [p.Name.split('/').pop(), p.Value]));
    _config = parameters;
    return _config;
}
exports.getConfig = getConfig;
