import { formatDuration } from './lesson-duration.mjs?v=1';
import { goals, mastery, recommend, studyPlan, wallTime, weekdays } from './study-plan.mjs?v=1';

const key = 'gigalearn-academy-study-plan-v1';
const defaultZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
const defaults = {
  step: 0, ready: false, goal: '', experience: '', occupation: '', skills: [],
  minutes: 30, days: [1, 2, 3, 4, 5], time: '19:00', zone: defaultZone,
  reminders: false, diagnostic: null, course: '',
};
const experiences = { new: 'New to AI', some: 'Used AI a few times', regular: 'Use AI regularly' };
const occupations = { teacher: 'Teacher', student: 'Student', freelancer: 'Freelancer', business: 'Business owner', employee: 'Employee', other: 'Other' };
const prompts = [
  ['You ask AI for a lesson plan. Which revision is most useful?', ['Make it better.', 'Plan a 35-minute lesson for beginners with an activity and an exit question.', 'Make it very long.'], 1],
  ['An AI answer gives a surprising statistic. What should you do?', ['Share it if it sounds plausible.', 'Ask the same model to confirm itself.', 'Check the original source and whether it supports the claim.'], 2],
  ['A worksheet contains student names and grades. How should you use AI to create a template?', ['Use fictional sample data with the same structure.', 'Paste the original worksheet.', 'Paste it and ask the AI to forget it.'], 0],
];
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));
const option = (value, text, selected) =>
  '<option value="' + escape(value) + '"' + (selected === value ? ' selected' : '') + '>' + escape(text) + '</option>';
const courseLink = (course, lesson) => '#course/' + course.id + (lesson == null ? '' : '/' + lesson);
const button = (label, attributes = '') => '<button class="btn" ' + attributes + '>' + label + '</button>';

function readProfile(courses) {
  let data;
  try { data = JSON.parse(localStorage.getItem(key)); } catch { return { ...defaults }; }
  if (!data || typeof data !== 'object') return { ...defaults };
  let zone = defaultZone;
  try {
    if (typeof data.zone === 'string') zone = new Intl.DateTimeFormat('en', { timeZone: data.zone }).resolvedOptions().timeZone;
  } catch { /* Fall back to the browser zone. */ }
  const days = Array.isArray(data.days) ? [...new Set(data.days.filter(day => weekdays[day] && Number.isInteger(day)))] : [];
  const ids = courses.map(course => course.id);
  return {
    step: Number.isInteger(data.step) && data.step >= 0 && data.step < 6 ? data.step : 0,
    ready: data.ready === true,
    goal: Object.hasOwn(goals, data.goal) ? data.goal : '',
    experience: Object.hasOwn(experiences, data.experience) ? data.experience : '',
    occupation: Object.hasOwn(occupations, data.occupation) ? data.occupation : '',
    skills: Array.isArray(data.skills) ? ids.filter(id => data.skills.includes(id)) : [],
    minutes: Number.isInteger(data.minutes) && data.minutes >= 5 && data.minutes <= 240 ? data.minutes : defaults.minutes,
    days: days.length ? days : defaults.days,
    time: typeof data.time === 'string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(data.time) ? data.time : defaults.time,
    zone,
    reminders: data.reminders === true,
    diagnostic: Number.isInteger(data.diagnostic) && data.diagnostic >= 0 && data.diagnostic <= prompts.length ? data.diagnostic : null,
    course: ids.includes(data.course) ? data.course : '',
  };
}

function select(label, entries, value, required = true) {
  return '<label>' + label + '<select name="answer"' + (required ? ' required' : '') + '>' +
    option('', required ? 'Select an answer' : 'Prefer not to say', value) +
    entries.map(([id, text]) => option(id, text, value)).join('') + '</select></label>';
}

function checks(legend, name, entries, selected) {
  return '<fieldset><legend>' + legend + '</legend>' + entries.map(([id, label]) =>
    '<label class="option"><input type="checkbox" name="' + name + '" value="' + id + '"' +
    (selected.includes(id) ? ' checked' : '') + '>' + escape(label) + '</label>').join('') + '</fieldset>';
}

