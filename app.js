const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(express.json());
let products = []
let nextId = 1;

if(fs.existsSync('products.json')) {
    products = JSON.parse(fs.readFileSync('products.json', 'utf8'));
    if(products.length > 0) {
        nextId = Math.max(...products.map(p => p.id)) + 1;
    }
}

function saveProducts() {
    fs.writeFileSync('products.json', JSON.stringify(products, null, 2));
}
app.get('/products', (req, res) => { res.json(products); });

app.post('/products', (req, res) => {
    const { name, price } = req.body;
    const newProduct = { id: nextId++, name, price };
    products.push(newProduct);
    saveProducts();
    res.status(201).json(newProduct);
});

app.get('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);
    if(!product){
        return res.status(404).json({message:'product not found'});
    }
    res.json(product);
});


app.put('/products/:id', (req, res) =>{
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);
    if(!product) {
        return res.status(404).json({message: 'product not found' });
    }
    const {name, price} = req.body;
    product.name = name;
    product.price = price;
    saveProducts();
    res.json(product);
});
app.delete('/products/:id', (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(p => p.id === id);
    if (!product) {
        return res.status(404).json({ message: 'product not found' });
    }
    products = products.filter(p => p.id !== id);
    saveProducts();
    res.json({message: 'product deleted' })
});
app.listen(PORT, () => {
    console.log('Server is running on port ' + PORT);
    });