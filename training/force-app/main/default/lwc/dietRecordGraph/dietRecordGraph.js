import { LightningElement, wire, track } from 'lwc';
import getDietEntries from '@salesforce/apex/dietEntryController.getDietEntries';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';


export default class DietRecordGraph extends LightningElement {
    @track dietRecords;
    proteinTotalsByDateMap = new Map();

    @wire(getDietEntries)
    wiredDietEntries({ data, error }) {
        if (data) {
            this.dietRecords = data.map(r => {
                return {
                    ...r,
                    backgroundColor: `background: linear-gradient(
                    to bottom right,
                    var(--${r.Strictness__c}) 0%,
                    var(--${r.Strictness__c}) 66.6667%,
                    var(--${r.Greens__c}) 66.6667%,
                    var(--${r.Greens__c}) 100%
                );`,
                };

            });
            console.log(JSON.stringify(this.dietRecords));


        } else if (error) {
            console.error(error);
        }
        //this.sumProteinByDate(this.dietRecords);
        //console.log(JSON.stringify(this.proteinTotalsByDateMap.entries()));
    }
    //TODO tutaj z mapą kontynuacja z total protein per day

    sumProteinByDate(dietRecords) {

        for (const rec of dietRecords) {
            const key = rec.CreatedDate.split('T')[0];
            if (!this.proteinTotalsByDateMap.has(key)) {
                this.proteinTotalsByDateMap.set(key, []);
            }
            this.proteinTotalsByDateMap.get(key).push(rec);
        }
    }


    //REFACTOR to method ? DRY!!!

    // showErrorToast(error) {
    //     this.dispatchEvent(
    //         new ShowToastEvent({
    //             title: 'Error loading data',
    //             message: error?.body?.message || JSON.stringify(error),
    //             variant: 'error'
    //         })
    //     );
    // }

}