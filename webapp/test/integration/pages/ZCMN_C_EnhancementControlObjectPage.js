sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'com.zcmnuienhancementcntrl',
            componentId: 'ZCMN_C_EnhancementControlObjectPage',
            contextPath: '/ZCMN_C_EnhancementControl'
        },
        CustomPageDefinitions
    );
});