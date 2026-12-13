class KillIpsecConnections {
    killConnections() { return { command: '/ip ipsec active-peers kill-connections', error: '' }; }
}
export default new KillIpsecConnections();
