import images from './images';

const services = [
  {
    title: 'Haircut & Style',
    price: '$50',
    tags: 'Basic | Short or Long',
  },
  {
    title: 'Color Treatment',
    price: '$75',
    tags: 'Permanent or Semi-Permanent | Full Head',
  },
  {
    title: 'Balayage Highlights',
    price: '$120',
    tags: 'Creative | Freehand Painting',
  },
  {
    title: 'Hair Extensions',
    price: '$200',
    tags: 'Full Head | Tape-In or Clip-In',
  },
  {
    title: 'Deep Conditioning Treatment',
    price: '$40',
    tags: 'Moisture & Repair | 30 mins',
  },
];

const products = [
  {
    title: 'Shampoo & Conditioner Set',
    price: '$30',
    tags: 'Sulfate-Free | Moisturizing',
  },
  {
    title: 'Hair Oil Treatment',
    price: '$25',
    tags: 'Nourishing | Frizz Control',
  },
  {
    title: 'Leave-In Conditioner',
    price: '$18',
    tags: 'Detangler | Heat Protection',
  },
  {
    title: 'Dry Shampoo',
    price: '$22',
    tags: 'Oil Absorbent | Volume Boost',
  },
  {
    title: 'Hair Spray',
    price: '$15',
    tags: 'Strong Hold | Anti-Frizz',
  },
];

const awards = [
  {
    imgUrl: images.award02,
    title: 'Best Salon Experience',
    subtitle: 'Awarded for luxury and comfort.',
  },
  {
    imgUrl: images.award01,
    title: 'Top Stylist of the Year',
    subtitle: 'Recognized for exceptional creativity.',
  },
  {
    imgUrl: images.award04,
    title: 'Best Hair Colorist',
    subtitle: 'Awarded for mastering hair color techniques.',
  },
  {
    imgUrl: images.award03,
    title: 'Outstanding Customer Service',
    subtitle: 'Excellence in client care and satisfaction.',
  },
];

export default { services, products, awards };
