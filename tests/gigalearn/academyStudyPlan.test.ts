import { describe, expect, it } from 'vitest';
import courses from '../../web/public/gigalearn/academy/workspace/courses.mjs';
import { readProgress } from '../../web/public/gigalearn/academy/workspace/progress.mjs';
import { mastery, recommend, studyPlan, wallTime } from '../../web/public/gigalearn/academy/workspace/study-plan.mjs';

const web = courses.find(course => course.id === 'web')!;
const profile = { minutes: 30, days: [1, 3], time: '19:00', zone: 'America/New_York' };
const now = new Date('2026-12-12T00:31:00Z');
const empty = { done: [], studyDays: [] };

describe('Academy study planner', () => {
  it('counts only remaining lesson time and moves missed sessions to the next chosen weekday', () => {
    const initial = studyPlan(web, empty, profile, now);
    expect(initial).toMatchObject({ first: '2026-12-14', next: 0, sessions: Math.ceil(initial.minutes! / 30) });
    const progressed = studyPlan(web, { ...empty, done: [0] }, profile, now);
    expect(progressed.next).toBe(1);
    expect(progressed.minutes).toBeLessThan(initial.minutes!);
    const rescheduled = studyPlan(web, empty, { ...profile, days: [6], minutes: 60 }, now);
    expect(rescheduled.first).toBe('2026-12-12');
    expect(rescheduled.sessions).toBe(Math.ceil(initial.minutes! / 60));
  });

  it('uses the preferred local date and stops scheduling after completion', () => {
    expect(wallTime(now, profile.zone).date.toISOString()).toBe('2026-12-11T00:00:00.000Z');
    expect(studyPlan(web, { ...empty, done: web.lessons.map((_, index) => index) }, profile, now))
      .toEqual({ minutes: 0, sessions: 0 });
    const afterCutoff = studyPlan(web, empty, { ...profile, days: [5] }, now);
    expect(afterCutoff.first).toBe('2026-12-18');
  });

  it('does not fabricate completion dates for missing lesson durations', () => {
    expect(studyPlan({ ...web, guides: [] }, empty, profile, now)).toEqual({ next: 0, nextDuration: null });
  });

  it('recommends published tracks and uses the diagnostic in preference to confidence', () => {
    const preferences = { goal: 'apps', skills: ['web'], experience: 'new', diagnostic: 3 };
    const ranked = recommend(courses, preferences, course => readProgress(course));
    expect(ranked.map(item => item.course.id)).toEqual(['web', 'mobile']);
    expect(recommend(courses, { ...preferences, diagnostic: 0 }, course => readProgress(course))
      .find(item => item.course.id === 'ai')?.reasons).toContain('Builds responsible AI foundations');
  });

  it('awards no XP for visits or unassessed completion', () => {
    expect(mastery(courses, course => readProgress(course, { done: [0] }))).toMatchObject({ xp: 0, level: 1 });
    expect(mastery(courses, course => readProgress(course, course.id === 'ai' ? { done: [0], introCheckScore: 7 } : {})))
      .toMatchObject({ xp: 10, verifiedLessons: 1 });
  });
});
