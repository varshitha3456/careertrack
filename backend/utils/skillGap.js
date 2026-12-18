import { normalizeSkills } from "./normalizeSkills.js";

export const calculateSkillGap = (
    userSkills,
    requiredSkills
) => {
    const normalizedUserSkills =
        normalizeSkills(userSkills);

    const normalizedRequiredSkills =
        normalizeSkills(requiredSkills);

    const userSkillSet = new Set(
        normalizedUserSkills
    );

    const matchedSkills =
        normalizedRequiredSkills.filter(
            skill => userSkillSet.has(skill)
        );

    const missingSkills =
        normalizedRequiredSkills.filter(
            skill => !userSkillSet.has(skill)
        );

    const matchPercentage =
        normalizedRequiredSkills.length === 0
            ? null
            : Math.round(
                (matchedSkills.length /
                    normalizedRequiredSkills.length) * 100
            );

    return {
        matchedSkills,
        missingSkills,
        matchPercentage
    };
};