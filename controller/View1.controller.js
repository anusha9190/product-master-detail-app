sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("project1.com.anusha.project1.controller.View1", {

        onItemSelect: function (oEvent) {

            var sSelectedItem = oEvent.getParameter("item").getText();

            var oData = {
                "Wheat Flour": {
                    id: "P102",
                    category: "Grains",
                    price: "₹40 per kg",
                    qty: "300 kg",
                    warehouse: "Warehouse B - Bangalore",
                    supplier: "Fresh Mills Ltd",
                    expiry: "10-11-2026",
                    stock: "In Stock"
                },
                "Sugar": {
                    id: "P103",
                    category: "Sweeteners",
                    price: "₹45 per kg",
                    qty: "200 kg",
                    warehouse: "Warehouse C - Hyderabad",
                    supplier: "Sweet Supply Co.",
                    expiry: "05-09-2027",
                    stock: "Low Stock"
                },
                "Milk": {
                    id: "P104",
                    category: "Dairy",
                    price: "₹60 per liter",
                    qty: "100 liters",
                    warehouse: "Cold Storage - Delhi",
                    supplier: "Daily Dairy Farms",
                    expiry: "28-02-2026",
                    stock: "In Stock"
                },"Eggs": {
                    id: "P104",
                    category: "Stores",
                    price: "₹",
                    qty: "100 liters",
                    warehouse: "Cold Storage - Delhi",
                    supplier: "Daily Dairy Farms",
                    expiry: "28-02-2026",
                    stock: "In Stock"
                },
               "Eggs": {
    id: "P105",
    category: "Poultry",
    price: "₹6 per piece",
    qty: "500 pieces",
    warehouse: "Cold Storage - Hyderabad",
    supplier: "Fresh Farm Poultry",
    expiry: "10-03-2026",
    stock: "In Stock"
},

"Cooking Oil": {
    id: "P106",
    category: "Grocery",
    price: "₹150 per liter",
    qty: "200 liters",
    warehouse: "Dry Storage - Mumbai",
    supplier: "Healthy Oils Pvt Ltd",
    expiry: "15-08-2026",
    stock: "In Stock"
},

"Tomatoes": {
    id: "P107",
    category: "Vegetables",
    price: "₹40 per kg",
    qty: "300 kg",
    warehouse: "Fresh Produce Storage - Bangalore",
    supplier: "Green Valley Farms",
    expiry: "05-03-2026",
    stock: "In Stock"
},

"Onions": {
    id: "P108",
    category: "Vegetables",
    price: "₹30 per kg",
    qty: "400 kg",
    warehouse: "Dry Vegetable Storage - Nashik",
    supplier: "Agro Harvest Suppliers",
    expiry: "20-04-2026",
    stock: "In Stock"
},

"Potatoes": {
    id: "P109",
    category: "Vegetables",
    price: "₹25 per kg",
    qty: "600 kg",
    warehouse: "Root Storage - Punjab",
    supplier: "Farm Fresh Produce",
    expiry: "30-04-2026",
    stock: "In Stock"
}
            };

            var oProduct = oData[sSelectedItem];

            if (oProduct) {
                this.byId("productName").setText("Product Name: " + sSelectedItem);
                this.byId("productId").setText("Product ID: " + oProduct.id);
                this.byId("productCategory").setText("Category: " + oProduct.category);
                this.byId("productPrice").setText("Price: " + oProduct.price);
                this.byId("productQty").setText("Quantity Available: " + oProduct.qty);
                this.byId("productWarehouse").setText("Warehouse: " + oProduct.warehouse);
                this.byId("productSupplier").setText("Supplier: " + oProduct.supplier);
                this.byId("productExpiry").setText("Expiry Date: " + oProduct.expiry);
                this.byId("productStock").setText("Stock Status: " + oProduct.stock);
            }

        }

    });
});