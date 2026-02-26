const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 1. Database Connection
const sequelize = new Sequelize('machine_test_db', 'root', 'root', {
    host: 'localhost',
    dialect: 'mysql',
    logging: false // Keeps your console clean
});

// 2. Models
const Category = sequelize.define('Category', { 
    categoryName: { type: DataTypes.STRING, allowNull: false } 
});
const Product = sequelize.define('Product', { 
    productName: { type: DataTypes.STRING, allowNull: false } 
});

// Relationships
Category.hasMany(Product, { foreignKey: 'categoryId', onDelete: 'CASCADE' });
Product.belongsTo(Category, { foreignKey: 'categoryId' });

// 3. API Routes

// GET Categories
app.get('/api/categories', async (req, res) => {
    try {
        const categories = await Category.findAll();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: "Error fetching categories", error });
    }
});

// POST Category
app.post('/api/categories', async (req, res) => {
    try {
        const category = await Category.create(req.body);
        res.status(201).json(category);
    } catch (error) {
        res.status(400).json({ message: "Error creating category", error });
    }
});

// GET Products with JOIN & Pagination
app.get('/api/products', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const pageSize = 10;
        const offset = (page - 1) * pageSize;

        // findAndCountAll is perfect for pagination
        const { count, rows } = await Product.findAndCountAll({
            include: [{ model: Category, attributes: ['categoryName'] }],
            limit: pageSize,
            offset: offset,
            order: [['id', 'DESC']] // Shows newest products first
        });

        res.json({
            totalRecords: count,
            totalPages: Math.ceil(count / pageSize),
            data: rows
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching products", error });
    }
});

// POST Product
app.post('/api/products', async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: "Error creating product", error });
    }
});

// Sync and Start
sequelize.sync()
    .then(() => {
        app.listen(3000, () => console.log("Server running on http://localhost:3000"));
    })
    .catch(err => console.error("Database sync failed:", err));