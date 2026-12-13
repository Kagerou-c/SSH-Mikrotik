Setelah anda membaca panduan menulis code di tools mungkin sekarang anda akan berfikir "bagaimana saya akan menulis code di tools tanpa mengerti helper helper function yg sudah di sebutkan diatas?" mari kita bahas beberapa helper function yg sering di import pada code code sebelumnya.

1. buildQuery (src/utils/buildQuery.js)
Pada file ini terdapat 2 function (`buildQuery` dan `buildQueryFind`)
- buildQuery : function ini di gunakan untuk membuat query normal, seperti `add` atau `print` dengan tipe nilainya string. untuk contoh codenya sepert berikut:
```javascript
export function buildQuery(command, data, where = false, options = {}) {
    const opt = typeof options === 'object' ? options : {}
    const detail = typeof opt.detail === 'boolean' ? opt.detail : false

    const d = data ? Object.entries(data)
        .filter(([_, val]) => val !== undefined && val !== null && val !== '')
        .map(([key, val]) => {
            const strVal = String(val)
            const formatComment = (strVal.includes(' ') && !strVal.startsWith('"') && !strVal.endsWith('"'))
            return `${key}=${formatComment ? `"${val}"` : val}`
        }) : ''

    const parts = [
        detail ? "detail" : '',
        where ? "where" : '',
        d.join(' ')
    ]
    return `${command} ${parts.join(' ').trim()}`
}
```
conroh penggunaan:
```javascript
// membuat query untuk add user dengan username 'john doe' dan password '123456789'
const query = buildQuery('/ip address add', {
    address: '192.168.2.1',
    interface: 'ether2',
    comment: 'address ini berda di ether2'
})
console.log(query) 
// Output: /ip address add address="192.168.2.1" interface=ether2 comment="address ini berda di ether2"
```
penjelasan: pada function buildQuery ini dia menerima 4 parameter yaitu `command`, `data`, `where`, dan `options`
- command: string yang berisi command yang akan di jalankan
- data: object yang berisi data yang akan di jalankan
- where: boolean (default `false`), jika `true` akan menambahkan keyword `where` (dipakai misalnya pada `print`)
- options: object (default `{}`), saat ini mendukung `detail` (boolean) untuk menambahkan flag `detail`
proses yg terjadi di atas:
- pada const d ia akan memparse data yg awal nya object menjadi array terlebih dahulu,
- lalu fiter akan di jalankan untuk melakukan pengecekan data mana saja yg memiliki nilai dan bukan undefind, null, atau string kosong,
- kemudian data yg bernialaiakan diteruskan ke map, di sini nilai dari value akan di cek apakah memiliki format yg benar atau tidak, jika tidak akan dibuat ke format yg benar, dan map akan mengembalikan array berisi key=value yg sudah di format.
- function buildQuery akan mengembalikan string command yg sudah di gabung dengan data yg sudah di format.

2. buildQueryFind (src/utils/buildQuery.js)
Masih di file yang sama (`src/utils/buildQuery.js`):
- buildQueryFind : function ini di gunakan untuk membuat query atau command yg biasnya membutuhkan [find] di mikrotik untuk bekerja (misalnya set, remove, disabled, dll), untuk tipe nilainya string. untuk contoh codenya sepert berikut:
``` JavaScript
export function buildQueryFind(command, dataFind, newData = {}) {
    const findQuery = Object.entries(dataFind)
        .filter(([_, val]) => val !== undefined && val !== null && val !== '')
        .map(([key, val]) => {
            const strVal = String(val)
            const formatComment = (strVal.includes(' ') && !strVal.startsWith('"') && !strVal.endsWith('"'))
            return `${key}=${formatComment ? `"${val}"` : val}`
        })

    const dataQuery = Object.entries(newData)
        .filter(([_, val]) => val !== undefined && val !== null && val !== '')
        .map(([key, val]) => {
            const strVal = String(val)
            const formatComment = (strVal.includes(' ') && !strVal.startsWith('"') && !strVal.endsWith('"'))
            return `${key}=${formatComment ? `"${val}"` : val}`
        })

    return `${command} [find ${findQuery.join(' ')}] ${dataQuery.length > 0 ? dataQuery.join(' ') : ''}`.trim()
}
```
contoh penggunaan:
```javascript
// membuat query untuk add user dengan username 'john doe' dan password '123456789'
const query = buildQueryFind('/ip address set', {
    address: '192.168.2.1',
    interface: 'ether2',
    comment: 'address ini berda di ether2'
})
console.log(query) 
// Output: /ip address add address="192.168.2.1" interface=ether2 comment="address ini berda di ether2"
```
penjelasan: pada function buildQueryFind ini menerima 3 parameter
- command: string yang berisi command yang akan di jalankan
- dataFind: object yang berisi data yang akan di gunakan untuk mencari data
- newData: object yang berisi data yang akan di ubah
proses yg terjadi di atas:
- pada const findQuery ia akan memparse data yg akan di pakai untuk [find],
- lalu fiter akan di jalankan untuk melakukan pengecekan data mana saja yg memiliki nilai dan bukan undefind, null, atau string kosong,
- kemudian data yg bernialaiakan diteruskan ke map, di sini nilai dari value akan di cek apakah memiliki format yg benar atau tidak, jika tidak akan dibuat ke format yg benar, dan map akan mengembalikan array berisi key=value yg sudah di format.
- proses yg sama terjadi pada const dataQuery, proses ini di gunakan untuk data baru atau nilai data baru yg awalnya adalah data yg ada di findQuery.
- function buildQueryFind akan mengembalikan string command yg sudah di gabung dengan data yg sudah di format.

