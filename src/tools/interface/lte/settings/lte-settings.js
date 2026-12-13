import { registerdMethods } from "../../../../utils/methods.js";

const lteSettingsFields = {
    writable: {
        esimChannel: 'esim-channel',
        externalAntenna: 'external-antenna',
        firmwarePath: 'firmware-path',
        infoPollingInterval: 'info-polling-interval',
        linkRecoveryTimer: 'link-recovery-timer',
        logDir: 'log-dir',
        logFileCount: 'log-file-count',
        logFilterFile: 'log-filter-file',
        mode: 'mode',
        simLink: 'sim-link',
        simSlot: 'sim-slot',
    },
    readable: {
        externalAntennaSelected: 'external-antenna-selected',
    },
};

const registeredMethods = registerdMethods('/interface lte settings', {
    writableFields: lteSettingsFields.writable,
    readableFields: lteSettingsFields.readable,
});

class LTESettings {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
}

export default new LTESettings();
