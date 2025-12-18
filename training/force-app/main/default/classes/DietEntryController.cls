public with sharing class DietEntryController {
  @AuraEnabled(cacheable=true)
  public static List<Diet_entry__c> getDietEntries() {
    List<Diet_entry__c> dietEntries = [
      SELECT
        Name,
        Strictness__c,
        Greens__c,
        Protein__c,
        CreatedDate,
        Description__c,
        TimeSinceCreation_c__c,
        Id
      // Optional: include stored field if you want to read it too:
      // , TimeSinceCreation_c__c
      FROM Diet_entry__c
      ORDER BY CreatedDate DESC
      LIMIT 30
    ];
    //TODO1 przemyśl czy potrzeba Ci na pewno ile temu jadłeś czy lepiej po prostu podać godzinę ?

    for (Diet_entry__c d : dietEntries) {
      if (d.CreatedDate != null) {
        if (d.CreatedDate.date() == Date.today()) {
          // Milliseconds difference between NOW (UTC) and CreatedDate (UTC)
          Long diffMs = System.now().getTime() - d.CreatedDate.getTime();
          if (diffMs < 0)
            diffMs = 0; // guard against future CreatedDate

          Long totalMinutes = diffMs / 60000; // 1000 ms * 60 s
          Long hours = totalMinutes / 60; // integer division
          Long minutes = totalMinutes - (hours * 60); // remainder without using %

          // Zero-pad to HH and MM without using padLeft
          String hh = (hours < 10
            ? '0' + String.valueOf(hours)
            : String.valueOf(hours));
          String mm = (minutes < 10
            ? '0' + String.valueOf(minutes)
            : String.valueOf(minutes));

          // If the field is TEXT (recommended for preserving leading zeros)
          d.TimeSinceCreation_c__c = hh + ':' + mm; // e.g., "0345" for 3h45m
        } else {
          d.TimeSinceCreation_c__c = d.CreatedDate.format('dd-MM HH:mm');
        }
      }
    }
    return dietEntries;
  }
}
