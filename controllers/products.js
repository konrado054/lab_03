const adminData = require("../routes/admin");
const Product = require('../models/product');

// /admin/add-product => GET
exports.getAddProduct = (req, res, next) => {
    res.render("add-product", {
        pageTitle: "Add Product",
        path: "/admin/add-product",
        formsCSS: true,
        productCSS: true,
        activeAddProduct: true,
    });
}

// /admin/add-product => POST
exports.postAddProduct = async (req, res, next) => {
    const title = req.body.title;
    const image = req.file;
    const price = req.body.price;
    const desc = req.body.desc;
    if(!image){
        return res.status(422).render("add-product", {
            pageTitle: "Add product", path: "/admin/add-product",
            formCSS: true, productCSS: true,
            activeAddProduct: true
        });
    }
    const imageUrl = image.path;
    const product = new Product(title, imageUrl, price, desc);
    await product.save();
    res.redirect('/');
}

exports.getProducts = async (req, res, next) => {
    const products = await Product.fetchAll();
    res.render('shop', {
        prods: products,
        pageTitle: 'Shop',
        path: '/',
        hasProducts: products.length > 0,
        activeShop: true,
        productCSS: true
    });
}