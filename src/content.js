// All company details and most page text live here. Edit this file to update the site.

export const company = {
  name: 'MABREY GENERAL MAINTENANCE LLC SPC',
  phone: '+971 55 661 0867',
  phoneLink: '+971556610867',
  whatsapp: '971556610867',
  email: 'mabrey.gm@gmail.com',
  city: 'Abu Dhabi',
  country: 'United Arab Emirates',
  trn: '104843521600003',
  hours: 'Saturday to Thursday, 8:00 am to 6:00 pm', // PLACEHOLDER: confirm
}

// Paste your page addresses between the quotes. An icon without an address is shown but not clickable.
// Delete the lines you will not use. 'x' and 'snapchat' can be added too.
export const social = {
  facebook: '',
  instagram: '',
  tiktok: '',
  youtube: '',
}

// Paste your free key from web3forms.com. While empty, the form opens the visitor's email app.
export const WEB3FORMS_KEY = '9a98c6ba-ae04-4a28-bf96-5997d8e7349b'

export const services = [
  {
    id: 'ac', icon: 'Snowflake', title: 'AC Maintenance',
    summary: 'Servicing, Cleaning and Repairs to keep your Home or Office cool.',
    jobs: [
      { name: 'AC Servicing and Filter Cleaning', text: 'We clean filters and coils and check the unit so air flows properly.' },
      { name: 'Cooling and Water Leak Repairs', text: 'For units that blow warm air or drip water indoors.' },
      { name: 'Thermostat Replacement', text: 'A faulty or old thermostat is tested and replaced.' },
      { name: 'Scheduled Maintenance Visits', text: 'Planned check-ups that catch problems before the hot months.' },
    ],
  },
  {
    id: 'electrical', icon: 'Zap', title: 'Electrical Works',
    summary: 'Fault Finding, Repairs and New Installations.',
    jobs: [
      { name: 'Wiring and Fault Repairs', text: 'We trace tripping, short circuits and dead points, then repair them.' },
      { name: 'Lights, Switches and Sockets', text: 'New fittings installed and damaged ones replaced.' },
      { name: 'Distribution Board Work', text: 'Checking and replacing breakers and tidying board connections.' },
      { name: 'Fan and Appliance Installation', text: 'Ceiling fans, exhaust fans and home appliances fitted securely.' },
    ],
  },
  {
    id: 'plumbing', icon: 'Droplets', title: 'Plumbing',
    summary: 'Leaks, Blockages and Fittings handled cleanly.',
    jobs: [
      { name: 'Leak Detection and Repair', text: 'We find the source of damp or dripping and fix it.' },
      { name: 'Drain Unblocking', text: 'Clearing slow or blocked sinks, showers, toilets and floor drains.' },
      { name: 'Water Heaters and Pumps', text: 'Repair or replacement when there is no hot water or low pressure.' },
      { name: 'Bathroom and Kitchen Fittings', text: 'Taps, mixers, showers, basins and toilet parts fitted or replaced.' },
    ],
  },
  {
    id: 'painting', icon: 'PaintRoller', title: 'Painting',
    summary: 'Interior and Exterior Painting with proper surface preparation.',
    jobs: [
      { name: 'Villa and Apartment Repainting', text: 'Fresh paint for single rooms or the whole home.' },
      { name: 'Office Painting', text: 'Walls and ceilings painted with your working hours in mind.' },
      { name: 'Wall Crack Filling', text: 'Cracks and holes are filled and sanded smooth before painting.' },
      { name: 'Damp and Stain Treatment', text: 'Marked areas are treated and sealed before the new coat.' },
    ],
  },
  {
    id: 'carpentry', icon: 'Hammer', title: 'Carpentry',
    summary: 'Doors, Cabinets and Furniture repaired or made to fit.',
    jobs: [
      { name: 'Door and Lock Repairs', text: 'Sticking doors, loose hinges, handles and locks put right.' },
      { name: 'Kitchen Cabinet Repairs', text: 'Fixing sagging doors, broken hinges and drawer runners.' },
      { name: 'Shelves and Custom Joinery', text: 'Shelves and simple units made to fit your space.' },
      { name: 'Furniture Assembly', text: 'Beds, wardrobes, tables and other flat-pack items put together.' },
    ],
  },
  {
    id: 'civil', icon: 'BrickWall', title: 'Civil and Tiling Works',
    summary: 'Small Building Works, Tiles, Gypsum and Partitions.',
    jobs: [
      { name: 'Floor and Wall Tiling', text: 'Laying new tiles and replacing cracked or loose ones.' },
      { name: 'Gypsum Ceilings and Partitions', text: 'New ceilings and dividing walls, plus repairs to damaged boards.' },
      { name: 'Plaster and Masonry Repairs', text: 'Repairing broken plaster, blockwork and wall surfaces.' },
      { name: 'Waterproofing', text: 'Sealing bathrooms, balconies and roofs against water getting through.' },
    ],
  },
  {
    id: 'cleaning', icon: 'Sparkles', title: 'Cleaning',
    summary: 'Cleaning for Homes, Offices and newly finished Spaces.',
    jobs: [
      { name: 'Deep Cleaning', text: 'A thorough clean of kitchens, bathrooms, floors and hard-to-reach spots.' },
      { name: 'Move-in and Move-out Cleaning', text: 'An empty property cleaned and ready for handover.' },
      { name: 'Post-Work Cleaning', text: 'Dust, paint marks and debris cleared after building or repair work.' },
      { name: 'Office Cleaning', text: 'Desks, floors, pantries and washrooms kept presentable.' },
    ],
  },
  {
    id: 'handyman', icon: 'Wrench', title: 'Handyman',
    summary: 'The small jobs that pile up, done in one visit.',
    jobs: [
      { name: 'TV and Curtain Mounting', text: 'Brackets, rails and blinds fixed level and firmly.' },
      { name: 'Minor Repairs', text: 'Small breakages around the home that need a skilled hand.' },
      { name: 'Hardware Replacement', text: 'Worn handles, hinges, hooks and catches swapped for new ones.' },
      { name: 'General Fixing', text: 'Hanging mirrors and frames, sealing gaps and similar odd jobs.' },
    ],
  },
  // PLACEHOLDER text for the next two services: confirm it matches the work you do.
  {
    id: 'renovation', icon: 'HardHat', title: 'Renovation Work',
    summary: 'Renovation Work for Villas, Apartments, Offices and Shops, planned and finished properly.',
    jobs: [
      { name: 'Kitchen and Bathroom Renovation', text: 'Updating layouts, finishes and fittings, with the trades coordinated for you.' },
      { name: 'Villa and Apartment Refurbishment', text: 'Room-by-room or whole-property upgrades to refresh how your home looks and works.' },
      { name: 'Office and Shop Fit-Out', text: 'Partitions, ceilings, flooring and finishes to get your space ready for business.' },
      { name: 'Repair and Restoration Work', text: 'Putting right damaged walls, floors, ceilings and fittings before the new finish.' },
    ],
  },
  {
    id: 'pool', icon: 'Waves', title: 'Pool Maintenance',
    summary: 'Cleaning, Water Care and Equipment Checks to keep your Pool clear and inviting.',
    jobs: [
      { name: 'Pool Cleaning', text: 'Skimming, brushing and vacuuming to remove debris and keep the water clear.' },
      { name: 'Water Testing and Treatment', text: 'Checking the water balance and adding treatment so the pool stays clean.' },
      { name: 'Filter and Pump Maintenance', text: 'Cleaning and checking filters and pumps so the water circulates properly.' },
      { name: 'Tile and Equipment Checks', text: 'Looking over tiles, lights and fittings so small faults are fixed early.' },
    ],
  },
]

