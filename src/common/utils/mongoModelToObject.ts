export function turnResultToObject(value) {
    let result = null;

    if (Array.isArray(value))
        result = value.map(r => r.toObject());
    else result = value.toObject();

    return result;
}