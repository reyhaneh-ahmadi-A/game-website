let filters = document.querySelectorAll(".order_filter");
let orders = document.querySelectorAll(".order_card");

filters.forEach(function (filter) {

    filter.addEventListener("click", function () {

        filters.forEach(function (item) {
            item.classList.remove("active");
        });

        filter.classList.add("active");

        let status = filter.getAttribute("data-filter");

        orders.forEach(function (order) {

            if (status == "all" || status == order.getAttribute("data-status")) {
                order.style.display = "flex";
            } else {
                order.style.display = "none";
            }

        });

    });

});
// ============== products page ================//
let productFilters = document.querySelectorAll(".product_filter");
let products = document.querySelectorAll(".product_item");
let productsCount = document.querySelector("#products_count");
productFilters.forEach(function (filter) {
    filter.addEventListener("click", function () {
        productFilters.forEach(function (item) {
            item.classList.remove("active");
        });
        filter.classList.add("active");
        let category = filter.getAttribute("data-filter");
        let count = 0;
        products.forEach(function (product) {
            let productCategory = product.getAttribute("data-category");
            if (category === "all" || category === productCategory) {
                product.classList.remove("hide");
                count++;
            } else {
                product.classList.add("hide");
            }
        });
        productsCount.textContent = new Intl.NumberFormat("fa-IR").format(count);
    });
});