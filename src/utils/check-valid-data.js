/**
 * Selects and maps only the properties allowed by the caller's field map.
 */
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
