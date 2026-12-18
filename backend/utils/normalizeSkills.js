const aliases = {
    "js": "javascript",
    "ts": "typescript",

    "nodejs": "node.js",
    "node js": "node.js",

    "reactjs": "react",
    "react.js": "react",
    "react js": "react",

    "mongo db": "mongodb",

    "express": "express.js",
    "expressjs": "express.js",
    "express js": "express.js",

    "nextjs": "next.js",
    "next js": "next.js",

    "rest apis": "rest api",
    "restful api": "rest api",
    "restful apis": "rest api",

    "html5": "html",
    "css3": "css",

    "k8s": "kubernetes",
    "gcp": "google cloud",

    "ml": "machine learning",
    "dl": "deep learning",
    "dsa": "data structures"
};

export const normalizeSkills = (skills) => {
    if (!Array.isArray(skills)) {
        return [];
    }

    return [
        ...new Set(
            skills
                .filter(skill => typeof skill === "string")
                .map(skill => skill.trim().toLowerCase())
                .filter(Boolean)
                .map(skill =>
                    Object.hasOwn(aliases, skill)
                        ? aliases[skill]
                        : skill
                )
        )
    ];
};