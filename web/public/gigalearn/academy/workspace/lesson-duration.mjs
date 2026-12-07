import aiGuides from './ai-lesson-guides.mjs?v=114';

export function lessonDuration(course, index) {
  const guide = course.id === 'ai' ? aiGuides[index] : course.guides?.[index];
  const match = /^(\d+)(?:[–-](\d+))? minutes?$/.exec(guide?.duration ?? '');
  if (!match) return null;
  const min = Number(match[1]);
  const max = Number(match[2] ?? match[1]);
  return min > 0 && max >= min ? { min, max } : null;
}

export function courseDuration(course) {
  if (!course.lessons.length) return null;
  let min = 0;
  let max = 0;
  for (let index = 0; index < course.lessons.length; index++) {
    const duration = lessonDuration(course, index);
    if (!duration) return null;
    min += duration.min;
    max += duration.max;
  }
  return { min, max };
}

export function formatDuration(duration) {
  if (!duration) return '';
  const { min, max } = duration;
  return min === max ? min + ' min' : min + '–' + max + ' min';
}
