class ProxyClearCache {
    clearCache() {
        return {
            command: '/ip proxy clear-cache',
            error: '',
        };
    }
}

export default new ProxyClearCache();
