const dotenv = require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const productRoutes = require('./routes/product.route.js');
const connectDB = require('./config/db.js');

const PORT = process.env.PORT || 4000;
const app = express();

//Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

//Connect to MongoDB
connectDB();

//Routes
app.use('/api/products', productRoutes);


//Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
