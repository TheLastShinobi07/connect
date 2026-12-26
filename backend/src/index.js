const express = require('express');
const fs = require('fs');
const path = require('path');


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const authRoutes = require('./modules/auth/auth.routes');
const contactRoutes = require('./modules/contacts/contacts.routes');
const messageRoutes = require('./modules/messages/messages.routes');

app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/messages', messageRoutes);

app.get('/', (req, res)=>{
    const htmlPath = path.join(__dirname, 'views', 'api.list.html');

    const html = fs.readFileSync(htmlPath, 'utf8');

    res.type('html').send(html);
})


module.exports = app;