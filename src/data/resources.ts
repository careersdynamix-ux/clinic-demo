export interface ResourceArticle {
  id: string;
  title: string;
  category: 'Skin Barrier' | 'Hair & Scalp' | 'Consultation Guide' | 'Daily Wellness';
  readTime: string;
  dateLabel: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  content: string[];
}

export const RESOURCES: ResourceArticle[] = [
  {
    id: 'preparing-for-first-consultation',
    title: 'How to Prepare for Your First Dermatology Consultation',
    category: 'Consultation Guide',
    readTime: '3 min read',
    dateLabel: 'Demo Resource',
    excerpt:
      'Simple steps—like noting your current skincare products and timeline of concerns—to help make your first visit calm and productive.',
    image: '/images/intro-consultation.jpg',
    imageAlt: 'Calm dermatology consultation desk in natural sunlight',
    content: [
      'Walking into a consultation with a few simple notes can help you feel more at ease and ensure your questions are answered clearly.',
      'Consider taking quick photos of the cleansers, moisturizers, sunscreens, or hair products you use regularly. Knowing exact product names saves time and helps avoid guesswork.',
      'Jot down two or three priorities you would like to discuss first—whether that is dryness, sensitivity, or simplifying an overwhelming routine. Remember, this article is a fictional educational sample for the Aurelle demonstration website.'
    ]
  },
  {
    id: 'understanding-skin-barrier',
    title: 'Understanding Your Skin Barrier Without the Complexity',
    category: 'Skin Barrier',
    readTime: '4 min read',
    dateLabel: 'Demo Resource',
    excerpt:
      'Why gentle cleansing, consistent hydration, and daily sun protection remain the quiet foundation of comfortable skin.',
    image: '/images/treatment-clinical.jpg',
    imageAlt: 'Minimalist frosted glass skincare vessels and sage leaves',
    content: [
      'The outermost layer of your skin acts like a quiet architectural shield—keeping moisture in and everyday environmental stressors out.',
      'When routines become overly complex with too many exfoliating acids or frequent product switching, the barrier can feel tight, reactive, or imbalanced.',
      'In most general skin wellness conversations, returning to a calm baseline—a mild cleanser, a supportive moisturizer, and broad-spectrum sun protection—helps restore everyday comfort.'
    ]
  },
  {
    id: 'mindful-scalp-habits',
    title: 'Everyday Habits for a Calm, Balanced Scalp',
    category: 'Hair & Scalp',
    readTime: '3 min read',
    dateLabel: 'Demo Resource',
    excerpt:
      'Gentle washing temperatures, thoughtful detangling, and knowing when to seek a structured scalp consultation.',
    image: '/images/treatment-hair.jpg',
    imageAlt: 'Amber serum bottles and wooden comb on warm travertine stone',
    content: [
      'Scalp skin deserves the same gentle attention we give our face. Very hot water, harsh scrubbing, or heavy product buildup can leave the scalp feeling uncomfortable.',
      'Using lukewarm water, massaging gently with fingertips rather than nails, and spacing out heavy styling products can support everyday scalp comfort.',
      'If you notice persistent shedding or discomfort, scheduling an informational consultation allows a specialist to listen to your history and discuss suitable options.'
    ]
  },
  {
    id: 'seasonal-skin-transitions',
    title: 'Adjusting Your Routine Through Seasonal Shifts',
    category: 'Daily Wellness',
    readTime: '3 min read',
    dateLabel: 'Demo Resource',
    excerpt:
      'Small, thoughtful adjustments in texture and hydration as humidity and temperatures change throughout the year.',
    image: '/images/hero-clinic.jpg',
    imageAlt: 'Sunlit clinic lounge with travertine stone and linen seating',
    content: [
      'Skin rarely stays static across the calendar. Cooler, drier months often call for slightly richer barrier support, while humid seasons may feel better with lighter textures.',
      'Rather than replacing every product at once, adjusting one step—such as switching to a slightly richer evening moisturizer—keeps your skin calm and predictable.'
    ]
  }
];
