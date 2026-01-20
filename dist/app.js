"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
// create new Express Application
const app = (0, express_1.default)();
// url mapping
const hello = (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html ' });
    res.write('<h1>Hello</h1>');
    res.end();
};
const goodbye = (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html ' });
    res.write('<h1>Goodbye</h1>');
    res.end();
};
const home = (req, res) => {
    if (req.path === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html ' });
        res.write('<h1>Home</h1>');
        res.end();
    }
    else {
        // url was something else we don't have
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.write('<h1>Not Found</h1>');
        res.end();
    }
};
app.use('/hello', hello);
app.use('/goodbye', goodbye);
app.use('/', home);
// start app server
app.listen(4000, () => { console.log('Express up on port 4000'); });
