import { LightningElement, wire } from 'lwc';
import { reduceErrors } from 'c/ldsUtils';
import TYPE_FIELD from '@salesforce/schema/Lift__c.Type__c';
import NUMBER_OF_TRAININGS_FIELD from '@salesforce/schema/Lift__c.Number_of_trainings__c';
import getLifts from '@salesforce/apex/LiftController.getLifts';

const COLUMNS = [
    { label: 'Type', fieldName: TYPE_FIELD.fieldApiName, type: 'text' },
    { label: 'Number of trainings', fieldName: NUMBER_OF_TRAININGS_FIELD.fieldApiName, type: 'text' },

];
let a = getLifts();
console.log('sisis' + JSON.stringify(a[0]));

export default class LiftList extends LightningElement {
    columns = COLUMNS;
    @wire(getLifts)
    lifts;
    get errors() {
        return (this.lifts.error) ?
            reduceErrors(this.lifts.error) : [];

    }
}