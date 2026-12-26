import cipher from "../assets/images/projrcts/cipher.webp";
import monaBiology from "../assets/images/projrcts/mona_biology.webp";
import elshennawy from "../assets/images/projrcts/elshennawy.webp";
import mkanak from "../assets/images/projrcts/mkanak.png";
import alnoorfood from "../assets/images/projrcts/alnoorfood.png";
import snakeGame from "../assets/images/projrcts/snakesAr.png";
import autoClick from "../assets/images/projrcts/app_logo.png";
import ecommerce from "../assets/images/projrcts/ecommerce.png";
import postsApp from "../assets/images/projrcts/postsapp.webp";
import charity from "../assets/images/projrcts/charity.png";
import aura from "../assets/images/projrcts/aura_logo2.png";
import appPasti from "../assets/images/projrcts/apppasti.jpeg";
import music from "../assets/images/projrcts/music.png";

/*
  To add a project, copy one of the objects below:
  - date:     "YYYY-MM", used for sorting
  - year:     the text shown on the card
  - status:   "live" (published on a store), "development", or leave it out
  - image:    imported above; or use icon: "laravel" | "php" instead
  - imageBg:  colour behind the logo
  - links:    any of googlePlay, appStore, github, video
  - featured: true shows it in the top carousel, in the order of this list
*/
export const projects = [
  {
    id: "cipher",
    title: "Cipher - Party Games",
    categories: ["Flutter", "Game", "Firebase"],
    tech: ["Cubit", "Clean Architecture", "Hive", "Firestore"],
    description:
      "Offline party games for groups sharing one device, in Arabic and English: spy deduction, tilt-controlled charades and code-breaking.",
    date: "2026-08",
    year: "2026",
    status: "live",
    image: cipher,
    imageBg: "#000000",
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.cipher.sifr",
    },
    featured: true,
  },
  {
    id: "mkanak",
    title: "Mkanak - Real Estate Rental",
    categories: ["Flutter", "Full-Stack", "Firebase"],
    tech: ["Riverpod", "PHP", "MySQL", "Paymob"],
    description:
      "Vacation rental app for Ras El Bar with renter, owner and admin roles, Paymob payments, bookings, in-app chat and push notifications.",
    date: "2025-06",
    year: "2025",
    status: "live",
    image: mkanak,
    imageBg: "#004D40",
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=com.youssef.mkanak",
    },
    featured: true,
  },
  {
    id: "alnoor-food",
    title: "Alnoor Food - Delivery",
    categories: ["Flutter"],
    tech: ["Laravel API", "SQLite", "Store release"],
    description:
      "Food delivery app. I improved an existing Flutter codebase, optimized its Laravel API integration and handled both store releases.",
    date: "2026-02",
    year: "2025 - 2026",
    status: "live",
    image: alnoorfood,
    imageBg: "#FFFFFF",
    links: {
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.aliweb.zeroonez.alnoorfood",
      appStore: "https://apps.apple.com/us/app/alnoor-food/id6748704620",
    },
    featured: true,
  },
  {
    id: "app-pasti",
    title: "App Pasti - School Meals",
    categories: ["Flutter"],
    tech: ["Provider", "REST APIs", "QR codes"],
    description:
      "Meal-ordering app connecting schools, students and kitchens, with QR code scanning and order tracking.",
    date: "2026-05",
    year: "2026",
    status: "live",
    image: appPasti,
    imageBg: "#FFFFFF",
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=apppasti.com",
    },
    featured: true,
  },
  {
    id: "mona-biology",
    title: "Mona Biology - E-Learning",
    categories: ["Flutter", "Firebase"],
    tech: ["Cubit", "Clean Architecture", "Dio", "GoRouter"],
    description:
      "Student app with video lessons and in-video questions, exams, a PDF reader, 3D models, QR attendance and a leaderboard.",
    date: "2026-12",
    year: "2026",
    status: "development",
    image: monaBiology,
    imageBg: "#0F515E",
    links: {},
    featured: true,
  },
  {
    id: "aura",
    title: "Aura - AI Stock Market",
    categories: ["Flutter", "AI"],
    tech: ["BLoC", "AI predictions", "Localization"],
    description:
      "Graduation project, graded Excellent: AI stock recommendations, sentiment analysis, stock comparison and real-time alerts.",
    date: "2026-06",
    year: "2026",
    image: aura,
    imageBg: "#0B1220",
    links: { github: "https://github.com/YoussefGhonem1/aura_app" },
    featured: true,
  },
  {
    id: "elshennawy",
    title: "El Shennawy Furniture",
    categories: ["Flutter", "E-Commerce", "Firebase"],
    tech: ["Cubit", "Clean Architecture", "Dio", "Remote Config"],
    description:
      "Furniture store app with catalog, favorites, cart and checkout, plus product and user management screens.",
    date: "2026-07",
    year: "2026",
    image: elshennawy,
    imageBg: "#FFFFFF",
    links: { github: "https://github.com/YoussefGhonem1/elshenawy_app" },
    featured: true,
  },
  {
    id: "auto-click",
    title: "Auto Click Tool",
    categories: ["Flutter", "Firebase", "Tool"],
    tech: ["Accessibility Services", "Firestore"],
    description:
      "Android automation tool built with Flutter, Firebase and Android Accessibility Services.",
    date: "2025-09",
    year: "2025",
    image: autoClick,
    imageBg: "#000000",
    links: {
      github: "https://github.com/YoussefGhonem1/auto_click",
      video: "https://youtu.be/l_KvkomNl4g",
    },
  },
  {
    id: "snake-game",
    title: "Snake Game",
    categories: ["Flutter", "Game"],
    tech: ["AdMob", "Unity Ads"],
    description:
      "Arcade game with multiple modes, levels, an in-game store and AdMob/Unity ads.",
    date: "2025-09",
    year: "2025",
    image: snakeGame,
    imageBg: "#111827",
    links: { github: "https://github.com/YoussefGhonem1/snake_game" },
  },
  {
    id: "charity",
    title: "Charity - Donation & Zakat",
    categories: ["Flutter", "Firebase"],
    tech: ["BLoC", "Firestore", "Storage"],
    description:
      "Donation app with a real-time Zakat calculator, using Firebase Authentication, Firestore and Storage.",
    date: "2025-08",
    year: "2025",
    image: charity,
    imageBg: "#FF7074",
    links: { github: "https://github.com/YoussefGhonem1/charity_app/tree/develop" },
  },
  {
    id: "posts-app",
    title: "Posts App (Clean Architecture)",
    categories: ["Flutter"],
    tech: ["BLoC", "Clean Architecture", "DI"],
    description:
      "Post management app built as a clean reference for Clean Architecture, BLoC and dependency injection.",
    date: "2025-08",
    year: "2025",
    image: postsApp,
    imageFit: "cover",
    links: { github: "https://github.com/YoussefGhonem1/posts_app_clean_architecture" },
  },
  {
    id: "ecommerce-link",
    title: "Clot - E-Commerce App",
    categories: ["Flutter", "E-Commerce", "Firebase"],
    tech: ["Riverpod", "Clean Architecture", "Firestore"],
    description:
      "Cross-platform shopping app built in an Agile team during my Link Development internship.",
    date: "2025-07",
    year: "2025",
    image: ecommerce,
    imageBg: "#8E76F4",
    links: { github: "https://github.com/YoussefGhonem1/ecommerce_linkdevelpment" },
  },
  {
    id: "ecommerce-website",
    title: "E-Commerce Website",
    categories: ["Web", "Full-Stack", "E-Commerce"],
    tech: ["Laravel", "PHP", "MySQL"],
    description: "Full-stack online store built with the Laravel framework.",
    date: "2025-04",
    year: "2025",
    icon: "laravel",
    links: { github: "https://github.com/YoussefGhonem1/Ecommerce_website" },
  },
  {
    id: "rent-backend",
    title: "Mkanak Backend API",
    categories: ["Web", "Full-Stack"],
    tech: ["PHP", "MySQL", "Paymob"],
    description:
      "PHP and MySQL API behind the Mkanak app: listings, bookings, chat, notifications and payments.",
    date: "2025-04",
    year: "2025",
    icon: "php",
    links: { github: "https://github.com/YoussefGhonem1/Rent_backend" },
  },
  {
    id: "music",
    title: "Flutter Music App",
    categories: ["Flutter"],
    tech: ["Audio playback", "UI"],
    description: "Music player with playlists, a seek bar and a clean, colorful UI.",
    date: "2025-04",
    year: "2025",
    image: music,
    imageBg: "#000000",
    links: { github: "https://github.com/YoussefGhonem1/Music" },
  },
];
