import { LightningElement, api, wire, track } from 'lwc';
import getTargetedLifts from '@salesforce/apex/programController.getTargetedLifts';
import getLiftsByName from '@salesforce/apex/programController.getLiftsByName';
import getTargetedMuscles from '@salesforce/apex/programController.getTargetedMuscles';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';

export default class ProgramsContainer extends LightningElement {
    @api recordId;
    selectedProgramName;
    selectedProgramHideFields;
    @track showProgramForm = false;
    @track exercises;
    @track searchExercisesName;
    @track searchExercises;
    @track tragetedMuscles = [];
    @track isLoading = false;
    //TODO2 refresh 
    @wire(getTargetedMuscles)
    wiredTargetMuscles({ data, error }) {
        if (data) {
            this.tragetedMuscles = data;
        } else if (error) {
            this.showErrorToast(error);
        }
    }

    @wire(getTargetedLifts, { muscleTraget: '$selectedProgramName' })
    wiredLiftsByProgram({ data, error }) {
        if (data) {
            this.exercises = Object.values(data);
            console.log(JSON.stringify(this.exercises));
        } else if (error) {
            this.showErrorToast(error);
        }
    }

    @wire(getLiftsByName, { liftName: '$searchExercisesName' })
    wiredLiftsByName({ data, error }) {
        if (data) {
            this.searchExercises = Object.values(data);
        } else if (error) {
            this.showErrorToast(error);
        }
    }
    //TODO4 use this version or version with @wire(getTargetedLifts, { muscleTraget: '$selectedProgramName' }) and 
    // handleShowProgram(event) {
    //     this.selectedProgramName = event.target.label;
    //     this.showProgramForm = true;
    // }

    // async handleShowProgram(event) {
    //     this.isLoading = true;

    //     try {
    //         const label = event.target.label;

    //         // Call Apex method with parameter as an object
    //         const result = await getTargetedLifts({ muscleTraget: label });

    //         // Convert Map to array if needed
    //         this.exercises = Object.values(result);
    //         await new Promise(resolve => setTimeout(resolve, 2000));
    //         this.showProgramForm = true;
    //     } catch (error) {
    //         console.error('Error loading exercises:', error);
    //         this.dispatchEvent(new ShowToastEvent({
    //             title: 'Error',
    //             message: 'Failed to load exercises',
    //             variant: 'error'
    //         }));
    //     } finally {
    //         await refreshApex(this.boats);
    //         this.isLoading = false;
    //     }
    // }


    handleShowProgram(event) {
        this.selectedProgramName = event.target.label;
        this.showProgramForm = true;
    }

    handleSearch(event) {
        const inputElement = this.template.querySelector('lightning-input');
        const inputValue = inputElement ? inputElement.value : '';
        if (inputValue) {
            this.searchExercisesName = inputValue;
            this.showProgramForm = true;
        }
    }

    handleHide() {
        this.showProgramForm = false;
    }

    //REFACTOR to method ? DRY!!!
    showErrorToast(error) {
        this.dispatchEvent(
            new ShowToastEvent({
                title: 'Error loading data',
                message: error?.body?.message || JSON.stringify(error),
                variant: 'error'
            })
        );
    }
}