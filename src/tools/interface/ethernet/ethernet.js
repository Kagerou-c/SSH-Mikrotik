import { registerdMethods } from "../../../utils/methods.js";

const ethernetFields = {
    writable: {
        name: 'name',
        advertise: 'advertise',
        arp: 'arp',
        arpTimeout: 'arp-timeout',
        autoNegotiation: 'auto-negotiation',
        bandwidth: 'bandwidth',
        cableSetting: 'cable-setting',
        comboMode: 'combo-mode',
        comment: 'comment',
        disableRunningCheck: 'disable-running-check',
        fecMode: 'fec-mode',
        fullDuplex: 'full-duplex',
        rxFlowControl: 'rx-flow-control',
        txFlowControl: 'tx-flow-control',
        l2mtu: 'l2mtu',
        macAddress: 'mac-address',
        mdixEnable: 'mdix-enable',
        mtu: 'mtu',
        passthroughInterface: 'passthrough-interface',
        poeOut: 'poe-out',
        poePriority: 'poe-priority',
        sfpRateSelect: 'sfp-rate-select',
        sfpShutdownTemperature: 'sfp-shutdown-temperature',
        speed: 'speed',
    },
    readable: {
        running: 'running',
        slave: 'slave',
        switch: 'switch',
        origMacAddress: 'orig-mac-address',
    },
};

const registeredMethods = registerdMethods('/interface ethernet', {
    writableFields: ethernetFields.writable,
    readableFields: ethernetFields.readable,
});

class Ethernet {
    set(data) {
        return registeredMethods.set(data);
    }
    print(data = {}) {
        return registeredMethods.print(data);
    }
    monitor(data = {}) {
        return registeredMethods.monitor(data);
    }
    enable(data) {
        return registeredMethods.enable(data);
    }
    disable(data) {
        return registeredMethods.disable(data);
    }
}

export default new Ethernet();