function dateLabel(date) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(date + 'T00:00Z'));
}

const practiceByOccupation = {
  teacher: 'Try the next activity with a lesson outline or a fictional classroom scenario.',
  student: 'Try the next activity with a revision guide for a subject you study.',
  freelancer: 'Try the next activity with a fictional client brief for your portfolio.',
  business: 'Try the next activity with a recurring task in your business using sample data.',
  employee: 'Try the next activity with a routine task and fictional workplace data.',
};

export function createPersonalisation({ main, courses, record }) {
  let profile = readProfile(courses);
  let storageError = false;
  function save(changes) {
    profile = { ...profile, ...changes };
    try { localStorage.setItem(key, JSON.stringify(profile)); } catch { storageError = true; }
  }

  function activeCourse() {
    return courses.find(course => course.id === profile.course)
      ?? recommend(courses, profile, record)[0]?.course
      ?? courses.find(course => record(course).done.length < course.lessons.length)
      ?? courses[0];
  }

  function courseState(course) {
    const state = record(course);
    return {
      ...state,
      studyDays: state.studyActivity.map(timestamp => wallTime(new Date(timestamp), profile.zone).date.toISOString().slice(0, 10)),
    };
  }

  function reminder() {
    const region = document.querySelector('#study-reminder');
    if (!region) return;
    if (!profile.ready || !profile.reminders) {
      region.hidden = true;
      return;
    }
    const course = activeCourse();
    const state = courseState(course);
    const next = course.lessons.findIndex((_, index) => !state.done.includes(index));
    const { date, time } = wallTime(new Date(), profile.zone);
    const today = date.toISOString().slice(0, 10);
    const minutes = value => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
    const elapsed = minutes(time) - minutes(profile.time);
    if (next < 0 || !profile.days.includes(date.getUTCDay()) || state.studyDays.includes(today) || elapsed < 0 || elapsed >= 30) {
      region.hidden = true;
      return;
    }
    const slot = [today, profile.zone, profile.time].join('|');
    if (region.dataset.slot === slot) {
      region.querySelector('a').href = courseLink(course, next);
      region.querySelector('a').textContent = 'Continue ' + course.lessons[next][0];
      return;
    }
    region.hidden = true;
    try {
      if (localStorage.getItem(key + '-last-reminder') === slot) return;
      localStorage.setItem(key + '-last-reminder', slot);
    } catch { return; }
    region.dataset.slot = slot;
    region.hidden = false;
    region.innerHTML = '<strong>It’s study time.</strong> <a href="' + courseLink(course, next) + '">Continue ' + escape(course.lessons[next][0]) + '</a>';
  }

  function wizard() {
    const fields = [
      () => select('What is your main learning goal?', Object.entries(goals).map(([id, [label]]) => [id, label]), profile.goal),
      () => select('What is your current AI experience?', Object.entries(experiences), profile.experience),
      () => select('What best describes your occupation? (optional)', Object.entries(occupations), profile.occupation, false),
      () => checks('What skills do you want to develop?', 'skills', courses.map(course => [course.id, course.name]), profile.skills),
      () => '<label>How many minutes can you study daily?<input required name="minutes" type="number" min="5" max="240" value="' + profile.minutes + '"></label>',
      () => checks('Which days would you prefer to study?', 'days', weekdays.map((day, index) => [index, day]), profile.days) +
        '<label>Preferred study time<input required name="time" type="time" value="' + profile.time + '"></label>' +
        '<label>Time zone<input required name="zone" value="' + escape(profile.zone) + '" autocomplete="off"></label>' +
        '<p>Use a time zone such as Africa/Accra or America/New_York.</p>' +
        '<label class="option"><input type="checkbox" name="reminders"' + (profile.reminders ? ' checked' : '') + '>Show a reminder while this workspace is open</label>',
    ];
    main.innerHTML = '<section class="panel study-panel"><h1>Personalise your learning</h1><p>Step ' +
      (profile.step + 1) + ' of 6. Your choices are saved in this browser.</p><form>' + fields[profile.step]() +
      '<p role="alert" id="study-error"></p><div class="study-actions">' +
      (profile.step ? button('Back', 'type="button" data-back') : '') +
      button(profile.step === 5 ? 'Save learning plan' : 'Next', 'type="submit"') +
      button(profile.ready ? 'Back to my plan' : 'Skip for now', 'type="button" data-skip') + '</div></form></section>';
    main.querySelector('[data-back]')?.addEventListener('click', () => { save({ step: profile.step - 1 }); wizard(); main.focus(); });
    main.querySelector('[data-skip]').addEventListener('click', () => { location.hash = profile.ready ? 'study' : 'courses'; });
    main.querySelector('form').addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const answer = data.get('answer');
      const fields = [
        () => ({ goal: answer }),
        () => ({ experience: answer }),
        () => ({ occupation: answer }),
        () => ({ skills: data.getAll('skills') }),
        () => ({ minutes: Number(data.get('minutes')) }),
        () => {
          const days = data.getAll('days').map(Number);
          if (!days.length) throw new Error('Choose at least one study day.');
          let zone;
          try { zone = new Intl.DateTimeFormat('en', { timeZone: data.get('zone').trim() }).resolvedOptions().timeZone; }
          catch { throw new Error('Enter a valid time zone, such as Africa/Accra.'); }
          return { days, time: data.get('time'), zone, reminders: data.has('reminders') };
        },
      ];
      try {
        const changes = fields[profile.step]();
        if (profile.step === 5) {
          save({ ...changes, step: 0, ready: true });
          location.hash = 'study';
        } else {
          save({ ...changes, step: profile.step + 1 });
          wizard();
          main.focus();
        }
      } catch (error) {
        main.querySelector('#study-error').textContent = error.message;
      }
    });
  }

  function dashboard() {
    if (!profile.ready) {
      main.innerHTML = '<section class="panel study-panel"><h1>My learning plan</h1><p>Choose your goals and study schedule for personalised recommendations. You can browse every free course at any time.</p><div class="study-actions"><a class="btn primary" href="#setup">' +
        (profile.step ? 'Resume setup' : 'Set up my plan') + '</a><a class="btn" href="#courses">Browse courses</a></div></section>';
      return;
    }
    const course = activeCourse();
    const state = courseState(course);
    const plan = studyPlan(course, state, profile);
    const activityDays = new Set(courses.flatMap(item => courseState(item).studyDays));
    const { date } = wallTime(new Date(), profile.zone);
    if (!activityDays.has(date.toISOString().slice(0, 10))) date.setUTCDate(date.getUTCDate() - 1);
    let streak = 0;
    while (activityDays.has(date.toISOString().slice(0, 10))) {
      streak++;
      date.setUTCDate(date.getUTCDate() - 1);
    }
    const level = mastery(courses, record);
    const recommendations = recommend(courses, profile, record);
    const estimate = plan.sessions === undefined ? 'A remaining lesson has no published duration.' :
      plan.sessions === 0 ? 'All lessons complete. Open the course to review your project and assessment.' :
      plan.minutes + ' min remaining · ' + plan.sessions + ' study sessions · estimated finish ' + dateLabel(plan.last) + '.';
    main.innerHTML = '<section class="panel study-panel"><h1>My learning plan</h1><p>Saved in this browser · ' + profile.minutes +
      ' min per study day · ' + streak + ' consecutive study ' + (streak === 1 ? 'day' : 'days') + '</p><a class="btn" href="#setup">Edit learning preferences</a>' +
      (storageError ? '<p role="status">Storage is unavailable. Changes last until you reload.</p>' : '') + '</section>' +
      '<section class="panel study-panel"><h2>Study schedule</h2><label>Planned course<select id="planned-course">' +
      courses.map(item => option(item.id, item.name, course.id)).join('') + '</select></label><p>' + state.done.length + ' of ' + course.lessons.length + ' lessons complete</p><p>' + estimate + '</p>' +
      (plan.first ? '<p>Next planned session ' + dateLabel(plan.first) + ' at ' + profile.time + ' (' + escape(profile.zone) + ').</p>' : '') +
      '<p>' + (profile.reminders ? 'Study reminders appear during your selected time while this workspace is open.' : 'Study reminders are off.') + '</p>' +
      (plan.next != null ? '<h3>Your next lesson</h3><a class="btn primary" href="' + courseLink(course, plan.next) + '">' +
        escape(course.lessons[plan.next][0]) + '</a><p>' + (formatDuration(plan.nextDuration) || 'Duration unavailable') + '</p>' :
        '<a class="btn" href="' + courseLink(course) + '">Review course</a>') +
      (practiceByOccupation[profile.occupation] ? '<p>' + practiceByOccupation[profile.occupation] + '</p>' : '') + '</section>' +
      '<section class="panel study-panel"><h2>Learning level</h2><p><strong>Level ' + level.level + ' · ' + level.rank + '</strong></p><p>' +
      level.xp + (level.next ? ' / ' + level.next : '') + ' XP · ' + level.verifiedLessons + ' assessed lessons · ' + level.masteredTracks +
      ' mastered tracks</p><p>Earn 10 XP per passed lesson check with the lesson completed, and 100 XP per completed track with its assessment and required project.</p></section>' +
      '<section class="panel study-panel"><h2>Recommended courses</h2>' +
      (recommendations.length ? '<ul>' + recommendations.map(({ course: item, reasons }) =>
        '<li><a href="' + courseLink(item) + '">' + escape(item.name) + '</a> · ' + reasons.join(' · ') + '</li>').join('') + '</ul>' :
        '<p>Choose a goal or skill to see relevant courses.</p>') +
      '<a class="btn" href="#courses">Browse all free courses</a></section>' +
      '<section class="panel study-panel"><h2>Practical AI check</h2><p>Optional. Your answers help tune recommendations and do not affect access or certificates.</p>' +
      (profile.diagnostic == null ? '' : '<p>Latest result: ' + profile.diagnostic + ' / ' + prompts.length + '.</p>') +
      '<a class="btn" href="#diagnostic">' + (profile.diagnostic == null ? 'Start practical check' : 'Retake practical check') + '</a></section>';
    main.querySelector('#planned-course').addEventListener('change', event => {
      save({ course: event.target.value });
      dashboard();
      reminder();
      main.querySelector('#planned-course').focus();
    });
  }

  function diagnostic() {
    main.innerHTML = '<section class="panel study-panel"><h1>Practical AI check</h1><form>' +
      prompts.map(([question, options], index) => '<fieldset><legend>' + question + '</legend>' +
        options.map((answer, position) => '<label class="option"><input required type="radio" name="q' + index +
          '" value="' + position + '">' + answer + '</label>').join('') +
        '<p class="feedback" hidden></p></fieldset>').join('') +
      '<div class="study-actions">' + button('Check answers', 'type="submit"') +
      '<a class="btn" href="#study">Back to my plan</a></div><p role="status"></p></form></section>';
    main.querySelector('form').addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      let score = 0;
      prompts.forEach(([, options, correct], index) => {
        const passed = data.get('q' + index) === String(correct);
        if (passed) score++;
        const feedback = main.querySelectorAll('.feedback')[index];
        feedback.textContent = passed ? 'Correct.' : 'A stronger choice is: ' + options[correct];
        feedback.hidden = false;
      });
      save({ diagnostic: score });
      main.querySelector('[role="status"]').textContent = 'Result: ' + score + ' of ' + prompts.length + '. Recommendations updated.';
    });
  }

  return { study: dashboard, setup: wizard, diagnostic, reminder };
}
