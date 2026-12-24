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