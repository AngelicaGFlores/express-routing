const express = require('express');

const PORT = 4000;

const app = express();
app.use(express.json())

// =====Routes======
app.get('/', (req, res) => {
    res.send('<h1>Hello From Express! </h1>')
});

app.get('/products/:productId', (req, res) => {
    console.log(req.params);
    res.send('Sending all products...');
})

//

app.get("/products/:productId", (req, res) => {
    console.log(req.params);
    res.send(`Sending data for product with id: ${req.params.productId}`);
})

app.post("/products", (req, res) => {
    console.log(req.body)
    res.send("product created")
})




app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`);
});