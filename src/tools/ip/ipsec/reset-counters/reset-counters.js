class IpsecResetCounters {
    resetCounters() { return { command: '/ip ipsec reset-counters', error: '' }; }
}
export default new IpsecResetCounters();
