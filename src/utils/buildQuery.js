//import array yg menampung properti bertipe data list/array di mikrotik

export function buildQuery(command, data = {}, where = false, options = {}) {
    const opt = typeof options === 'object' ? options : {}
    const detail = typeof opt.detail === 'boolean' ? opt.detail : false

    const d = data ? Object.entries(data)
        .filter(([_, val]) => val !== undefined && val !== null && val !== '')
        .map(([key, val]) => {
            const strVal = String(val)
            const formatComment = (strVal.includes(' ') && !strVal.startsWith('"') && !strVal.endsWith('"'))

            // if ('tipe data bertipe array/list dlm mikrotik'.includes(key)) {
            //     return `${formatComment ? `"${val}"` : val} in ${key}`
            // }
            return `${key}=${formatComment ? `"${val}"` : val}`
        }) : ''

    const parts = [
        detail ? "detail" : '',
        where ? "where" : '',
        d.join(' ')
    ]
    return `${command} ${parts.join(' ').trim()}`
}



// /ip firewall connection tracking remove [find where ]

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
