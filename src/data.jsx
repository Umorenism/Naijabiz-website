// All landing-page content in one place — edit here.

export const NAV_LINKS = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Categories', href: '/#categories' },
  { label: 'Providers', href: '/#providers' },
  { label: 'For Providers', href: '/#for-providers' },
  { label: 'FAQ', href: '/#faq' },
]

export const AREAS = ['All Nigeria', 'Lagos', 'Abuja (FCT)', 'Rivers', 'Anambra', 'Enugu', 'Oyo', 'Ogun', 'Akwa Ibom', 'Delta', 'Kano', 'Imo', 'Osun', 'Kaduna', 'Edo', 'Cross River', 'Abia', 'Kwara', 'Niger', 'Borno', 'Benue', 'Ondo', 'Plateau', 'Kogi', 'Ekiti', 'Kebbi', 'Bayelsa', 'Sokoto', 'Jigawa', 'Taraba', 'Yobe', 'Nasarawa', 'Zamfara', 'Gombe', 'Bauchi', 'Ebonyi', 'Adamawa']

export const CATEGORIES = [
  { name: 'Barber', icon: 'scissors' },
  { name: 'Salon', icon: 'sparkles' },
  { name: 'Makeup', icon: 'brush' },
  { name: 'Photographer', icon: 'camera' },
  { name: 'Plumber', icon: 'wrench' },
  { name: 'Electrician', icon: 'bolt' },
  { name: 'Tailor', icon: 'shirt' },
  { name: 'Caterer', icon: 'pot' },
  { name: 'House Agent', icon: 'home' },
  { name: 'Car Wash', icon: 'car' },
  { name: 'Cleaning', icon: 'broom' },
  { name: 'Lesson Teacher', icon: 'book' },
]

export const STEPS = [
  { title: 'Pick Provider', text: 'Browse verified providers near you and compare ratings and prices.', icon: 'search' },
  { title: 'Pay to Niajabiz (Escrow)', text: 'Your payment is held safely by Niajabiz — not sent to the provider yet.', icon: 'lock' },
  { title: 'Provider Does Job', text: 'The provider gets your full details and completes the job as agreed.', icon: 'wrench' },
  { title: 'You Confirm → Provider Gets Paid', text: 'Only when you confirm the job is done do we release the money.', icon: 'check' },
]

// Sample listings for the pre-launch preview. Replace `photo` with real image URLs.
export const PROVIDERS = [
  {
    name: 'Mfon Barber',
    category: 'Barber',
    area: 'Lagos',
    rating: 4.9,
    jobs: 356,
    price: '₦5,000',
    delivery: 'Same Day',
    phone: '0708******',
    photo: null,
  },
  {
    name: 'Ekaette Makeup',
    category: 'Makeup',
    area: 'Abuja (FCT)',
    rating: 4.9,
    jobs: 214,
    price: '₦5,000',
    delivery: 'Same Day',
    phone: '0708******',
    photo: null,
  },
  {
    name: "Idara's Hair Studio",
    category: 'Salon',
    area: 'Rivers',
    rating: 4.8,
    jobs: 198,
    price: '₦5,000',
    delivery: '2 Days',
    phone: '0708******',
    photo: null,
  },
]

export const SKILLS = [...CATEGORIES.map((c) => c.name), 'Other']

export const FAQS = [
  {
    q: 'How does Niajabiz escrow work?',
    a: 'When you book, you pay Niajabiz — not the provider. We hold the money safely while the job is done. Once you confirm you are happy, we release the payment to the provider.',
  },
  {
    q: 'What if the provider does not do the job?',
    a: 'The money stays with Niajabiz and is not released to the provider until you confirm. If something goes wrong, you can raise a dispute and our team will review it before any money moves.',
  },
  {
    q: "Why can't I see the provider's full phone number?",
    a: 'We use Pay-Before-Reveal. Before payment you see a short preview (first name, masked phone, area). After you pay into escrow, the full name, phone number and address unlock so you can call or WhatsApp them.',
  },
  {
    q: 'When is the app launching?',
    a: 'Very soon. Join the waitlist and we will notify you by SMS or WhatsApp the moment Niajabiz launches in your state.',
  },
  {
    q: 'How do I become a provider?',
    a: 'Fill the "Earn Across Nigeria With Your Skill" form on this page. We will contact you to verify your details and set up your store before launch.',
  },
  {
    q: 'Does it cost anything to join the waitlist?',
    a: 'No. Joining the waitlist is free for both customers and providers.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'We are launching across Nigeria and expanding state by state. Select your state to join the waitlist for your area.',
  },
]
