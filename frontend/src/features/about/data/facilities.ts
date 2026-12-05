import { contact, links } from "@/config/site"
import type { FacilitiesPage } from "@/features/about/types"

// Static content until the Laravel endpoint exists; it should return this same FacilitiesPage shape.
// Values in [brackets] are placeholders the department still has to supply.
export const facilitiesPage: FacilitiesPage = {
  intro: {
    eyebrow: "Campus and resources",
    title: "Facilities",
    summary: "Where you will learn, study and spend your day at the SUB permanent campus in Kanchan, South Purbachal.",
    actions: [
      { label: "See our labs", href: "#labs" },
      { label: "Get directions", href: contact.mapsUrl },
    ],
    image: { src: "/images/campus.jpg", alt: "The SUB campus building at Kanchan", position: "center 40%" },
    facts: [
      { label: "CSE computer labs", value: "[Count]" },
      { label: "Computer per student", value: "1 : 1" },
      { label: "Library books", value: "13,000+" },
      { label: "Bus routes", value: "13" },
      { label: "Campus Wi-Fi", value: "Free" },
    ],
  },
  apply: { label: "Apply now", href: links.admission },
  labs: {
    eyebrow: "Computer labs",
    title: "One computer for every student",
    paragraphs: ["CSE classes run in well-equipped computer labs, set up for teaching and research in:"],
    labs: [
      "Machine learning lab",
      "Data analytics lab",
      "Big data processing lab",
      "Intelligent computing lab",
      "Natural language processing lab",
      "Cloud computing lab",
      "Multimedia lab",
    ],
    media: { image: { src: "/images/lab.jpg", alt: "Faculty and students in a CSE computer lab" } },
    photos: [
      { placeholder: "CSE lab during a class, students at computers" },
      { placeholder: "Empty CSE lab showing the computers and setup" },
    ],
  },
  classrooms: {
    eyebrow: "Classrooms",
    title: "Multimedia classrooms and seminar rooms",
    paragraphs: [
      "Lectures take place in multimedia classrooms with projectors, and seminar rooms host talks, workshops and thesis presentations.",
    ],
    features: ["Projectors", "Seminar rooms", "Free Wi-Fi", "CCTV monitored"],
    media: { placeholder: "Multimedia classroom with a projector during a lecture" },
  },
  library: {
    eyebrow: "Library",
    title: "SUB Library",
    paragraphs: [
      "Serving students, faculty and staff since 2002, the library supports teaching, learning and research with print and digital resources.",
    ],
    stats: [
      { value: "13,000", label: "Books" },
      { value: "900", label: "Journals" },
      { value: "1,200", label: "Theses" },
      { value: "3,500", label: "E-books" },
    ],
    hours: [
      { days: "Saturday to Wednesday", time: "8:00 AM to 5:00 PM" },
      { days: "Friday", time: "9:00 AM to 5:00 PM" },
    ],
    link: { label: "Library rules and services", href: "https://sub.ac.bd/page/library" },
    media: { placeholder: "Library reading room with bookshelves" },
  },
  transport: {
    eyebrow: "Transport",
    title: "University buses on 13 routes",
    paragraphs: [
      "SUB buses pick students up near home and bring them to campus, across Dhaka, Narayanganj, Gazipur and Narsingdi.",
    ],
    routes: [
      "Keraniganj",
      "Shyamoli",
      "Savar",
      "Boardbazar",
      "Mirpur 14 to 10",
      "Jigatola",
      "Azimpur",
      "Jatrabari",
      "Narsingdi",
      "Chasara",
      "Ghatarchar",
      "Mugdha",
      "Sonargaon",
    ],
    note: {
      text: "Questions about routes and stops: Transport in charge,",
      link: { label: "01766663249", href: "tel:01766663249" },
    },
    link: { label: "See all stops", href: "https://sub.ac.bd/transport" },
    media: { placeholder: "SUB bus at the campus" },
  },
  accommodation: {
    eyebrow: "Accommodation",
    title: "Safe hostels near campus",
    paragraphs: [
      "Moving away from home is a big step. SUB runs supervised hostels near the campus so the change feels comfortable and safe.",
    ],
    features: [
      "Close to the permanent campus",
      "Separate hostels for male and female students",
      "Fully furnished rooms",
      "Study tables and chairs",
      "Security 24 hours a day, 7 days a week",
      "Wi-Fi and CCTV surveillance",
      "Housekeeping",
    ],
    note: { text: "Registration and questions:", link: { label: "01766663673", href: "tel:01766663673" } },
    media: { placeholder: "Hostel room with bed and study table" },
  },
  campus: {
    eyebrow: "Campus life",
    title: "Spaces to eat, play and meet",
    spaces: [
      {
        title: "Canteen and food court",
        description: "Meals and snacks between classes.",
        media: { placeholder: "Canteen or food court" },
      },
      {
        title: "Open playground",
        description: "A large field for sports, carnivals and events.",
        media: { image: { src: "/images/tech-carnival-colors.jpg", alt: "Open playground", position: "45% 65%" } },
      },
      { title: "Sports zone", description: "Space for games and fitness.", media: { placeholder: "Sports zone" } },
      {
        title: "Open space for events",
        description: "A 5,000 square foot space for social and cultural programs.",
        media: { image: { src: "/images/hero-celebration.jpg", alt: "Open space for events" } },
      },
      {
        title: "Stationery shop",
        description: "Printing, stationery and study supplies on campus.",
        media: { placeholder: "Stationery shop" },
      },
      {
        title: "Club activities",
        description: "Departmental and central clubs meet around campus.",
        media: { image: { src: "/images/friends.jpg", alt: "Club activities" } },
      },
    ],
  },
  comingSoon: {
    eyebrow: "Coming soon",
    title: "What is being built next",
    subtitle: "New facilities planned for the permanent campus.",
    media: { placeholder: "Construction photo or render of the new dormitory" },
    tag: "Coming soon",
    items: [
      { title: "On-campus dormitory", description: "A 10-storey dormitory for students, now under construction." },
      { title: "Auditorium", description: "A large hall for convocations, talks and cultural events." },
      { title: "Gymnasium", description: "Indoor fitness facilities for students and staff." },
      { title: "Club rooms", description: "Dedicated rooms for student clubs." },
      { title: "Faculty dormitory", description: "Residential facilities for faculty with modern amenities." },
    ],
  },
}
