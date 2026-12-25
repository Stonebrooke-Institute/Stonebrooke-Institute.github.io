import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp, lerp, smoothstep, scrollProgress, damp, easeOutCubic, heroMotion, formatFigure } from '../src/lib/motionMath.ts';

const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} ≈ ${expected}`);

test('clamp and interpolation never extrapolate their motion range', () => {
  assert.equal(clamp(-2), 0);
  assert.equal(clamp(4), 1);
  assert.equal(clamp(NaN), 0);
  assert.equal(clamp(2, -1, 1), 1);
  assert.equal(lerp(20, -10, -2), 20);
  assert.equal(lerp(20, -10, 2), -10);
  assert.equal(lerp(20, -10, 0.5), 5);
});

test('sticky progress uses only the actual stage interval and handles short flow', () => {
  assert.equal(scrollProgress(80, 1760, 1000), 0);
  assert.equal(scrollProgress(0, 1760, 1000), 0);
  assert.equal(scrollProgress(-380, 1760, 1000), 0.5);
  assert.equal(scrollProgress(-760, 1760, 1000), 1);
  assert.equal(scrollProgress(-2000, 1760, 1000), 1);
  assert.equal(scrollProgress(-100, 700, 700), 0);
  assert.equal(scrollProgress(74, 1760, 926, 74), 0);
  assert.equal(scrollProgress(74 - (1760 - 926) / 2, 1760, 926, 74), 0.5);
  assert.equal(scrollProgress(74 - (1760 - 926), 1760, 926, 74), 1);
  assert.equal(scrollProgress(-100, 600, 700), 0);
  assert.equal(scrollProgress(NaN, 1760, 1000), 0);
  assert.equal(scrollProgress(0, Infinity, 1000), 0);
});

test('smoothstep and count easing are monotone and bounded', () => {
  let previousStep = 0;
  let previousEase = 0;
  for (let i = 0; i <= 100; i++) {
    const step = smoothstep(0.3, 0.8, i / 100);
    const ease = easeOutCubic(i / 100);
    assert.ok(step >= previousStep && step <= 1);
    assert.ok(ease >= previousEase && ease <= 1);
    previousStep = step;
    previousEase = ease;
  }
  assert.equal(smoothstep(0.3, 0.8, -2), 0);
  assert.equal(smoothstep(0.3, 0.8, 2), 1);
  near(smoothstep(0.3, 0.8, 0.55), 0.5);
  assert.equal(smoothstep(1, 1, 0), 0);
  assert.equal(smoothstep(1, 1, 1), 1);
  assert.equal(easeOutCubic(-1), 0);
  assert.equal(easeOutCubic(2), 1);
});

test('pointer damping is frame-rate independent, bounded and safe after tab switching', () => {
  near(damp(damp(0, 1, 16), 1, 16), damp(0, 1, 32));
  assert.equal(damp(0.3, 1, 0), 0.3);
  assert.equal(damp(0.3, 1, -1), 0.3);
  assert.equal(damp(0, 1, 100000), damp(0, 1, 64));
  assert.equal(damp(0, 1, 16, 0), 1);
  assert.equal(damp(NaN, 1, 16), 0);
  assert.ok(damp(1, -1, 16) < 1 && damp(1, -1, 16) > -1);
});

test('hero title depth stays bounded and the mission arrives only in the later chapter', () => {
  assert.deepEqual(heroMotion(-5), heroMotion(0));
  assert.deepEqual(heroMotion(5), heroMotion(1));
  assert.equal(heroMotion(0).titleY, 0);
  assert.equal(heroMotion(0).titleOpacity, 1);
  assert.equal(heroMotion(0.45).missionOpacity, 0);
  assert.equal(heroMotion(0.82).missionOpacity, 1);
  assert.equal(heroMotion(1).titleY, -118);
  near(heroMotion(1).titleOpacity, 0.32);
  assert.equal(heroMotion(1).titleScale, 0.9);
  assert.equal(heroMotion(1).missionY, 0);
  for (let i = 0; i <= 100; i++) {
    const motion = heroMotion(i / 100);
    assert.ok(motion.titleY <= 0 && motion.titleY >= -118);
    assert.ok(motion.titleOpacity >= 0.32 && motion.titleOpacity <= 1);
    assert.ok(motion.missionOpacity >= 0 && motion.missionOpacity <= 1);
    assert.ok(Object.values(motion).every(Number.isFinite));
  }
});

test('all five research figures settle at their exact supplied values', () => {
  const figures = [
    [25, 0, '/27', '25/27'],
    [0.53, 2, '', '0.53'],
    [2.2, 1, '×', '2.2×'],
    [504, 0, '', '504'],
    [1.51, 2, '', '1.51'],
  ];
  for (const [value, decimals, suffix, expected] of figures) {
    assert.equal(formatFigure(value, decimals, suffix), expected);
    assert.equal(formatFigure(value * easeOutCubic(1), decimals, suffix), expected);
  }
  assert.equal(formatFigure(0, 0, '/27'), '0/27');
  assert.equal(formatFigure(0, 2), '0.00');
  assert.equal(formatFigure(NaN), '0');
});
