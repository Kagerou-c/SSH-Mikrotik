class ProxyCacheResetCountersAll {
    resetCountersAll() { return { command: '/ip proxy cache reset-counters-all', error: '' }; }
}

export default new ProxyCacheResetCountersAll();
