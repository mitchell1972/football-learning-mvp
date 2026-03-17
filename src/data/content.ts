export interface Quiz {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  ageGroup: string;
  duration: string;
  points: number;
  color: string;
  content: string[];
  quiz: Quiz[];
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: 'daily' | 'weekly';
  points: number;
  completed: boolean;
  progress: number;
  total: number;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earned: boolean;
  earnedDate?: string;
}

export interface PlayerProfile {
  name: string;
  avatar: string;
  level: number;
  xp: number;
  xpToNext: number;
  totalPoints: number;
  streak: number;
  lessonsCompleted: number;
  quizzesPassed: number;
  badges: Badge[];
}

export const playerProfile: PlayerProfile = {
  name: 'Alex',
  avatar: '⚽',
  level: 5,
  xp: 340,
  xpToNext: 500,
  totalPoints: 2450,
  streak: 7,
  lessonsCompleted: 12,
  quizzesPassed: 8,
  badges: [
    { id: '1', name: 'First Goal', icon: '🥅', description: 'Complete your first lesson', earned: true, earnedDate: 'Mar 1' },
    { id: '2', name: 'Quiz Star', icon: '⭐', description: 'Score 100% on a quiz', earned: true, earnedDate: 'Mar 5' },
    { id: '3', name: 'Hat Trick', icon: '🎩', description: 'Complete 3 lessons in one day', earned: true, earnedDate: 'Mar 8' },
    { id: '4', name: 'Week Warrior', icon: '🔥', description: '7-day learning streak', earned: true, earnedDate: 'Mar 10' },
    { id: '5', name: 'Top Scorer', icon: '🏆', description: 'Earn 2000 total points', earned: true, earnedDate: 'Mar 12' },
    { id: '6', name: 'Captain', icon: '©️', description: 'Reach Level 10', earned: false },
    { id: '7', name: 'Golden Boot', icon: '👟', description: 'Complete all lessons in a category', earned: false },
    { id: '8', name: 'Champion', icon: '🏅', description: 'Complete all challenges for a week', earned: false },
  ],
};

