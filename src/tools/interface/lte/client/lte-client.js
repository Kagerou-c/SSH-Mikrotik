import { registerdMethods } from "../../../../utils/methods.js";

const lteClientFields = {
    writable: {
        allowRoaming: 'allow-roaming',
        apnProfile: 'apn-profile',
        apnProfiles: 'apn-profiles', // Deprecated in RouterOS 7.26; retained for older versions.
        band: 'band',
        comment: 'comment',
        disabled: 'disabled',
        master: 'master',
        modemInit: 'modem-init',
        mtu: 'mtu',
        name: 'name',
        networkMode: 'network-mode',
        nrBand: 'nr-band',
        operator: 'operator',
        pin: 'pin',
        smsProtocol: 'sms-protocol',
        smsRead: 'sms-read',
    },
    readable: {
        advertisedMtu: 'advertised-mtu',
        defaultName: 'default-name',
        inactive: 'inactive',
        running: 'running',
    },
    // Output dari `/interface lte monitor`; nilai ini bersifat status dan tidak
    // dapat dipakai sebagai parameter konfigurasi atau selector print.
    monitorReadable: {
        status: 'status',
        pinStatus: 'pin-status',
        registrationStatus: 'registration-status',
        functionality: 'functionality',
        manufacturer: 'manufacturer',
        model: 'model',
        revision: 'revision',
        currentOperator: 'current-operator',
        roaming: 'roaming',
        psc: 'psc',
        lac: 'lac',
        currentCellId: 'current-cellid',
        enbId: 'enb-id',
        sectorId: 'sector-id',
        phyCellId: 'phy-cellid',
        dataClass: 'data-class',
        sessionUptime: 'session-uptime',
        imei: 'imei',
        imsi: 'imsi',
        iccid: 'iccid',
        subscriberNumber: 'subscriber-number',
        earfcn: 'earfcn',
        primaryBand: 'primary-band',
        caBand: 'ca-band',
        ulCaBand: 'ul-ca-band',
        frameErrorRate: 'frame-error-rate',
        dlModulation: 'dl-modulation',
        dlMimo: 'dl-mimo',
        cqi: 'cqi',
        ri: 'ri',
        mcs: 'mcs',
        ecio: 'ecio',
        rscp: 'rscp',
        rssi: 'rssi',
        rsrp: 'rsrp',
        rsrq: 'rsrq',
        sinr: 'sinr',
        nrDlModulation: 'nr-dl-modulation',
        nrRsrp: 'nr-rsrp',
        nrRsrq: 'nr-rsrq',
        nrSinr: 'nr-sinr',
    },
};

const registeredMethods = registerdMethods('/interface lte', {
    writableFields: lteClientFields.writable,
    readableFields: lteClientFields.readable,
});

class LTEClient {
    add(data) { return registeredMethods.add(data); }
    set(data) { return registeredMethods.set(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
    print(data = {}) { return registeredMethods.print(data); }
    monitor(data = {}) { return registeredMethods.monitor(data); }
}

// LTE configuration/print properties: allow-roaming, apn-profile, apn-profiles,
// band, comment, default-name, disabled, inactive, master, mtu, name,
// network-mode, nr-band, operator, pin, running, sms-protocol, sms-read,
// advertised-mtu. Monitor output properties are listed in monitorReadable.

export default new LTEClient();
