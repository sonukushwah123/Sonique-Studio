export const heroVideos = [
  // Free, hot-linkable cinematic stock from Pexels CDN — replace with your reel.
  'https://videos.pexels.com/video-files/3209828/3209828-uhd_2560_1440_25fps.mp4',
  'https://videos.pexels.com/video-files/2022395/2022395-hd_1920_1080_30fps.mp4',
  'https://videos.pexels.com/video-files/4754030/4754030-hd_1920_1080_30fps.mp4',
]

// Pexels stills, hot-linkable. Swap with your own.
const px = (id, w = 1200) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

export const portfolio = [
  { id: 1,  title: 'Aanya & Kabir',     place: 'Udaipur, India',   tag: 'Wedding Film',   img: px(1729797), span: 'tall' },
  { id: 2,  title: 'Velvet Vows',       place: 'Goa Beachfront',   tag: 'Pre-Wedding',    img: px(1721942), span: 'wide' },
  { id: 3,  title: 'Maison Doré',       place: 'Paris, France',    tag: 'Destination',    img: px(1456613) },
  { id: 4,  title: 'Eternal Bloom',     place: 'Jaipur Palace',    tag: 'Bridal Portrait',img: px(1024989), span: 'tall' },
  { id: 5,  title: 'Aurora',            place: 'Iceland',          tag: 'Cinematic Reel', img: px(1024960) },
  { id: 6,  title: 'The Last Light',    place: 'Tuscany',          tag: 'Couple Story',   img: px(2253870), span: 'wide' },
  { id: 7,  title: 'Crimson Vows',      place: 'Mumbai',           tag: 'Wedding Teaser', img: px(1043902) },
  { id: 8,  title: 'Silver Linings',    place: 'Manali Snow',      tag: 'Drone Shoot',    img: px(2253879) },
  { id: 9,  title: 'Ivory Chapel',      place: 'Lisbon',           tag: 'Wedding Film',   img: px(2526105), span: 'tall' },
]

export const services = [
  { title: 'Luxury Wedding Films',  desc: 'Feature-length cinematic films honoring every emotion of your day.', icon: 'Film' },
  { title: 'Pre-Wedding Shoots',    desc: 'Editorial story sessions that feel pulled from a fashion magazine.', icon: 'Heart' },
  { title: 'Destination Weddings',  desc: 'Travel-ready crews capturing your day anywhere in the world.',       icon: 'Globe' },
  { title: 'Cinematic Reels',       desc: 'Short, addictive social cuts engineered to go viral.',               icon: 'Sparkles' },
  { title: 'Drone Shoots',          desc: 'Sweeping aerial cinematography from licensed FPV pilots.',           icon: 'Plane' },
  { title: 'Couple Story Films',    desc: 'Documentary love stories — your beginning, told beautifully.',        icon: 'Clapperboard' },
  { title: 'Bridal Portraits',      desc: 'Editorial portraiture in the language of high fashion.',              icon: 'Camera' },
  { title: 'Wedding Teasers',       desc: '60-second emotional cuts delivered within 24 hours.',                 icon: 'Zap' },
  { title: 'Commercial Shoots',     desc: 'Brand films and commercials with cinematic restraint.',               icon: 'Building2' },
  { title: 'Music Videos',          desc: 'Director-led music videos with narrative-first direction.',           icon: 'Music' },
  { title: 'Color Grading',         desc: 'Hollywood-grade DaVinci grading for any footage.',                    icon: 'Palette' },
  { title: 'Social Media Reels',    desc: 'Always-on monthly content for creators and luxury brands.',           icon: 'Instagram' },
]

export const story = [
  { step: '01', title: 'First Meet',       quote: 'Where two timelines collide.',          img: px(1024960) },
  { step: '02', title: 'Engagement',       quote: 'A promise lit in champagne gold.',      img: px(1729797) },
  { step: '03', title: 'Wedding Rituals',  quote: 'Tradition turned into poetry.',         img: px(1043902) },
  { step: '04', title: 'Couple Emotions',  quote: 'The smallest glances. The biggest love.', img: px(1024989) },
  { step: '05', title: 'Family Moments',   quote: 'Every laugh, archived in light.',       img: px(1721942) },
  { step: '06', title: 'Farewell Scene',   quote: 'A cinematic goodbye, never the end.',   img: px(2253870) },
]

export const stats = [
  { label: 'Projects Completed',    value: 380, suffix: '+' },
  { label: 'Happy Clients',         value: 250, suffix: '+' },
  { label: 'Years Experience',      value: 8,   suffix: '' },
  { label: 'Films Created',         value: 412, suffix: '' },
  { label: 'Wedding Stories',       value: 196, suffix: '' },
]

export const testimonials = [
  {
    name: 'Aanya & Kabir',
    role: 'Udaipur Wedding',
    text: 'They didn’t just film our wedding — they bottled the way we felt. Watching the film, I cried like it was the first time all over again.',
    img: px(1024989, 400),
  },
  {
    name: 'Meera Kapoor',
    role: 'Bridal Editorial',
    text: 'Every frame looked like the cover of a magazine. The cinematic eye, the patience, the restraint — pure art direction.',
    img: px(1024960, 400),
  },
  {
    name: 'House of Aurum',
    role: 'Brand Film, 2024',
    text: 'They translated our brand into a film with zero compromise. Awwwards-quality direction, on a perfectly tight schedule.',
    img: px(1043902, 400),
  },
  {
    name: 'Riya & Aarav',
    role: 'Goa Pre-Wedding',
    text: 'It felt like being directed in a movie about ourselves. We forgot the camera was even there.',
    img: px(1729797, 400),
  },
]

export const quotes = [
  {
    big: 'We don’t just capture weddings.',
    accent: 'We craft timeless cinematic memories.',
  },
  {
    big: 'Your love story deserves more than photos.',
    accent: 'It deserves a film.',
  },
]
