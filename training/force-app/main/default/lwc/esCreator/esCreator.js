import { LightningElement, api, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import EXERCISE_OBJECT from '@salesforce/schema/Exercise__c';
import LIFT_OBJECT from '@salesforce/schema/Exercise__c.Lift2__c';
import TRAINING_FIELD from '@salesforce/schema/Exercise__c.Training__c';
import WEIGHT_FIELD from '@salesforce/schema/Exercise__c.Weight__c';
import NUMBER_OF_SETS from '@salesforce/schema/Exercise__c.Number_of_sets__c';
import NUMBER_OF_REPS from '@salesforce/schema/Exercise__c.Number_of_reps__c';
//import getEsLifts from '@salesforce/apex/programController.getProgramLifts';
import getLeatestExerciseData from '@salesforce/apex/programController.getLeatestExerciseData';

const PROGRAM = 'ES';

export default class EsCreator extends LightningElement {
    objectApiName = EXERCISE_OBJECT;
    liftField = LIFT_OBJECT;
    liftTraining = TRAINING_FIELD;
    liftWeight = WEIGHT_FIELD;
    liftSets = NUMBER_OF_SETS;
    liftReps = NUMBER_OF_REPS;

    @api recordId;
    esExercises;

    @wire(getLeatestExerciseData, { program: PROGRAM })
    wiredLeatestExerciseData({ data, error }) {
        if (data) {
            this.esExercises = Object.values(data);
            //console.log('esExercises :' + JSON.stringify(this.esExercises));
        }
        else if (error) {
            console.log('error: ' + JSON.stringify(error));
        }
    }


    handleSuccess(onsuccess) {
        const toastEvent = new ShowToastEvent({
            title: "Record created",
            //message: "Record ID: " + onsuccess.detail.id,
            variant: "success"
        });
        this.dispatchEvent(toastEvent);
    }
}