export const reasons = [
  { title: 'One team, many trades', text: 'Call one number for AC, Electrical, Plumbing, Painting and more.' },
  { title: 'Clear quotations', text: 'We explain the work and the price before we start.' },
  { title: 'Tidy workmanship', text: 'We protect your space and clean up when the job is done.' },
  { title: 'Easy to reach', text: 'Call, WhatsApp or send the form, whichever suits you.' },
]

export const steps = [
  { title: 'Contact us', text: 'Tell us what needs fixing by phone, WhatsApp or the form.' },
  { title: 'Site visit', text: 'We check the problem and understand what you need.' },
  { title: 'Quotation', text: 'You receive the scope and price to approve.' },
  { title: 'Work done', text: 'We complete the job and check it with you.' },
]

// PLACEHOLDER: confirm the areas you actually serve.
export const areas = ['Abu Dhabi City', 'Khalifa City', 'Mohammed Bin Zayed City', 'Mussafah', 'Al Reem Island', 'Al Raha', 'Yas Island', 'Saadiyat Island']

export const faqs = [
  { q: 'Which properties do you work on?', a: 'Villas, Apartments, Offices and Shops in Abu Dhabi.' },
  { q: 'How do I get a quotation?', a: 'Send us a message or photos on WhatsApp, or call us to arrange a visit.' },
  { q: 'Can you do several jobs in one visit?', a: 'List everything you need when you contact us so we can plan the team.' },
  { q: 'Do you offer regular maintenance?', a: 'Ask us about scheduled maintenance for your home or business.' },
]

