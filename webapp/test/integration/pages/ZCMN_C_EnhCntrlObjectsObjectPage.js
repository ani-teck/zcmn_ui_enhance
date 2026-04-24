sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'com.zcmnuienhancementcntrl',
            componentId: 'ZCMN_C_EnhCntrlObjectsObjectPage',
            contextPath: '/ZCMN_C_EnhancementControl/_EnhCntrlObjects'
        },
        CustomPageDefinitions
    );
});