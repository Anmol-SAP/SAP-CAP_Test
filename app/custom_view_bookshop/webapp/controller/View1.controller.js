

sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/core/Fragment",
    "sap/m/MessageToast",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller, MessageBox, Fragment, MessageToast, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("customviewbookshop.controller.View1", {
        onInit() {
        },

        onSubmit: function () {
            var title = this.getView().byId("_IDGenInput1").getValue();
            var Author = this.getView().byId("_IDGenInput2").getValue();
            var Price = this.getView().byId("_IDGenInput").getValue();
            var Stock = this.getView().byId("_IDGenInput3").getValue();
            var Location = this.getView().byId("_IDGenInput4").getValue();
            var Genre = this.getView().byId("_IDGenInput5").getValue();
            var oModel = this.getView().getModel();
            var oContext = oModel.bindList("/Books").create({
                "title": title,
                "author": Author,
                "price": Price,
                "stock": Stock,
                "location": Location,
                "genre": Genre
            });
            oContext.created().then(() => {
                MessageBox.success("Product Added Successfully");
            }).catch((err) => {
                MessageBox.error("Product not added there is an error");
                console.error("Error adding Item :" + err);
            });
        },

        onCollapseExpandPress: function () {
            const oSideNavigation = this.byId("sideNavigation"),
                bExpanded = oSideNavigation.getExpanded();

            oSideNavigation.setExpanded(!bExpanded);
        },

        onAddBookPress: function () {
            this.hideAllPanels();
            var oPanel = this.getView().byId("_IDGenPanel");
            oPanel.setVisible(true);
        },
        onViewBookPress: function () {
            this.hideAllPanels();
            var oPanel = this.getView().byId("_IDGenPanel1");
            oPanel.setVisible(true);
        },


        hideAllPanels: function () {
            this.getView().byId("_IDGenPanel").setVisible(false);
            this.getView().byId("_IDGenPanel1").setVisible(false);
            this.getView().byId("_IDGenPanel2").setVisible(false);
        },



        onActionPressed: function (oEvent) {
            var oButton = oEvent.getSource();
            var oContext = oButton.getBindingContext();
            this._oSelectedContext = oContext;

            if (!this._oActionSheet) {
                Fragment.load({
                    id: this.getView().getId(),
                    name: "customviewbookshop.view.ActionSheet",
                    controller: this
                }).then(function (oActionSheet) {
                    this._oActionSheet = oActionSheet;
                    this.getView().addDependent(this._oActionSheet);
                    this._oActionSheet.openBy(oButton);
                }.bind(this));
            } else {
                this._oActionSheet.close();
                this._oActionSheet.openBy(oButton);
            }
        },

        onDeletePress: function () {
            var oContext = this._oSelectedContext;

            MessageBox.confirm("Are you sure you want to delete this book?", {
                actions: [MessageBox.Action.YES, MessageBox.Action.NO],
                onClose: function (oAction) {
                    if (oAction === MessageBox.Action.YES) {
                        // Code to delete the book using sBookId
                        oContext.delete("$direct").then(function () {
                            MessageBox.success("Book deleted successfully.");
                        }).catch(function (oError) {
                            MessageBox.error("Error while deleting the book.");
                        });
                    }
                }
            });
        },

        /* onEditPress: function(){
            var oData = this._oSelectedContext.getObject();
            MessageToast.show("Edit action for Item Id: "+oData.ID);
            this.hideAllPanels();
            var oPanel = this.getView().byId("_IDGenPanel2");
            oPanel.setVisible(true);
        
        }, */

        onEditPress: function () {
            var oUser = this._oSelectedContext.getObject();

            this.hideAllPanels();
            this.getView().byId("_IDGenPanel2").setVisible(true);

            this.getView().byId("_IDGenInput0edit").setValue(oUser.ID);
            this.getView().byId("_IDGenInput1edit").setValue(oUser.title);
            this.getView().byId("_IDGenInput2edit").setValue(oUser.author);
            this.getView().byId("_IDGenInputedit").setValue(oUser.price);
            this.getView().byId("_IDGenInput3edit").setValue(oUser.stock);
            this.getView().byId("_IDGenInput4edit").setValue(oUser.location);
            this.getView().byId("_IDGenInput5edit").setValue(oUser.genre);
        },

 onUpdate: function () {
    var oView = this.getView();
    var oContext = this._oSelectedContext; // ✅ correct context

    oView.setBusy(true);

    oContext.setProperty("title", oView.byId("_IDGenInput1edit").getValue());
    oContext.setProperty("author", oView.byId("_IDGenInput2edit").getValue());
    oContext.setProperty("price", oView.byId("_IDGenInputedit").getValue());
    oContext.setProperty("stock", oView.byId("_IDGenInput3edit").getValue());
    oContext.setProperty("location", oView.byId("_IDGenInput4edit").getValue());
    oContext.setProperty("genre", oView.byId("_IDGenInput5edit").getValue());

    this.getView().getModel().submitBatch("auto").then(() => {
        oView.setBusy(false);
        MessageBox.success("Data updated successfully");
    }).catch((err) => {
        oView.setBusy(false);
        MessageBox.error("Error updating data: " + err.message);
    });
}



    });
});