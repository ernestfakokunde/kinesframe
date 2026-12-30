import video1029 from './assets/1029.mp4'
import video1102 from './assets/1102.mp4'
import video1221 from './assets/1221 (2).mp4'
import videoProject14 from './assets/Video Project 14.mp4'
import videoProject12 from './assets/Video Project 12.mp4'
import estateProImage from './assets/websites/Screenshot 2026-10-15 095212.png'
import recappEduImage from './assets/websites/Screenshot 2026-11-29 223236.png'

export const webProjects = [
  {
    title: 'EstatePro',
    category: 'Real estate website',
    url: 'https://estatepro-mu.vercel.app/',
    description: 'A Nigerian property platform for finding homes to buy or rent. Visitors can explore listings by location and property type, estimate mortgage costs, and get guidance from local advisors.',
    image: estateProImage,
    imageAlt: 'EstatePro home page showing its property search and Nigerian market listings',
  },
  {
    title: 'RecappEdu',
    category: 'Education platform',
    url: 'https://www.recapp-edu.pro/',
    description: 'An AI study platform for Nigerian students. It turns notes, PDFs, and past papers into flashcards, practice quizzes, and theory questions, with saved practice sets and progress tracking.',
    image: recappEduImage,
    imageAlt: 'RecappEdu home page introducing exam practice from notes and past papers',
  },
]

export const uploadedVideos = [
  { title: 'Grow', src: video1029 },
  { title: 'Chowdeck Concept', src: video1102 },
  { title: 'Elios Product Promo', src: video1221 },
  { title: 'Apple Brand Film Concept', src: videoProject14 },
  { title: 'Elios Card Film', src: videoProject12 },
]

export const offers = [
  { number: '01', title: 'Websites', detail: 'Landing pages, business sites, web apps and dashboards.' },
  { number: '02', title: 'Motion videos', detail: 'Launch videos, product explainers, feature promos, UI animation and kinetic type.' },
  { number: '03', title: 'Creative direction', detail: 'Story, script, storyboard and visuals shaped around your product.' },
  { number: '04', title: 'Website + motion bundle', detail: 'A website paired with matching motion content for your launch.' },
]

export const processSteps = [
  { number: '01', title: 'Idea', detail: 'We get clear on the product, the people, and the one thing they need to understand.' },
  { number: '02', title: 'Storyboard or wireframe', detail: 'We map the story or the screen before we commit to the details.' },
  { number: '03', title: 'Build', detail: 'We make, share progress, and shape the work together.' },
  { number: '04', title: 'Delivery', detail: 'You get the finished work and everything needed to put it to use.' },
]
