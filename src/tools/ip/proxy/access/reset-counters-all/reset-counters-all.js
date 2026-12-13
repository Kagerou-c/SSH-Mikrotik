class ProxyAccessResetCountersAll {
    resetCountersAll() { return {command : '/ip proxy access reset-counters-all', error : ''}; }
}

export default new ProxyAccessResetCountersAll();
