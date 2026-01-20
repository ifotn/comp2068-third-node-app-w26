"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
// create new Express Application
const app = (0, express_1.default)();
// start app server
app.listen(4000, () => { console.log('Express up on port 4000'); });
