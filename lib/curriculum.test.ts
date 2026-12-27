import { describe, expect, it } from 'vitest';
import { allLessons, foundations } from './curriculum';

describe('curriculum', () => {
  it('contains the required learning arc', () => {
    expect(foundations.length).toBeGreaterThanOrEqual(4);
    expect(allLessons.map((lesson) => lesson.title)).toEqual(expect.arrayContaining([
      'Your first JavaScript program', 'Variables and values', 'Make decisions with conditionals',
      'Repeat work with loops', 'Functions and return values', 'Arrays and array methods',
      'Objects', 'Events', 'Async JavaScript and await'
    ]));
  });

  it('gives every lesson an executable exercise shape', () => {
    expect(allLessons.every((lesson) => lesson.starter && lesson.hints.length > 0 && lesson.tests.length > 0)).toBe(true);
  });
});