3. checkValidData (src/utils/check-valid-data.js)
Fuction ini berfungsi untuk melakukan validasi "apakah data tersebut sesuai dengan properti yg di sediakan oleh mikrotik" pada data yg akan dimasukkan ke dalam mikrotik, contoh :
``` JavaScript
export function checkValidData(data = {}, validField = {}) {
  data ??= {};
  const unknownFields = Object.keys(data).filter((key) => !Object.hasOwn(validField, key));

  const fieldsError = unknownFields.join(', ');

  const validData = Object.fromEntries(
    Object.entries(data)
      .filter(([key, value]) => Object.hasOwn(validField, key) && value !== undefined && value !== null)
      .map(([key, value]) => [validField[key], value])
  );

  return {
    validData: validData,
    fieldsError: fieldsError
  };
}
```
contoh penggunaan:
```javascript
const writeableFields = {
    address: 'address',
    interface: 'interface',
    comment: 'comment'
}

const data = {
    address: '192.168.2.1',
    interface: 'ether2',
    comment: 'address ini berda di ether2'
}

const { validData, fieldsError } = checkValidData(data, writeableFields)

console.log(validData)
// Output : { address: '192.168.2.1', interface: 'ether2', comment: 'address ini berda di ether2'}
console.log(fieldsError)
// Output : {}
```
penjelasan: pada function checkValidData ini menerima 2 parameter
- data: object yang berisi data yang akan di validasi
- validField: object yang berisi data yang akan di gunakan untuk validasi
proses yg terjadi di atas:
- pada const unknownFields ia akan memfilter data yg tidak sesuai dengan validField,
- kemudian function join akan di jalankan untuk menggabungkan data yg tidak sesuai dengan validField, menjadi string.
- function checkValidData akan mengembalikan object yg berisi data yg sudah di validasi dan data yg tidak sesuai dengan validField (untuk data valid), fieldsError (untuk data tidak valid).

