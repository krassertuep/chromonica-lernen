/**
 * The learning plan: modules and the order of their lessons.
 * The order is a didactic decision, so it lives here explicitly and not in file names.
 * Every lesson id has a file src/content/lessons/<id>.md.
 */

export interface Module {
  number: number
  title: string
  /** One sentence on what the module covers. */
  summary: string
  lessons: string[]
}

export const curriculum: Module[] = [
  {
    number: 1,
    title: 'Grundlagen',
    summary: 'Haltung, Atmung, der erste Einzelton und wie Noten aufgeschrieben werden.',
    lessons: ['halten-und-atmen', 'der-erste-ton', 'das-notensystem'],
  },
  {
    number: 2,
    title: 'Kanal 5',
    summary: 'Blasen und ziehen auf Kanal 5, Notenwerte und Zählen im 4/4-Takt.',
    lessons: ['blasen-und-ziehen', 'notenwerte', 'zaehlen-und-spielen'],
  },
  {
    number: 3,
    title: 'Kanäle 5 bis 7',
    summary: 'Die Mundharmonika verschieben, erste Melodien, Pausen und der 3/4-Takt.',
    lessons: ['kanal-6', 'kanal-7-und-pausen', 'der-dreivierteltakt'],
  },
  {
    number: 4,
    title: 'Eine Oktave',
    summary: 'Kanal 8, die C-Dur-Tonleiter, Achtel und punktierte Viertel.',
    lessons: ['die-tonleiter', 'achtelnoten', 'punktierte-viertel'],
  },
]

/** All lesson ids in learning order. */
export const lessonOrder: string[] = curriculum.flatMap((m) => m.lessons)
