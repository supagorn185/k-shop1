const express = require('express');
const path = require('path');
const router = express.Router();
const app = express();
const port = 3000;
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.status(200);
    res.setHeader('Content-Type', 'text/html');
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
router.get('/product', (req, res) => {    
    res.status(200);
    res.setHeader('Content-Type', 'text/html');
    res.sendFile(path.join(__dirname,'public' , 'product', 'product.html'));
});
router.get('/product/:id', (req, res) => {    
    res.status(200);
    res.setHeader('Content-Type', 'text/html');
    const productId = req.params.id;
    if (productId === '1') {
        res.sendFile(path.join(__dirname,'public' , 'product', 'product1.html'));
    } else if (productId === '2') {
        res.sendFile(path.join(__dirname,'public' , 'product', 'product2.html'));
    } else {
        res.redirect('/product');
    }
    res.sendFile(path.join(__dirname,'public' ,  'product', 'product.html'));
});
app.use('/', router);
app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});
