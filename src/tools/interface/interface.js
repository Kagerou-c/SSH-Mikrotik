import { registerdMethods } from '../../utils/methods.js';
import { buildQueryFind } from '../../utils/buildQuery.js';
import { checkValidData } from '../../utils/check-valid-data.js';

const interfaceFields = {
    // Writable properties — used by set
    writable: {
        name: 'name',
        mtu: 'mtu',
        disabled: 'disabled',
        comment: 'comment',
    },
    // Read-only properties — only for find/where and print selectors
    readable: {
        defaultName: 'default-name',
        actualMtu: 'actual-mtu',
        l2mtu: 'l2mtu',
        maxL2mtu: 'max-l2mtu',
        vrf: 'vrf',
        macAddress: 'mac-address',
        lastLinkDownTime: 'last-link-down-time',
        lastLinkUpTime: 'last-link-up-time',
        linkDowns: 'link-downs',
        rxByte: 'rx-byte',
        txByte: 'tx-byte',
        rxPacket: 'rx-packet',
        txPacket: 'tx-packet',
        rxDrop: 'rx-drop',
        txDrop: 'tx-drop',
        txQueueDrop: 'tx-queue-drop',
        rxError: 'rx-error',
        txError: 'tx-error',
        fpRxByte: 'fp-rx-byte',
        fpTxByte: 'fp-tx-byte',
        fpRxPacket: 'fp-rx-packet',
        fpTxPacket: 'fp-tx-packet',
        fpRpsDrop: 'fp-rps-drop',
        running: 'running',
        dynamic: 'dynamic',
        type: 'type',
    },
};

const monitorWhereFields = { name: 'name' };

const baseMethods = registerdMethods('/interface', {
    writableFields: interfaceFields.writable,
    readableFields: interfaceFields.readable,
});

const registeredMethods = {
    ...baseMethods,

    // `monitor` pada menu /interface berarti monitor-traffic, bukan print status interface.
    monitoringTraffic: ({ where = {}, once = true } = {}) => {
        const result = checkValidData(where, monitorWhereFields);
        const command = buildQueryFind('/interface monitor-traffic', result.validData);
        return {
            command: `${command}${once ? ' once' : ''}`,
            error: result.fieldsError,
        };
    },
};


class Interface {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
    monitoringTraffic(data = {}) { return registeredMethods.monitoringTraffic(data); }
    remove(data) { return registeredMethods.remove(data); }
    enable(data) { return registeredMethods.enable(data); }
    disable(data) { return registeredMethods.disable(data); }
}

export default new Interface();
