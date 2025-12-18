import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import DIET_ENTRY_OBJECT from '@salesforce/schema/Diet_entry__c';
import GREENS_FIELD from '@salesforce/schema/Diet_entry__c.Greens__c';
import PROTEIN_FIELD from '@salesforce/schema/Diet_entry__c.Protein__c';
import STRICTNESS_FIELD from '@salesforce/schema/Diet_entry__c.Strictness__c';

export default class ReadinessCreator extends LightningElement {
    object = DIET_ENTRY_OBJECT;
    fields = [STRICTNESS_FIELD, GREENS_FIELD, PROTEIN_FIELD];
    handleSuccess(success) {
        const toastEvent = new ShowToastEvent({
            title: "Record created",
            message: "Record ID: " + success.detail.id,
            variant: "success"
        });
        this.dispatchEvent(toastEvent);
    }
}