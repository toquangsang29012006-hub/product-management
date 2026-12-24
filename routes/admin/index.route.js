const systemConfig = require("../../config/system");
const dashboardRoute = require("../../routes/admin/dashboard.route") 
const productRoute = require("../../routes/admin/product.route");

module.exports = (app) => {
    const PATH_ADMIN = systemConfig.prefixAdmin;

    app.use(PATH_ADMIN + "/dashboard", dashboardRoute);

    app.use(PATH_ADMIN + "/products", productRoute);
}