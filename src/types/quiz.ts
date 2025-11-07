export interface QuizQuestion {
  id: string;
  questionNumber: number;
  category: 'routine' | 'recovery' | 'fitness' | 'nutrition' | 'qualification' | 'bonus' | 'activity' | 'sleep';
  question: string;
  options: {
    label: string;
    value: number;
  }[];
  valueToUpdate: Array<Record<string, number> | number>;
  type?: string;
}

export interface QuizResponse {
  questionId: string;
  answer: number;
  level: number;
}

export interface QuizResults {
  routine: number;
  recovery: number;
  fitness: number;
  nutrition: number;
  leadLevel: number;
  totalScore: number;
}

export interface SpiderGraphResults {
  routinePlanning: number;
  routineExecution: number;
  sleepQuality: number;
  fitnessLevel: number;
  nutritionQuality: number;
  sleepQuantity: number;
  constantMovement: number;
  nutritionIQ: number;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ROUTINE
  {
    id: 'routine-planning',
    category: 'routine',
    question: 'How much effort do you place into planning your daily/weekly routines?',
    options: [
      { label: 'Not Much', value: 1 },
      { label: 'Little Effort', value: 2 },
      { label: 'Moderate Effort', value: 3 },
      { label: 'Considerable Effort', value: 4 },
      { label: 'A Lot', value: 5 }
    ]
  },
  {
    id: 'routine-execution',
    category: 'routine',
    question: 'How often do you feel you accomplished what you planned to do for the day?',
    options: [
      { label: 'Rarely', value: 1 },
      { label: 'Infrequently', value: 2 },
      { label: 'Sometimes', value: 3 },
      { label: 'Often', value: 4 },
      { label: 'Always', value: 5 }
    ]
  },
  // RECOVERY
  {
    id: 'sleep-quantity',
    category: 'recovery',
    question: 'How many hours do you sleep per night?',
    options: [
      { label: 'Less than 6', value: 1 },
      { label: '6', value: 2 },
      { label: '7', value: 3 },
      { label: '8', value: 4 },
      { label: '9 or more', value: 5 }
    ]
  },
  {
    id: 'sleep-quality',
    category: 'recovery',
    question: 'How many days in the week do you feel well-rested?',
    options: [
      { label: 'Equal to or <2', value: 1 },
      { label: '3', value: 2 },
      { label: '4', value: 3 },
      { label: '5', value: 4 },
      { label: 'Greater than or equal to 6', value: 5 }
    ]
  },
  {
    id: 'sleep-chronotype',
    category: 'recovery',
    question: 'What time do you typically wake up?',
    options: [
      { label: '4am', value: 3 },
      { label: '5am', value: 4 },
      { label: '6am', value: 5 },
      { label: '7am', value: 4 },
      { label: '8am', value: 3 }
    ]
  },
  // FITNESS
  {
    id: 'fitness-quality',
    category: 'fitness',
    question: 'How would you describe your fitness?',
    options: [
      { label: "I don't exercise", value: 1 },
      { label: 'I exercise rarely', value: 2 },
      { label: 'I exercise sometimes', value: 3 },
      { label: 'I exercise regularly', value: 4 },
      { label: 'I am in excellent shape', value: 5 }
    ]
  },
  {
    id: 'constant-movement',
    category: 'fitness',
    question: 'Do you sit more or move more?',
    options: [
      { label: "I'm Always Sitting", value: 1 },
      { label: 'Mostly Sitting', value: 2 },
      { label: 'Balanced', value: 3 },
      { label: 'Mostly Moving', value: 4 },
      { label: "I'm Always Moving", value: 5 }
    ]
  },
  // NUTRITION
  {
    id: 'nutrition-quality',
    category: 'nutrition',
    question: 'How nutritious is the food you eat?',
    options: [
      { label: "I Don't Restrict Anything", value: 1 },
      { label: 'Rarely Mindful', value: 2 },
      { label: 'I Am Mindful Sometimes', value: 3 },
      { label: 'Usually Whole Foods', value: 4 },
      { label: 'All Whole Foods', value: 5 }
    ]
  },
  {
    id: 'nutrition-timing',
    category: 'nutrition',
    question: 'How many hours pass between your last food and bedtime?',
    options: [
      { label: 'Equal to or Less than 1', value: 1 },
      { label: '2', value: 2 },
      { label: '3', value: 3 },
      { label: '4', value: 4 },
      { label: 'Greater than 5', value: 5 }
    ]
  },
  // LEAD QUALIFICATION
  {
    id: 'health-tracking',
    category: 'qualification',
    question: 'Are you into tracking your health through an app?',
    options: [
      { label: 'Never', value: 1 },
      { label: 'Rarely', value: 2 },
      { label: 'Sometimes', value: 3 },
      { label: 'Often', value: 4 },
      { label: 'Always', value: 5 }
    ]
  },
  {
    id: 'phone-usage',
    category: 'qualification',
    question: 'How much do you use your phone in a given day?',
    options: [
      { label: 'Constantly', value: 1 },
      { label: 'A Lot', value: 2 },
      { label: 'Moderately', value: 3 },
      { label: 'When I Need It', value: 4 },
      { label: "It's Mostly Unused", value: 5 }
    ]
  },
  {
    id: 'time-blocking',
    category: 'qualification',
    question: 'How often do you practice time-blocking? (Such as with work, life, workouts, hobbies.)',
    options: [
      { label: 'Never', value: 1 },
      { label: 'Rarely', value: 2 },
      { label: 'Sometimes', value: 3 },
      { label: 'Often', value: 4 },
      { label: 'Everyday', value: 5 }
    ]
  },
  {
    id: 'healthy-habits',
    category: 'qualification',
    question: 'How many days a week do you successfully follow all your healthy habits?',
    options: [
      { label: 'Equal to or <2', value: 1 },
      { label: '3', value: 2 },
      { label: '4', value: 3 },
      { label: '5', value: 4 },
      { label: 'Greater than or equal to 6', value: 5 }
    ]
  },
  {
    id: 'flow-frequency',
    category: 'qualification',
    question: 'How often are you "in the zone" also known as a "flow state"?',
    options: [
      { label: 'Never', value: 1 },
      { label: 'Rarely', value: 2 },
      { label: 'Sometimes', value: 3 },
      { label: 'Often', value: 4 },
      { label: 'Daily', value: 5 }
    ]
  },
  {
    id: 'flow-importance',
    category: 'qualification',
    question: 'How much does it matter for you to be "in a flow"?',
    options: [
      { label: 'Not Important', value: 1 },
      { label: 'Slightly Important', value: 2 },
      { label: "It'd Be Nice", value: 3 },
      { label: 'Very Important', value: 4 },
      { label: 'Critical', value: 5 }
    ]
  },
  {
    id: 'smart-wearables',
    category: 'qualification',
    question: 'Do you use smart wearables? (Oura/Whoop/Apple Watch)',
    options: [
      { label: 'Never', value: 1 },
      { label: 'Rarely', value: 2 },
      { label: 'Sometimes', value: 3 },
      { label: 'Often', value: 4 },
      { label: 'Daily', value: 5 }
    ]
  }
];