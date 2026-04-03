export const siteConfig = {
  title: 'My Blog',
  seoTitle: 'My Blog | Personal Site',
  description: 'A personal blog powered by Astro.',
  keywords: 'blog, personal, astro, tailwind',
  author: 'Your Name',
  email: 'hello@example.com',
  url: 'https://example.com',

  headerImg: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&q=80',

  sidebar: {
    aboutDescription: 'Write something about yourself.',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=YN',
  },

  social: {
    rss: true,
    weibo: '',
    github: 'your-github',
  },

  pagination: {
    pageSize: 10,
  },

  featuredTags: true,
  featuredTagMinCount: 0,

  friends: [
    { title: 'Astro', href: 'https://astro.build' },
    { title: 'Tailwind CSS', href: 'https://tailwindcss.com' },
  ],
} as const;
