const Product = require("../../models/product.model");
const filterStatusHelpers = require("../../helpers/filterStatus");
const searchHelpers = require("../../helpers/search");

// [GET] /admin/products
module.exports.index = async (req, res) => {
    const find = {
        deleted: false
    }
    
    // Bộ lọc trạng thái

    const filterStatus = filterStatusHelpers(req.query);

    if(req.query.status) {
        find.status = req.query.status
    }
    
    // End 

    // Tìm kiếm

    const objectSearch = searchHelpers(req.query);

    if(objectSearch.regex) {
        find.title = objectSearch.regex;
    }

    // End 
   
    const products = await Product.find(find);

    res.render("admin/page/products/index", {
        pageTitle: "Danh sách sản phẩm",
        products: products,
        filterStatus: filterStatus,
        keyword: objectSearch.keyword
    });
};