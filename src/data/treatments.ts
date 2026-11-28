export interface Treatment {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  featuredSpan?: 'large' | 'wide' | 'standard';
  heroSubtitle: string;
  overview: string[];
  reasonsToConsult: string[];
  consultationSteps: { title: string; description: string }[];
  generalInfo: {
    approach: string;
    durationNote: string;
    preparationNote: string;
  };
  faqs: { question: string; answer: string }[];
}

export const TREATMENTS: Treatment[] = [
  {
    slug: 'clinical-dermatology',
    title: 'Clinical Dermatology',
    category: 'Medical Skin Care',
    shortDescription:
      'Structured consultations focused on understanding everyday skin concerns, barrier health, and long-term comfort.',
    image: '/images/treatment-clinical.jpg',
    imageAlt: 'Minimalist frosted glass skincare vessels and sage leaves on warm travertine stone',
    featuredSpan: 'large',
    heroSubtitle:
      'Evidence-informed dermatological consultations designed around clarity, comfort, and thoughtful evaluation.',
    overview: [
      'Clinical dermatology centers on evaluating skin, nail, and scalp concerns with unhurried attention and clear communication. Rather than rushing toward quick assumptions, a consultation begins by listening to your history, daily routines, and goals.',
      'This demonstration overview illustrates how Aurelle Dermatology & Wellness structures educational information for patients exploring general dermatological care without making diagnostic claims or promising specific clinical outcomes.'
    ],
    reasonsToConsult: [
      'Persistent dryness, sensitivity, or changes in skin texture',
      'Recurring redness, flaking, or localized skin discomfort',
      'Questions about changes in moles, spots, or skin barrier balance',
      'Desire for a structured, easy-to-follow daily skincare routine'
    ],
    consultationSteps: [
      {
        title: 'History & Conversation',
        description: 'Reviewing your skin concerns, current products, lifestyle factors, and general comfort.'
      },
      {
        title: 'Visual Assessment',
        description: 'A calm, attentive examination in a well-lit private consultation room.'
      },
      {
        title: 'Clear Care Options',
        description: 'Discussing practical next steps, gentle daily habits, and follow-up preferences.'
      }
    ],
    generalInfo: {
      approach:
        'Consultations emphasize patient education, transparent explanations, and realistic expectations tailored to individual comfort.',
      durationNote: 'Typical initial consultations are structured to allow 25 to 35 minutes of unhurried discussion.',
      preparationNote:
        'Bringing a list or photos of your current skincare products can help make the conversation more practical.'
    },
    faqs: [
      {
        question: 'Do I need a referral before booking a clinical dermatology consultation?',
        answer:
          'In this demonstration clinic model, patients can request an initial consultation directly without a prior referral.'
      },
      {
        question: 'Can I bring my current skincare products to the visit?',
        answer:
          'Yes. Sharing the products you currently use helps your specialist understand your existing routine and discuss suitable adjustments.'
      }
    ]
  },
  {
    slug: 'acne-and-scarring',
    title: 'Acne & Acne Scarring',
    category: 'Targeted Skin Support',
    shortDescription:
      'Calm, step-by-step guidance for breakout-prone skin and post-blemish texture concerns without harsh guesswork.',
    image: '/images/intro-consultation.jpg',
    imageAlt: 'Sunlit modern dermatology consultation room with natural oak desk and frosted glass',
    imagePosition: 'object-center',
    featuredSpan: 'standard',
    heroSubtitle:
      'Supportive, individualized conversations around breakouts, skin congestion, and uneven post-blemish texture.',
    overview: [
      'Breakouts and post-blemish marks can affect both physical comfort and everyday confidence. Navigating conflicting advice online often leads to over-exfoliation or irritation.',
      'Our demonstration care pathway highlights how a clinic can guide patients through gentle barrier support, realistic timelines, and structured follow-ups—always emphasizing informed choices over instant promises.'
    ],
    reasonsToConsult: [
      'Recurring congestion, blackheads, or inflammatory breakouts',
      'Lingering post-blemish marks or uneven surface texture',
      'Irritation from trying multiple over-the-counter actives at once',
      'Questions about gentle cleansing and non-comedogenic routines'
    ],
    consultationSteps: [
      {
        title: 'Pattern & Routine Review',
        description: 'Understanding when breakouts occur and how your skin responds to existing products.'
      },
      {
        title: 'Barrier Assessment',
        description: 'Checking hydration, sensitivity, and areas of textural concern.'
      },
      {
        title: 'Gradual Care Plan',
        description: 'Outlining manageable, step-by-step options with clear follow-up intervals.'
      }
    ],
    generalInfo: {
      approach:
        'Focuses on steady, barrier-respecting habits and transparent discussion of available consultation pathways.',
      durationNote: 'Initial visits typically allow time for both skin review and routine simplification.',
      preparationNote: 'Avoid introducing brand-new active products right before your consultation.'
    },
    faqs: [
      {
        question: 'How soon can I expect to see changes in skin texture?',
        answer:
          'Skin renewal is gradual and varies widely from person to person. During a consultation, a specialist discusses realistic timeframes rather than guaranteeing outcomes.'
      },
      {
        question: 'Should I stop using all skincare before my visit?',
        answer:
          'Continue your usual gentle cleanser and sunscreen unless advised otherwise, and note down any active products you use.'
      }
    ]
  },
  {
    slug: 'pigmentation-and-skin-tone',
    title: 'Pigmentation & Skin Tone',
    category: 'Tone & Clarity',
    shortDescription:
      'Educational consultations exploring uneven skin tone, sun-related changes, and gentle daily protection habits.',
    image: '/images/clinic-architecture.jpg',
    imageAlt: 'Warm travertine archway and sunlit clinic corridor',
    featuredSpan: 'standard',
    heroSubtitle:
      'Thoughtful evaluation of uneven tone, sun-exposed areas, and daily photoprotection strategies.',
    overview: [
      'Uneven pigmentation can stem from sun exposure, post-inflammatory marks, or natural skin variations. Because different types of tone variation respond differently to care, understanding the context is essential.',
      'This page demonstrates how a modern clinic communicates calmly about skin tone support, daily sun protection, and realistic expectations.'
    ],
    reasonsToConsult: [
      'Patches of uneven tone on the face, neck, or hands',
      'Darkened marks lingering after minor blemishes',
      'Questions about daily broad-spectrum sun protection',
      'Desire for a balanced, gentle brightening routine'
    ],
    consultationSteps: [
      {
        title: 'Exposure & History',
        description: 'Discussing sun habits, previous skincare, and when tone changes were first noticed.'
      },
      {
        title: 'Gentle Examination',
        description: 'Observing tone distribution and overall skin sensitivity.'
      },
      {
        title: 'Protection & Care Options',
        description: 'Reviewing daily sun care and suitable non-irritating care pathways.'
      }
    ],
    generalInfo: {
      approach:
        'Prioritizes gentle, consistent sun protection and well-paced care options over aggressive short-term measures.',
      durationNote: 'Consultations typically take 25 to 30 minutes.',
      preparationNote: 'Arriving with clean skin or minimal makeup helps allow a clearer visual assessment.'
    },
    faqs: [
      {
        question: 'Why is daily sunscreen emphasized for uneven skin tone?',
        answer:
          'Consistent sun protection helps minimize further darkening of sensitive areas and supports overall skin barrier health.'
      }
    ]
  },
  {
    slug: 'hair-and-scalp-care',
    title: 'Hair & Scalp Care',
    category: 'Trichology & Scalp Wellness',
    shortDescription:
      'Attentive consultations for scalp comfort, shedding concerns, and balanced hair wellness routines.',
    image: '/images/treatment-hair.jpg',
    imageAlt: 'Amber and frosted glass hair serum bottles with wooden comb on warm travertine',
    featuredSpan: 'wide',
    heroSubtitle:
      'A calm, structured approach to understanding scalp balance, hair density concerns, and daily care.',
    overview: [
      'Hair and scalp concerns can feel deeply personal. Changes in shedding, scalp dryness, or hair texture often prompt questions about nutrition, stress, styling habits, and gentle scalp care.',
      'Our demonstration hair & scalp care framework illustrates how specialists listen first, examine scalp comfort, and discuss practical, realistic options.'
    ],
    reasonsToConsult: [
      'Increased notice of daily hair shedding or thinning',
      'Dry, flaky, or easily irritated scalp',
      'Questions about gentle cleansing and scalp-friendly routines',
      'Interest in long-term hair wellness planning'
    ],
    consultationSteps: [
      {
        title: 'Lifestyle & History',
        description: 'Exploring recent changes, hair care habits, and general wellness context.'
      },
      {
        title: 'Scalp & Strand Review',
        description: 'Assessing scalp comfort, dryness, and hair distribution.'
      },
      {
        title: 'Supportive Roadmap',
        description: 'Discussing gentle scalp routines and optional follow-up check-ins.'
      }
    ],
    generalInfo: {
      approach: 'Calm, respectful evaluation focused on scalp comfort and realistic hair wellness expectations.',
      durationNote: 'Initial scalp consultations typically last around 30 minutes.',
      preparationNote: 'Avoid heavy styling gels or dry shampoos on the day of your appointment if possible.'
    },
    faqs: [
      {
        question: 'Should I wash my hair right before a scalp consultation?',
        answer:
          'Washing your hair 24 hours prior—without heavy styling products—often gives the clearest view of your natural scalp balance.'
      }
    ]
  },
  {
    slug: 'skin-rejuvenation',
    title: 'Skin Rejuvenation',
    category: 'Restorative Wellness',
    shortDescription:
      'Restorative skin care conversations centered on hydration, radiance, and supporting natural skin vitality.',
    image: '/images/hero-clinic.jpg',
    imageAlt: 'Serene sunlit dermatology lounge with travertine stone and linen seating',
    featuredSpan: 'standard',
    heroSubtitle:
      'Thoughtful, restorative skin wellness designed to support hydration, smoothness, and natural radiance.',
    overview: [
      'Skin rejuvenation in a modern wellness clinic focuses on supporting the skin’s natural resilience rather than altering how you look. Fatigue, dry indoor air, and seasonal shifts can leave skin feeling dull or dehydrated.',
      'This demonstration overview shows how clinics can present restorative facial wellness options with calm transparency.'
    ],
    reasonsToConsult: [
      'Dullness, dehydration, or seasonal skin tightness',
      'Fine surface lines associated with dryness',
      'Preparing skin gently ahead of personal milestones',
      'Building a restorative, low-irritation maintenance routine'
    ],
    consultationSteps: [
      {
        title: 'Comfort & Hydration Check',
        description: 'Evaluating skin moisture levels and sensitivity.'
      },
      {
        title: 'Goal Alignment',
        description: 'Understanding what refreshed, comfortable skin means to you.'
      },
      {
        title: 'Tailored Pacing',
        description: 'Discussing gentle, spaced-out wellness sessions and home hydration.'
      }
    ],
    generalInfo: {
      approach: 'Subtle, comfort-first skin support respecting natural facial expression and skin barrier health.',
      durationNote: 'Consultations run 25 to 30 minutes with clear aftercare guidance.',
      preparationNote: 'Let your specialist know about any upcoming travel or recent exfoliating treatments.'
    },
    faqs: [
      {
        question: 'Is skin rejuvenation suitable for sensitive skin?',
        answer:
          'During a consultation, gentle and low-irritation options are discussed based on your individual skin sensitivity.'
      }
    ]
  },
  {
    slug: 'aesthetic-dermatology',
    title: 'Aesthetic Dermatology',
    category: 'Refined Aesthetics',
    shortDescription:
      'Measured, patient-led discussions around subtle aesthetic care, facial harmony, and informed decision-making.',
    image: '/images/clinic-architecture.jpg',
    imageAlt: 'Architectural clinic lounge with olive tree and soft sage walls',
    imagePosition: 'object-bottom',
    featuredSpan: 'standard',
    heroSubtitle:
      'Balanced, unhurried conversations centered on natural expression, transparency, and personal comfort.',
    overview: [
      'Aesthetic dermatology at Aurelle is presented through an editorial, patient-centric lens: no pressure, no exaggerated promises, and complete respect for individual features.',
      'This demonstration template shows how a clinic can communicate aesthetic consultation standards responsibly.'
    ],
    reasonsToConsult: [
      'Curiosity about subtle, natural-looking skin support',
      'Questions about skin elasticity and texture over time',
      'Desire for honest, pressure-free information before deciding',
      'Interest in combining home skincare with periodic clinic visits'
    ],
    consultationSteps: [
      {
        title: 'Open Dialogue',
        description: 'Listening to your questions without sales pressure or rushed timelines.'
      },
      {
        title: 'Balanced Assessment',
        description: 'Discussing skin quality, proportions, and realistic possibilities.'
      },
      {
        title: 'Informed Choice',
        description: 'Providing clear written notes so you can decide at your own pace.'
      }
    ],
    generalInfo: {
      approach: 'Ethical, transparent communication that prioritizes patient autonomy and natural harmony.',
      durationNote: 'Dedicated 30-minute consultation with zero obligation to proceed on the same day.',
      preparationNote: 'Feel free to bring questions about recovery time, comfort, and maintenance.'
    },
    faqs: [
      {
        question: 'Am I expected to book a procedure during my first consultation?',
        answer:
          'Never. An initial consultation is purely an educational conversation to help you understand your options.'
      }
    ]
  },
  {
    slug: 'skin-health-consultations',
    title: 'Skin Health Consultations',
    category: 'Preventive & Educational',
    shortDescription:
      'Dedicated one-on-one time to ask questions, simplify routines, and build a clear understanding of your skin.',
    image: '/images/intro-consultation.jpg',
    imageAlt: 'Calm consultation table with frosted skincare bottles in morning light',
    featuredSpan: 'standard',
    heroSubtitle:
      'A dedicated space to ask questions, simplify your routine, and plan proactive skin care.',
    overview: [
      'Sometimes you do not have a single urgent concern—you simply want reliable, structured guidance to understand your skin type, simplify an overwhelming shelf of products, and build sustainable habits.',
      'Skin health consultations offer calm, educational clarity.'
    ],
    reasonsToConsult: [
      'Confusion over which skincare ingredients suit your skin',
      'Seasonal transitions causing dryness or unexpected oiliness',
      'Establishing a straightforward morning and evening routine',
      'General skin wellness check-ins'
    ],
    consultationSteps: [
      {
        title: 'Routine Audit',
        description: 'Reviewing what you currently use and identifying unnecessary overlap.'
      },
      {
        title: 'Skin Type Clarity',
        description: 'Understanding how your skin behaves across seasons and environments.'
      },
      {
        title: 'Simplified Guide',
        description: 'Leaving with a calm, manageable daily framework.'
      }
    ],
    generalInfo: {
      approach: 'Less is often more—focusing on consistency, gentle cleansing, hydration, and sun protection.',
      durationNote: '25-minute focused consultation.',
      preparationNote: 'Take a quick photo of your current skincare shelf before your visit.'
    },
    faqs: [
      {
        question: 'Can this consultation be done as a routine review only?',
        answer:
          'Yes, many patients book a skin health consultation simply to streamline their daily skincare habits.'
      }
    ]
  },
  {
    slug: 'general-skin-wellness',
    title: 'General Skin Wellness',
    category: 'Holistic Care',
    shortDescription:
      'Ongoing, calm support for everyday skin comfort, hydration, and mindful self-care rituals.',
    image: '/images/treatment-clinical.jpg',
    imageAlt: 'Botanical sage and ceramic vessels on natural stone',
    imagePosition: 'object-bottom',
    featuredSpan: 'standard',
    heroSubtitle:
      'Mindful, restorative care supporting everyday skin comfort, barrier resilience, and calm.',
    overview: [
      'General skin wellness bridges daily self-care with clinical understanding. Sleep, hydration, environmental stress, and gentle topical care all influence how skin feels day to day.',
      'This demonstration category highlights Aurelle’s calm, architectural approach to ongoing skin comfort.'
    ],
    reasonsToConsult: [
      'Maintaining balanced, comfortable skin year-round',
      'Supporting skin recovery after travel or dry weather',
      'Creating a calm, sustainable self-care ritual',
      'Periodic wellness check-ins'
    ],
    consultationSteps: [
      {
        title: 'Wellness Check-In',
        description: 'Discussing lifestyle, environment, and daily comfort.'
      },
      {
        title: 'Gentle Support',
        description: 'Exploring soothing, barrier-friendly rituals.'
      },
      {
        title: 'Seasonal Adjustments',
        description: 'Adapting your routine gently as weather and needs shift.'
      }
    ],
    generalInfo: {
      approach: 'Calm, restorative support grounded in everyday practicality.',
      durationNote: '25 to 30 minutes per session.',
      preparationNote: 'No special preparation required.'
    },
    faqs: [
      {
        question: 'How often do people schedule general skin wellness check-ins?',
        answer:
          'Many prefer seasonal check-ins—every few months—to adjust hydration and sun care as the weather changes.'
      }
    ]
  }
];
