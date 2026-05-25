export default function validationRequest(requiredFields) {
  for (const [key, value] of Object.entries(requiredFields)) {
    if (value === undefined || value === null || value === "") {

      return {
        success: false,
        message: `Field '${key}' is required`,
      };
    }
  }
  return { success: true };
}
