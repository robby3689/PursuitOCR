import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Eye,
  EyeOff,
  Gift,
  Trophy,
  Map,
  ClipboardList,
  User,
  Home,
  ChevronRight,
  Check,
  AlertCircle,
  Award,
  Flame,
  Calendar,
  Settings,
  Bell,
  Lock,
  HelpCircle,
  LogOut,
  Search,
  Star,
  Zap,
  Target,
  Activity,
  Shield,
  Ticket,
  ShoppingCart,
  QrCode,
  Users,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Share2,
  UserPlus,
  ArrowLeft
} from 'lucide-react';

const PursuitOCRApp = () => {
  const [currentPage, setCurrentPage] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [waiverAccepted, setWaiverAccepted] = useState(false);
  const [currentQuizQuestion, setCurrentQuizQuestion] = useState(0);
  const [points, setPoints] = useState(265);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedRewardTab, setSelectedRewardTab] = useState('food');
  const [pageTransition, setPageTransition] = useState(false);
  const [activities] = useState(42);
  const [streak] = useState(6);
  const [daysActive] = useState(12);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState(null);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showQRCode, setShowQRCode] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [quizScore, setQuizScore] = useState(0);
  const [hasCompletedWaiver, setHasCompletedWaiver] = useState(false);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [friendCode] = useState(
    'OCR-' + Math.random().toString(36).substr(2, 6).toUpperCase()
  );
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [friendCodeInput, setFriendCodeInput] = useState('');
  const [myFriends, setMyFriends] = useState([]);
  const [selectedReward, setSelectedReward] = useState(null);
  const [redeemedRewards, setRedeemedRewards] = useState([]);
  const [showGameCompletion, setShowGameCompletion] = useState(false);
  const [gameStats, setGameStats] = useState({
    timeCompleted: '',
    pointsEarned: 0,
    achievement: ''
  });

  const videoRef = useRef(null);
  const gameVideoRef = useRef(null);

  const [friends] = useState([
    { name: 'Alex_Runner', points: 450, activities: 58, streak: 12, rank: 1 },
    { name: 'Sarah_OCR', points: 380, activities: 51, streak: 8, rank: 2 },
    { name: 'Selvan_kts', points: 265, activities: 42, streak: 6, rank: 3 },
    { name: 'Mike_Warrior', points: 220, activities: 35, streak: 5, rank: 4 },
    { name: 'Emma_Fit', points: 195, activities: 30, streak: 4, rank: 5 }
  ]);

  const quizQuestions = [
    {
      question: 'What should you do before attempting any obstacle?',
      options: [
        'Just jump right in!',
        'Listen to staff instructions',
        'Close your eyes',
        'Run as fast as possible'
      ],
      correct: 1
    },
    {
      question: 'What type of footwear is required?',
      options: [
        'Sandals or flip-flops',
        'Open-toe shoes',
        'Closed-toe athletic shoes',
        'No shoes required'
      ],
      correct: 2
    },
    {
      question: 'Can you wear jewelry during activities?',
      options: [
        'Yes, all jewelry is fine',
        'No, jewelry must be removed',
        'Only necklaces',
        'Only rings'
      ],
      correct: 1
    },
    {
      question: 'What should you do if you feel tired?',
      options: [
        'Keep pushing through',
        'Take a break and rest',
        'Try harder obstacles',
        'Skip the warm-up'
      ],
      correct: 1
    },
    {
      question: 'Who can help you if you need assistance?',
      options: [
        'Other participants only',
        'No one, figure it out yourself',
        'Pursuit OCR staff members',
        'Wait for someone to notice'
      ],
      correct: 2
    }
  ];

  const tickets = [
    {
      id: 1,
      name: 'Single Entry Pass',
      price: 25,
      duration: '1 Day',
      description: 'Access to all obstacles for one day',
      features: ['All obstacles access', 'Safety gear included', 'Locker access']
    },
    {
      id: 2,
      name: 'Weekend Warrior',
      price: 65,
      duration: '3 Days',
      description: 'Perfect for weekend adventurers',
      features: ['3-day access', 'All obstacles', 'Free drink', 'Priority entry']
    },
    {
      id: 3,
      name: 'Monthly Unlimited',
      price: 150,
      duration: '30 Days',
      description: 'Unlimited access for a month',
      features: ['Unlimited visits', 'Bring a friend 2x', 'VIP locker', 'Free merchandise']
    }
  ];

  const rewards = {
    food: [
      { name: 'Free Coffee', points: 50, image: '☕', redeemed: false, description: 'Premium coffee from our café' },
      { name: 'Energy Drink', points: 60, image: '🥤', redeemed: false, description: 'Stay energized and hydrated' },
      { name: 'Protein Bar', points: 40, image: '🍫', redeemed: false, description: 'Post-workout nutrition boost' },
      { name: 'Smoothie', points: 75, image: '🧃', redeemed: false, description: 'Fresh fruit smoothie blend' }
    ],
    merch: [
      { name: 'Pursuit T-Shirt', points: 150, image: '👕', redeemed: false, description: 'Premium athletic tee' },
      { name: 'Pursuit Cap', points: 120, image: '🧢', redeemed: false, description: 'Branded snapback cap' },
      { name: 'Pursuit Band', points: 80, image: '💪', redeemed: false, description: 'Wristband with NFC chip' },
      { name: 'Water Bottle', points: 90, image: '🍶', redeemed: false, description: 'Insulated 32oz bottle' }
    ],
    passes: [
      { name: 'Free Day Pass', points: 300, image: '🎟️', redeemed: false, description: 'Unlimited access all day' },
      { name: 'Energy Boost', points: 100, image: '⚡', redeemed: false, description: 'Extra stamina package' },
      { name: 'Friend Pass', points: 250, image: '👥', redeemed: false, description: 'Bring a friend free' },
      { name: 'VIP Access', points: 400, image: '⭐', redeemed: false, description: 'Premium area access' }
    ]
  };

  const games = [
    {
      id: 1,
      name: 'The Cove Wall',
      duration: '5 min',
      players: '1-2 players',
      rating: '4.8',
      difficulty: 'Medium',
      image: '🧗',
      description: 'Scale our vertical climbing wall with multiple difficulty routes',
      videoPath: '/1.mp4',
      totalPlayers: 1247,
      popularityRank: 1
    },
    {
      id: 2,
      name: 'Drift Trike Racing',
      duration: '7 min',
      players: '1-2 players',
      rating: '4.8',
      difficulty: 'Hard',
      image: '🏍️',
      description: 'High-speed racing on our custom drift track',
      videoPath: '/2.mp4',
      totalPlayers: 892,
      popularityRank: 3
    },
    {
      id: 3,
      name: 'Arcade Arena',
      duration: '4 min',
      players: '1-2 players',
      rating: '4.8',
      difficulty: 'Easy',
      image: '🎮',
      description: 'Free play on retro and modern arcade games',
      videoPath: '/3.mp4',
      totalPlayers: 1456,
      popularityRank: 2
    },
    {
      id: 4,
      name: 'Giant Ball Pit',
      duration: '10 min',
      players: '1-2 players',
      rating: '4.8',
      difficulty: 'Easy',
      image: '⚽',
      description: 'Dive into our massive foam ball obstacle course',
      videoPath: '/4.mp4',
      totalPlayers: 734,
      popularityRank: 4
    },
    {
      id: 5,
      name: 'Warrior Course',
      duration: '12 min',
      players: '1-4 players',
      rating: '4.9',
      difficulty: 'Hard',
      image: '⚔️',
      description: 'Complete military-style obstacle challenges',
      videoPath: '/5.mp4',
      totalPlayers: 623,
      popularityRank: 5
    },
    {
      id: 6,
      name: 'Ninja Track',
      duration: '6 min',
      players: '1-2 players',
      rating: '4.7',
      difficulty: 'Medium',
      image: '🥷',
      description: 'Test your agility on our ninja warrior course',
      videoPath: '/6.mp4',
      totalPlayers: 981,
      popularityRank: 6
    }
  ];

  const achievements = [
    { name: 'First Timer', description: 'Completed first activity', earned: true, icon: '🏅', points: 50 },
    { name: 'Speed Demon', description: 'Finished 5 activities in one day', earned: true, icon: '⚡', points: 100 },
    { name: 'Safety Champion', description: 'Perfect safety quiz score', earned: true, icon: '🛡️', points: 75 },
    { name: 'Point Master', description: 'Earned 500 points', earned: false, icon: '💎', points: 150 },
    { name: 'Week Warrior', description: '7-day activity streak', earned: false, icon: '🔥', points: 200 }
  ];

  const filteredGames = games.filter(
    (game) =>
      game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.difficulty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const generateQRCode = (reward) => {
    const timestamp = Date.now();
    const randomId = Math.random().toString(36).substring(2, 15);
    return {
      code: `PURSUIT-${reward.name.toUpperCase().replace(/\s/g, '-')}-${timestamp}-${randomId}`,
      reward: reward.name,
      points: reward.points,
      redeemedAt: new Date().toISOString(),
      userId: 'Selvan_kts'
    };
  };

  const handleRedeemReward = (reward) => {
    if (points >= reward.points) {
      const qrData = generateQRCode(reward);
      setRedeemedRewards([...redeemedRewards, qrData]);
      setPoints(points - reward.points);
      setSelectedReward(qrData);
    }
  };

  const handleAddFriend = () => {
    if (
      friendCodeInput.trim() &&
      !myFriends.find((f) => f.code === friendCodeInput)
    ) {
      const newFriend =
        friends.find((f) =>
          f.name.includes(friendCodeInput.substring(4, 7))
        ) || {
          name: 'Friend_' + friendCodeInput.substring(4, 7),
          points: Math.floor(Math.random() * 500),
          activities: Math.floor(Math.random() * 60),
          streak: Math.floor(Math.random() * 15),
          rank: myFriends.length + 4,
          code: friendCodeInput
        };

      setMyFriends([...myFriends, newFriend]);
      setShowAddFriend(false);
      setFriendCodeInput('');
    }
  };

  const handleGameComplete = (game) => {
    const earnedPoints =
      game.difficulty === 'Easy'
        ? 10
        : game.difficulty === 'Medium'
        ? 20
        : 30;

    const time = `${Math.floor(Math.random() * 5) + 1}:${Math.floor(
      Math.random() * 60
    )
      .toString()
      .padStart(2, '0')}`;

    setGameStats({
      timeCompleted: time,
      pointsEarned: earnedPoints,
      achievement: earnedPoints >= 30 ? 'Perfect Score!' : 'Great Job!'
    });
    setPoints(points + earnedPoints);
    setShowGameCompletion(true);
  };

  const navigateTo = (page) => {
    setPageTransition(true);
    setTimeout(() => {
      setCurrentPage(page);
      setPageTransition(false);
      window.scrollTo(0, 0);
    }, 300);
  };

  const handleQuizAnswer = (answerIndex) => {
    setSelectedAnswer(answerIndex);
    setShowFeedback(true);

    const isCorrect = answerIndex === quizQuestions[currentQuizQuestion].correct;

    setTimeout(() => {
      if (isCorrect) {
        setPoints(points + 20);
        setQuizScore(quizScore + 1);
      }

      setTimeout(() => {
        if (currentQuizQuestion < quizQuestions.length - 1) {
          setCurrentQuizQuestion(currentQuizQuestion + 1);
          setSelectedAnswer(null);
          setShowFeedback(false);
        } else {
          navigateTo('quizSuccess');
        }
      }, 1500);
    }, 1000);
  };

  const handleLogin = () => {
    navigateTo('home');
  };

  const handleTicketPurchase = (ticket) => {
    setSelectedTicket(ticket);
    navigateTo('waiver');
  };

  const handleCreateAccount = () => {
    if (firstName && lastName && email && password && dateOfBirth && password === confirmPassword) {
      navigateTo('home');
    } else {
      alert('Please fill all fields correctly');
    }
  };

  const handleWaiverContinue = () => {
    if (waiverAccepted) {
      setHasCompletedWaiver(true);
      navigateTo('clothing');
    }
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const BottomNav = ({ active }) => (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around items-center h-20 z-50 shadow-2xl">
      {[
        { id: 'leaderboard', icon: Users, label: 'Friends' },
        { id: 'rewards', icon: Trophy, label: 'Rewards' },
        { id: 'home', icon: Home, label: 'Home' },
        { id: 'games', icon: Map, label: 'Games' },
        { id: 'profile', icon: User, label: 'Profile' }
      ].map((item) => (
        <button
          key={item.id}
          onClick={() => navigateTo(item.id)}
          className={`flex flex-col items-center justify-center w-full h-full transition-all duration-300 ${
            active === item.id
              ? 'text-orange-500 scale-110'
              : 'text-gray-400 hover:text-gray-600'
          }`}
        >
          <item.icon
            size={24}
            className={active === item.id ? 'animate-bounce' : ''}
          />
          <span className="text-xs mt-1 font-semibold">{item.label}</span>
        </button>
      ))}
    </div>
  );

  // Login Page
  const LoginPage = () => (
    <div
      className={`min-h-screen bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 flex flex-col items-center justify-center p-6 transition-all duration-500 ${
        pageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="w-full max-w-md">
        <div className="relative mb-8 animate-float">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl blur-xl opacity-50 animate-pulse"></div>
          <div className="relative bg-gradient-to-br from-blue-900 to-purple-900 rounded-3xl p-8 shadow-2xl border-4 border-white/20">
            <div className="text-center">
              <div className="text-7xl mb-3 animate-bounce">🏃</div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 blur-md"></div>
                <h1 className="relative text-pink-400 text-4xl font-black tracking-wider mb-1">
                  PURSUIT
                </h1>
                <h2 className="relative text-purple-400 text-5xl font-black tracking-wider">
                  OCR
                </h2>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-white text-3xl font-black mb-2 drop-shadow-lg">
            Pursuit OCR Rewards
          </h1>
          <p className="text-white text-xl font-semibold drop-shadow-md">
            Adventure Awaits!
          </p>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-orange-400 rounded-3xl blur-xl opacity-30"></div>
          <div className="relative bg-gradient-to-br from-pink-100 to-orange-50 rounded-3xl p-8 shadow-2xl backdrop-blur-sm border-2 border-white/50">
            <div className="mb-6">
              <label className="block text-gray-800 text-sm font-bold mb-3">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl bg-white shadow-lg border-2 border-transparent focus:border-orange-500 focus:outline-none transition-all duration-300 text-gray-800 placeholder-gray-400"
                placeholder="your.email@example.com"
              />
            </div>

            <div className="mb-8">
              <label className="block text-gray-800 text-sm font-bold mb-3">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-white shadow-lg border-2 border-transparent focus:border-orange-500 focus:outline-none transition-all duration-300 text-gray-800 placeholder-gray-400"
                  placeholder="••••••••"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
              </div>
            </div>

            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white py-5 rounded-2xl text-lg font-black mb-4 shadow-2xl hover:shadow-orange-500/50 transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">Login</span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>

            <button
              onClick={() => navigateTo('create')}
              className="w-full bg-white border-3 border-red-500 text-red-600 py-5 rounded-2xl text-lg font-black mb-4 shadow-xl hover:bg-red-50 transform hover:scale-105 transition-all duration-300"
            >
              Create Account
            </button>

            <button className="w-full text-red-600 font-bold hover:text-red-700 transition-colors">
              Forget Password?
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Create Account Page
  const CreateAccountPage = () => (
    <div
      className={`min-h-screen bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 flex flex-col items-center justify-center p-6 transition-all duration-500 ${
        pageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="w-full max-w-md">
        <button
          onClick={() => navigateTo('login')}
          className="flex items-center text-white mb-6 hover:text-white/80 transition-colors"
        >
          <ArrowLeft size={24} className="mr-2" />
          <span className="font-bold">Back to Login</span>
        </button>

        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl blur-xl opacity-50"></div>
          <div className="relative bg-gradient-to-br from-blue-900 to-purple-900 rounded-3xl p-8 shadow-2xl border-4 border-white/20">
            <div className="text-center">
              <h1 className="text-white text-3xl font-black mb-2">Join Pursuit OCR</h1>
              <p className="text-white/80 text-sm font-semibold">Start Your Adventure Today!</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-orange-400 rounded-3xl blur-xl opacity-30"></div>
          <div className="relative bg-gradient-to-br from-pink-100 to-orange-50 rounded-3xl p-8 shadow-2xl backdrop-blur-sm border-2 border-white/50 max-h-[70vh] overflow-y-auto">
            <h2 className="text-gray-800 text-xl font-black mb-6 text-center">Personal Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-800 text-sm font-bold mb-2">First Name</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-white shadow-lg border-2 border-transparent focus:border-orange-500 focus:outline-none transition-all"
                  placeholder="John"
                />
              </div>

              <div>
                <label className="block text-gray-800 text-sm font-bold mb-2">Last Name</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-white shadow-lg border-2 border-transparent focus:border-orange-500 focus:outline-none transition-all"
                  placeholder="Doe"
                />
              </div>

              <div>
                <label className="block text-gray-800 text-sm font-bold mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-white shadow-lg border-2 border-transparent focus:border-orange-500 focus:outline-none transition-all"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label className="block text-gray-800 text-sm font-bold mb-2">Date of Birth</label>
                <input
                  type="date"
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-white shadow-lg border-2 border-transparent focus:border-orange-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-gray-800 text-sm font-bold mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-5 py-4 rounded-2xl bg-white shadow-lg border-2 border-transparent focus:border-orange-500 focus:outline-none transition-all"
                    placeholder="••••••••"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-800 text-sm font-bold mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl bg-white shadow-lg border-2 border-transparent focus:border-orange-500 focus:outline-none transition-all"
                  placeholder="••••••••"
                />
                <p className="text-gray-600 text-xs mt-2 font-semibold">Must be at least 8 characters</p>
              </div>
            </div>

            <button
              onClick={handleCreateAccount}
              className="w-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white py-5 rounded-2xl text-lg font-black mt-6 shadow-2xl hover:shadow-orange-500/50 transform hover:scale-105 transition-all duration-300"
            >
              Create Account
            </button>

            <div className="text-center mt-4">
              <button
                onClick={() => navigateTo('login')}
                className="text-gray-700 font-bold hover:text-orange-600 transition-colors"
              >
                Already have an account? <span className="text-orange-600">Log In</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Welcome Video Page (Now accessible from Profile)
  const WelcomeVideoPage = () => (
    <div
      className={`min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex flex-col items-center justify-center p-6 transition-all duration-500 ${
        pageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="w-full max-w-2xl">
        <button
          onClick={() => navigateTo('profile')}
          className="flex items-center text-white mb-6 hover:text-white/80 transition-colors"
        >
          <ArrowLeft size={24} className="mr-2" />
          <span className="font-bold">Back to Profile</span>
        </button>

        <div className="text-center mb-8">
          <h1 className="text-white text-4xl font-black mb-4 drop-shadow-lg">
            Welcome to Pursuit OCR!
          </h1>
          <p className="text-gray-300 text-lg font-semibold">
            Watch this quick intro
          </p>
        </div>

        <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-4 shadow-2xl border-2 border-gray-700 mb-8">
          <div className="relative aspect-video bg-black rounded-2xl overflow-hidden">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              autoPlay
              playsInline
              loop
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              muted={isMuted}
            >
              <source src="/video1.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <button
                  onClick={togglePlayPause}
                  className="w-24 h-24 bg-white/90 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300"
                >
                  <Play className="text-red-500 ml-2" size={40} />
                </button>
              </div>
            )}

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <div className="flex items-center justify-between">
                <button
                  onClick={togglePlayPause}
                  className="text-white hover:text-orange-500 transition-colors"
                >
                  {isPlaying ? <Pause size={24} /> : <Play size={24} />}
                </button>
                <button
                  onClick={toggleMute}
                  className="text-white hover:text-orange-500 transition-colors"
                >
                  {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => navigateTo('profile')}
          className="w-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white py-5 rounded-2xl text-lg font-black shadow-2xl hover:shadow-orange-500/50 transform hover:scale-105 transition-all duration-300"
        >
          Back to Profile
        </button>
      </div>
    </div>
  );

  // Waiver Page
  const WaiverPage = () => (
    <div
      className={`min-h-screen bg-white pb-24 transition-all duration-500 ${
        pageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="p-6">
        <button
          onClick={() => navigateTo('tickets')}
          className="flex items-center text-gray-700 mb-6 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft size={24} className="mr-2" />
          <span className="font-bold">Back</span>
        </button>

        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="text-white" size={48} />
          </div>
          <h1 className="text-gray-900 text-3xl font-black mb-2">Safety First!</h1>
          <p className="text-gray-600 font-semibold">Please read and accept our waiver</p>
        </div>

        {/* Safety Icons */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <div className="text-4xl mb-2">🏃</div>
            <p className="text-xs font-bold text-gray-700">Safety</p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <div className="text-4xl mb-2">💝</div>
            <p className="text-xs font-bold text-gray-700">Care</p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-4 text-center">
            <div className="text-4xl mb-2">🛡️</div>
            <p className="text-xs font-bold text-gray-700">Protected</p>
          </div>
        </div>

        {/* Waiver Content */}
        <div className="bg-gray-50 rounded-3xl p-6 mb-6 max-h-96 overflow-y-auto shadow-xl">
          <h2 className="text-xl font-black text-gray-900 mb-4">
            Pursuit OCR Waiver & Release Agreement
          </h2>
          <div className="space-y-4 text-sm text-gray-700">
            <p className="font-semibold">
              By participating in Pursuit OCR activities, I acknowledge and agree to the following terms and conditions:
            </p>
            
            <div>
              <h3 className="font-black text-gray-900 mb-2">1. Health & Fitness:</h3>
              <p>I confirm that I am in good physical health and have no medical conditions that would prevent safe participation in obstacle course activities.</p>
            </div>

            <div>
              <h3 className="font-black text-gray-900 mb-2">2. Safety Rules:</h3>
              <p>I agree to follow all safety instructions provided by Pursuit OCR staff members and posted signage throughout the facility.</p>
            </div>

            <div>
              <h3 className="font-black text-gray-900 mb-2">3. Proper Attire:</h3>
              <p>I will wear appropriate athletic clothing and closed-toe athletic shoes. I will remove all jewelry before participating.</p>
            </div>

            <div>
              <h3 className="font-black text-gray-900 mb-2">4. Release of Liability:</h3>
              <p>I understand that obstacle course activities involve inherent risks. I voluntarily assume all risks and release Pursuit OCR from any liability.</p>
            </div>

            <div>
              <h3 className="font-black text-gray-900 mb-2">5. Media Release:</h3>
              <p>I consent to the use of photographs and videos taken during my participation for promotional purposes.</p>
            </div>

            <div>
              <h3 className="font-black text-gray-900 mb-2">6. Age Requirement:</h3>
              <p>I confirm that I am at least 18 years old, or have parental consent if under 18.</p>
            </div>

            <div>
              <h3 className="font-black text-gray-900 mb-2">7. Code of Conduct:</h3>
              <p>I agree to treat staff and other participants with respect and follow all facility rules.</p>
            </div>

            <div className="border-t-2 border-gray-300 pt-4 mt-4">
              <p className="font-bold text-gray-900">
                This waiver and release shall be binding upon my heirs, executors, administrators, and assigns. I have read this agreement carefully and understand its contents.
              </p>
            </div>
          </div>
        </div>

        {/* Checkbox */}
        <div className="bg-white border-2 border-gray-300 rounded-2xl p-5 mb-6 shadow-lg">
          <label className="flex items-start cursor-pointer">
            <input
              type="checkbox"
              checked={waiverAccepted}
              onChange={(e) => setWaiverAccepted(e.target.checked)}
              className="mt-1 w-6 h-6 rounded-lg border-2 border-gray-300 checked:bg-orange-500 checked:border-orange-500 transition-all"
            />
            <span className="ml-4 text-gray-900 font-bold">
              I have read and agreed to the Terms & Safety Rules
            </span>
          </label>
        </div>

        <button
          onClick={handleWaiverContinue}
          disabled={!waiverAccepted}
          className={`w-full py-5 rounded-2xl text-lg font-black shadow-2xl transition-all duration-300 ${
            waiverAccepted
              ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-orange-500/50 transform hover:scale-105'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Continue
        </button>
      </div>
      
      <BottomNav active="home" />
    </div>
  );

  // Clothing/Dress Code Page
  const ClothingPage = () => (
    <div
      className={`min-h-screen bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 pb-24 transition-all duration-500 ${
        pageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="p-6">
        <button
          onClick={() => navigateTo('waiver')}
          className="flex items-center text-white mb-6 hover:text-white/80 transition-colors"
        >
          <ArrowLeft size={24} className="mr-2" />
          <span className="font-bold">Back</span>
        </button>

        <h1 className="text-white text-3xl font-black mb-6 drop-shadow-lg">
          Dress Code
        </h1>

        <div className="space-y-4">
          {/* Required */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl blur-lg opacity-50"></div>
            <div className="relative bg-white rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center mb-4">
                <Check className="text-green-500 mr-3" size={32} />
                <h2 className="text-2xl font-black text-gray-900">
                  Required ✅
                </h2>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-2xl mr-3">👟</span>
                  <div>
                    <p className="font-black text-gray-900">
                      Closed-toe athletic shoes
                    </p>
                    <p className="text-sm text-gray-600">
                      Running shoes or cross-trainers
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">👕</span>
                  <div>
                    <p className="font-black text-gray-900">
                      Athletic clothing
                    </p>
                    <p className="text-sm text-gray-600">
                      Comfortable, moisture-wicking fabrics
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">🧦</span>
                  <div>
                    <p className="font-black text-gray-900">Socks</p>
                    <p className="text-sm text-gray-600">
                      Athletic socks required
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Not Allowed */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-pink-500 rounded-3xl blur-lg opacity-50"></div>
            <div className="relative bg-white rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center mb-4">
                <X className="text-red-500 mr-3" size={32} />
                <h2 className="text-2xl font-black text-gray-900">
                  Not Allowed ❌
                </h2>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-2xl mr-3">🩴</span>
                  <div>
                    <p className="font-black text-gray-900">
                      Sandals or flip-flops
                    </p>
                    <p className="text-sm text-gray-600">Safety hazard</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">💍</span>
                  <div>
                    <p className="font-black text-gray-900">Jewelry</p>
                    <p className="text-sm text-gray-600">
                      Remove all jewelry before activities
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">👗</span>
                  <div>
                    <p className="font-black text-gray-900">Loose clothing</p>
                    <p className="text-sm text-gray-600">
                      Could get caught in obstacles
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Recommended */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-lg opacity-50"></div>
            <div className="relative bg-white rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center mb-4">
                <Star className="text-blue-500 mr-3" size={32} />
                <h2 className="text-2xl font-black text-gray-900">
                  Recommended 💡
                </h2>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-2xl mr-3">💧</span>
                  <div>
                    <p className="font-black text-gray-900">Water bottle</p>
                    <p className="text-sm text-gray-600">
                      Stay hydrated during activities
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">🧤</span>
                  <div>
                    <p className="font-black text-gray-900">
                      Grip gloves (optional)
                    </p>
                    <p className="text-sm text-gray-600">
                      Better grip on obstacles
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">🎒</span>
                  <div>
                    <p className="font-black text-gray-900">Small bag</p>
                    <p className="text-sm text-gray-600">
                      For personal items - lockers available
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <button
          onClick={() => navigateTo('quiz')}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-5 rounded-2xl text-lg font-black shadow-2xl hover:shadow-orange-500/50 transform hover:scale-105 transition-all duration-300 mt-6"
        >
          Continue to Safety Quiz
        </button>
      </div>
      <BottomNav active="home" />
    </div>
  );

  // Quiz Page
  const QuizPage = () => (
    <div
      className={`min-h-screen bg-white pb-24 transition-all duration-500 ${
        pageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="p-6">
        <button
          onClick={() => navigateTo('clothing')}
          className="flex items-center text-gray-700 mb-6 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft size={24} className="mr-2" />
          <span className="font-bold">Back</span>
        </button>

        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="text-5xl">🧠</div>
          </div>
          <h1 className="text-gray-900 text-3xl font-black mb-2">Safety Quiz</h1>
          <p className="text-gray-600 font-semibold">Test your knowledge!</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm font-bold text-gray-600 mb-2">
            <span>Question {currentQuizQuestion + 1} of {quizQuestions.length}</span>
            <span>{Math.round(((currentQuizQuestion + 1) / quizQuestions.length) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${((currentQuizQuestion + 1) / quizQuestions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="bg-gray-50 rounded-3xl p-8 mb-6 shadow-xl">
          <h2 className="text-xl font-black text-gray-900 mb-6">
            {quizQuestions[currentQuizQuestion].question}
          </h2>

          <div className="space-y-3">
            {quizQuestions[currentQuizQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => !showFeedback && handleQuizAnswer(index)}
                disabled={showFeedback}
                className={`w-full p-5 rounded-2xl text-left font-bold transition-all duration-300 ${
                  showFeedback
                    ? index === quizQuestions[currentQuizQuestion].correct
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-xl scale-105'
                      : index === selectedAnswer
                      ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-xl'
                      : 'bg-gray-200 text-gray-500'
                    : 'bg-white border-2 border-gray-300 text-gray-900 hover:border-orange-500 hover:shadow-lg hover:scale-105'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {showFeedback && index === quizQuestions[currentQuizQuestion].correct && (
                    <Check className="text-white" size={24} />
                  )}
                  {showFeedback && index === selectedAnswer && index !== quizQuestions[currentQuizQuestion].correct && (
                    <X className="text-white" size={24} />
                  )}
                </div>
              </button>
            ))}
          </div>

          {showFeedback && (
            <div className={`mt-6 p-4 rounded-2xl flex items-center ${
              selectedAnswer === quizQuestions[currentQuizQuestion].correct
                ? 'bg-green-100 border-2 border-green-500'
                : 'bg-red-100 border-2 border-red-500'
            }`}>
              {selectedAnswer === quizQuestions[currentQuizQuestion].correct ? (
                <>
                  <Check className="text-green-600 mr-3" size={24} />
                  <div>
                    <p className="font-black text-green-900">Correct! +20 points</p>
                    <p className="text-sm text-green-700">Great job!</p>
                  </div>
                </>
              ) : (
                <>
                  <AlertCircle className="text-red-600 mr-3" size={24} />
                  <div>
                    <p className="font-black text-red-900">Incorrect</p>
                    <p className="text-sm text-red-700">Review the correct answer above</p>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      <BottomNav active="home" />
    </div>
  );

  // Quiz Success Page
  const QuizSuccessPage = () => (
    <div
      className={`min-h-screen bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 flex flex-col items-center justify-center p-6 transition-all duration-500 ${
        pageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8 animate-fadeIn">
          <div className="text-9xl mb-6 animate-bounce">🎉</div>
          <h1 className="text-white text-4xl font-black mb-4 drop-shadow-lg">
            Quiz Complete!
          </h1>
          <p className="text-white text-xl font-semibold drop-shadow-md">
            You're ready for action!
          </p>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl blur-xl opacity-50"></div>
          <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="text-white" size={40} />
              </div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">
                Safety Certified!
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-4 text-center border-2 border-orange-200">
                <p className="text-gray-600 text-sm font-semibold mb-1">Score</p>
                <p className="text-3xl font-black bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  {quizScore}/{quizQuestions.length}
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 text-center border-2 border-green-200">
                <p className="text-gray-600 text-sm font-semibold mb-1">Points Earned</p>
                <p className="text-3xl font-black bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                  +{quizScore * 20}
                </p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-4 mb-6 border-2 border-blue-200">
              <div className="flex items-start">
                <Shield className="text-blue-500 mr-3 mt-1" size={24} />
                <div>
                  <p className="font-black text-gray-900 mb-1">You're all set!</p>
                  <p className="text-sm text-gray-600">
                    You've completed the safety requirements and are ready to start your Pursuit OCR adventure!
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setCurrentQuizQuestion(0);
                setQuizScore(0);
                setSelectedAnswer(null);
                setShowFeedback(false);
                navigateTo('games');
              }}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-5 rounded-2xl text-lg font-black shadow-2xl hover:shadow-orange-500/50 transform hover:scale-105 transition-all duration-300 mb-3"
            >
              Start Playing!
            </button>

            <button
              onClick={() => navigateTo('home')}
              className="w-full bg-white border-2 border-gray-300 text-gray-700 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all duration-300"
            >
              Go to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Home Page
  const HomePage = () => (
    <div
      className={`min-h-screen bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 pb-24 transition-all duration-500 ${
        pageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-md"></div>
              <div className="relative w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center text-4xl shadow-2xl border-4 border-white">
                👤
              </div>
            </div>
            <div className="ml-4">
              <h2 className="text-white text-sm font-semibold opacity-90">
                Welcome back,
              </h2>
              <p className="text-white text-2xl font-black drop-shadow-lg">
                Selvan_kts
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowQRCode(true)}
            className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl hover:bg-white/30 transition-all"
          >
            <QrCode className="text-white" size={24} />
          </button>
        </div>

        {/* Level & Points */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl blur-lg opacity-50"></div>
          <div className="relative bg-gradient-to-br from-white to-gray-100 rounded-3xl p-6 shadow-2xl border-2 border-white/50">
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-gray-600 text-sm font-bold mb-1">
                  Your Points
                </p>
                <p className="text-5xl font-black bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                  {points}
                </p>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl blur-md"></div>
                <div className="relative bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-3 rounded-2xl font-black text-xl shadow-xl">
                  Level 3
                </div>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 h-full rounded-full"
                style={{ width: '65%' }}
              ></div>
            </div>
            <p className="text-gray-500 text-xs mt-2 font-semibold">
              35 points to Level 4
            </p>
          </div>
        </div>

        {/* START YOUR ADVENTURE - BUY TICKETS */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-3xl blur-xl opacity-50 animate-pulse"></div>
          <button 
            onClick={() => navigateTo('tickets')} 
            className="relative w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-3xl p-6 shadow-2xl hover:shadow-green-500/50 transform hover:scale-105 transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div className="text-left">
                <div className="flex items-center mb-2">
                  <Ticket className="mr-3" size={32} />
                  <h3 className="text-2xl font-black">Start Your Adventure</h3>
                </div>
                <p className="text-white/90 font-semibold">Buy tickets to access all activities</p>
              </div>
              <ChevronRight size={32} className="text-white/80" />
            </div>
          </button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <button onClick={() => navigateTo('clothing')} className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-md opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 shadow-xl">
              <div className="text-4xl mb-2">👕</div>
              <p className="text-white font-black text-lg">Dress Code</p>
              <p className="text-white/80 text-xs font-semibold">
                What to wear
              </p>
            </div>
          </button>

          <button onClick={() => navigateTo('rewards')} className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl blur-md opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
            <div className="relative bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl p-6 shadow-xl">
              <Trophy className="text-white mb-2" size={32} />
              <p className="text-white font-black text-lg">Rewards</p>
              <p className="text-white/80 text-xs font-semibold">
                Redeem prizes
              </p>
            </div>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            {
              icon: Flame,
              value: streak,
              label: 'Day Streak',
              color: 'from-red-500 to-orange-500'
            },
            {
              icon: Trophy,
              value: activities,
              label: 'Activities',
              color: 'from-yellow-500 to-orange-500'
            },
            {
              icon: Target,
              value: '86%',
              label: 'Goals Met',
              color: 'from-green-500 to-teal-500'
            }
          ].map((stat, index) => (
            <div key={index} className="relative group">
              <div
                className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-2xl blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300`}
              ></div>
              <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-4 text-center shadow-xl">
                <stat.icon
                  className={`mx-auto mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                  size={28}
                />
                <p className="text-2xl font-black text-gray-900">
                  {stat.value}
                </p>
                <p className="text-xs text-gray-600 font-semibold">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Rewards */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white text-2xl font-black drop-shadow-lg">
            Featured Rewards
          </h3>
          <button
            onClick={() => navigateTo('rewards')}
            className="text-white text-sm font-bold hover:underline flex items-center"
          >
            View All <ChevronRight size={18} />
          </button>
        </div>

        <div className="space-y-4">
          {[
            {
              name: 'Pursuit Band',
              points: 50,
              icon: '💪',
              color: 'from-blue-500 to-purple-600'
            },
            {
              name: 'Pursuit T-Shirt',
              points: 70,
              icon: '👕',
              color: 'from-pink-500 to-red-600'
            },
            {
              name: 'Free Coffee',
              points: 20,
              icon: '☕',
              color: 'from-amber-500 to-orange-600'
            }
          ].map((reward, index) => (
            <div
              key={index}
              className="relative group cursor-pointer"
              onClick={() => navigateTo('rewards')}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-r ${reward.color} rounded-2xl blur-md opacity-0 group-hover:opacity-50 transition-all duration-300`}
              ></div>
              <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl p-5 flex items-center justify-between shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center">
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${reward.color} rounded-xl flex items-center justify-center text-3xl shadow-lg`}
                  >
                    {reward.icon}
                  </div>
                  <div className="ml-4">
                    <p className="font-black text-gray-900 text-lg">
                      {reward.name}
                    </p>
                    <p className="text-orange-500 font-bold">
                      {reward.points} points
                    </p>
                  </div>
                </div>
                <ChevronRight className="text-gray-400" size={24} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="home" />

      {/* QR Code Modal */}
      {showQRCode && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full relative animate-fadeIn">
            <button
              onClick={() => setShowQRCode(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-6">
              <h2 className="text-2xl font-black text-gray-900 mb-2">
                Your Entry Pass
              </h2>
              <p className="text-gray-600 font-semibold">
                Scan this QR code at entry
              </p>
            </div>

            <div className="bg-white border-4 border-gray-200 rounded-2xl p-6 mb-6">
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <QrCode size={120} className="text-gray-400 mx-auto mb-4" />
                  <div className="grid grid-cols-8 gap-1">
                    {[...Array(64)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 rounded-sm ${
                          Math.random() > 0.5 ? 'bg-gray-900' : 'bg-white'
                        }`}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <p className="text-gray-900 font-black text-lg mb-1">
                Selvan_kts
              </p>
              <p className="text-gray-600 text-sm font-semibold mb-4">
                Member ID: #OCR-2024-265
              </p>
              <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-2xl font-black hover:shadow-xl transition-all duration-300">
                Share QR Code
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Tickets Page
  const TicketsPage = () => (
    <div
      className={`min-h-screen bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 pb-24 transition-all duration-500 ${
        pageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="p-6">
        <button
          onClick={() => navigateTo('home')}
          className="flex items-center text-white mb-6 hover:text-white/80 transition-colors"
        >
          <ArrowLeft size={24} className="mr-2" />
          <span className="font-bold">Back to Home</span>
        </button>

        <h1 className="text-white text-3xl font-black mb-6 drop-shadow-lg">
          Buy Tickets
        </h1>

        <div className="space-y-4">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-3xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-white rounded-3xl p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-black text-gray-900">
                      {ticket.name}
                    </h3>
                    <p className="text-gray-600 font-semibold">
                      {ticket.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                      ${ticket.price}
                    </p>
                    <p className="text-sm text-gray-600 font-bold">
                      {ticket.duration}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  {ticket.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <Check className="text-green-500 mr-2" size={18} />
                      <p className="text-sm text-gray-700 font-semibold">
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => handleTicketPurchase(ticket)}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-2xl font-black shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  Purchase Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="home" />
    </div>
  );

  // Rewards Page
  const RewardsPage = () => (
    <div
      className={`min-h-screen bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 pb-24 transition-all duration-500 ${
        pageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-white text-3xl font-black drop-shadow-lg">
            Rewards Shop
          </h1>
          <div className="bg-white/20 backdrop-blur-md rounded-2xl px-4 py-2">
            <p className="text-white font-black text-lg">{points} pts</p>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          {['food', 'merch', 'passes'].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedRewardTab(tab)}
              className={`flex-1 py-3 rounded-2xl font-black transition-all duration-300 ${
                selectedRewardTab === tab
                  ? 'bg-white text-orange-500 shadow-xl scale-105'
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {rewards[selectedRewardTab].map((reward, index) => (
            <div key={index} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-orange-500 rounded-2xl blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-white rounded-2xl p-4 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                <div className="text-5xl mb-3 text-center">{reward.image}</div>
                <p className="font-black text-gray-900 text-sm mb-1 text-center">
                  {reward.name}
                </p>
                <p className="text-orange-500 font-bold text-center mb-3">
                  {reward.points} pts
                </p>
                <button
                  onClick={() => handleRedeemReward(reward)}
                  className={`w-full py-2 rounded-xl font-bold transition-all ${
                    points >= reward.points
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                  disabled={points < reward.points}
                >
                  {points >= reward.points ? 'Redeem' : 'Need More'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedReward && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full relative animate-fadeIn">
            <button
              onClick={() => setSelectedReward(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="text-white" size={40} />
              </div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">
                Reward Redeemed!
              </h2>
              <p className="text-gray-600 font-semibold">
                Show this QR code at the counter
              </p>
            </div>

            <div className="bg-white border-4 border-green-500 rounded-2xl p-6 mb-6">
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <QrCode size={120} className="text-gray-700 mx-auto mb-4" />
                  <div className="grid grid-cols-8 gap-1">
                    {[...Array(64)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 rounded-sm ${
                          Math.random() > 0.5 ? 'bg-gray-900' : 'bg-white'
                        }`}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedReward(null)}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-2xl font-black hover:shadow-xl transition-all duration-300"
            >
              Done
            </button>
          </div>
        </div>
      )}

      <BottomNav active="rewards" />
    </div>
  );

  // Games Page
  const GamesPage = () => (
    <div
      className={`min-h-screen bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 pb-24 transition-all duration-500 ${
        pageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="p-6">
        <h1 className="text-white text-3xl font-black mb-6 drop-shadow-lg">
          Activities & Games
        </h1>

        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Search activities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-5 py-4 pl-12 rounded-2xl bg-white/90 backdrop-blur-sm shadow-xl border-2 border-transparent focus:border-orange-500 focus:outline-none transition-all"
          />
          <Search
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
        </div>

        <div className="space-y-4">
          {filteredGames.map((game, index) => (
            <div
              key={index}
              onClick={() => setSelectedGame(game)}
              className="relative group cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-white rounded-2xl p-5 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center text-3xl shadow-lg">
                      {game.image}
                    </div>
                    <div className="ml-4">
                      <p className="font-black text-gray-900 text-lg">
                        {game.name}
                      </p>
                      <p className="text-gray-600 text-sm">
                        {game.duration} • {game.players}
                      </p>
                      <div className="flex items-center mt-1">
                        <Star
                          className="text-yellow-500 fill-yellow-500"
                          size={14}
                        />
                        <span className="text-sm font-bold text-gray-700 ml-1">
                          {game.rating}
                        </span>
                        <span
                          className={`ml-2 text-xs font-bold px-2 py-1 rounded-full ${
                            game.difficulty === 'Easy'
                              ? 'bg-green-100 text-green-700'
                              : game.difficulty === 'Medium'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {game.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="text-gray-400" size={24} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedGame && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-6 max-w-2xl w-full relative animate-fadeIn">
            <button
              onClick={() => setSelectedGame(null)}
              className="absolute top-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-colors z-10"
            >
              <X className="text-white" size={24} />
            </button>

            <div className="text-center mb-6">
              <div className="text-6xl mb-4">{selectedGame.image}</div>
              <h2 className="text-white text-3xl font-black mb-2">
                {selectedGame.name}
              </h2>
              <p className="text-gray-400 font-semibold">
                {selectedGame.description}
              </p>
            </div>

            <div className="relative aspect-video bg-black rounded-2xl overflow-hidden mb-6">
              <video
                ref={gameVideoRef}
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src={selectedGame.videoPath} type="video/mp4" />
              </video>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center">
                <p className="text-gray-400 text-sm font-semibold mb-1">
                  Duration
                </p>
                <p className="text-white font-black text-lg">
                  {selectedGame.duration}
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center">
                <p className="text-gray-400 text-sm font-semibold mb-1">
                  Players
                </p>
                <p className="text-white font-black text-lg">
                  {selectedGame.players}
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 text-center">
                <p className="text-gray-400 text-sm font-semibold mb-1">
                  Difficulty
                </p>
                <p
                  className={`font-black text-lg ${
                    selectedGame.difficulty === 'Easy'
                      ? 'text-green-400'
                      : selectedGame.difficulty === 'Medium'
                      ? 'text-yellow-400'
                      : 'text-red-400'
                  }`}
                >
                  {selectedGame.difficulty}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedGame(null);
                handleGameComplete(selectedGame);
              }}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-2xl font-black hover:shadow-xl transition-all duration-300"
            >
              Start Activity
            </button>
          </div>
        </div>
      )}

      <BottomNav active="games" />
    </div>
  );

  // Profile Page
  const ProfilePage = () => (
    <div
      className={`min-h-screen bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 pb-24 transition-all duration-500 ${
        pageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <div className="p-6">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-3xl blur-lg opacity-50"></div>
          <div className="relative bg-white rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center mb-4">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center text-5xl shadow-xl border-4 border-white">
                👤
              </div>
              <div className="ml-4 flex-1">
                <p className="text-2xl font-black text-gray-900">
                  Selvan_kts
                </p>
                <p className="text-gray-600 font-semibold">
                  Member since Oct 2024
                </p>
                <div className="flex items-center mt-2">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-1 rounded-full font-black text-sm">
                    Level 3
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border-2 border-blue-200">
              <p className="text-gray-700 text-sm font-semibold mb-2">
                Your Friend Code
              </p>
              <div className="flex items-center justify-between">
                <p className="text-2xl font-black text-blue-600 font-mono">
                  {friendCode}
                </p>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(friendCode);
                    alert('Friend code copied!');
                  }}
                  className="bg-blue-500 text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-blue-600 transition-all"
                >
                  Copy
                </button>
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Share this code with friends to connect!
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="text-center">
                <p className="text-3xl font-black bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  {points}
                </p>
                <p className="text-xs text-gray-600 font-semibold">Points</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-black bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  {activities}
                </p>
                <p className="text-xs text-gray-600 font-semibold">
                  Activities
                </p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-black bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  {streak}
                </p>
                <p className="text-xs text-gray-600 font-semibold">
                  Day Streak
                </p>
              </div>
            </div>
          </div>
        </div>

        <h2 className="text-white text-2xl font-black mb-4 drop-shadow-lg">
          Achievements
        </h2>
        <div className="space-y-3 mb-8">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className={`relative group ${
                achievement.earned ? '' : 'opacity-50'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-white rounded-2xl p-4 shadow-xl flex items-center justify-between">
                <div className="flex items-center">
                  <div className="text-4xl mr-4">{achievement.icon}</div>
                  <div>
                    <p className="font-black text-gray-900">
                      {achievement.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {achievement.description}
                    </p>
                    <p className="text-xs text-orange-500 font-bold mt-1">
                      +{achievement.points} points
                    </p>
                  </div>
                </div>
                {achievement.earned && (
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="text-white" size={20} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-white text-2xl font-black mb-4 drop-shadow-lg">
          Settings
        </h2>
        <div className="space-y-3">
          <button
            onClick={() => navigateTo('welcomeVideo')}
            className="w-full relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
            <div className="relative bg-white rounded-2xl p-4 shadow-xl flex items-center justify-between hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Play className="text-white" size={24} />
                </div>
                <p className="font-black text-gray-900 ml-4">Watch Intro Video</p>
              </div>
              <ChevronRight className="text-gray-400" size={24} />
            </div>
          </button>

          {[
            { id: 'notifications', icon: Bell, label: 'Notifications', color: 'from-blue-500 to-blue-600' },
            { id: 'privacy', icon: Lock, label: 'Privacy & Security', color: 'from-purple-500 to-purple-600' },
            { id: 'help', icon: HelpCircle, label: 'Help & Support', color: 'from-green-500 to-green-600' },
            { id: 'logout', icon: LogOut, label: 'Logout', color: 'from-red-500 to-red-600' }
          ].map((item, index) => (
            <button
              key={index}
              className="w-full relative group"
              onClick={() => item.id === 'logout' ? navigateTo('login') : navigateTo(item.id)}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-r ${item.color} rounded-2xl blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300`}
              ></div>
              <div className="relative bg-white rounded-2xl p-4 shadow-xl flex items-center justify-between hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center shadow-lg`}
                  >
                    <item.icon className="text-white" size={24} />
                  </div>
                  <p className="font-black text-gray-900 ml-4">{item.label}</p>
                </div>
                <ChevronRight className="text-gray-400" size={24} />
              </div>
            </button>
          ))}
        </div>
      </div>
      <BottomNav active="profile" />
    </div>
  );

  // Notifications Page
  const NotificationsPage = () => (
    <div className={`min-h-screen bg-white pb-24 p-6`}>
      <button onClick={() => navigateTo('profile')} className="flex items-center text-gray-700 mb-6">
        <ArrowLeft size={24} className="mr-2" />
        <span className="font-bold">Back to Profile</span>
      </button>

      <h1 className="text-2xl font-black text-gray-900 mb-4">Notifications</h1>
      <p className="text-gray-600 mb-6">Manage your notification preferences and see recent alerts.</p>

      <div className="space-y-4">
        <div className="bg-gray-50 rounded-2xl p-4 border">
          <p className="font-bold">General Updates</p>
          <p className="text-sm text-gray-600">Receive product updates, news and offers.</p>
        </div>
        <div className="bg-gray-50 rounded-2xl p-4 border">
          <p className="font-bold">Activity Alerts</p>
          <p className="text-sm text-gray-600">Get notified about friend activity and rewards.</p>
        </div>
      </div>
    </div>
  );

  // Privacy & Security Page
  const PrivacySecurityPage = () => (
    <div className={`min-h-screen bg-white pb-24 p-6`}>
      <button onClick={() => navigateTo('profile')} className="flex items-center text-gray-700 mb-6">
        <ArrowLeft size={24} className="mr-2" />
        <span className="font-bold">Back to Profile</span>
      </button>

      <h1 className="text-2xl font-black text-gray-900 mb-4">Privacy & Security</h1>
      <p className="text-gray-600 mb-6">Review and update your privacy settings.</p>

      <div className="space-y-4">
        <div className="bg-gray-50 rounded-2xl p-4 border">
          <p className="font-bold">Change Password</p>
          <p className="text-sm text-gray-600">Update your account password for security.</p>
        </div>
        <div className="bg-gray-50 rounded-2xl p-4 border">
          <p className="font-bold">Data Sharing</p>
          <p className="text-sm text-gray-600">Manage how your data is shared with partners.</p>
        </div>
      </div>
    </div>
  );

  // Help & Support Page
  const HelpSupportPage = () => (
    <div className={`min-h-screen bg-white pb-24 p-6`}>
      <button onClick={() => navigateTo('profile')} className="flex items-center text-gray-700 mb-6">
        <ArrowLeft size={24} className="mr-2" />
        <span className="font-bold">Back to Profile</span>
      </button>

      <h1 className="text-2xl font-black text-gray-900 mb-4">Help & Support</h1>
      <p className="text-gray-600 mb-6">Find FAQs, contact support, or report an issue.</p>

      <div className="space-y-4">
        <div className="bg-gray-50 rounded-2xl p-4 border">
          <p className="font-bold">FAQs</p>
          <p className="text-sm text-gray-600">Common questions and answers about the app.</p>
        </div>
        <div className="bg-gray-50 rounded-2xl p-4 border">
          <p className="font-bold">Contact Support</p>
          <p className="text-sm text-gray-600">Email: support@pursuitocr.example</p>
        </div>
      </div>
    </div>
  );

  // Leaderboard Page
  const LeaderboardPage = () => {
    const combinedFriends = [...friends, ...myFriends]
      .sort((a, b) => b.points - a.points)
      .map((f, i) => ({ ...f, rank: i + 1 }));

    return (
      <div
        className={`min-h-screen bg-gradient-to-br from-red-600 via-orange-500 to-yellow-400 pb-24 transition-all duration-500 ${
          pageTransition ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        }`}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-white text-3xl font-black drop-shadow-lg">
              Friends Leaderboard
            </h1>
            <button
              onClick={() => setShowAddFriend(true)}
              className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl hover:bg-white/30 transition-all"
            >
              <UserPlus className="text-white" size={24} />
            </button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl blur-lg opacity-50"></div>
            <div className="relative bg-white rounded-3xl p-6 shadow-2xl border-4 border-yellow-400">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-3xl font-black text-white shadow-xl">
                    #
                    {combinedFriends.findIndex(
                      (f) => f.name === 'Selvan_kts'
                    ) + 1}
                  </div>
                  <div className="ml-4">
                    <p className="text-xl font-black text-gray-900">
                      Your Rank
                    </p>
                    <p className="text-orange-500 font-bold">
                      {points} points
                    </p>
                  </div>
                </div>
                <Trophy className="text-yellow-500" size={40} />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {combinedFriends.map((friend, index) => (
              <div key={index} className="relative group">
                <div
                  className={`absolute inset-0 rounded-2xl blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300 ${
                    friend.rank === 1
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500'
                      : friend.rank === 2
                      ? 'bg-gradient-to-r from-gray-300 to-gray-400'
                      : friend.rank === 3
                      ? 'bg-gradient-to-r from-orange-400 to-orange-600'
                      : 'bg-gradient-to-r from-blue-500 to-purple-500'
                  }`}
                ></div>
                <div
                  className={`relative rounded-2xl p-4 shadow-xl flex items-center justify-between ${
                    friend.name === 'Selvan_kts'
                      ? 'bg-gradient-to-r from-orange-100 to-red-100 border-2 border-orange-500'
                      : 'bg-white'
                  }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-black shadow-lg ${
                        friend.rank === 1
                          ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white'
                          : friend.rank === 2
                          ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white'
                          : friend.rank === 3
                          ? 'bg-gradient-to-br from-orange-400 to-orange-600 text-white'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      #{friend.rank}
                    </div>
                    <div className="ml-4">
                      <p className="font-black text-gray-900">{friend.name}</p>
                      <p className="text-sm text-gray-600">
                        {friend.activities} activities • {friend.streak} day
                        streak
                      </p>
                    </div>
                  </div>
                  <p className="text-xl font-black text-orange-500">
                    {friend.points}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {showAddFriend && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full relative animate-fadeIn">
              <button
                onClick={() => setShowAddFriend(false)}
                className="absolute top-4 right-4 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserPlus className="text-white" size={40} />
                </div>
                <h2 className="text-2xl font-black text-gray-900 mb-2">
                  Add Friend
                </h2>
                <p className="text-gray-600 font-semibold">
                  Enter your friend's code to connect
                </p>
              </div>

              <div className="mb-6">
                <label className="block text-gray-800 text-sm font-bold mb-3">
                  Friend Code
                </label>
                <input
                  type="text"
                  value={friendCodeInput}
                  onChange={(e) =>
                    setFriendCodeInput(e.target.value.toUpperCase())
                  }
                  placeholder="OCR-ABC123"
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-all font-mono text-lg"
                />
              </div>

              <button
                onClick={handleAddFriend}
                disabled={!friendCodeInput.trim()}
                className={`w-full py-4 rounded-2xl font-black shadow-xl transition-all duration-300 ${
                  friendCodeInput.trim()
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-2xl transform hover:scale-105'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Add Friend
              </button>
            </div>
          </div>
        )}

        <BottomNav active="leaderboard" />
      </div>
    );
  };

  return (
    <div className="max-w-md mx-auto bg-gray-900 min-h-screen relative overflow-hidden">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>

      {currentPage === 'login' && <LoginPage />}
      {currentPage === 'create' && <CreateAccountPage />}
      {currentPage === 'welcomeVideo' && <WelcomeVideoPage />}
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'tickets' && <TicketsPage />}
      {currentPage === 'waiver' && <WaiverPage />}
      {currentPage === 'clothing' && <ClothingPage />}
      {currentPage === 'quiz' && <QuizPage />}
      {currentPage === 'quizSuccess' && <QuizSuccessPage />}
      {currentPage === 'rewards' && <RewardsPage />}
      {currentPage === 'games' && <GamesPage />}
      {currentPage === 'profile' && <ProfilePage />}
      {currentPage === 'notifications' && <NotificationsPage />}
      {currentPage === 'privacy' && <PrivacySecurityPage />}
      {currentPage === 'help' && <HelpSupportPage />}
      {currentPage === 'leaderboard' && <LeaderboardPage />}

      {showGameCompletion && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full relative animate-fadeIn">
            <div className="text-center mb-6">
              <div className="text-8xl mb-4 animate-bounce">🎉</div>
              <h2 className="text-3xl font-black text-gray-900 mb-2">
                Activity Complete!
              </h2>
              <p className="text-gray-600 font-semibold">
                {gameStats.achievement}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-4 text-center border-2 border-orange-200">
                <p className="text-gray-600 text-sm font-semibold mb-1">
                  Time
                </p>
                <p className="text-2xl font-black text-orange-600">
                  {gameStats.timeCompleted}
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-4 text-center border-2 border-green-200">
                <p className="text-gray-600 text-sm font-semibold mb-1">
                  Points Earned
                </p>
                <p className="text-2xl font-black text-green-600">
                  +{gameStats.pointsEarned}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowGameCompletion(false)}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-2xl font-black hover:shadow-xl transition-all duration-300 mb-3"
            >
              Continue
            </button>

            <button
              onClick={() => {
                setShowGameCompletion(false);
                navigateTo('rewards');
              }}
              className="w-full bg-white border-2 border-orange-500 text-orange-600 py-4 rounded-2xl font-black hover:bg-orange-50 transition-all duration-300"
            >
              View Rewards
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PursuitOCRApp;