const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use('/data', express.static(path.join(__dirname, '../data')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/posts', require('./routes/posts'));

app.listen(process.env.PORT || 3000, () => console.log('🍳 美食小厨运行在 http://localhost:' + (process.env.PORT || 3000)));