4. registerdMethods (src/utils/methods.js)
Fuction ini berfungsi untuk membuat method method dasar (seperti add, set, print, enable, disable, remove, monitor dll) yg digunakan pada tool tool untuk membuat query atau command
Berikut adalah codenya:
``` JavaScript
import { buildQuery, buildQueryFind } from "./buildQuery.js";
import { checkValidData } from "./check-valid-data.js";

export const registerdMethods = (commandMenu, { writableFields = {}, readableFields = {} } = {}) => {
    const findFields = { ...writableFields, ...readableFields };

    return {
        add(data) {
            const resultFields = checkValidData(data, writableFields);
            return {
                command: buildQuery(`${commandMenu} add`, resultFields.validData),
                error: resultFields.fieldsError,
            };
        },

        set({ currentData = {}, newData = {} } = {}) {
            const currentResult = checkValidData(currentData, findFields);
            const newResult = checkValidData(newData, writableFields);
            return {
                command: buildQueryFind(`${commandMenu} set`, currentResult.validData, newResult.validData),
                error: [currentResult.fieldsError, newResult.fieldsError].filter(Boolean),
            };
        },

        remove(data) {
            const resultFields = checkValidData(data, findFields);
            return {
                command: buildQueryFind(`${commandMenu} remove`, resultFields.validData),
                error: resultFields.fieldsError,
            };
        },

        enable(data) {
            const resultFields = checkValidData(data, findFields);
            return {
                command: buildQueryFind(`${commandMenu} enable`, resultFields.validData),
                error: resultFields.fieldsError,
            };
        },

        disable(data) {
            const resultFields = checkValidData(data, findFields);
            return {
                command: buildQueryFind(`${commandMenu} disable`, resultFields.validData),
                error: resultFields.fieldsError,
            };
        },

        print({ where = {}, detail = true } = {}) {
            const resultFields = checkValidData(where, findFields);
            return {
                command: buildQuery(`${commandMenu} print`, resultFields.validData, true, { detail }),
                error: resultFields.fieldsError,
            };
        },

        monitor({ where = {}, once = false } = {}) {
            const resultFields = checkValidData(where, findFields);
            const findPart = Object.keys(resultFields.validData).length > 0
                ? buildQueryFind(`${commandMenu} monitor`, resultFields.validData)
                : `${commandMenu} monitor [find]`;
            return {
                command: `${findPart}${once ? ' once' : ''}`,
                error: resultFields.fieldsError,
            };
        },
    };
}
```
Contoh penggunaannya:
``` JavaScript
import { registerdMethods } from "./utils/methods.js";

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

//panggil methodnya

registeredMethods.add({
    address: '192.168.2.1',
    interface: 'ether2',
    comment: 'address ini berda di ether2'
})
```
penjelasan: function registerdMethods menerima 2 parameter
- commandMenu: string yang berisi command yang akan di jalankan
- Object yang berisi:
    - writableFields: object yang berisi data yang akan di gunakan untuk add, set, remove, enable, disable
    - readableFields: object yang berisi data yang akan di gunakan untuk find, where
proses yg terjadi di atas:
- pada const findFields ia akan memfilter data yg akan di pakai untuk [find] (data tersebut adalah data gabungan antara writableFields dan readableFields)
- ketika function method di registerdMethods di panggil method akan mellakukan check validasi data yg akan di masukkan ke dalam mikrotik, menggunakan function checkValidData
- setlah data valid sudah di berikan maka akan data akan masuk ke dalam function `buildQuery` atau `buildQueryFind` (tergantung method yg di panggil)
- lalu method akan mengmbalikan command yg sudah di buat oleh function `buildQuery` atau `buildQueryFind`.

5. executeCommand (src/utils/executeCommand.js)
Fuction ini berfungsi untuk mengeksekusi command yg sudah di buat oleh function registerdMethods, function ini akan diimport di router-client.js, dan akan di panggil oleh file module.js yg telah di siapkan pada setiap folder subtool.
Contoh codenya seperti berikut:
``` JavaScript
import { errorHandler } from './error.js';

/**
 * Runner umum untuk mengeksekusi batch perintah ke router MikroTik via SSH.
 *
 * @param {object} conn - Instance SSH client (NodeSSH)
 * @param {Array<object>} data - Array payload konfigurasi
 * @param {Function} taskHandler - Callback yang menerima tiap item data (d), melakukan validasi,
 *                                 lalu mengembalikan command (string atau { command, message })
 * @returns {Promise<Array<{ status: 'success'|'error', message: any }>>}
 */
export async function executeCommand(conn, { command, error }) {
  if (typeof data !== 'object') {
    throw new Error('data wajib berupa object dan tidak boleh kosong');
  }

  const res = await conn.execCommand(command);
  const errMsg = errorHandler(res.stdout) || (res.stderr?.trim() || null);
  if (errMsg) {
    return { status: 'error', message: errMsg, errorFields : error};
  }

  return {
    status: 'success',
    message: `${command} berhasil dieksekusi` ,
    errorFields : error
  };
}

export default executeCommand;

```
contoh penggunaannya:
``` JavaScript
async execute(queryOrCallback) {
        if (!this.connection) {
            await this.connect();
        }

        const data = queryOrCallback();

        return await executeCommand(this.connection, data);
}
```
penjelasan: function executeCommand menerima 2 parameter
- conn: object yang berisi connection ke mikrotik pada tiap tiap instance router (router-client.js)
- data: object yang berisi command dan error (hasil dari function registerdMethods)
proses yg terjadi di atas:
- pertama ia akan melakukan pengecekan kepada parameter data "apakah data adalah object dan tidak kosong" jika tidak maka akan mengembalikan error
- kemudian fungsi teesebut akan menjalankan command
- lalu akan ada proses pengecekan apakah stdout mengembalikan nilai error atau stderr bernilai true, jika salah satunya iya atau keduanya maka akan mengembalikan error, jika tidak maka akan mengembalikan success
* catatan: biasanya jika command sukses di jalankan stdout hasilnya kosong, ini sesuai dengan cara mikrotik merespon ketika command berhasil di jaankan langsung di ssh, dan stderr biasnya bernialai ketika ada error seperti gagal menymbung ke mikrotik, connection terputus,dll. Rata rata stderr keluar ketika ada malah pada koneksi mikrotiknya

