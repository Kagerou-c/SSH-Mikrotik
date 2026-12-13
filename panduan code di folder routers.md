Anda mungkin juga bertanya tanya bagaimana cara menambahkan method, dan menulis code di folder "routers". Panduan ini berfungsi agar anda bisa memahami cara kerja code di folder, dan bisa menulis code pada folder "routers" tersebut. Berikut adalah isi panduan:

* Cara kerja code pada file file pada folder "routers":
    1. class RouterClient (src/routers/router-client.js)
    Class ini berfungsi untuk menghubungkan router, juga methods methods yg ada pada mikrotik bisa diakses melalui class ini, dan semuanya terkoneksi melalui ssh. Anda bisa melihat contoh code yg sudah ada di folder ini sebagai referensi, berikut adalah penggalan dari code classnya:
    ``` JavaScript
    function lazy (target, property, createModule){
    const module = createModule(target)
    Object.defineProperty(target, property,{
        value : module,
        writable: false,
        configurable: false,
        enumerable: true
    })
    return module;
    }


    class RouterClient {
        /**
        * @param {string} host - IP Address / Host router
        * @param {string} username - Username SSH
        * @param {string} password - Password SSH
        */
        constructor(host, username, password) {
            this.host = host;
            this.username = username;
            this.password = password;

            this.ssh = new NodeSSH();
            this.connection = null;
            this.systemVersion = null;
        }

        get bridge() {
            return lazy(this, 'bridge', () => Object.assign(new BridgeModule(this), {
                ports: new BridgePortsModule(this),
                vlans: new BridgeVlansModule(this),
                filter: new BridgeFilterModule(this),
                nat: new BridgeNatModule(this),
                settings: new BridgeSettingsModule(this),
                host: new BridgeHostModule(this),
                mdb: new BridgeMdbModule(this),
                msti: new BridgeMstiModule(this),
            }));
        }

        // ==========================================
        // 6. FIREWALL MODULE (Container)
        // ==========================================
        get firewall() {
            return lazy(this, 'firewall', () => ({
                filter: new FirewallFilterModule(this),
                nat: new FirewallNatModule(this),
                mangle: new FirewallMangleModule(this),
                raw: new FirewallRawModule(this),
                addressList: new FirewallAddressListModule(this),
                layer7: new FirewallLayer7Module(this),
                connection: new FirewallConnectionModule(this),
            }));
        }

        // ==========================================
        // 7. DHCP MODULE (Container)
        // ==========================================
        get dhcp() {
            return lazy(this, 'dhcp', () => ({
                server: new DhcpServerModule(this),
                client: new DhcpClientModule(this),
                lease: new DhcpLeaseModule(this),
                network: new DhcpNetworkModule(this),
                relay: new DhcpRelayModule(this),
                alert: new DhcpAlertModule(this),
                option: new DhcpOptionModule(this),
                optionSet: new DhcpOptionSetModule(this),
                matcher: new DhcpMatcherModule(this),
            }));
        }

        async connect() {
            if (this.connection) {
                return this.connection;
            }

            try {
                this.connection = await this.ssh.connect({
                    host: this.host,
                    port: 22,
                    username: this.username,
                    password: this.password,
                    algorithms: {
                        kex: [
                            'diffie-hellman-group14-sha256',
                            'diffie-hellman-group14-sha1',
                            'diffie-hellman-group1-sha1',
                        ],
                        cipher: [
                            'aes128-ctr', 'aes192-ctr', 'aes256-ctr',
                            'aes128-cbc', 'aes256-cbc', '3des-cbc',
                        ],
                        serverHostKey: [
                            'ssh-rsa', 'ssh-dss',
                        ],
                        hmac: [
                            'hmac-sha2-256', 'hmac-sha1',
                        ],
                    },
                });

                console.log(`Router ${this.host} connected successfully`);
                return this.connection;
            } catch (error) {
                console.error(`Router ${this.host} connection failed:`, error.message);
                throw error;
            }
        }

        async disconnect() {
            if (this.connection) {
                this.ssh.dispose();
                this.connection = null;
                console.log(`Router ${this.host} disconnected`);
            }
        }

        /**
        * Jalankan query command ke router ini via SSH.
        * @param {object|Function} queryOrCallback
        * @param  {...any} args
        */
        async execute(queryOrCallback) {
            if (!this.connection) {
                await this.connect();
            }

            const data = queryOrCallback();

            return await executeCommand(this.connection, data);
        }
    }

    export default RouterClient;
    ```
    *penjelasan dari code diatas:
    - Class RouterClient memiliki beberapa constructor yg menerima beberapa parameter seperti host, username, password ketiga constructor ini akan di gunakan untuk menghubungkan koneksi ssh ke mikrotik. lalu ada constructor ssh, connection, dan systemVersion, constructor ssh dan connection digunakan untuk mengelola koneksi ssh ke mikrotik. sedangkan constructor systemVersion digunakan untuk mengambil version routerOS, dan vaerion tersebut akan di gunakan untuk melakukan validasi untuk tools tools yg hanya dapat di gunakan pada routerOS tertentu.
    - Getter pada code di atas digunakan untuk memanggil dan menyimpan module module yg sudah kita pahami dan buat sebelumnya, alasan penggunaa getter ini adalah jika kita langsung menaruh module-module tersebut di constructor maka lonjakan memori akan langsung erjadi dan membuat router-client.js menjadi lambat, di kombinasikan menggunakan helper function yaitu lazy dan mnggunakan Object.assign membuat pendekatan ini hemat memori dan lebih cepat karena memangkas waktu untuk load module module tersebut.
    - lazy function pada code adalah helper yg di gunakan untuk menambahkan property dalam getter yg di buat pertama kali.
    - connect sebuah method yg di sediakan langsung oleh class RouterClient untuk menghubungkan koneksi ke mikrotik, method ini menggunakan host (ip mikrotik), username, dan password untuk melakukan koneksi ssh ke mikrotik. method connect ini akan selalu menggunakan port 22 karena port 22 adalah port default untuk koneksi ssh, pada method connect ini juga terdapat beberapa algorithm yg di definisikan untuk melakukan koneksi ssh ke mikrotik.
    - disconnect sebuah method yg di sediakan langsung oleh class RouterClient untuk memutus koneksi ke mikrotik, method ini akan menggunakan constructor connection untuk memutus koneksi ssh ke mikrotik.
    - execute sebuah method yg di sediakan langsung oleh class RouterClient untuk menjalankan query command ke mikrotik, method ini menggunakan Callback(function command di class tool), dan    '...args' yg berupa parameter yg akan di teruskan ke callback function tersebut.

    2. class RouterService (src/routers/routers.js)
    Class ini berfungsi sebagai interface/pengelola utama bagi user untuk terhubung ke satu atau beberapa router sekaligus dan menyimpan instance `RouterClient` dari tiap router di dalam `Map`. Berikut adalah kode dari `src/routers/routers.js`:
    ```JavaScript
    import RouterClient from "./router-client.js";

    class RouterService {
        constructor() {
            /** @type {Map<string, RouterClient>} */
            this.routers = new Map();
        }

        async connect(host, username, password) {
            let router = this.routers.get(host);
            if (!router) {
                router = new RouterClient(host, username, password);
                this.routers.set(host, router);
            }
            await router.connect();
            return router;
        }

        getRouter(host) {
            return this.routers.get(host);
        }

        async disconnect(host) {
            const router = this.routers.get(host);
            if (router) {
                await router.disconnect();
                this.routers.delete(host);
            }
        }

        async disconnectAll() {
            for (const router of this.routers.values()) {
                await router.disconnect();
            }
            this.routers.clear();
        }
    }

    export default RouterService;
    ```
    *penjelasan dari code diatas:
    - `constructor()` menginisialisasi `this.routers` menggunakan `Map` untuk menyimpan daftar instance `RouterClient` yang sedang aktif dengan `host` sebagai key.
    - `connect(host, username, password)` mengecek apakah `host` sudah terdaftar di `this.routers`. Jika belum ada, akan membuat instance `new RouterClient(host, username, password)` dan menyimpannya ke dalam `Map`, lalu memanggil `await router.connect()` dan mengembalikan instance `router` tersebut.
    - `getRouter(host)` mengambil instance `RouterClient` yang sudah terdaftar berdasarkan `host` (atau `undefined` jika belum ada).
    - `disconnect(host)` memutus koneksi SSH router tertentu via `router.disconnect()` dan menghapus datanya dari `this.routers`.
    - `disconnectAll()` memutus koneksi seluruh router yang ada di `this.routers`, lalu mengosongkan `Map` dengan `this.routers.clear()`.

