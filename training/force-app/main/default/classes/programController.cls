public with sharing class programController {
  @AuraEnabled(cacheable=true)
  public static Map<Id, Exercise__c> getTargetedLifts(String muscleTraget) {
    List<Lift__C> targetedLifts = [
      SELECT Id
      FROM Lift__C
      WHERE Targeted_muscle__c INCLUDES (:muscleTraget)
    ];
    return getLeatestExerciseData(targetedLifts);
  }

  @AuraEnabled(cacheable=true)
  public static Map<Id, Exercise__c> getLiftsByName(String liftName) {
    String queryVariable = '%' + liftName + '%';
    List<Lift__C> searchedLifts = [
      SELECT Id
      FROM Lift__C
      WHERE Name LIKE :queryVariable
    ];
    return getLeatestExerciseData(searchedLifts);
  }
  @AuraEnabled(cacheable=true)
  public static Map<Id, Exercise__c> getLeatestExerciseData(
    List<Lift__C> quriedLifts
  ) {
    Set<Id> liftsIds = new Set<Id>();
    for (Lift__C lift : quriedLifts) {
      liftsIds.add(lift.Id);
    }
    //REFACTOR1 lift2 to lift
    List<Exercise__c> orderedExerciseData = [
      SELECT
        Lift2__r.Program__c,
        Number_of_reps__c,
        Number_of_sets__c,
        Weight__c,
        Progress__c,
        training_date__c
      FROM Exercise__c
      WHERE
        Lift2__c IN :liftsIds
        AND training_date__c != NULL
        AND Number_of_reps__c != NULL
        AND Weight__c != NULL
      ORDER BY training_date__c DESC
    ];

    Map<Id, Exercise__c> LeatestExerciseData = new Map<Id, Exercise__c>();
    for (Exercise__c exercise : orderedExerciseData) {
      if (!LeatestExerciseData.containsKey(exercise.Lift2__c)) {
        LeatestExerciseData.put(exercise.Lift2__c, exercise);
      }
    }
    return LeatestExerciseData;
  }

  @AuraEnabled(cacheable=true)
  public static List<String> getTargetedMuscles() {
    Schema.DescribeFieldResult targtedMuscleDescribe = Lift__c.Targeted_muscle__c.getDescribe();
    List<Schema.PicklistEntry> picklistEntries = targtedMuscleDescribe.getPicklistValues();
    List<String> targetedMusclesLabels = new List<String>();
    for (Schema.PicklistEntry entry : picklistEntries) {
      targetedMusclesLabels.add(entry.getLabel());
    }
    return targetedMusclesLabels;
  }

  public class InputWrapper {
    @InvocableVariable(label='Existing Lift Id')
    public String liftId;

    @InvocableVariable(label='Existing lift type')
    public String liftType;
  }

  @InvocableMethod(label='Block ES lift if type already exists')
  public static void typeLiftError(List<InputWrapper> inputs) {
    if (inputs != null && !inputs.isEmpty()) {
      InputWrapper wrapper = inputs[0];
      String message =
        'ES type ' +
        wrapper.liftType.toUpperCase() +
        ' taken. ID:' +
        wrapper.liftId;
      throw new FlowException(message);
    }
  }
}
