export const SITE = {
  name: 'WPOS',
  legalName: 'WBiz BV',
  url: 'https://wpos.be',
  phone: '+32 468 49 01 97',
  phoneHref: 'tel:+32468490197',
  email: 'info@wpos.be',
  emailHref: 'mailto:info@wpos.be',
  whatsappHref: 'https://wa.me/32468490197',
  address: {
    street: 'Industrielaan 4',
    postalCode: '9320',
    city: 'Erembodegem',
    country: 'BE',
  },
  companyNumber: '0873.221.516',
  vatNumber: 'BE0873221516',
  rpr: 'RPR Gent afdeling Dendermonde',
  facebook: 'https://www.facebook.com/Wecreating-100283698396378/',
  defaultOgImage: 'https://wpos.be/images/fb-cover.jpg',
};

export interface NavLink {
  label: string;
  href: string;
  badge?: string;
}

export const HARDWARE_MENU: NavLink[] = [
  { label: 'POS hardware', href: '/pos-hardware-kassasystemen/' },
  { label: 'All-in-one kassa hardware', href: '/all-in-one-kassa-hardware/' },
  { label: 'Betaalterminal', href: '/betaalterminal/' },
  { label: 'Bestelzuil', href: '/bestelzuil/' },
  { label: 'Kassa 2dehands', href: '/kassa-2dehands/' },
  { label: 'Weegschaal', href: '/kassasysteem-met-weegschaal/' },
  { label: 'Thermische printers', href: '/thermische-printers/' },
  { label: 'Touchscreen kassa', href: '/touchscreen-kassa/' },
  { label: 'POS Systeem', href: '/pos-systeem/' },
  { label: 'KDS Keukenscherm Horeca', href: '/kds-keukenscherm-horeca/' },
];

export const SOFTWARE_MENU: NavLink[] = [
  { label: 'Cloud POS Software', href: '/pos-software/' },
  { label: 'Kassasysteem Foodapp', href: '/wpos-foodapp/' },
];

export const SECTOREN_MEGA_MENU = {
  systemen: [
    { label: 'Android kassasysteem', href: '/android-kassasysteem/' },
    { label: 'iPad kassasysteem', href: '/ipad-kassasysteem/' },
    { label: 'Windows kassasysteem', href: '/windows-kassasysteem/' },
    { label: 'Fiscale Data Module (FDM)', href: '/fiscale-data-module/' },
    { label: 'Geregistreerd kassasysteem', href: '/geregistreerd-kassasysteem-asysteem/' },
    { label: 'Kassasysteem Kopen', href: '/kassasysteem-kopen/' },
    { label: 'Kassasysteem Huren', href: '/kassasysteem-huren/', badge: 'Vanaf €99 p/m' },
    { label: 'Prijzen kassasysteem', href: '/prijzen-kassasysteem/' },
    { label: 'Kassasysteem met weegschaal', href: '/kassasysteem-met-weegschaal/' },
  ],
  horeca: [
    { label: 'Horeca', href: '/kassasysteem-horeca/' },
    { label: 'Restaurant', href: '/kassasysteem-restaurant/' },
    { label: 'Frituur', href: '/kassasysteem-frituur/' },
    { label: 'Koffiebar', href: '/kassasysteem-koffiebar/' },
    { label: 'Foodtruck', href: '/kassasysteem-foodtruck/' },
    { label: 'Bakkerij', href: '/kassasysteem-bakkerij/' },
    { label: 'Slagerij', href: '/kassasysteem-slagerij/' },
    { label: 'Pizzeria', href: '/kassasysteem-pizzeria/' },
  ],
  retail: [
    { label: 'Detailhandel', href: '/kassasysteem-detailhandel/' },
    { label: 'Kledingwinkel', href: '/kassasysteem-kledingwinkel/' },
    { label: 'Kapsalon', href: '/kassasysteem-kapsalon/' },
    { label: 'Schoonheidssalon', href: '/kassasysteem-schoonheidssalon/' },
    { label: 'Bloemenwinkel', href: '/kassasysteem-bloemenwinkel/' },
    { label: 'Fietsenwinkel', href: '/kassasysteem-fietsenwinkel/' },
    { label: 'Kantine', href: '/kassasysteem-kantine/' },
  ],
  featured: [
    {
      label: 'Kassasysteem winkel en webshop',
      desc: 'Omnichannel sync tussen kassa en webshop',
      href: '/kassasysteem-winkel-en-webshop/',
      image: '/images/retail-pos.jpg',
    },
    {
      label: 'Kassasystemen voor horeca en retail',
      desc: 'Hybride oplossing op maat van uw zaak',
      href: '/kassasystemen-voor-horeca-en-retail/',
      image: '/images/horeca-pos.jpg',
    },
  ],
};

export const KLANTENSERVICE_MENU: NavLink[] = [
  { label: 'Over WPOS', href: '/over-wpos/' },
  { label: 'Ons servicegebied', href: '/ons-servicegebied/' },
  { label: 'Promotie', href: '/promotie/' },
  { label: 'Winkel', href: '/winkel/' },
  { label: 'Horeca', href: '/kassasysteem-horeca/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Contacteer ons', href: '#Contact' },
];

export const FOOTER_LEGAL_LINKS: NavLink[] = [
  { label: 'Cookiebeleid', href: '/cookiebeleid-eu/' },
  { label: 'Privacyverklaring', href: '/privacyverklaring-eu/' },
  { label: 'Disclaimer', href: '/disclaimer/' },
];
