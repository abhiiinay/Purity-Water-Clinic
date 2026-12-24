// All site text and contact details live here, so they can be edited in one place.

import domesticImg from '../assets/images/product-domestic.webp';
import commercialImg from '../assets/images/product-commercial.webp';
import industrialImg from '../assets/images/product-industrial.webp';
import totalHouseImg from '../assets/images/product-total-house.webp';
import peekayLogo from '../assets/images/clients/peekay.webp';
import markazLogo from '../assets/images/clients/markaz.webp';
import xylemLogo from '../assets/images/clients/xylem.webp';
import bobyLogo from '../assets/images/clients/boby.webp';

export const contact = {
  phoneDisplay: '+91 9544 336 002',
  phoneHref: 'tel:+919544336002',
  // Change this if your WhatsApp number is different from your phone number.
  whatsappDisplay: '+91 9544 336 002',
  whatsappHref: 'https://wa.me/919544336002',
  hours: '9:30 am – 6 pm, every day',
  location: 'Mukkam, Kozhikode, Kerala, 673602',
  address: '14/373 E, KB Building, Ground Floor, near KSEB, Mukkam, Kozhikode, Kerala 673602',
  shortAddress: 'Mukkam, Kozhikode, Kerala 673602',
  // Pin position on the map: the clinic's exact location from its Google Maps listing.
  mapLocation: { lat: 11.3212112, lng: 75.9920146 },
  // Opens your Google Maps listing (directions, reviews, photos).
  mapLink: 'https://maps.google.com/?cid=1984572932640934800',
};

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
];

export const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Products', href: '#products' },
  { label: 'Book now', href: contact.phoneHref },
  { label: 'Contact', href: '#contact' },
];

export const socialLinks = [
  { name: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/puritywaterclinic/' },
  { name: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/puritywaterclinic/' },
  { name: 'youtube', label: 'YouTube', href: 'https://youtube.com/@puritywaterfilters?si=kT6qzMMt9iNripaU' },
];

export const hero = {
  title: 'Healthy Water, Healthy Family.',
  subtitle: 'Drinking good water is the best medicine.',
  primary: { label: 'Discover more', href: '#about' },
  secondary: { label: 'View our services', href: '#services' },
};

export const whyUs = {
  label: 'Why Us?',
  title: 'Purity Water Clinic',
  text: 'Purity Water Clinic in Mukkam, Kozhikode, Kerala is focused on providing the best water purifier services to our customers. We are the right platform for you.',
  moreText:
    'From domestic RO and UV purifiers to commercial, industrial, and total house filtration, our engineering-backed team solves hardness, iron, odour, and contamination—with 24/7 support and affordable service within 3 days.',
};

export const services = [
  {
    icon: 'layers',
    title: 'RO Water Purifiers',
    text: 'Trusted by Indians. Our RO purifiers make your water 100% pure.',
    badge: '#1 Dealer',
    featured: true,
  },
  {
    icon: 'sun',
    title: 'UV Water Purifiers',
    text: 'Easy to use, and disinfect water without altering its taste and odour.',
  },
  {
    icon: 'clipboard',
    title: 'Professional team',
    text: 'Water treatment components are selected carefully, with experience and an engineering background.',
  },
  {
    icon: 'flask',
    title: 'Services and technology',
    text: 'We offer consulting services for water problems such as odour, unpleasant taste, hardness, iron, microorganisms, arsenic, lead and heavy metals.',
  },
];

export const products = [
  {
    title: 'Domestic Water Purifier',
    text: 'RO and UV purifiers for the home, for safe drinking water straight from your kitchen.',
    image: domesticImg,
    size: [900, 900],
    alt: 'Wave wall-mounted domestic water purifier',
  },
  {
    title: 'Commercial Water Purifiers',
    text: 'High-capacity RO plants and water dispensers for offices, schools, shops and canteens.',
    image: commercialImg,
    size: [900, 720],
    alt: 'Commercial RO plant beside a stainless-steel water dispenser',
    position: 'center 20%',
  },
  {
    title: 'Industrial Water Purifier',
    text: 'RO plants for factories, hospitals, hotels and institutions with large daily water needs.',
    image: industrialImg,
    size: [801, 564],
    alt: 'Industrial RO plant with membrane housings, dosing tanks and pipework',
  },
  {
    title: 'Total House Filtration',
    text: 'Treats iron and hardness at the main inlet, so every tap in the house gets clean water.',
    image: totalHouseImg,
    size: [900, 900],
    alt: 'Three blue water treatment vessels with digital control valves on a steel frame',
  },
];

// Free water testing (from the shop's Malayalam poster)
export const waterTesting = {
  titleLead: 'Free',
  titleAccent: 'Water Testing',
  tests: [
    { name: 'Iron', unit: 'Fe' },
    { name: 'Hardness', unit: 'CaCO₃' },
    { name: 'pH', unit: '0–14' },
    { name: 'TDS', unit: 'ppm' },
    { name: 'EC', unit: 'µS/cm' },
  ],
  text: 'We come to your home and collect the water sample.',
  area: 'Within 25 km',
};

export const booking = {
  title: 'How can we help you?',
  text: 'Do you have a question, concern, or require support? We are here to help.',
  steps: ['Book within minutes', 'Choose a technician', 'Service within 3 days'],
};

export const promises = [
  { icon: 'smile', title: 'Customer satisfaction', text: 'We believe that the customer is king and we always uphold customers at the highest level in our organisation.' },
  { icon: 'award', title: 'Quality', text: 'We ensure the best quality in every aspect of our product. We have set the highest and most stringent parameters for all our products.' },
  {
    icon: 'trophy',
    title: 'Award winning support',
    text: 'We deal with any type of services at affordable cost within 3 days of time period.',
  },
];

export const clients = [
  { name: 'Peekay Steel', logo: peekayLogo, size: [276, 143], maxHeight: 64 },
  { name: 'Markaz Knowledge City', logo: markazLogo, size: [358, 151], maxHeight: 64 },
  { name: 'Xylem', logo: xylemLogo, size: [742, 304], maxHeight: 54 },
  { name: 'Boby Chemmanur International Group', logo: bobyLogo, size: [227, 261], maxHeight: 92 },
];
