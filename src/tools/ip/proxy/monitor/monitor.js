class ProxyMonitor {
    monitor({ once = false } = {}) {
        return {
            command: `/ip proxy monitor${once ? ' once' : ''}`,
            error: '',
        };
    }
}

export default new ProxyMonitor();
