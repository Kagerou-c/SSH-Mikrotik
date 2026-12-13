import RouterClient from "./router-client.js";

class RouterService {
    constructor() {
        /** @type {Map<string, RouterClient>} */
        this.routers = new Map();
    }

    /**
     * Hubungkan ke router tertentu dan kembalikan instance RouterClient.
     * @param {string} host - IP Address / Host router
     * @param {string} username - Username SSH
     * @param {string} password - Password SSH
     * @returns {Promise<RouterClient>}
     */
    async connect(host, username, password) {
        let router = this.routers.get(host);
        if (!router) {
            router = new RouterClient(host, username, password);
            this.routers.set(host, router);
        }
        await router.connect();
        return router;
    }

    /**
     * Ambil instance RouterClient yang sudah terdaftar.
     * @param {string} host
     * @returns {RouterClient|undefined}
     */
    getRouter(host) {
        return this.routers.get(host);
    }

    /**
     * Putuskan koneksi router tertentu dan hapus dari pool.
     * @param {string} host
     */
    async disconnect(host) {
        const router = this.routers.get(host);
        if (router) {
            await router.disconnect();
            this.routers.delete(host);
        }
    }

    /**
     * Putuskan koneksi semua router yang sedang aktif.
     */
    async disconnectAll() {
        for (const router of this.routers.values()) {
            await router.disconnect();
        }
        this.routers.clear();
    }
}

export default RouterService;