// Add only real customer reviews: { name: '', area: '', text: '' }. The section stays hidden while empty.
export const reviews = []

// Stock photos for now. Put your own in public/img/ and change the paths.
// The first one for each service also appears in the home page carousel.
export const gallery = [
  ...services.map((s) => ({ service: s.id, caption: s.title, image: `/img/${s.id}.jpg` })),
  { service: 'ac', caption: 'Split AC Outdoor Units', image: '/img/ac-2.jpg' },
  { service: 'electrical', caption: 'Breaker Panel Check', image: '/img/panel.jpg' },
  { service: 'painting', caption: 'Wall Preparation', image: '/img/painter.jpg' },
  { service: 'renovation', caption: 'Room Renovation', image: '/img/renovation-2.jpg' },
  { service: 'carpentry', caption: 'Wood Cutting', image: '/img/carpentry-2.jpg' },
  { service: 'plumbing', caption: 'Bathroom Basin', image: '/img/plumbing-2.jpg' },
  { service: 'handyman', caption: 'Hand Tools', image: '/img/handyman-2.jpg' },
  { service: 'cleaning', caption: 'Clean Bedroom', image: '/img/cleaning-2.jpg' },
  { service: 'electrical', caption: 'Distribution Board Wiring', image: '/img/electrical-2.jpg' },
  { service: 'painting', caption: 'Roller Painting', image: '/img/painting-3.jpg' },
  { service: 'ac', caption: 'AC Condenser Unit', image: '/img/ac-3.jpg' },
  { service: 'carpentry', caption: 'Carpentry Workshop', image: '/img/carpentry-3.jpg' },
  { service: 'civil', caption: 'Level Checking', image: '/img/civil-3.jpg' },
  { service: 'plumbing', caption: 'Basin and Tap', image: '/img/plumbing-3.jpg' },
  { service: 'plumbing', caption: 'Mixer Tap', image: '/img/plumbing-4.jpg' },
  { service: 'plumbing', caption: 'Bathroom Fittings', image: '/img/plumbing-5.jpg' },
  { service: 'renovation', caption: 'Before Renovation', image: '/img/renovation-3.jpg' },
  { service: 'renovation', caption: 'Finished Room', image: '/img/interior.jpg' },
  { service: 'pool', caption: 'Pool Tiles', image: '/img/pool-2.jpg' },
  { service: 'pool', caption: 'Pool Water Care', image: '/img/pool-3.jpg' },
  { service: 'pool', caption: 'Pool Area', image: '/img/pool-4.jpg' },
  { service: 'handyman', caption: 'Safety Gear', image: '/img/handyman-3.jpg' },
  { service: 'handyman', caption: 'Repair Tools', image: '/img/handyman-4.jpg' },
]

// PLACEHOLDER: replace with your real figures, e.g. years of experience and projects completed.
export const stats = [
  { value: String(services.length), label: 'Services under one roof' },
  { value: '6', label: 'Working days a week' },
  { value: '1', label: 'Call for every job' },
]

export const pages = {
  '/': { title: 'Home Maintenance in Abu Dhabi | MABREY GENERAL MAINTENANCE LLC SPC', description: 'AC, Electrical, Plumbing, Painting, Carpentry, Renovation, Pool Maintenance and Cleaning services in Abu Dhabi. Call or WhatsApp MABREY GENERAL MAINTENANCE LLC SPC.' },
  '/about': { title: 'About Us | MABREY GENERAL MAINTENANCE LLC SPC', description: 'About MABREY GENERAL MAINTENANCE LLC SPC, a maintenance company in Abu Dhabi.' },
  '/services': { title: 'Maintenance Services in Abu Dhabi | MABREY GENERAL MAINTENANCE LLC SPC', description: 'AC, Electrical, Plumbing, Painting, Carpentry, Tiling, Renovation, Pool Maintenance, Cleaning and Handyman services in Abu Dhabi.' },
  '/gallery': { title: 'Gallery | MABREY GENERAL MAINTENANCE LLC SPC', description: 'Photos of maintenance work by MABREY GENERAL MAINTENANCE LLC SPC.' },
  '/contact': { title: 'Contact Us | MABREY GENERAL MAINTENANCE LLC SPC, Abu Dhabi', description: 'Call, WhatsApp or email MABREY GENERAL MAINTENANCE LLC SPC in Abu Dhabi.' },
}