6. errorHandler (src/utils/error.js)
Fungsi ini berfungsi untuk menangani jika pada pengembalian execCommand() mengembalikan nilai stdout yg error seperti invalid value, command tidak di kenali, dll.
contoh codenya sebagai berikut:
``` JavaScript 
const MIKROTIK_ERROR_PATTERNS = [
    // Command / syntax errors
    "input does not match any value of",
    'ambiguous value of',
    'bad command name',
    'expected end of command',
    'syntax error',
    'no such command',

    // Missing / invalid value
    'missing value of',
    'missing closing brace',
    'invalid internal item number',
    'invalid value for',
    'input does not match any value',
    'value of range',

    // Item state errors
    'no such item',
    'item already exists',
    'already have such entry',
    'address already used',
    "can't add",
    'cannot change',

    // failure: prefix (covers semua variant)
    'failure:',

    // Permission / execution errors
    'action not allowed by permissions',
    'interrupted',
    'executing script failed',
    'script error:',
];

export function errorHandler(output) {
    if (!output || typeof output !== 'string') return null;

    const lower = output.toLowerCase();

    const matched = MIKROTIK_ERROR_PATTERNS.find(pattern =>
        lower.includes(pattern.toLowerCase())
    );

    if (!matched) return null;

    return output;
}
```
cara pemakaiannya:
``` JavaScript 
const errMsg = errorHandler(res.stdout)
if (errMsg) {
    return { status: 'error', message: errMsg, errorFields : error}; 
}
```
penjelasan: function errorHandler menerima 1 paramater yg bernama output
- parameter output berisi isi dari stdout yg keluar setelah execCommand di jalankan
proses yg terjadi di atas adalah:
- pertama fungsi ini akan memeriksa "apakah parameter output adalah bertipe string dan tidak null?" jika tidak maka akan langsung return null
- kemudian format teks d buah agar menjadi lowercase semua agar format nya konsisten ketika proses selanjutnya
- setelah itu data output tersebut akan di compare dengan object yg berisi beberapa pattern error yg sudah di tentukan (MIKROTIK_ERROR_PATTERNS), ketika pattern error tersebut di temukan maka akan langsung return output, jika tidak ada maka akan langsung return null
* catatan: method ini tidak melakukan modify data atau mengubah data, method ini hanya melakukan pengecekan apakah data tersebut error atau tidak.

"BAGAIMANA JIKA SAYA MEMBUTUHKAN HELPER FUNCTION TAPI TERNYATA BELUM ADA DI FOLDER UTILS, DAN TENYATA HELPER TERSEBUT DI BUTUHKAN DI BANYAK FILE???" anda pasti akan bertanya seperti ini, jika memang ada, di butuhkan, dan adalah jalan satu satunya maka sebaiknya anda mempertimbangkan penulisan codenya sperti format berikut:
- pastikan penamaan file, fuction, parameter, dan nama variable jelas dan dapat di mengerti,
- function helper tsb tidak menutupi transparansi code atau log ketika sedang debugging, develpment, dan mantenance (jangan membuatnya sulit di mengerti karena banyak proses yg tertutupi). utamakan kejelasan code dan kerapihan code.
- jangan membuat helper jika hanya beberapa saja yg memakainya.
- dan pastikan code clean, mudah ketika nanti debugging, mantenace, develop, dan di pahami oleh developer lain.

ini adalah panduan code pada folder utils, jika anda memiliki saran, masukan, atau tambahan untuk folder utils ini, silahkan anda pertimbangkan terlebih dahulu dengan melihat kembali poin poin di atas, jangan ragu untuk berdiskusi, dan menanyakan kembali kepada saya jika ada hal yg kurang di mengerti (mari sama sama mengembangkan diri).