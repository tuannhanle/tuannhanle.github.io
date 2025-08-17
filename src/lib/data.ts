import homepageData from '@/data/homepage.json'
import footerData from '@/data/footer.json'
import headerData from '@/data/header.json'
import portfolioData from '@/data/portfolio.json'
import blogData from '@/data/blog.json'
import clinicalPharmacyData from '@/data/clinical-pharmacy.json'
import contentWritingData from '@/data/content-writing.json'

// Type definitions for better TypeScript support
export interface HomepageData {
  hero: {
    badge: string
    title: string
    subtitle: string
    description: string
    cta: {
      primary: string
      secondary: string
    }
    stats: Array<{
      number: string
      label: string
    }>
  }
  services: {
    badge: string
    title: string
    subtitle: string
    description: string
    items: Array<{
      name: string
      icon: string
      color: string
      projects: string
      description: string
    }>
  }
  experts: {
    badge: string
    title: string
    subtitle: string
    description: string
    doctors: Array<{
      name: string
      specialty: string
      experience: string
      avatar: string
      rating: number
      reviews: number
      education: string
    }>
  }
  appointment: {
    badge: string
    title: string
    subtitle: string
    description: string
    contact: Array<{
      type: string
      value: string
      icon: string
    }>
    form: {
      title: string
      description: string
      fields: Array<{
        name: string
        label: string
        placeholder: string
        type: string
      }>
      departments: string[]
    }
  }
  awards: {
    badge: string
    title: string
    description: string
    items: Array<{
      title: string
      icon: string
      description: string
      year: string
    }>
  }
  reviews: {
    title: string
    items: Array<{
      name: string
      avatar: string
      rating: number
      review: string
    }>
  }
  blog: {
    title: string
    description: string
    items: Array<{
      title: string
      image: string
      excerpt: string
      date: string
    }>
  }
  finalCta: {
    badge: string
    title: string
    subtitle: string
    description: string
    cta: {
      primary: string
      secondary: string
    }
    stats: Array<{
      number: string
      label: string
    }>
  }
}

export interface FooterData {
  company: {
    name: string
    tagline: string
    description: string
    social: Array<{
      name: string
      href: string
      icon: string
    }>
  }
  quickLinks: {
    title: string
    links: Array<{
      href: string
      label: string
    }>
  }
  contact: {
    title: string
    items: Array<{
      type: string
      value: string
      icon: string
    }>
  }
  newsletter: {
    title: string
    description: string
    placeholder: string
    button: string
  }
  bottom: {
    copyright: string
    madeWith: string
    links: Array<{
      href: string
      label: string
    }>
  }
}

export interface HeaderData {
  logo: {
    name: string
    badge: string
  }
  navigation: {
    main: Array<{
      href: string
      label: string
      submenu?: Array<{
        href: string
        label: string
        description: string
      }>
    }>
  }
  actions: {
    primary: {
      href: string
      label: string
    }
    secondary: {
      href: string
      label: string
    }
  }
}

export interface PortfolioData {
  hero: {
    badge: string
    title: string
    subtitle: string
    description: string
    stats: Array<{
      number: string
      label: string
    }>
  }
  categories: Array<{
    value: string
    label: string
  }>
  projects: Array<{
    id: number
    title: string
    slug: string
    description: string
    image: string
    location: string
    year: string
    category: string
    technologies: string[]
    results: string[]
  }>
  testimonials: {
    badge: string
    title: string
    description: string
    items: Array<{
      name: string
      position: string
      company: string
      avatar: string
      rating: number
      content: string
    }>
  }
  cta: {
    title: string
    description: string
    buttons: Array<{
      label: string
      href: string
      icon: string
    }>
  }
}

