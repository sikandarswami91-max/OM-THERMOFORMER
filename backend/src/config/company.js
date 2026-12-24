/**
 * Central company configuration for OM THERMOFORMER.
 * Reads overrides from environment variables so contact details stay configurable.
 */
export function getCompanyConfig() {
  const contactPhone = (process.env.CONTACT_PHONE || '9198431459').replace(/\D/g, '') || '9198431459';
  const whatsappRaw = (process.env.WHATSAPP_NUMBER || '919198431459').replace(/\D/g, '');
  const whatsappNumber = whatsappRaw.length === 10 ? `91${whatsappRaw}` : whatsappRaw || '919198431459';

  return {
    name: 'OM THERMOFORMER',
    proprietor: 'Vishwajeet Singh',
    phone: contactPhone,
    phoneDisplay: `+91 ${contactPhone.slice(-10)}`,
    whatsappNumber,
    email: (process.env.EMAIL_TO || 'sikandarbharti799200@gmail.com').trim(),
    address:
      (process.env.COMPANY_ADDRESS || '').trim() ||
      'Plot No. 123, Sanjaypur Colony, Near Pawan Hospital, Ballabgarh, Faridabad, Haryana.',
  };
}
