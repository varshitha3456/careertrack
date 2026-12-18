const technicalSkills = {
    "java": ["java"],
    "javascript": ["javascript", "js"],
    "typescript": ["typescript"],
    "python": ["python"],
    "c++": ["c++"],
    "c#": ["c#"],
    "html": ["html", "html5"],
    "css": ["css", "css3"],
    "react": ["react", "react.js", "reactjs"],
    "angular": ["angular"],
    "vue": ["vue", "vue.js"],
    "node.js": ["node.js", "nodejs", "node js"],
    "express.js": ["express.js", "expressjs", "express js"],
    "mongodb": ["mongodb", "mongo db"],
    "mysql": ["mysql"],
    "postgresql": ["postgresql", "postgres"],
    "sql": ["sql"],
    "redis": ["redis"],
    "docker": ["docker"],
    "kubernetes": ["kubernetes", "k8s"],
    "aws": ["aws", "amazon web services"],
    "azure": ["azure"],
    "git": ["git"],
    "github": ["github"],
    "linux": ["linux"],
    "rest api": ["rest api", "rest apis", "restful api"],
    "spring boot": ["spring boot"],
    "django": ["django"],
    "flask": ["flask"],
    "next.js": ["next.js", "nextjs"],
    "redux": ["redux"],
    "machine learning": ["machine learning"],
    "data structures": ["data structures", "dsa"],
    "ci/cd": ["ci/cd"],
    "jenkins": ["jenkins"],
    "firebase": ["firebase"],
    "mongoose": ["mongoose"],
    "jwt": ["jwt", "json web token"],
    "postman": ["postman"],
    "tailwind css": ["tailwind", "tailwind css"]
};

const extractSkills = (description) => {
    if (typeof description !== "string") {
        return [];
    }

    return Object.entries(technicalSkills)
        .filter(([, aliases]) => {
            return aliases.some((alias) => {
                const escaped = alias.replace(
                    /[.*+?^${}()|[\]\\]/g,
                    "\\$&"
                );

                const pattern = new RegExp(
                    `(?<![a-zA-Z0-9_])${escaped}(?![a-zA-Z0-9_+#])`,
                    "i"
                );

                return pattern.test(description);
            });
        })
        .map(([skill]) => skill);
};

export default extractSkills;