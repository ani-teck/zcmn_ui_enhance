sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'com.zcmnuienhancementcntrl',
            componentId: 'ZCMN_C_EnhancementControlList',
            contextPath: '/ZCMN_C_EnhancementControl'
        },
        CustomPageDefinitions
    );
});