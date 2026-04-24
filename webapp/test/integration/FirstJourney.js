sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheZCMN_C_EnhancementControlList.iSeeThisPage();
            Then.onTheZCMN_C_EnhancementControlList.onFilterBar().iCheckFilterField("Enhacement ID");
            Then.onTheZCMN_C_EnhancementControlList.onFilterBar().iCheckFilterField("Enhancement Desc.");
            Then.onTheZCMN_C_EnhancementControlList.onFilterBar().iCheckFilterField("Active");
            Then.onTheZCMN_C_EnhancementControlList.onTable().iCheckColumns(3, {"Enhancementid":{"header":"Enhancement ID"},"Enhancementdesc":{"header":"Enhancement Description"},"Activeflag":{"header":"Active"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheZCMN_C_EnhancementControlList.onFilterBar().iExecuteSearch();
            
            Then.onTheZCMN_C_EnhancementControlList.onTable().iCheckRows();

            When.onTheZCMN_C_EnhancementControlList.onTable().iPressRow(0);
            Then.onTheZCMN_C_EnhancementControlObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});