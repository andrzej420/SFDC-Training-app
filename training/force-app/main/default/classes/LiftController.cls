public with sharing class LiftController {
    @AuraEnabled(cacheable=true)
    public static List<Lift__c> getLifts() {

        List <Lift__c> liftLists = new List<Lift__c>();
        List<AggregateResult> AggregateResultList =[SELECT Type__c, SUM(Number_of_trainings__c)
            FROM Lift__c
            WHERE Type__c != NULL
            WITH SECURITY_ENFORCED
            GROUP BY Type__c
            ORDER BY SUM(Number_of_trainings__c) desc]; 
        if(AggregateResultList!= null && AggregateResultList.size() > 0){ 
            for(AggregateResult agg:AggregateResultList){ 
                System.debug(agg.get('Type__c'));
                System.debug(agg.get('expr0'));
                
                Lift__c lift=new Lift__c(); 
                lift.Type__c=(String)agg.get('Type__c');
                lift.Number_of_trainings__c=(Decimal)agg.get('expr0');
                System.debug(lift);
                liftLists.add(lift);
                System.debug('dwwdwd  '+ liftLists);

                // lift.Number_of_trainings__c=(intiger)agg.get('Number_of_trainings__c');
                // liftLists.add(lift);
                // lift.total_amount__c=(decimal)agg.get('amts'); 
                // updatemap1.put(lift.Id, lift); 
            }}

            else{
                System.debug('abcds');
            }
            System.debug('lili  '+ liftLists);
 
            return liftLists;

          }
}