export const lessons: Lesson[] = [
  {
    id: '1',
    title: 'Ball Control Basics',
    description: 'Learn how to control the ball like a pro! Master the first touch.',
    icon: '⚽',
    category: 'Skills',
    ageGroup: '6-8',
    duration: '5 min',
    points: 50,
    color: 'from-green-400 to-emerald-500',
    content: [
      'The first touch is one of the most important skills in football!',
      'When the ball comes to you, cushion it gently with the inside of your foot.',
      'Keep your eye on the ball at all times.',
      'Practice by kicking a ball against a wall and controlling the rebound.',
    ],
    quiz: [
      { id: 'q1', question: 'Which part of your foot should you use for a first touch?', options: ['Toe', 'Inside of foot', 'Heel', 'Outside of foot'], correct: 1, explanation: 'The inside of your foot gives you the most control!', difficulty: 'easy' },
      { id: 'q2', question: 'What should you do when the ball comes to you?', options: ['Kick it hard', 'Close your eyes', 'Cushion it gently', 'Jump over it'], correct: 2, explanation: 'Cushioning the ball gently helps you keep control.', difficulty: 'easy' },
    ],
  },
  {
    id: '2',
    title: 'Passing Power',
    description: 'Discover the different types of passes and when to use them!',
    icon: '🎯',
    category: 'Skills',
    ageGroup: '6-8',
    duration: '7 min',
    points: 60,
    color: 'from-blue-400 to-cyan-500',
    content: [
      'Passing is how you share the ball with your teammates.',
      'A short pass uses the inside of your foot - it\'s accurate and easy to control.',
      'A long pass uses your laces - it goes further but is harder to control.',
      'Always pass to where your teammate is running, not where they are standing!',
    ],
    quiz: [
      { id: 'q3', question: 'What type of pass is most accurate?', options: ['Long pass', 'Header', 'Short pass with inside of foot', 'Throw-in'], correct: 2, explanation: 'Short passes with the inside of your foot are the most accurate!', difficulty: 'easy' },
      { id: 'q4', question: 'Where should you pass the ball?', options: ['Behind your teammate', 'Where they are standing', 'Where they are running to', 'Into the crowd'], correct: 2, explanation: 'Pass to where your teammate is running so they can reach it!', difficulty: 'medium' },
    ],
  },
  {
    id: '3',
    title: 'Positions & Formations',
    description: 'Learn where each player stands and what their job is!',
    icon: '📋',
    category: 'Tactics',
    ageGroup: '8-10',
    duration: '8 min',
    points: 70,
    color: 'from-purple-400 to-violet-500',
    content: [
      'Every player on a football team has a special position.',
      'Goalkeepers (GK) guard the net and are the only ones who can use their hands.',
      'Defenders protect the goal and stop the other team from scoring.',
      'Midfielders play in the middle and help both attack and defence.',
      'Forwards (Strikers) try to score goals for their team!',
    ],
    quiz: [
      { id: 'q5', question: 'Who is the only player allowed to use their hands?', options: ['Striker', 'Midfielder', 'Goalkeeper', 'Defender'], correct: 2, explanation: 'Only the goalkeeper can use their hands, and only in their penalty area!', difficulty: 'easy' },
      { id: 'q6', question: 'What do midfielders do?', options: ['Only attack', 'Only defend', 'Help both attack and defence', 'Stand in the goal'], correct: 2, explanation: 'Midfielders are super important because they help with both!', difficulty: 'medium' },
    ],
  },
  {
    id: '4',
    title: 'The Rules of the Game',
    description: 'Understand offside, throw-ins, corners and more!',
    icon: '📏',
    category: 'Rules',
    ageGroup: '8-10',
    duration: '10 min',
    points: 80,
    color: 'from-orange-400 to-amber-500',
    content: [
      'A football match has two halves of 45 minutes each.',
      'If the ball goes out on the sideline, the other team gets a throw-in.',
      'If a defender kicks it out past their own goal line, the attacking team gets a corner kick.',
      'Offside means you can\'t be behind the last defender when the ball is passed to you.',
      'Yellow cards are warnings. Two yellows = a red card and you\'re sent off!',
    ],
    quiz: [
      { id: 'q7', question: 'How long is one half of a football match?', options: ['30 minutes', '45 minutes', '60 minutes', '90 minutes'], correct: 1, explanation: 'Each half is 45 minutes, making a full match 90 minutes!', difficulty: 'easy' },
      { id: 'q8', question: 'What happens when you get two yellow cards?', options: ['Nothing', 'You get a prize', 'You get a red card and are sent off', 'You score a goal'], correct: 2, explanation: 'Two yellow cards equal a red card, and you have to leave the pitch!', difficulty: 'medium' },
    ],
  },
  {
    id: '5',
    title: 'Shooting & Scoring',
    description: 'Master the art of scoring goals with power and accuracy!',
    icon: '🥅',
    category: 'Skills',
    ageGroup: '6-8',
    duration: '6 min',
    points: 65,
    color: 'from-red-400 to-rose-500',
    content: [
      'Shooting is how you score goals and win games!',
      'Place your non-kicking foot next to the ball, pointing at the target.',
      'Strike the ball with your laces for power, or side-foot for accuracy.',
      'Aim for the corners of the goal - it\'s hardest for goalkeepers to reach there!',
    ],
    quiz: [
      { id: 'q9', question: 'Where should you aim when shooting?', options: ['Straight at the keeper', 'Over the crossbar', 'Corners of the goal', 'Into the crowd'], correct: 2, explanation: 'The corners are the hardest for goalkeepers to reach!', difficulty: 'easy' },
      { id: 'q10', question: 'What gives you more power when shooting?', options: ['Your toe', 'Your laces', 'Your heel', 'Your knee'], correct: 1, explanation: 'Striking with your laces gives the most power on your shot!', difficulty: 'medium' },
    ],
  },
  {
    id: '6',
    title: 'Famous Football History',
    description: 'Discover the amazing history of the beautiful game!',
    icon: '📚',
    category: 'History',
    ageGroup: '9-11',
    duration: '8 min',
    points: 70,
    color: 'from-yellow-400 to-orange-500',
    content: [
      'Football is the most popular sport in the world with over 4 billion fans!',
      'The first official football rules were written in 1863 in England.',
      'The FIFA World Cup started in 1930 in Uruguay.',
      'Brazil has won the most World Cups with 5 victories!',
      'The Champions League is the biggest club competition in Europe.',
    ],
    quiz: [
      { id: 'q11', question: 'Which country has won the most World Cups?', options: ['Germany', 'Argentina', 'Brazil', 'Italy'], correct: 2, explanation: 'Brazil have won the World Cup 5 times - more than any other country!', difficulty: 'medium' },
      { id: 'q12', question: 'When was the first World Cup held?', options: ['1920', '1930', '1940', '1950'], correct: 1, explanation: 'The first World Cup was held in 1930 in Uruguay!', difficulty: 'hard' },
    ],
  },
  {
    id: '7',
    title: 'Teamwork & Sportsmanship',
    description: 'Learn why being a good teammate matters most!',
    icon: '🤝',
    category: 'Values',
    ageGroup: '6-11',
    duration: '5 min',
    points: 55,
    color: 'from-teal-400 to-green-500',
    content: [
      'Football is a team sport - you can\'t win alone!',
      'Always encourage your teammates, even when they make mistakes.',
      'Shake hands with the other team after the match, win or lose.',
      'Fair play means following the rules and respecting everyone on the pitch.',
      'The best players are the ones who make their teammates better!',
    ],
    quiz: [
      { id: 'q13', question: 'What should you do when a teammate makes a mistake?', options: ['Shout at them', 'Ignore them', 'Encourage them', 'Leave the pitch'], correct: 2, explanation: 'Good teammates encourage each other - everyone makes mistakes!', difficulty: 'easy' },
      { id: 'q14', question: 'What is fair play?', options: ['Cheating to win', 'Following rules and respecting everyone', 'Only playing when you\'re winning', 'Arguing with the referee'], correct: 1, explanation: 'Fair play means respecting the rules, your opponents, and the referee!', difficulty: 'easy' },
    ],
  },
  {
    id: '8',
    title: 'Fitness & Warm-ups',
    description: 'Get your body ready for football with fun exercises!',
    icon: '💪',
    category: 'Fitness',
    ageGroup: '6-11',
    duration: '6 min',
    points: 50,
    color: 'from-pink-400 to-rose-500',
    content: [
      'Warming up before playing is super important to avoid injuries!',
      'Start with light jogging to get your heart pumping.',
      'Do some stretches - reach for your toes, stretch your legs.',
      'Practice quick feet drills to improve your agility.',
      'Cool down after playing with gentle stretches and deep breaths.',
    ],
    quiz: [
      { id: 'q15', question: 'Why is warming up important?', options: ['It\'s not important', 'To avoid injuries', 'To waste time', 'To get tired'], correct: 1, explanation: 'Warming up prepares your muscles and helps prevent injuries!', difficulty: 'easy' },
      { id: 'q16', question: 'What should you do after playing?', options: ['Go straight home', 'Cool down with stretches', 'Eat a big meal immediately', 'Run even harder'], correct: 1, explanation: 'Cooling down with gentle stretches helps your body recover!', difficulty: 'easy' },
    ],
  },
];

