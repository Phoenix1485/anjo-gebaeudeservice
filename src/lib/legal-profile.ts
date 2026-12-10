export function getLegalProfile() {
  return {
    street: process.env.BUSINESS_STREET_ADDRESS?.trim(),
    vatId: process.env.BUSINESS_VAT_ID?.trim(),
    businessId: process.env.BUSINESS_ECONOMIC_ID?.trim(),
    register: process.env.BUSINESS_REGISTER?.trim(),
    hosting: process.env.PRIVACY_HOSTING?.trim(),
    logRetention: process.env.PRIVACY_SERVER_LOGS?.trim(),
    mail: process.env.PRIVACY_MAIL?.trim(),
    transfers: process.env.PRIVACY_TRANSFERS?.trim(),
  };
}
