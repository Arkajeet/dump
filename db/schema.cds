namespace s4hconnect;

entity PurchaseOrder

{

    key PurchaseOrder : String(10);
       PurchaseOrderDate: String(10);
       PurchaseOrderType : String(4);
       PurchasingOrganization : String(4);
       PurchasingGroup : String(3);
}

