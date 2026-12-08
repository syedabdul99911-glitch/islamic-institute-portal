export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/mission", label: "Vision and Mission" },
  { to: "/programs", label: "Courses and Programmes" },
  { to: "/activities", label: "Activities and Achievements" },
  { to: "/team", label: "Our Team and Leadership" },
  { to: "/gallery", label: "Media Gallery" },
  { to: "/news", label: "News and Announcements" },
  { to: "/contact", label: "Contact Us" },
  { to: "/donate", label: "Donations and Support" },
] as const;

export type Programme = { title: string; summary: string; audience: string; format: string };

export const programmeGroups: { name: string; items: Programme[] }[] = [
  {
    name: "Qur’an and Islamic Learning",
    items: [
      { title: "Tajweed & Nazirah Course", summary: "Learn correct Qur’an recitation with the rules of Tajweed in focused online batches.", audience: "Beginners and improving reciters", format: "Online · 30 days" },
      { title: "Qur’an with Translation", summary: "Understand the meaning of the Qur’an alongside its recitation.", audience: "Learners of all levels", format: "Online · 2 months" },
      { title: "Juz 30 Memorisation", summary: "A guided programme to memorise Juz ‘Amma with steady revision.", audience: "Learners wishing to memorise", format: "6 months" },
      { title: "Lover of Deen Course", summary: "Our signature course covering core Islamic knowledge and character.", audience: "Adults and young learners", format: "4 months" },
    ],
  },
  {
    name: "Salah and Practical Education",
    items: [
      { title: "Namaz Training Course", summary: "Practical learning about prayer — its steps, meaning and regularity.", audience: "Children and adults", format: "Contact us for details" },
      { title: "Daily Salah Guidance", summary: "Daily sessions supporting learners to establish their prayer.", audience: "All learners", format: "1 month" },
      { title: "School-Based Namaz Training", summary: "Training courses delivered in schools for students.", audience: "School students", format: "In person" },
    ],
  },
  {
    name: "Workshops and Special Programmes",
    items: [
      { title: "Nikah Course", summary: "Educational guidance about Nikah and building a home upon the Deen.", audience: "Adults", format: "Contact us for details" },
      { title: "Seerat-un-Nabi ﷺ Workshop", summary: "A three-day journey through the life of the Prophet ﷺ.", audience: "All ages", format: "3 days" },
      { title: "Ramadan Programmes", summary: "Special programmes conducted with respected Ulama during Ramadan.", audience: "Community", format: "Seasonal" },
      { title: "Lifestyle & Online Workshops", summary: "Everyday life explored through guidance from Islamic scholars.", audience: "Community", format: "Online" },
    ],
  },
];

export const featured = [programmeGroups[0]!.items[0]!, programmeGroups[1]!.items[0]!, programmeGroups[2]!.items[0]!];

export const posts = [
  { title: "The Etiquette of Reciting the Qur’an", category: "Qur’an", date: "Coming soon" },
  { title: "Building Consistency in Salah", category: "Salah", date: "Coming soon" },
  { title: "Lessons from the Seerah for Daily Life", category: "Seerah", date: "Coming soon" },
];

export const values = [
  { name: "Sincerity", text: "Seeking knowledge and serving purely for the sake of Allah." },
  { name: "Knowledge", text: "Authentic, structured learning rooted in the Qur’an and Sunnah." },
  { name: "Character", text: "Nurturing akhlaq that reflects the beauty of the Deen." },
  { name: "Service", text: "Making Islamic learning accessible to every learner." },
  { name: "Trust", text: "Honesty and transparency in all that we do." },
];
