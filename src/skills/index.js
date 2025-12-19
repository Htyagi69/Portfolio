import { meta, shopify, starbucks, tesla } from "../assets/images";
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript,
    prisma
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: motion,
        name: "Motion",
        type: "Animation",
    },
    {
        imageUrl: mui,
        name: "Material-UI",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: redux,
        name: "Redux",
        type: "State Management",
    },
    {
        imageUrl: prisma,
        name: "Prisma",
        type: "ORM",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    }
];


export const experiences = [
    {
        title: "React.js Developer",
        company_name: "Oculus- Cloud Gallery System",
        icon: react,
        iconBg: "#accbe1",
        date: "Mar 2024 - Aug 2024",
        points: [
      "Developed responsive UI components in React.js following reusable, modular coding patterns.",
      "Implemented complex state management using React Hooks and Context API.",
      "Optimized application performance by reducing component re-renders and bundle size.",
      "Converted Figma designs into pixel-perfect, production-ready frontend screens.",
    ],
    },
    {
        title: "Backend Developer",
        company_name: "Notes App- MERN Productivity Platform",
        icon: nodejs,
        iconBg: "#b7e4c7",
        date: "Sept 2024 - Mar 2025",
        points: [
      "Created REST APIs using Node.js, Express, and MongoDB with authentication & role based access.",
      "Designed database schemas & optimized queries for performance and scalability.",
      "Integrated Cloudinary file uploads for documents, images, video, and audio handling.",
      "Implemented secure data validation, input sanitization & JWT based authorization.",
    ],
    },
    {
        title: "Full stack Developer",
        company_name: "Chat Application- Realtime Messaging",
        icon: mongodb,
        iconBg: "#a2d2ff",
        date: "Jan 2025 - Present",
        points: [
      "Built full-stack MERN applications including dashboards, gallery systems & notes platforms.",
      "Led end-to-end architecture decisions including routing, APIs, storage & deployment.",
      "Integrated third-party AI services and real-time WebSocket communication.",
      "Collaborated closely with UI/UX workflows to deliver intuitive user experiences.",
    ],
    },
      {
        title: "React Native Developer",
        company_name: "Mobile Expense Tracker App",
        icon: tesla,
        iconBg: "#fbc3bc",
        date: "Aug 2025 -Present",
        points: [
      "Developing cross-platform mobile applications using React Native and Expo.",
      "Implementing backend driven features such as chat, authentication, and media upload.",
      "Optimizing app performance, navigation flows, and offline storage handling.",
      "Testing, debugging and shipping builds for Android and iOS environments.",
    ],
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/YourGitHubUsername',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/YourLinkedInUsername',
    }
];
export const projects = [
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'Full Stack ChatApp Clone',
       description: "Built a real-time group chat application where multiple users can join rooms and exchange messages instantly using MERN and WebSockets.",
        link: 'https://github.com/adrianhajdin/threads',
    },
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'NotesApp',
        description: "Developed a notes application that allows users to create, edit, delete, and organize notes efficiently.",
        link: 'https://notes-app-three-xi-34.vercel.app/',
    },
    // {
    //     iconUrl: pricewise,
    //     theme: 'btn-back-red',
    //     name: 'Amazon Price Tracker',
    //     description: 'Developed a web application that tracks and notifies users of price changes for products on Amazon, helping users find the best deals.',
    //     link: 'https://github.com/adrianhajdin/pricewise',
    // },
    {
        iconUrl: car,
        theme: 'btn-back-blue',
        name: 'Oculus- Cloud Storage',
        description: "Built a cloud-based media gallery application allowing users to upload, preview, and manage images, videos, audio files, and documents using Cloudinary storage.",
        link: 'https://oculus-delta.vercel.app/',
    },
    // {
    //     iconUrl: car,
    //     theme: 'btn-back-blue',
    //     name: 'Car Finding App',
    //     description: 'Designed and built a mobile app for finding and comparing cars on the market, streamlining the car-buying process.',
    //     link: 'https://github.com/adrianhajdin/project_next13_car_showcase',
    // },
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'ViewHub- Youtube Clone',
        description: 'Built a complete clone of Instagram, allowing users to share photos and connect with friends in a familiar social media environment.',
        link: 'https://youtubesearch-l75z.onrender.com/',
    },
    // {
    //     iconUrl: snapgram,
    //     theme: 'btn-back-pink',
    //     name: 'Full Stack Instagram Clone',
    //     description: 'Built a complete clone of Instagram, allowing users to share photos and connect with friends in a familiar social media environment.',
    //     link: 'https://github.com/adrianhajdin/social_media_app',
    // },
    // {
    //     iconUrl: estate,
    //     theme: 'btn-back-black',
    //     name: 'Real-Estate Application',
    //     description: 'Developed a web application for real estate listings, facilitating property searches and connecting buyers with sellers.',
    //     link: 'https://github.com/adrianhajdin/projects_realestate',
    // },
    // {
    //     iconUrl: summiz,
    //     theme: 'btn-back-yellow',
    //     name: 'AI Summarizer Application',
    //     description: 'App that leverages AI to automatically generate concise & informative summaries from lengthy text content, or blogs.',
    //     link: 'https://github.com/adrianhajdin/project_ai_summarizer',
    // }
];