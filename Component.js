sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/Device",
    "sap/ui/model/json/JSONModel"
], function (UIComponent, Device, JSONModel) {
    "use strict";

    return UIComponent.extend("project1.com.anusha.project1.Component", {

        metadata: {
            manifest: "json"
        },

        init: function () {

            
            UIComponent.prototype.init.apply(this, arguments);

            
            var oDeviceModel = new JSONModel(Device);
            oDeviceModel.setDefaultBindingMode("OneWay");
            this.setModel(oDeviceModel, "device");

            
        }

    });
});