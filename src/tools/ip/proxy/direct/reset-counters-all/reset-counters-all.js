class ProxyDirectResetCountersAll {
    resetCountersAll() { return { command: '/ip proxy direct reset-counters-all', error: '' }; }
}

export default new ProxyDirectResetCountersAll();
