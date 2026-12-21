// All site text and contact details live here, so they can be edited in one place.

import domesticImg from '../assets/images/product-domestic.jpg';
import commercialImg from '../assets/images/product-commercial.jpg';
import industrialImg from '../assets/images/product-industrial.jpg';
import totalHouseImg from '../assets/images/product-total-house.jpg';
import peekayLogo from '../assets/images/clients/peekay.png';
import markazLogo from '../assets/images/clients/markaz.png';
import xylemLogo from '../assets/images/clients/xylem.png';
import bobyLogo from '../assets/images/clients/boby.png';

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
  // Replace with your own embed link: Google Maps → your listing → Share → Embed a map → copy the src="…" URL.
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.1845674084166!2d75.98943967570752!3d11.32121644890763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba643fea27adc45%3A0x1b8a9e9148eb0b90!2sPurity%20Water%20Clinic!5e0!3m2!1sen!2sin!4v1797848623578!5m2!1sen!2sin',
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
  title: 'Healthy water, healthy family.',
  subtitle: 'Drinking good water is the best medicine.',
  primary: { label: 'Discover more', href: '#about' },
  secondary: { label: 'View our services', href: '#services' },
};

export const whyUs = {
  label: 'Why us?',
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
    alt: 'Wave wall-mounted domestic water purifier',
  },
  {
    title: 'Commercial Water Purifiers',
    text: 'High-capacity RO plants and water dispensers for offices, schools, shops and canteens.',
    image: commercialImg,
    alt: 'Commercial RO plant beside a stainless-steel water dispenser',
    position: 'center 20%',
  },
  {
    title: 'Industrial Water Purifier',
    text: 'RO plants for factories, hospitals, hotels and institutions with large daily water needs.',
    image: industrialImg,
    alt: 'Industrial RO plant with membrane housings, dosing tanks and pipework',
  },
  {
    title: 'Total House Filtration',
    text: 'Treats iron and hardness at the main inlet, so every tap in the house gets clean water.',
    image: totalHouseImg,
    alt: 'Three blue water treatment vessels with digital control valves on a steel frame',
  },
];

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
  { name: 'Peekay Steel', logo: peekayLogo, maxHeight: 64 },
  { name: 'Markaz Knowledge City', logo: markazLogo, maxHeight: 64 },
  { name: 'Xylem', logo: xylemLogo, maxHeight: 54 },
  { name: 'Boby Chemmanur International Group', logo: bobyLogo, maxHeight: 92 },
];
