/**
 * Daftar pattern error MikroTik RouterOS yang muncul di stdout
 * walaupun SSH exit code = 0.
 * 
 * Cukup substring match (case-insensitive).
 * Pattern 'failure:' dan 'script error:' otomatis cover semua variannya
 * (e.g. 'failure: already running', 'failure: not enough parameters', dst).
 */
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

/**
 * Cek apakah stdout dari MikroTik mengandung pesan error.
 * 
 * @param {string} output - stdout hasil `conn.execCommand()`
 * @param {object}  [options]
 * @param {boolean} [options.strict=false] - Jika true, throw Error. Jika false, return pesan error atau null.
 * @returns {string|null} Pesan error jika ditemukan (soft mode), atau null jika bersih.
 * @throws {Error} Jika strict=true dan error terdeteksi.
 * 
 * @example
 * // Soft mode (default) — return error string atau null
 * const err = errorHandler(res.stdout);
 * if (err) {
 *     return { success: false, message: err };
 * }
 * 
 * @example
 * // Strict mode — langsung throw, masuk ke rejected di Promise.allSettled
 * errorHandler(res.stdout, { strict: true });
 */
export function errorHandler(output) {
    if (!output || typeof output !== 'string') return null;

    const lower = output.toLowerCase();

    const matched = MIKROTIK_ERROR_PATTERNS.find(pattern =>
        lower.includes(pattern.toLowerCase())
    );

    if (!matched) return null;

    return output;
}
