import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateRoadmapProgress,
  filterInternships,
  filterProjects,
  getScrollStage,
  getStageJumpFraction,
  validateBookingForm,
  validateEmail,
} from './ugLogic';
import { SEED_INTERNSHIPS, SEED_PROJECTS, SEED_ROADMAPS } from '../data/seedData';

test('getScrollStage maps boundaries continuously across all 4 stages', () => {
  assert.equal(getScrollStage(-0.2), 0);
  assert.equal(getScrollStage(0), 0);
  assert.equal(getScrollStage(0.249), 0);
  assert.equal(getScrollStage(0.25), 1);
  assert.equal(getScrollStage(0.499), 1);
  assert.equal(getScrollStage(0.5), 2);
  assert.equal(getScrollStage(0.749), 2);
  assert.equal(getScrollStage(0.75), 3);
  assert.equal(getScrollStage(1), 3);
  assert.equal(getScrollStage(1.5), 3);
});

test('getStageJumpFraction lands cleanly inside each target stage', () => {
  for (const stage of [0, 1, 2, 3] as const) {
    const frac = getStageJumpFraction(stage);
    assert.equal(getScrollStage(frac), stage);
  }
});

test('filterProjects filters accurately by year, domain, query, and bookmarks', () => {
  const aiProjects = filterProjects(SEED_PROJECTS, {
    year: 'All',
    domain: 'AI',
    query: '',
    bookmarkedOnly: false,
    bookmarkedIds: [],
  });
  assert.equal(aiProjects.length, 2);
  assert.ok(aiProjects.every((p) => p.domain === 'AI'));

  const bookmarkedWeb = filterProjects(SEED_PROJECTS, {
    year: '1st Year',
    domain: 'Web',
    query: 'mess',
    bookmarkedOnly: true,
    bookmarkedIds: ['proj-campus-mess-radar'],
  });
  assert.equal(bookmarkedWeb.length, 1);
  assert.equal(bookmarkedWeb[0].id, 'proj-campus-mess-radar');
});

test('filterInternships filters by category, remote flag, saved state, and search text', () => {
  const remoteOnly = filterInternships(SEED_INTERNSHIPS, {
    category: 'All',
    remoteOnly: true,
    savedOnly: false,
    query: '',
    savedIds: [],
  });
  assert.ok(remoteOnly.length >= 3);
  assert.ok(remoteOnly.every((item) => item.remote));

  const savedDesign = filterInternships(SEED_INTERNSHIPS, {
    category: 'Design',
    remoteOnly: true,
    savedOnly: true,
    query: 'folio',
    savedIds: ['int-folio-design'],
  });
  assert.equal(savedDesign.length, 1);
  assert.equal(savedDesign[0].company, 'Folio Press');
});

test('calculateRoadmapProgress computes overall and per-year task completion', () => {
  const stats = calculateRoadmapProgress(SEED_ROADMAPS, ['y1-git', 'y1-first-ship', 'y2-dsa']);
  assert.equal(stats.total, 16);
  assert.equal(stats.completed, 3);
  assert.equal(stats.percent, 19);
  assert.equal(stats.byYear['1st Year'].completed, 2);
  assert.equal(stats.byYear['2nd Year'].completed, 1);
  assert.equal(stats.byYear['3rd Year'].completed, 0);
});

test('validateBookingForm rejects incomplete inputs and accepts valid submissions', () => {
  const bad = validateBookingForm({
    mentorId: '',
    topic: '',
    slot: '',
    studentName: 'A',
    studentEmail: 'invalid-email',
    question: 'Help',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.mentorId);
  assert.ok(bad.errors.studentEmail);
  assert.ok(bad.errors.question);

  const good = validateBookingForm({
    mentorId: 'mentor-ananya',
    topic: 'Resume Review',
    slot: 'Thu 7:00 PM',
    studentName: 'Riya Verma',
    studentEmail: 'riya@college.edu',
    question: 'Could you review my 2nd-year frontend project bullets before summer applications?',
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
  assert.equal(validateEmail('student@uni.ac.in'), null);
});
