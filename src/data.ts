import budgex from './assets/budgex.webp'
import yukngaji from './assets/yukngaji.webp'
import skem from './assets/skem.webp'
import courtcall from './assets/courtcall.webp'
import datakita from './assets/datakita.webp'
import msme from './assets/msme.webp'

export const personal = {
  name: 'Bagus Mukti Purnomo',
  role: 'Software Engineer',
  location: 'Surabaya, East Java',
  email: 'bagusmuktipurnomo@gmail.com',
  github: 'https://github.com/bagusmukti',
  linkedin: 'https://www.linkedin.com/in/bagusmuktipurnomo',
  photo: '/profil.jpeg',
  bio: "I build web and mobile applications in Surabaya, Indonesia. As a Product Owner, I’ve also led development teams, turning user needs into priorities and features we could ship together.",
}

export const skills = [
  { cat: 'Frontend', tags: ['JavaScript', 'React.js', 'TypeScript', 'Next.js'], level: 'Advanced' },
  { cat: 'Backend',  tags: ['PHP', 'C#', 'Laravel', 'ASP.NET'],                  level: 'Advanced' },
  { cat: 'Mobile',   tags: ['Flutter', 'Dart', 'BLoC', 'Provider'],               level: 'Intermediate' },
  { cat: 'Database', tags: ['MySQL', 'PostgreSQL', 'Redis', 'Supabase'],           level: 'Proficient' },
  { cat: 'Workflow', tags: ['Git', 'Figma', 'Agile'],                           level: 'Everyday' },
]

export const projects = [
  {
    id: 'yukngaji',
    title: 'YukNgaji',
    url: 'https://yukngaji.biz.id',
    summary: 'Yuk Ngaji is a mobile app that helps adults learn to read the Quran through private 1-on-1 live sessions with ustadz/ustadzah, with structured Iqro and Tajwid progress tracking.',
    contribution: {
      role: 'Lead Developer Frontend',
      current: true,
      description: 'I lead development of a mobile app for adults learning to read the Quran. It combines private live lessons with Iqro and Tajwid progress tracking.',
    },
    star: {
      situation: 'Many Indonesian adults want to learn to read the Quran but feel too embarrassed to join TPQ classes full of children, and private tutors are hard to find and inflexible.',
      task: 'As part of a PMW student startup team, I needed to turn the idea of Yuk Ngaji, a mobile app for private 1-on-1 Quran learning, into a validated, buildable MVP plan within a limited budget.',
      action: 'I wrote the product requirements, designed an elderly-friendly UI, surveyed 17 prospective users to refine the target persona and pricing model, and planned the infrastructure budget.',
      result: 'The survey showed 76% of respondents were aged 45 to 60 and 71% preferred paying per session, and the project received Rp7,500,000 in initial funding.',
    },
    stack: ['Flutter', 'React TypeScript', 'Golang'],
    images: [yukngaji],
  },
  {
    num: '01',
    title: 'BudgEx',
    contribution: {
      role: 'Product Owner & Mobile Developer',
      description: 'I prioritized features for finance teams and built the Flutter app for tracking departmental budgets and spending.',
    },
    stack: ['Flutter', 'React TypeScript', 'ASP.NET'],
    star: {
      situation: 'Finance teams needed one place to compare what departments planned to spend with what they actually spent.',
      task: 'As Product Owner and Mobile Developer, I set product priorities and developed the Flutter app.',
      action: 'I connected the mobile app to the same ASP.NET API as the React dashboard. Role-based access and department-level permissions keep each team’s data separate.',
      result: 'Finance teams can now track spending against budgets and investigate differences across departments.',
    },
    year: '2026',
    id: 'budgex',
    summary: 'Budget planning and spending across departments, on mobile and web.',
    url: 'https://play.google.com/store/apps/details?id=com.budgex.budgex',
    website: 'https://budgex.labs.it.pens.ac.id/',
    images: [budgex],
  },
  {
    num: '02',
    title: 'SKEM AI Co-Pilot',
    contribution: {
      role: 'Team Lead & Product Engineer',
      description: 'I led a team of three at the PENS Hackathon. I assigned tasks, reviewed pull requests and built the advisor review screens in about 20 hours.',
    },
    stack: ['Next.js', 'Supabase'],
    star: {
      situation: 'At the 2026 PENS Hackathon, our team had about 20 hours to address a repetitive task. Academic advisors manually check certificates for extracurricular credit and often encounter the same mistakes.',
      task: 'I led a team of three and built the review screens for academic advisors.',
      action: 'I split the work into GitHub issues and reviewed pull requests as we integrated the frontend and backend. Advisors could see the AI pre-check, review the certificate and approve or reject it.',
      result: 'We demonstrated a working prototype live, from certificate upload to advisor approval.',
    },
    year: '2026',
    id: 'skem-ai-copilot',
    summary: 'AI-assisted certificate review for academic advisors.',
    url: 'https://skem-copilot.vercel.app/',
    images: [skem],
  },
  {
    num: '03',
    title: 'Court Call',
    contribution: {
      role: 'Full-Stack Developer',
      description: 'I built the PENS badminton club’s booking system, linked reservations to QRIS payments and added a live court queue for match days.',
    },
    stack: ['React.js', 'Next.js', 'Supabase'],
    star: {
      situation: 'The PENS badminton club managed sessions through Google Forms. Bookings overlapped, payments were disputed and attendance and match results went unrecorded.',
      task: 'As a full-stack developer, I built the booking, QRIS payment and live session tools.',
      action: 'I linked payment verification to bookings, used Supabase Row Level Security to control access and built live queue and court views with Next.js.',
      result: 'The club can now manage a session from registration to the final score, with match history, leaderboards and reports in the same app.',
    },
    year: '2026',
    id: 'court-call',
    summary: 'Bookings, payments and live scores for a campus badminton club.',
    url: 'https://github.com/bagusmukti/court-call',
    images: [courtcall],
  },
  {
    num: '04',
    title: 'DataKita',
    stack: ['React', 'TypeScript', 'Tailwind'],
    star: {
      situation: 'Weather, economic and health data were scattered across BMKG, World Bank and disease.sh APIs.',
      task: 'I brought all three sources into a single public dashboard.',
      action: 'I used React and TypeScript to integrate the APIs, Recharts for interactive charts and Tailwind CSS for responsive layouts.',
      result: 'Visitors can explore three datasets in one place. Peers who tried the dashboard highlighted its clarity and ease of use.',
    },
    year: '2026',
    id: 'datakita',
    summary: 'Weather, health and economic data in one interactive dashboard.',
    url: 'https://datakita-one.vercel.app/',
    images: [datakita],
  },
  {
    num: '05',
    title: 'Local MSMEs',
    stack: ['React', 'Tailwind CSS', 'Supabase'],
    star: {
      situation: 'Local businesses without a website were difficult for nearby customers to find or contact.',
      task: 'I built a directory that lets people search by location and business category.',
      action: 'I used React and Tailwind CSS to build the map and search interface, with Supabase for authentication and business listings.',
      result: 'Customers can find nearby businesses on a map, filter listings by category and look up contact information.',
    },
    year: '2025',
    id: 'local-msmes',
    summary: 'A searchable map of small businesses in the neighborhood.',
    url: 'https://umkmberotakagile.netlify.app/',
    images: [msme],
  },
]
export type Entry = {
  period: string
  organization: string
  role?: string
  description?: string
}

