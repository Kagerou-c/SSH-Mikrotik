Ini adalah rule atau panduan penulisan kode, HARUS DI IKUTI

1. project ini meggunaka beberapa enviroment berikut
    - node.js
    - ssh2
    - JavaScript
    - JSON
2. project ini terdiri dari folder folder inti sebagai berikut
    - src
        - routers
            - router-client.js => adalah tempat untuk menyimpan method tools tools, connect, disconnect, dan execute command ke mikrotik (connect, disconnect, execute command menggunakan via ssh yaitu library ssh2 node js)
            - routers.js => adalah tempat interface user agar bisa terhubung dengan router-client.js
            dam menyimpan instance dari tiap tiap router
        - tools => ini tempat kamu akan sering bekerja, di sini kamu aka menulis kode untuk menghasilkan command command tools agar bisa menghasilkan command, dan jg membuat file module untuk menghubungkan execute command di router-client.js(pemanggil) dgn hasil dari tools ppembuatan command. contoh dari isi tools seperti berikut:
            - IP
                - ip-address.js => ini adalah file untuk membuat command tools "ip address", di dalam file ini kamu bisa membuat method untuk create, read, update, delete, enabled, disabled, clean, dll. 
                - ip-module.js => ini adalah file untuk menghubungkan command dgn fungsi execute di router-client.js
        - utils => ini adalah folder untuk menyimpan utility code, contoh nya untuk build query, check valid tidaknya parameter yg di kirimkan user dgn parameter yg terdaftar, memparse hasil dari error ssh menjadi JSON/obj, method method dasar, dan execute command yg di pakai di router-client.js
            - check-valid-data.js => file untuk check valid tidaknya parameter yg di kirimkan user dgn parameter yg terdaftar
            - buildQuery.js => file untuk build query
            - error.js => file untuk memparse hasil dari error ssh menjadi JSON/obj
            - executeCommand.js => file untuk execute command 
            - methods.js => file untuk membuat method method dasar
        - test yg berisi file testing
            - unit.test.js => file untuk test hasil command yg di buat (belum terhubung dgn mikrotik)

