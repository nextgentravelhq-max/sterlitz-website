export interface ContactData {
  address: {
    street: string
    houseNumber: string
    zip: string
    city: string
    district: string
  }
  landline: string
  mobilePhone?: string
  email?: string
  instagram?: string
  googleMapsUrl?: string
  googleMapsEmbedUrl?: string
}

export const contact: ContactData = {
  address: {
    street: 'Seestraße',
    houseNumber: '104',
    zip: '13353',
    city: 'Berlin',
    district: 'Wedding',
  },
  landline: '+49 30 97992815',
  // mobilePhone: '+49 1xx [Nummer eintragen]', // optional – auskommentiert lassen wenn nicht gewünscht
  mobilePhone: undefined,
  // email: 'info@sterlitz-berlin.de',           // optional
  email: undefined,
  // instagram: 'sterlitz_berlin',               // optional (nur Handle, ohne @)
  instagram: undefined,
  googleMapsUrl: 'https://maps.google.com/?q=Seestraße+Berlin+Wedding',
  googleMapsEmbedUrl: undefined, // Google Maps Embed-URL hier eintragen
}
