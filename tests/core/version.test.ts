import { describe, expect, it } from 'vitest';
import { VERSION_MOTOR } from '../../core/src/index';

describe('motor', () => {
  it('declara una versión semántica', () => {
    expect(VERSION_MOTOR).toMatch(/^\d+\.\d+\.\d+$/);
  });
});
