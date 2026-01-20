import express, { Application } from 'express';

// create new Express Application
const app: Application = express();

// start app server
app.listen(4000, () => { console.log('Express up on port 4000')} );