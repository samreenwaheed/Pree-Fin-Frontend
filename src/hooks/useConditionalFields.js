export function useConditionalFields(triggerValue, fieldMap) {
  const visibleFields = fieldMap[triggerValue] || []
  return { visibleFields }
}