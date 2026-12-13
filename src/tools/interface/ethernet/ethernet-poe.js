import { registerdMethods } from '../../../utils/methods.js';

const ethernetPoeFields = {
    writable: {
        poeOut: 'poe-out',
        poeVoltage: 'poe-voltage',
        poePriority: 'poe-priority',
        powerCyclePingEnabled: 'power-cycle-ping-enabled',
        powerCyclePingAddress: 'power-cycle-ping-address',
        powerCyclePingTimeout: 'power-cycle-ping-timeout',
        powerCycleInterval: 'power-cycle-interval',
    },
    readable: {
        name: 'name',
        portType: 'port-type',
        poeOut: 'poe-out',
        poeVoltage: 'poe-voltage',
        poePriority: 'poe-priority',
        powerCyclePingEnabled: 'power-cycle-ping-enabled',
        powerCyclePingAddress: 'power-cycle-ping-address',
        powerCyclePingTimeout: 'power-cycle-ping-timeout',
        powerCycleInterval: 'power-cycle-interval',
        poeOutStatus: 'poe-out-status',
        poeOutVoltage: 'poe-out-voltage',
        poeOutCurrent: 'poe-out-current',
        poeOutPower: 'poe-out-power',
        poeOutPowerPair: 'poe-out-power-pair',
        powerCycleHostAlive: 'power-cycle-host-alive',
        powerCycleAfter: 'power-cycle-after',
    },
};

const registeredMethods = registerdMethods('/interface ethernet poe', {
    writableFields: ethernetPoeFields.writable,
    readableFields: ethernetPoeFields.readable,
});

class EthernetPoe {
    set(data) { return registeredMethods.set(data); }
    print(data = {}) { return registeredMethods.print(data); }
    monitor(data = {}) { return registeredMethods.monitor(data); }
}

// Port configuration: poe-out, poe-voltage, poe-priority and power-cycle options.
// Monitor output: status, voltage/current/power, power pair and watchdog state.
export default new EthernetPoe();