export interface BlogData {
  hero: {
    badge: string
    title: string
    subtitle: string
    description: string
    searchPlaceholder: string
  }
  categories: Array<{
    value: string
    label: string
    icon: string
  }>
  posts: Array<{
    id: number
    title: string
    slug: string
    excerpt: string
    content: string
    image: string
    category: string
    tags: string[]
    author: string
    date: string
    readTime: string
    featured: boolean
    views: number
    likes: number
  }>
  popularTags: string[]
  sidebar: {
    featuredPosts: {
      title: string
      posts: Array<{
        title: string
        slug: string
        date: string
        views: number
      }>
    }
    categories: {
      title: string
      items: Array<{
        name: string
        count: number
        value: string
      }>
    }
    newsletter: {
      title: string
      description: string
      placeholder: string
      button: string
    }
  }
}

export interface ClinicalPharmacyData {
  hero: {
    badge: string
    title: string
    subtitle: string
    description: string
    cta: {
      primary: string
      secondary: string
    }
  }
  services: {
    title: string
    description: string
    items: Array<{
      title: string
      description: string
      icon: string
      features: string[]
    }>
  }
  process: {
    title: string
    description: string
    steps: Array<{
      step: string
      title: string
      description: string
    }>
  }
  testimonials: {
    title: string
    description: string
    items: Array<{
      name: string
      position: string
      company: string
      content: string
      rating: number
    }>
  }
  pricing: {
    title: string
    description: string
    plans: Array<{
      name: string
      price: string
      period: string
      description: string
      features: string[]
      popular: boolean
    }>
  }
  faq: {
    title: string
    items: Array<{
      question: string
      answer: string
    }>
  }
  cta: {
    title: string
    description: string
    buttons: Array<{
      label: string
      href: string
      primary: boolean
    }>
  }
}

export interface ContentWritingData {
  hero: {
    badge: string
    title: string
    subtitle: string
    description: string
    cta: {
      primary: string
      secondary: string
    }
  }
  services: {
    title: string
    description: string
    items: Array<{
      title: string
      description: string
      icon: string
      features: string[]
    }>
  }
  contentTypes: {
    title: string
    description: string
    items: Array<{
      title: string
      description: string
      examples: string[]
    }>
  }
  process: {
    title: string
    description: string
    steps: Array<{
      step: string
      title: string
      description: string
    }>
  }
  testimonials: {
    title: string
    description: string
    items: Array<{
      name: string
      position: string
      company: string
      content: string
      rating: number
    }>
  }
  pricing: {
    title: string
    description: string
    plans: Array<{
      name: string
      price: string
      period: string
      description: string
      features: string[]
      popular: boolean
    }>
  }
  faq: {
    title: string
    items: Array<{
      question: string
      answer: string
    }>
  }
  cta: {
    title: string
    description: string
    buttons: Array<{
      label: string
      href: string
      primary: boolean
    }>
  }
}

// Data loading functions
export function getHomepageData(): HomepageData {
  return homepageData as HomepageData
}

export function getFooterData(): FooterData {
  return footerData as FooterData
}

export function getHeaderData(): HeaderData {
  return headerData as HeaderData
}

export function getPortfolioData(): PortfolioData {
  return portfolioData as PortfolioData
}

export function getBlogData(): BlogData {
  return blogData as BlogData
}

export function getClinicalPharmacyData(): ClinicalPharmacyData {
  return clinicalPharmacyData as ClinicalPharmacyData
}

export function getContentWritingData(): ContentWritingData {
  return contentWritingData as ContentWritingData
}

// Helper function to get specific blog post
export function getBlogPost(slug: string) {
  const data = getBlogData()
  return data.posts.find(post => post.slug === slug)
}

// Helper function to get filtered portfolio projects
export function getPortfolioProjects(category: string = 'all') {
  const data = getPortfolioData()
  if (category === 'all') {
    return data.projects
  }
  return data.projects.filter(project => project.category === category)
}

// Helper function to get filtered blog posts
export function getBlogPosts(category: string = 'all', searchQuery: string = '') {
  const data = getBlogData()
  let posts = data.posts

  // Filter by category
  if (category !== 'all') {
    posts = posts.filter(post => post.category === category)
  }

  // Filter by search query
  if (searchQuery) {
    const query = searchQuery.toLowerCase()
    posts = posts.filter(post => 
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.tags.some(tag => tag.toLowerCase().includes(query))
    )
  }

  return posts
}
