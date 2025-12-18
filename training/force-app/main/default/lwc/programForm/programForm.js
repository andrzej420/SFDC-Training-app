import { LightningElement, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import EXERCISE_OBJECT from '@salesforce/schema/Exercise__c';
import LIFT_OBJECT from '@salesforce/schema/Exercise__c.Lift2__c';
import TRAINING_FIELD from '@salesforce/schema/Exercise__c.Training__c';
import WEIGHT_FIELD from '@salesforce/schema/Exercise__c.Weight__c';
import PREVIOUS_WEIGHT_FIELD from '@salesforce/schema/Exercise__c.previous_training_weight__c';
import NUMBER_OF_SETS from '@salesforce/schema/Exercise__c.Number_of_sets__c';
import NUMBER_OF_REPS from '@salesforce/schema/Exercise__c.Number_of_reps__c';
import PREVIOUS_NUMBER_OF_REPS from '@salesforce/schema/Exercise__c.previous_training_reps__c';


export default class ProgramForm extends LightningElement {
    objectApiName = EXERCISE_OBJECT;
    liftField = LIFT_OBJECT;
    liftTraining = TRAINING_FIELD;
    liftWeight = WEIGHT_FIELD;
    previousliftWeight = PREVIOUS_WEIGHT_FIELD;
    liftSets = NUMBER_OF_SETS;
    liftReps = NUMBER_OF_REPS;
    previousliftReps = PREVIOUS_NUMBER_OF_REPS;

    //TODO1 popraw tutaj pola oraz w zależności od programu wybierz sets itd itd
    @api exercise;
    @api trainingId;
    @api hideFields;
    increasedWeight;

    renderedCallback() {

        if (this.exercise) {
            const reps = this.exercise.Number_of_reps__c;
            this.increasedWeight = reps > 10 ? reps + 2 : reps >= 5 ? reps + 1 : reps;
        }

        console.log('aaaaa' + JSON.stringify(this.increasedWeight));
        if (this.hideFields?.length) {
            const fields = this.template.querySelectorAll('lightning-input-field');
            fields.forEach(field => {
                const fieldName = field.getAttribute('data-hide');
                //console.log('callback: ' + fieldName);

                if (this.hideFields.includes(fieldName)) {

                    field.classList.add('slds-hide');
                }
            });
        }
    }

    handleSuccess(success) {
        const toastEvent = new ShowToastEvent({
            title: "Exercise added to traning",
            message: 'Click {0} to view the record.',
            messageData: [
                {
                    url: '/' + success.detail.id,
                    label: 'here'
                }
            ], variant: "success"
        });
        this.dispatchEvent(toastEvent);
    }


}