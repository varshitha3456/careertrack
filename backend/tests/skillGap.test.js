import test from "node:test";
import assert from "node:assert/strict";

import { calculateSkillGap } from "../utils/skillGap.js";

// Test 1: Basic skill-gap calculation

test("calculates matched and missing skills correctly", () => {
    const result = calculateSkillGap(
        ["java", "react"],
        ["react", "mongodb"]
    );

    assert.deepEqual(result, {
        matchedSkills: ["react"],
        missingSkills: ["mongodb"],
        matchPercentage: 50
    });
});

// Test 2: Case, whitespace and duplicates

test("normalizes case, whitespace and duplicate skills", () => {
    const result = calculateSkillGap(
        [" React ", "JAVA", "react"],
        ["react", " Java ", "java"]
    );

    assert.deepEqual(result, {
        matchedSkills: ["react", "java"],
        missingSkills: [],
        matchPercentage: 100
    });
});

// Test 3: Empty required skills

test("returns null percentage when required skills are empty", () => {
    const result = calculateSkillGap(
        ["java", "react"],
        []
    );

    assert.deepEqual(result, {
        matchedSkills: [],
        missingSkills: [],
        matchPercentage: null
    });
});

// Test 4: Invalid inputs

test("handles invalid input values safely", () => {
    const result = calculateSkillGap(
        null,
        undefined
    );

    assert.deepEqual(result, {
        matchedSkills: [],
        missingSkills: [],
        matchPercentage: null
    });
});

// Test 5: Invalid skill entries

test("ignores invalid and empty skill entries", () => {
    const result = calculateSkillGap(
        ["react", null, 123, ""],
        ["react", "docker", null, ""]
    );

    assert.deepEqual(result, {
        matchedSkills: ["react"],
        missingSkills: ["docker"],
        matchPercentage: 50
    });
});

// Test 6: Percentage rounding

test("rounds match percentage correctly", () => {
    const result = calculateSkillGap(
        ["java", "react"],
        ["java", "react", "docker"]
    );

    assert.equal(result.matchPercentage, 67);
});

// Test 7: Node.js aliases

test("matches Node.js aliases", () => {
    const result = calculateSkillGap(
        ["nodejs"],
        ["node.js"]
    );

    assert.deepEqual(result, {
        matchedSkills: ["node.js"],
        missingSkills: [],
        matchPercentage: 100
    });
});

// Test 8: MongoDB aliases

test("matches MongoDB aliases", () => {
    const result = calculateSkillGap(
        ["mongo db"],
        ["mongodb"]
    );

    assert.deepEqual(result, {
        matchedSkills: ["mongodb"],
        missingSkills: [],
        matchPercentage: 100
    });
});

// Test 9: React aliases

test("matches React aliases", () => {
    const result = calculateSkillGap(
        ["reactjs"],
        ["react"]
    );

    assert.deepEqual(result, {
        matchedSkills: ["react"],
        missingSkills: [],
        matchPercentage: 100
    });
});

// Test 10: Duplicate aliases

test("removes duplicate skill aliases", () => {
    const result = calculateSkillGap(
        ["react"],
        ["react", "reactjs", "React.js"]
    );

    assert.deepEqual(result, {
        matchedSkills: ["react"],
        missingSkills: [],
        matchPercentage: 100
    });
});