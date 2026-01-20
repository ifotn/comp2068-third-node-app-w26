import express, { Application, Request, Response } from 'express';

// create new Express Application
const app: Application = express();

// url mapping
const hello = (req: Request, res: Response) => {
    res.writeHead(200, { 'Content-Type': 'text/html '});
    res.write('<h1>Hello</h1>');
    res.end();
};

const goodbye = (req: Request, res: Response) => {
    res.writeHead(200, { 'Content-Type': 'text/html '});
    res.write('<h1>Goodbye</h1>');
    res.end();
};

const home = (req: Request, res: Response) => {
    if (req.path === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html '});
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
app.listen(4000, () => { console.log('Express up on port 4000')} );