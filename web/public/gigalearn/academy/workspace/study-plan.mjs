import { lessonDuration } from './lesson-duration.mjs?v=1';
import { eligibleForCertificate, lessonCheckPassed } from './progress.mjs?v=115';

export const goals = {
  teaching: ['Improve teaching', 'teaching', 'ai'],
  websites: ['Build websites', 'web', 'digital'],
  apps: ['Create applications', 'web', 'mobile'],
  freelance: ['Earn through freelancing', 'digital', 'web', 'ai'],
  business: ['Grow a business', 'ai', 'digital', 'robotics'],
  basics: ['Learn AI from scratch', 'ai', 'digital'],
};
export const reminderWindowMinutes = 30;
export const clockMinutes = value => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
export const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function recommend(courses, profile, record) {
  const pathway = goals[profile.goal]?.slice(1) ?? [];
  const foundational = profile.diagnostic == null ? profile.experience === 'new' : profile.diagnostic < 2;
  return courses
    .filter(course => !eligibleForCertificate(course, record(course)))
    .map(course => {
      const position = pathway.indexOf(course.id);
      const skill = profile.skills.includes(course.id);
      const foundation = foundational && course.id === 'ai';
      return {
        course,
        score: (position < 0 ? 0 : 6 - position) + (skill ? 3 : 0) + (foundation ? 4 : 0),
        reasons: [
          position >= 0 && 'Matches your learning goal',
          skill && 'Covers a skill you selected',
          foundation && 'Builds responsible AI foundations',
        ].filter(Boolean),
      };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

export function wallTime(now, timeZone) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit',
    minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(now);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return {
    date: new Date(Date.UTC(+values.year, +values.month - 1, +values.day)),
    time: values.hour + ':' + values.minute,
  };
}

export function studyPlan(course, state, profile, now = new Date()) {
  const remaining = course.lessons.flatMap((_, index) => state.done.includes(index) ? [] : [index]);
  const durations = remaining.map(index => lessonDuration(course, index));
  const next = remaining[0];
  const nextDuration = durations[0];
  if (durations.some(duration => !duration)) return { next, nextDuration };
  const minutes = durations.reduce((sum, duration) => sum + duration.max, 0);
  const sessions = Math.ceil(minutes / profile.minutes);
  if (!sessions) return { minutes, sessions };
  const { date, time } = wallTime(now, profile.zone);
  const today = date.toISOString().slice(0, 10);
  const studiedToday = state.studyDays?.some(day => day === today);
  if (clockMinutes(time) - clockMinutes(profile.time) >= reminderWindowMinutes || studiedToday) date.setUTCDate(date.getUTCDate() + 1);
  let first;
  for (let count = 0; ; date.setUTCDate(date.getUTCDate() + 1)) {
    if (!profile.days.includes(date.getUTCDay())) continue;
    const day = date.toISOString().slice(0, 10);
    first ??= day;
    if (++count === sessions) return { next, nextDuration, minutes, sessions, first, last: day };
  }
}

export function mastery(courses, record) {
  let verifiedLessons = 0;
  let masteredTracks = 0;
  for (const course of courses) {
    const state = record(course);
    verifiedLessons += state.done.filter(index => {
      const assessed = course.guides?.[index]?.checks?.length || (course.id === 'ai' && index === 0);
      return assessed && lessonCheckPassed(course, state, index);
    }).length;
    if (eligibleForCertificate(course, state) && !state.projectGrandfathered) masteredTracks++;
  }
  const xp = verifiedLessons * 10 + masteredTracks * 100;
  const ranks = ['AI Explorer', 'AI Practitioner', 'AI Advanced Learner', 'Digital Builder', 'AI Innovator', 'Digital Professional'];
  const thresholds = [0, 60, 150, 300, 450, 650];
  const level = thresholds.filter(threshold => xp >= threshold).length;
  return { xp, level, rank: ranks[level - 1], verifiedLessons, masteredTracks, next: thresholds[level] };
}
