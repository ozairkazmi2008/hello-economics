import { IedLesson } from '../types';
import { UNIT6_LESSONS_A } from './unit6LessonsA';
import { UNIT6_LESSONS_B } from './unit6LessonsB';
import { UNIT7_LESSONS_A } from './unit7LessonsA';
import { UNIT7_LESSONS_B } from './unit7LessonsB';
import { UNIT8_LESSONS } from './unit8Lesson';

export const ALL_IED_LESSONS: IedLesson[] = [
  ...UNIT6_LESSONS_A,
  ...UNIT6_LESSONS_B,
  ...UNIT7_LESSONS_A,
  ...UNIT7_LESSONS_B,
  ...UNIT8_LESSONS,
];
