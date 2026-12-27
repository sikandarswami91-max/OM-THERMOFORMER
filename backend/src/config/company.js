/**
 * Central company configuration for Om Thermoformer.
 * Verified details from GST certificate (GSTIN: 06OLPPS8333N1ZU).
 * Reads overrides from environment variables so contact details stay configurable.
 */
export function getCompanyConfig() {
  const contactPhone = (process.env.CONTACT_PHONE || '9971990101').replace(/\D/g, '') || '9971990101';
  const secondaryPhone =
    (process.env.SECONDARY_PHONE || '8328319378').replace(/\D/g, '') || '8328319378';
  const whatsappRaw = (process.env.WHATSAPP_NUMBER || '919971990101').replace(/\D/g, '');
  const whatsappNumber = whatsappRaw.length === 10 ? `91${whatsappRaw}` : whatsappRaw || '919971990101';

  return {
    name: 'Om Thermoformer',
    proprietor: 'Vishwajeet Singh',
    phone: contactPhone,
    phoneDisplay: `+91 ${contactPhone.slice(-10)}`,
    secondaryPhone,
    secondaryPhoneDisplay: `+91 ${secondaryPhone.slice(-10)}`,
    whatsappNumber,
    email: (process.env.EMAIL_TO || 'omthermoformers2017@gmail.com').trim(),
    gstin: '06OLPPS8333N1ZU',
    businessHours: 'Open 24 Hours / 7 Days',
    address:
      (process.env.COMPANY_ADDRESS || '').trim() ||
      'Plot No. 123, Samaypur Colony, Near Samaypur Road, Landmark: Pawan Hospital, Faridabad, District: Faridabad, Haryana, India - 121004',
  };
}
