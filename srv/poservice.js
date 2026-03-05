const cds = require('@sap/cds');

module.exports = cds.service.impl(async function (srv) {
    // Connect to the external S/4HANA service
    const s4 = await cds.connect.to('purchaseorder');
    const { PurchaseOrderHead } = this.entities;

    this.on('fetchAndSave', async (req) => {
        try {
            // 1. Fetch data from S/4HANA
            const s4Data = await s4.run(SELECT.from('purchaseorder').limit(10));

            // 2. Map and Save to HANA Cloud
            const localRecords = s4Data.map(PurchaseOrderHead => ({
                PurchaseOrder: PurchaseOrderHead.PurchaseOrder,
                PurchaseOrderDate: PurchaseOrderHead.PurchaseOrderDate,
                PurchaseOrderType: PurchaseOrderHead.PurchaseOrderType,
                PurchasingOrganization: PurchaseOrderHead.PurchasingOrganization,
                PurchasingGroup: PurchaseOrderHead.PurchasingGroup,
            }));

            // Use UPSERT to prevent errors on duplicate keys
            await cds.run(UPSERT.into(PurchaseOrderHead).entries(localRecords));
            return `Successfully saved ${localRecords.length} records.`;

        } catch (error) {
            req.error(500, `Error: ${error.message}`);
        }
    });
});
