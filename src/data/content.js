import podium from '../assets/img/podium.jpg'
import elfSign from '../assets/img/elf-sign.jpg'
import elfEarly1 from '../assets/img/elf-early-1.jpg'
import elfEarly2 from '../assets/img/elf-early-2.jpg'
import classroomWide from '../assets/img/classroom-wide.jpg'
import classroomTalk from '../assets/img/classroom-talk.jpg'
import parentsMeet from '../assets/img/parents-meet.jpg'
import theni1 from '../assets/img/collector-theni-1.jpg'
import theni2 from '../assets/img/collector-theni-2.jpg'
import dindigul from '../assets/img/collector-dindigul.jpg'
import officeGroup from '../assets/img/collector-office-group.jpg'
import eventDindigul from '../assets/img/event-dindigul.jpg'
import bouquet from '../assets/img/bouquet.jpg'

/**
 * Add direct contact details here. Anything left empty is hidden on the page.
 * whatsapp: digits with country code, for example "919876543210"
 */
export const CONTACT = {
  email: '',
  phone: '',
  whatsapp: '',
}

export const FOUNDED_YEAR = 2012

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'elf', label: 'ELF' },
  { id: 'carwash', label: 'Car wash' },
  { id: 'trust', label: 'Trust' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

// Every photo, in lightbox order.
export const PHOTOS = [
  { id: 'podium', src: podium, w: 1280, h: 1280, alt: 'Vimal Kumar in a plum suit speaking at a school podium', caption: 'Addressing students at a school event.' },
  { id: 'elfSign', src: elfSign, w: 1086, h: 1448, alt: 'Four men standing beneath the Elf Global Solutions signboard', caption: 'Outside the ELF office with the early team.' },
  { id: 'elfEarly1', src: elfEarly1, w: 2048, h: 1536, alt: 'Vimal Kumar talking to three colleagues in an orange-cabinet office', caption: 'Briefing the early ELF team in the office.' },
  { id: 'elfEarly2', src: elfEarly2, w: 2048, h: 1536, alt: 'Four colleagues working around a round table with a laptop and paperwork', caption: 'Working through project papers around the office table.' },
  { id: 'classroomWide', src: classroomWide, w: 1240, h: 712, alt: 'Vimal Kumar addressing rows of school students in a yellow classroom', caption: 'Speaking to students in a government school classroom.' },
  { id: 'parentsMeet', src: parentsMeet, w: 984, h: 1600, alt: 'Vimal Kumar with a microphone addressing parents seated in an open school hall', caption: 'Addressing parents at a school gathering.' },
  { id: 'classroomTalk', src: classroomTalk, w: 1239, h: 698, alt: 'Vimal Kumar holding a chart while students and teachers listen in a classroom', caption: 'Walking Plus Two students through their options.' },
  { id: 'theni1', src: theni1, w: 1600, h: 1200, alt: 'Vimal Kumar handing a book to the District Collector, Theni, with two colleagues', caption: "Presenting a higher-education guidance book at the District Collector's office, Theni." },
  { id: 'theni2', src: theni2, w: 1086, h: 1448, alt: 'Vimal Kumar and a District Collector holding a book marked Global Solutions and Educational Trust', caption: "Presenting the Trust's publication at the District Collector's office, Theni." },
  { id: 'dindigul', src: dindigul, w: 1600, h: 1262, alt: 'Vimal Kumar and five colleagues with the District Collector, Dindigul, handing over a document', caption: "Handing over a document with the team at the District Collector's office, Dindigul." },
  { id: 'officeGroup', src: officeGroup, w: 1280, h: 960, alt: "Vimal Kumar in a navy three-piece suit with two colleagues and an official in a collector's office", caption: "With colleagues and an official at a District Collector's office." },
  { id: 'eventDindigul', src: eventDindigul, w: 1280, h: 853, alt: 'Vimal Kumar listening to a woman official on stage beneath a Dindigul district school education banner', caption: 'In conversation with an official at the school education programme, Dindigul district.' },
  { id: 'bouquet', src: bouquet, w: 1280, h: 853, alt: 'Vimal Kumar receiving a bouquet on stage from an official, with a colleague standing beside them', caption: 'Welcomed on stage with a bouquet at a district school education programme.' },
]

export const TICKER = [
  'Java and Python',
  'IT projects',
  'Mechanical design',
  'ECE projects',
  'Home car wash',
  'Career guidance after Plus Two',
  'MoU-backed outsourcing',
  'Since 2012',
]

export const VENTURES = [
  { id: 'elf', title: 'Elf Global Solutions', role: 'Proprietor', text: 'Outsourced IT, mechanical design and ECE projects for companies.', cta: 'Read about ELF' },
  { id: 'carwash', title: 'Global Car Wash', role: 'Founder and operator', text: 'A home-to-home car wash that arrives with every machine it needs.', cta: 'See how it works' },
  { id: 'trust', title: 'Global Solutions and Educational Trust', role: 'Chairman', text: 'Career guidance for students who have finished Plus Two.', cta: "See the trust's work" },
]

export const SERVICES = [
  { title: 'IT projects', text: 'Software and web projects built mainly in Java and Python, taken from first requirement to a working delivery.' },
  { title: 'Mechanical design', text: 'Drawings and models produced in mechanical design software, for companies that need design capacity without hiring for it.' },
  { title: 'ECE projects', text: 'Electronics and communication project work, outsourced to us by partner companies.' },
]

export const STEPS = [
  { title: 'Brief', text: 'You describe the problem and the deadline.' },
  { title: 'Scope', text: 'We agree what gets built, what gets delivered and by when.' },
  { title: 'Build', text: 'The ELF team does the work.' },
  { title: 'Review', text: 'You check progress and the result.' },
  { title: 'Handover', text: 'Files, code and documents come to you.' },
]

export const WASH_STEPS = [
  { title: 'We come to you', text: 'The team drives to your home with all the machines on board.' },
  { title: "Washed where it's parked", text: 'Your car is cleaned at your house, so you never drive to a wash bay.' },
  { title: 'We pack up and leave', text: 'The team loads the machines and goes. Your day carries on.' },
]

export const GUIDANCE = [
  { title: 'Choosing a course and a career', text: 'Options after Class 12, explained in plain terms.' },
  { title: 'Colleges and higher education', text: 'What is on offer and how to go about it.' },
  { title: 'Sessions for parents', text: 'So the whole family decides with the same information.' },
  { title: 'School visits and district programmes', text: 'Talks held in classrooms and halls, and jointly with school education departments.' },
]

export const ACHIEVEMENTS = [
  { key: 'rifle', title: 'Rifle shooting', level: 'National level', rank: '2nd', label: 'Second place', first: false },
  { key: 'speech', title: 'Speech', level: 'State level', rank: '1st', label: 'First place', first: true },
  { key: 'chess', title: 'Chess', level: 'State level', rank: '2nd', label: 'Second place', first: false },
]

export const TOPICS = [
  'Outsourcing a project to Elf Global Solutions',
  'Booking Global Car Wash',
  'Career guidance from the Trust',
  'Partnering with the Trust or inviting me to speak',
  'Something else',
]