export const experience = [{
  organization: 'PT Zahir Internasional',
  role: 'Software Engineer Intern',
  period: 'Dec 2026 – May 2027',
  duration: '5 months',
}]
export const workRoles = [{
  organization: 'KerjaFast',
  period: 'Dec 2026 – Current',
  role: 'Social Media Specialist',
  description: 'I turn software features into practical tips and short product demos for social media. I use audience feedback and engagement data to plan what to share next.',
}]
export const education: Entry[] = [{
  period: '2024 – Current',
  organization: 'Electronic Engineering Polytechnic Institute of Surabaya',
  role: 'Degree in Informatics Engineering',
  description: '6th semester · GPA 3.77',
}]
export const achievements: Entry[] = [{
  period: '2026',
  organization: 'STACK GDGoC ITB Hackathon',
  role: 'Semifinalist',
  description: 'JembatanKata',
}, {
  period: '2026',
  organization: 'PENS Hackathon',
  role: 'Finalist',
  description: 'SKEM AI CO-Pilot',
}]
export const community: Entry[] = [{
  period: 'February 2026 – December 2026',
  organization: 'EEPIS Badminton Team',
  role: 'Vice Leader',
  description: 'Assisting the Team Leader in strategic planning, decision making, and overall management of the organization.',
}, {
  period: 'March 2025 – December 2025',
  organization: 'EEPIS Badminton Team',
  role: 'Young Staff of Human Resource Development',
  description: 'Organized 7+ badminton events, coordinated with 10+ external participants, represented the organization in university forums, and developed a full-stack booking platform to streamline club operations.',
}]
export const resumeUrl: string = ''
export const featuredIds = ['yukngaji', 'budgex', 'court-call']
