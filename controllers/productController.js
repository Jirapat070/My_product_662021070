const pool = require('../db');

const getAllProducts = async (req, res) => {
  try {
    const products = await pool.query('SELECT * FROM Product');
    res.json(products.rows);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const createProduct = async (req, res) => {
  const { product_name, product_type, price, unit } = req.body;
  try {
    const newProduct = await pool.query(
      'INSERT INTO Product (product_name, product_type, price, unit) VALUES ($1, $2, $3, $4) RETURNING *',
      [product_name, product_type, price, unit]
    );
    res.status(201).json(newProduct.rows[0]);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAllProducts,
  createProduct,
};
