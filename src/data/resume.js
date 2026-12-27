const resume = {
  name: 'Tushar Sharma',
  title: 'Software Engineer | Python Backend Development',
  contact: {
    email: 'tusharai741@gmail.com',
    phone: '+91-6393405919',
    github: 'https://github.com/Tushar-741',
    linkedin: 'https://www.linkedin.com/in/tushar-sharma-ghfy'
  },
  summary:
    'B.Tech student graduating in 2027 with experience building REST APIs in Python and Django. Built WatchMate, a movie review API with token authentication and role-based permissions. Solved 170+ coding problems on LeetCode and GeeksforGeeks. Completed a frontend development internship at Sai Parenterals in 2026, building reusable React components and collaborating through Git and GitHub.',
  education: {
    college: {
      name: 'Galgotias College of Engineering & Technology',
      degree: 'B.Tech in Artificial Intelligence & Machine Learning',
      years: '2023 – 2027',
      cgpa: '6.8'
    },
    school: {
      name: 'Kendriya Vidyalaya, Mau',
      details: 'Class XII – CBSE | 2023 | 84.4%'
    }
  },
  skills: ['Python', 'SQL', 'JavaScript', 'Django', 'Django REST Framework', 'Django ORM', 'REST APIs', 'SQLite', 'Git', 'GitHub', 'Postman', 'VS Code', 'Data Structures & Algorithms', 'Object-Oriented Programming', 'Database Management'],
  experience: [
    {
      company: 'Sai Parenterals',
      role: 'Frontend Developer Intern',
      years: '2026',
      responsibilities: [
        'Built reusable React components with shadcn/ui and Tailwind CSS for a web application developed with Vite.',
        'Used Git and GitHub to coordinate frontend changes with teammates.'
      ],
      stack: 'React, shadcn/ui, Tailwind CSS, Vite, Git, GitHub'
    }
  ],
  achievements: [
    'Solved 120+ problems on LeetCode and 50+ on GeeksforGeeks (170+ total), covering arrays, linked lists, trees and dynamic programming.',
    'Earned 3 stars in Python and 2 stars in Problem Solving on HackerRank.'
  ],
  projects: [
    {
      title: 'WatchMate',
      description:
        'Built REST endpoints for watchlists, streaming platforms and reviews using Django REST Framework. Used serializers to validate requests and return JSON responses, and modeled relationships between users, reviews, watchlists and streaming platforms with Django ORM and SQLite. Implemented token authentication, admin-only watchlist changes and user-specific review editing and deletion. Added search, filtering, sorting and pagination.',
      stack: 'Python, Django REST Framework, SQLite',
      url: 'https://github.com/Tushar-741/watchmate'
    }
  ],
  codingProfiles: {
    leetCode: 'https://leetcode.com/u/Tushar741/',
    geeksForGeeks: 'https://www.geeksforgeeks.org/profile/tusharsb9y',
    hackerRank: 'https://www.hackerrank.com/profile/tusharai741'
  }
}

export default resume

