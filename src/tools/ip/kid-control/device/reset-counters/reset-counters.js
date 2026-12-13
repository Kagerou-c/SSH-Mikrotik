class KidControlDeviceResetCounters {
    resetCounters(data) { return { command: '/ip kid-control device reset-counters', error: '' }; }
}
export default new KidControlDeviceResetCounters();
