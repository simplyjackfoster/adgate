"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStripe = void 0;
// Lazy Stripe client — only initialised in functions that need it,
// so the scan Lambda cold-start is not affected.
let _stripe = null;
async function getStripe() {
    if (_stripe)
        return _stripe;
    const Stripe = (await Promise.resolve().then(() => __importStar(require('stripe')))).default;
    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey)
        throw new Error('STRIPE_SECRET_KEY is not set');
    _stripe = new Stripe(secretKey, { apiVersion: '2023-10-16' });
    return _stripe;
}
exports.getStripe = getStripe;