3. penulisan code dalam folder tools
    * dalam tools penulisan dan tata letak folder harus di perhatikan
        1. folder induk tool sesuai dgn nama submenu tools contoh
        - IP
            - ip-address.js 
            - ip-module.js 
            - pool
                - ip-pool.js
        2. penamaan file mengikuti format toolName-actionName.js contoh
        - ip-address.js 
    * lalu untuk penulisan code pembuat command ada beberapa aturan yg harus di ikui juga, aturan tersebut sebagai berikut
        1. dalam file pembuatan command harus terdapat daftar properti yg dapat di pakai, property ini berbentuk Object of Object, dan juga dibagi 2 (writeable, dan radable) data yg bisa di pakai untuk mengubah ubah nilai dan data yg di pakai untuk hanya membaca nilai, contoh penulisan property di ip-address.js
           ``` JavaScript
           const ipFields = {
                writable: {
                    address: 'address',
                    interface: 'interface',
                    network: 'network',
                    disabled: 'disabled',
                    comment: 'comment',
                },
                // Read-only properties — only for find/where
                readable: {
                    actualInterface: 'actual-interface',
                    dynamic: 'dynamic',
                    invalid: 'invalid',
                },
            }
            ```
            *Object ini nanti akan di kirim ke methods.js dan di kirim lagi ke check-valid-data.js untuk di validasi apakah parameter yg di kirimkan user valid atau tidak dengan property yg sudah terdaftar di Object tersebut

        2. penulisan method pada file tools. pada file methods.js kami sudah mempersiapkan base     method yg biasanya ada di tiap tiap tools mikrotik yaitu :
            - add
            - print
            - set
            - remove
            - disable
            - enable
            - monitor (beberapa tools jg biasnya membutuhkan method base monitor)
            contoh 
            ```JavaScript
            const method = registerdMethods('/ip address', {
                writableFields: ipFields.writable,
                readableFields: ipFields.readable,
            });
            ```
        Tetapi beberapa tools memerlukan methods khusus, misalnya lte-esim.js. di tools tersebut ada method khusus untuk lte-esim.js jika kasus nya seperti ini penulisan kodenya seperti ini
        ``` JavaScript 
            const base = registerdMethods('/interface lte esim', {
                readableFields: esimProfileFields.readable,
            });

            const registeredMethods = {
                ...base,

                activate: ({ number } = {}) => {
                    const result = checkValidData({ number }, { number: 'number' });
                    return {
                        command: buildQuery('/interface lte esim activate', result.validData),
                        error: result.fieldsError,
                    };
                },

                deactivate: ({ number } = {}) => {
                    const result = checkValidData({ number }, { number: 'number' });
                    return {
                        command: buildQuery('/interface lte esim deactivate', result.validData),
                        error: result.fieldsError,
                    };
                },

                delete: ({ number, forceDelete } = {}) => {
                    const result = checkValidData({ number, forceDelete }, {
                        number: 'number',
                        forceDelete: 'force-delete',
                    });
                    return {
                        command: buildQuery('/interface lte esim delete', result.validData),
                        error: result.fieldsError,
                    };
                },

                provision: (data = {}) => {
                    const fields = {
                        activate: 'activate',
                        activationCode: 'activation-code',
                        confirmationCode: 'confirmation-code',
                        forceConfirmation: 'force-confirmation',
                        interface: 'interface',
                        matchingId: 'matching-id',
                        smDpPlus: 'sm-dp-plus',
                        smDpPlusOid: 'sm-dp-plus-oid',
                    };
                    const result = checkValidData(data, fields);
                    if (result.validData['activation-code']) {
                        result.validData['activation-code'] = `"${String(result.validData['activation-code']).replaceAll('\\', '\\\\').replaceAll('"', '\\"')}"`;
                    }
                    return {
                        command: buildQuery('/interface lte esim provision', result.validData),
                        error: result.fieldsError,
                    };
                },

                esimId: ({ interface: interfaceName } = {}) => {
                    const result = checkValidData({ interface: interfaceName }, { interface: 'interface' });
                    return {
                        command: buildQuery('/interface lte esim esim-id', result.validData),
                        error: result.fieldsError,
                    };
                },

                setNickname: ({ number, nickname } = {}) => {
                    const result = checkValidData({ number, nickname }, {
                        number: 'number',
                        nickname: 'nickname',
                    });
                    return {
                        command: buildQuery('/interface lte esim set-nickname', result.validData),
                        error: result.fieldsError,
                    };
                },

                refreshProfileList: ({ interface: interfaceName } = {}) => {
                    const result = checkValidData({ interface: interfaceName }, { interface: 'interface' });
                    return {
                        command: buildQuery('/interface lte esim refresh-profile-list', result.validData),
                        error: result.fieldsError,
                    };
                },

                sendNotifications: ({ interface: interfaceName } = {}) => {
                    const result = checkValidData({ interface: interfaceName }, { interface: 'interface' });
                    return {
                        command: buildQuery('/interface lte esim send-notifications', result.validData),
                        error: result.fieldsError,
                    };
                },
            };
        ```
        *pada kode ini method `base` digunakan untuk mengambil method method dasar yg sudah tersedia di `methods.js`, dan `registeredMethods` digunakan untuk registry base method, dan method khusus untuk tools tersebut, method tersebut juga mengembalikan nilai dengan format yg selalu sama `{
                            command: '',(berisi command yg siap di execute)
                            error: '',(berisi vulnerabilities jika nama property yg di kirim user tidak sesuai dengan property yg sudah terdaftar)
                        }`
        3. Bentuk pemanggilan method. Bentuk pemnggilan method akan menggunakan class yg bernama sama seperti nama tools, dan berisi fungsi fungsi async yg menerima paremeter data dan data tersebt akan di kirim ke dalam method method yg sudah di registry
        contoh :
        ``` JavaScript 
            class ipAddress {
            add(data) { return registeredMethods.add(data); }
            set(data) { return registeredMethods.set(data); }
            remove(data) { return registeredMethods.remove(data); }
            enable(data) { return registeredMethods.enable(data); }
            disable(data) { return registeredMethods.disable(data); }
            print(data = {}) { return registeredMethods.print(data); }
        }
        ```
        *pada kode ini `ipAddress` adalah nama class yg akan di gunakan untuk memanggil method method, method `add`, `set`, `remove`, `enable`, `disable`, `print` adalah method method yg sudah di registry pada tools `ip-address.js`

        jadi kalau kodenya akan di satukan maka akan seperti berikut :
        ``` JavaScript
        import { registerdMethods } from '../../utils/methods.js';

        const ipFields = {
            // Writable properties — used by add, set
            writable: {
                address: 'address',
                interface: 'interface',
                network: 'network',
                disabled: 'disabled',
                comment: 'comment',
            },
            // Read-only properties — only for find/where
            readable: {
                actualInterface: 'actual-interface',
                dynamic: 'dynamic',
                invalid: 'invalid',
            },
        };

        const registeredMethods = registerdMethods('/ip address', {
            writableFields: ipFields.writable,
            readableFields: ipFields.readable,
        });

        class ipAddress {
            add(data) { return registeredMethods.add(data); }
            set(data) { return registeredMethods.set(data); }
            remove(data) { return registeredMethods.remove(data); }
            enable(data) { return registeredMethods.enable(data); }
            disable(data) { return registeredMethods.disable(data); }
            print(data = {}) { return registeredMethods.print(data); }
        }

        export default new ipAddress();
        ```
        *ini hanya dalah satu contoh di ip-address.js. pada pembahasan berikut nya akan membahas tentang cara penulisan file module.js
    
    * Berikutnya adalah pembahasan mengenai cara menulis module.js, dlm file ini ada beberapa aturan yg harus di ikuti agar bisa berhasil ter-`registry` pada `methods.js`.
        1. File method harus berada di bagian luar(langsung dalam folder submenu) contoh :
            - `ip` (folder utama)
                - `ip-address.js` (file tools) 
                - `ip-module.js` (file method) 
        2. Penulisan code harus menggunakan class, ini bertujuan untuk menjadi jembatan agar module dapat mengirim function untuk membuat commandnya ke dalam function execute yg bertugas memanggil callback fundtion tools, dan mengambil hasil command untuk di kirim ke function executeCommand di executeCommand.js
        contoh :
        ``` JavaScript
            import ipAddress from './ip-address.js';

            export class IpPoolModule {
                constructor(client) {
                    this.client = client;
                }

                async add(data) {
                    const q = ipPool.add(data);
                    if (q.error?.length) throw new Error(`[IP Pool] Unknown fields: ${q.error}`);
                    return await this.client.execute(q);
                }

                async set(data) {
                    const q = ipPool.set(data);
                    if (q.error?.length) throw new Error(`[IP Pool] Unknown fields: ${q.error}`);
                    return await this.client.execute(q);
                }

                async remove(data) {
                    return await this.client.execute(ipPool.remove(data));
                }

                async enable(data) {
                    return await this.client.execute(ipPool.enable(data));
                }

                async disable(data) {
                    return await this.client.execute(ipPool.disable(data));
                }

                async print(options = {}) {
                    return await this.client.execute(ipPool.print(options));
                }
            }
        ```   
        *Pada contoh code di atas, class module yg kita buat menerima parameter `client`pada constructor nya, pada pemanggilan di router-client.js module akan di berikan instance `client`(router) agar dapat menanggil method execute seperti yg sudah di jelaskan sebelumnya

Itu semua adlah hal hal yg harus diperhatikan ketika akan menulis code di dlm folder tools untuk meghindari kesalahan saat eksekusi atau kesulitan debugging di saat yg akan mendatang.
Tetapi jika anda meiliki cara yg lebih clean tanpa mengorbankan kesulitan debugging/mantanace yg akan mendatang jangan sungkan untuk memberi kritik dan saran, saya pasti akan mempertimbangkannya dengan matang.    