sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/zcmnuienhancementcntrl/test/integration/pages/ZCMN_C_EnhancementControlList",
	"com/zcmnuienhancementcntrl/test/integration/pages/ZCMN_C_EnhancementControlObjectPage",
	"com/zcmnuienhancementcntrl/test/integration/pages/ZCMN_C_EnhCntrlObjectsObjectPage"
], function (JourneyRunner, ZCMN_C_EnhancementControlList, ZCMN_C_EnhancementControlObjectPage, ZCMN_C_EnhCntrlObjectsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/zcmnuienhancementcntrl') + '/test/flp.html#app-preview',
        pages: {
			onTheZCMN_C_EnhancementControlList: ZCMN_C_EnhancementControlList,
			onTheZCMN_C_EnhancementControlObjectPage: ZCMN_C_EnhancementControlObjectPage,
			onTheZCMN_C_EnhCntrlObjectsObjectPage: ZCMN_C_EnhCntrlObjectsObjectPage
        },
        async: true
    });

    return runner;
});