export const challenges: Challenge[] = [
  { id: '1', title: 'Complete a Lesson', description: 'Finish any lesson today', icon: '📖', type: 'daily', points: 30, completed: true, progress: 1, total: 1 },
  { id: '2', title: 'Quiz Master', description: 'Score 100% on any quiz', icon: '💯', type: 'daily', points: 50, completed: false, progress: 0, total: 1 },
  { id: '3', title: 'Practice Makes Perfect', description: 'Complete 3 lessons this week', icon: '🎯', type: 'weekly', points: 100, completed: false, progress: 2, total: 3 },
  { id: '4', title: 'Knowledge Explorer', description: 'Try lessons from 3 different categories', icon: '🗺️', type: 'weekly', points: 150, completed: false, progress: 1, total: 3 },
  { id: '5', title: 'Streak Builder', description: 'Keep your 7-day streak going!', icon: '🔥', type: 'daily', points: 40, completed: true, progress: 7, total: 7 },
];

export const categories = ['All', 'Skills', 'Tactics', 'Rules', 'History', 'Values', 'Fitness'];

export const leaderboard = [
  { name: 'Alex', points: 2450, avatar: '⚽', level: 5 },
  { name: 'Sam', points: 2200, avatar: '🏃', level: 4 },
  { name: 'Jordan', points: 1980, avatar: '⭐', level: 4 },
  { name: 'Charlie', points: 1750, avatar: '🎯', level: 3 },
  { name: 'Riley', points: 1500, avatar: '🥅', level: 3 },
  { name: 'Taylor', points: 1320, avatar: '🏆', level: 2 },
  { name: 'Morgan', points: 1100, avatar: '💪', level: 2 },
  { name: 'Casey', points: 890, avatar: '🤝', level: 1 },
];
