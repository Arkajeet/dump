using { purchaseorder } from './external/purchaseorder';
using { s4hconnect as db } from '../db/schema';

service PurchaseOrder {
    @restrict: [
        { grant: 'READ', to: 'Viewer' },
        { grant: ['READ','CREATE', 'UPDATE', 'DELETE'], to: 'Admin' }
    ]


    @odata.draft.enabled : true

    // Expose the local table
    entity PurchaseOrderHead as projection on db.PurchaseOrder;
    
    // Action to trigger data fetch
    action fetchAndSave() returns String;
}