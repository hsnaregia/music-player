import test from "node:test";
import assert from "node:assert/strict";

import {
  clampTrackIndex,
  formatTime,
  moveTrackIndex,
} from "../src/scripts/player-utils.mjs";

test("formatTime returns padded minutes and seconds", () => {
  assert.equal(formatTime(0), "0:00");
  assert.equal(formatTime(9), "0:09");
  assert.equal(formatTime(65), "1:05");
  assert.equal(formatTime(3599), "59:59");
});

test("formatTime handles invalid and negative durations", () => {
  assert.equal(formatTime(Number.NaN), "0:00");
  assert.equal(formatTime(Number.POSITIVE_INFINITY), "0:00");
  assert.equal(formatTime(-1), "0:00");
});

test("clampTrackIndex keeps selected tracks inside a playlist", () => {
  assert.equal(clampTrackIndex(0, 3), 0);
  assert.equal(clampTrackIndex(2, 3), 2);
  assert.equal(clampTrackIndex(-1, 3), 0);
  assert.equal(clampTrackIndex(99, 3), 2);
  assert.equal(clampTrackIndex(1.9, 3), 1);
});

test("clampTrackIndex handles invalid playlists and indices", () => {
  assert.equal(clampTrackIndex(0, 0), -1);
  assert.equal(clampTrackIndex(0, -1), -1);
  assert.equal(clampTrackIndex(0, 2.5), -1);
  assert.equal(clampTrackIndex(Number.NaN, 3), 0);
});

test("moveTrackIndex wraps previous and next at playlist boundaries", () => {
  assert.equal(moveTrackIndex(0, 3, -1), 2);
  assert.equal(moveTrackIndex(2, 3, 1), 0);
  assert.equal(moveTrackIndex(1, 3, 1), 2);
  assert.equal(moveTrackIndex(1, 3, -1), 0);
});

test("moveTrackIndex handles large steps and invalid directions", () => {
  assert.equal(moveTrackIndex(0, 4, 5), 1);
  assert.equal(moveTrackIndex(2, 4, -5), 1);
  assert.equal(moveTrackIndex(2, 4, 0), 2);
  assert.equal(moveTrackIndex(2, 4, Number.NaN), 2);
  assert.equal(moveTrackIndex(2, 0, 1), -1);
});
