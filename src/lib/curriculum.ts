import type { Language } from '@/types/lesson'
import type { UnitMetadata } from '@/types/lesson'

/**
 * Rantai v1 "Siapa yang berbohong?" (riset/research/logika-kurikulum),
 * 34 lesson dalam 5 unit. Unit yang belum dibuka sengaja tanpa daftar pelajaran
 * supaya tidak ada tautan ke halaman yang belum ada.
 * Berkas ini dibuat oleh skrip porting; judul diambil dari konten lesson.
 */
export const CURRICULUM_ID: UnitMetadata[] = [
  {
    id: 1,
    slug: 'unit-1',
    title: { id: 'Pulau Jujur–Pembual', en: 'The Island of Truth-Tellers and Liars' },
    description: {
      id: 'Menebak siapa jujur dan siapa pembual dari ucapannya, lalu memeriksa tebakan itu sampai yakin.',
      en: 'Working out who tells the truth and who lies from what they say, then checking that guess until you are sure.',
    },
    estimatedHours: '2-3',
    projectTitle: { id: 'Pulau Empat Warga', en: 'The Island of Four' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-1/01-siapa-berbohong', title: { id: 'Siapa yang Berbohong?', en: 'Who Is Lying?' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-1/02-bahan-petunjuk', title: { id: 'Kalimat Apa yang Bisa Jadi Petunjuk?', en: 'Which Sentences Can Be Clues?' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-1/03-andaikan', title: { id: 'Andaikan Gita Jujur…', en: 'Suppose Gita Tells the Truth…' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-1/04-banyak-dunia', title: { id: 'Berapa Banyak Kemungkinan Dunia?', en: 'How Many Possible Worlds?' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-1/05-mesin-dunia', title: { id: 'Mesin Dunia-dunia', en: 'The World Machine' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-1/06-tiga-nasib', title: { id: 'Tiga Nasib Sebuah Teka-teki', en: 'Three Fates of a Puzzle' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-1/07-pulau-empat-warga', title: { id: 'Pulau Empat Warga', en: 'The Island of Four' }, estimatedTime: 30, isProject: false },
    ],
  },
  {
    id: 2,
    slug: 'unit-2',
    title: { id: 'Kata-kata Para Warga', en: 'What the Islanders Say' },
    description: {
      id: 'Setiap kata kecil (tidak, dan, atau, sejenis, kalau, semua) adalah penyaring dunia dengan aturannya sendiri.',
      en: 'Every small word (not, and, or, same kind, if, all) is a filter on worlds with its own rule.',
    },
    estimatedHours: '3-4',
    projectTitle: { id: 'Kamus Pulau', en: 'The Island Dictionary' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-2/08-tidak', title: { id: 'Kata “Tidak”', en: 'The Word “Not”' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-2/09-dan', title: { id: 'Kata “Dan”', en: 'The Word “And”' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-2/10-atau', title: { id: 'Teh atau Kopi?', en: 'Tea or Coffee?' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-2/11-sejenis', title: { id: 'Sejenis Denganku', en: 'The Same Kind as Me' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-2/12-kalau-maka', title: { id: 'Janji Payung', en: 'The Umbrella Promise' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-2/13-semua-ada', title: { id: 'Semua, Ada, Tepat Satu', en: 'All, Some, Exactly One' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-2/14-kamus-pulau', title: { id: 'Kamus Pulau', en: 'The Island Dictionary' }, estimatedTime: 30, isProject: false },
    ],
  },
  {
    id: 3,
    slug: 'unit-3',
    title: { id: 'Para Detektif', en: 'Detectives' },
    description: {
      id: 'Dunia tidak selalu soal jujur–pembual: siapa memesan apa, siapa duduk di mana, siapa pelakunya, dan bagaimana menyingkirkan kemungkinan satu per satu.',
      en: 'Worlds are not always about truth-tellers and liars: who ordered what, who sits where, who did it, and how to rule out possibilities one by one.',
    },
    estimatedHours: '3-4',
    projectTitle: { id: 'Kasus Pasar Malam', en: 'The Night Market Case' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-3/15-angkringan', title: { id: 'Di Angkringan', en: 'At the Food Stall' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-3/16-kisi-silang', title: { id: 'Kisi Silang', en: 'The Cross Grid' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-3/17-bangku-berderet', title: { id: 'Bangku Berderet', en: 'A Row of Seats' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-3/18-layangan', title: { id: 'Layangan Empat Warna', en: 'Four Kite Colours' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-3/19-kue-hilang', title: { id: 'Siapa yang Menghabiskan Kue?', en: 'Who Ate the Cake?' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-3/20-pot-pecah', title: { id: 'Pot yang Pecah', en: 'The Broken Flowerpot' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-3/21-pasar-malam', title: { id: 'Kasus Pasar Malam', en: 'The Night Market Case' }, estimatedTime: 35, isProject: false },
    ],
  },
  {
    id: 4,
    slug: 'unit-4',
    title: { id: 'Daftar Semua Dunia', en: 'The List of All Worlds' },
    description: {
      id: 'Kartu-kartu dunia disusun menjadi tabel, dan tabel itu menjawab kapan dua kalimat sama, kapan sebuah kalimat selalu benar, dan apa yang pasti.',
      en: 'The world cards are lined up into a table, and the table tells you when two sentences say the same thing, when a sentence is always true, and what is certain.',
    },
    estimatedHours: '3-4',
    projectTitle: { id: 'Satu Kalimat untuk Seluruh Pulau', en: 'One Sentence for the Whole Island' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-4/22-kartu-jadi-baris', title: { id: 'Kartu Menjadi Baris', en: 'Cards Become Rows' }, estimatedTime: 20, isProject: false },
      { slug: 'unit-4/23-dua-kalimat', title: { id: 'Dua Kalimat, Satu Penyaring?', en: 'Two Sentences, One Filter?' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/24-balik-janji', title: { id: 'Membalik Janji', en: 'Turning a Promise Around' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/25-tiga-kalimat-aneh', title: { id: 'Tiga Kalimat Aneh', en: 'Three Strange Sentences' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/26-yang-pasti', title: { id: 'Yang Pasti dan yang Mungkin', en: 'Certain or Merely Possible' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/27-singkatan', title: { id: 'Singkatan untuk Kata-kata', en: 'Shorthand for Words' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-4/28-satu-kalimat', title: { id: 'Satu Kalimat untuk Seluruh Pulau', en: 'One Sentence for the Whole Island' }, estimatedTime: 30, isProject: false },
    ],
  },
  {
    id: 5,
    slug: 'unit-5',
    title: { id: 'Mesin dan Pembuat Teka-teki', en: 'Machines and Puzzle Makers' },
    description: {
      id: 'Mesin menyelesaikan teka-teki apa pun dengan mencoba semua dunia, lalu kamu memakainya untuk memperbaiki dan membuat teka-teki yang jawabannya tepat satu.',
      en: 'A machine solves any puzzle by trying every world, and then you use it to repair puzzles and make ones with exactly one answer.',
    },
    estimatedHours: '3-4',
    projectTitle: { id: 'Teka-teki Buatanmu', en: 'Your Own Puzzle' },
    isAvailable: true,
    lessons: [
      { slug: 'unit-5/29-mesin-tak-lelah', title: { id: 'Mesin yang Tak Pernah Lelah', en: 'The Machine That Never Tires' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-5/30-persimpangan', title: { id: 'Satu Pertanyaan di Persimpangan', en: 'One Question at the Crossroads' }, estimatedTime: 30, isProject: false },
      { slug: 'unit-5/31-tambal-bocor', title: { id: 'Menambal Teka-teki Bocor', en: 'Patching a Leaky Puzzle' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-5/32-pulau-mustahil', title: { id: 'Menyelamatkan Pulau Mustahil', en: 'Rescuing an Impossible Island' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-5/33-kalimat-berlebih', title: { id: 'Kalimat Mana yang Bisa Dibuang?', en: 'Which Sentence Can Go?' }, estimatedTime: 25, isProject: false },
      { slug: 'unit-5/34-teka-teki-buatanmu', title: { id: 'Teka-teki Buatanmu', en: 'Your Own Puzzle' }, estimatedTime: 40, isProject: false },
    ],
  },
]

export function getCurriculum(_lang: Language): UnitMetadata[] {
  return CURRICULUM_ID
}

export function getUnit(slug: string): UnitMetadata | undefined {
  return CURRICULUM_ID.find(u => u.slug === slug)
}

export function getTotalLessons(): number {
  return CURRICULUM_ID.reduce((sum, unit) => sum + unit.lessons.length, 0)
}

export function getNextLesson(currentSlug: string): { slug: string; unitSlug: string } | null {
  const allLessons = CURRICULUM_ID.flatMap(unit =>
    unit.lessons.map(l => ({ ...l, unitSlug: unit.slug }))
  )
  const idx = allLessons.findIndex(l => l.slug === currentSlug)
  if (idx === -1 || idx >= allLessons.length - 1) return null
  const next = allLessons[idx + 1]
  if (!next) return null
  return { slug: next.slug, unitSlug: next.unitSlug }
}

export function getPrevLesson(currentSlug: string): { slug: string; unitSlug: string } | null {
  const allLessons = CURRICULUM_ID.flatMap(unit =>
    unit.lessons.map(l => ({ ...l, unitSlug: unit.slug }))
  )
  const idx = allLessons.findIndex(l => l.slug === currentSlug)
  if (idx <= 0) return null
  const prev = allLessons[idx - 1]
  if (!prev) return null
  return { slug: prev.slug, unitSlug: prev.unitSlug }
}

export function getLessonUrl(lang: Language, lessonSlug: string): string {
  const parts = lessonSlug.split('/')
  if (parts.length !== 2) return `/${lang}/curriculum`
  const [unitSlug, lessonId] = parts
  return `/${lang}/learn/${unitSlug}/${lessonId}`
}
