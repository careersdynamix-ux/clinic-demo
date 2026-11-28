export interface Specialist {
  id: string;
  name: string;
  role: string;
  demoLabel: string;
  image: string;
  imageAlt: string;
  focusAreas: string[];
  philosophy: string;
  bio: string;
  consultationStyle: string[];
}

export const SPECIALISTS: Specialist[] = [
  {
    id: 'aanya-mehra',
    name: 'Dr. Aanya Mehra',
    role: 'Dermatology Specialist',
    demoLabel: 'Demonstration Profile',
    image: '/images/specialist-aanya.jpg',
    imageAlt: 'Editorial demonstration portrait of Dr. Aanya Mehra, fictional dermatology specialist',
    focusAreas: ['Clinical Dermatology', 'Skin Health Consultations', 'Pigmentation & Skin Tone'],
    philosophy:
      '“Good skin care begins with unhurried listening—giving every patient clear, grounded information so they can make confident choices.”',
    bio: 'Dr. Aanya Mehra is a fictional specialist profile created for the Aurelle Dermatology & Wellness demonstration by Dynamix Networks. Her profile illustrates how a clinic can introduce its medical team with warmth, clarity, and approachable professionalism—without fabricated credentials or exaggerated claims.',
    consultationStyle: [
      'Structured, unhurried initial conversations',
      'Plain-language explanations of skin barrier health',
      'Minimalist, sustainable daily routine planning'
    ]
  },
  {
    id: 'rohan-kapoor',
    name: 'Dr. Rohan Kapoor',
    role: 'Skin & Hair Care Specialist',
    demoLabel: 'Demonstration Profile',
    image: '/images/specialist-rohan.svg',
    imageAlt: 'Minimalist editorial demonstration portrait illustration for Dr. Rohan Kapoor',
    focusAreas: ['Hair & Scalp Care', 'Acne & Acne Scarring', 'Skin Rejuvenation'],
    philosophy:
      '“Thoughtful care means respecting each person’s pace, setting realistic expectations, and keeping every step transparent.”',
    bio: 'Dr. Rohan Kapoor is a fictional specialist profile designed for portfolio demonstration purposes. This profile demonstrates how hair, scalp, and restorative skin care specialists can be presented in an editorial, trust-building clinic layout.',
    consultationStyle: [
      'Calm, step-by-step scalp and skin evaluations',
      'Emphasis on comfort and realistic timelines',
      'Collaborative follow-up and ongoing guidance'
    ]
  }
];
