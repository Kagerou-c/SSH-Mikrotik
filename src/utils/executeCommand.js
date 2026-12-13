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
