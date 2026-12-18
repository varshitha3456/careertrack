# AI Development Experience – CareerTrack

## Activity 1: Application Architecture and Database Design

**Tool Used:** CodeZero AI IDE by Frigga Labs

**Objective:**
Review the proposed MERN application architecture, MongoDB collections, REST API endpoints and security requirements before implementation.

**How CodeZero Helped:**
- Reviewed the proposed MVC-style architecture.
- Recommended three MongoDB collections: Users, Applications and Interviews.
- Suggested embedding application status history and referencing related collections.
- Recommended ownership-based queries, database indexes and server-side validation.
- Suggested calculating skill gaps dynamically instead of storing derived results.
- Proposed a prioritized development sequence.

**Independent Review:**
Reviewed the suggested architecture, collection relationships, embedding versus referencing, ownership verification and dynamic skill-gap calculation. Implementation-level verification and testing are pending.

**Final Outcome:**
Selected a structured MERN architecture with three MongoDB collections and a modular development approach. The design will be validated during implementation and testing.

## Activity 2: Authentication Security Review

### Objective
Review the independently implemented authentication module for security vulnerabilities, missing validations and code quality issues.

### How Code0 Helped
Code0 performed a read-only review of the authentication controllers, routes, middleware, user model, JWT utility and server configuration.

It identified the following areas for improvement:

- Missing rate limiting for authentication endpoints.
- JWT validity after logout.
- Missing request body handling during registration.
- Explicit cookie path configuration.
- Additional CSRF protection.

### Independent Analysis
I reviewed the recommendations and evaluated their relevance to CareerTrack.

The cookie path finding was reconsidered because Express sets the default cookie path to "/". Explicit configuration was selected for clarity.

Token revocation and refresh-token rotation were deferred to avoid unnecessary complexity within the assignment timeline.

### Selected Improvements
- Rate limiting using express-rate-limit.
- Defensive request body validation.
- Explicit cookie path configuration.
- Origin validation for state-changing requests.

### Independent Verification
Pending implementation and API testing of the selected improvements.

### Known Limitations
A previously copied JWT may remain valid until its expiration after logout. Origin validation and SameSite cookies provide basic CSRF mitigation, but comprehensive CSRF protection can be added in a future version.

### Outcome
The security review identified practical improvements and helped prioritize authentication security requirements.


## Activity 3: Skill-Gap Logic and Application Ownership Review

### Objective
Review the correctness of skill-gap calculations, identify edge cases and verify application ownership restrictions.

### How Code0 Helped
Code0 reviewed the skill-gap utility and application CRUD implementation.

It confirmed:
- Case-insensitive skill matching.
- Whitespace normalization and duplicate removal.
- Correct percentage calculation.
- Handling of empty required skills.
- User-specific application access.
- Protection against unauthorized ownership modification.

It identified a potential runtime error when skill arrays contain missing or non-string values.

### Selected Improvements
- Added array validation using Array.isArray().
- Filtered non-string skill entries before normalization.
- Added automated unit tests using the built-in Node.js test runner.

### Independent Verification
Prepared six unit tests covering normal matching, normalization, duplicates, empty arrays, malformed inputs and percentage rounding.

Test execution results: Pending.

Application ownership verification through API testing: Pending.

### Outcome
The review identified an edge case and guided improvements to the robustness of the skill-gap utility.

### Known Limitations
Skill matching uses exact normalized skill names and does not recognize synonyms or semantically related technologies.

## Activity 4: Final Code Review and Quality Improvement

### Objective

To review the complete CareerTrack application before submission and identify potential bugs, security issues, code-quality improvements and missing test cases.

### How Code0 Helped

I used Code0 to perform a read-only review of the frontend and backend implementation.

Code0 identified the following issues:

- Different skill aliases, such as NodeJS and Node.js, could produce incorrect skill-gap results.
- Environment example files did not contain all required configuration variables.
- Authentication, application ownership and CRUD operations lacked automated integration tests.
- Required skills could be stored with inconsistent formatting and duplicates.
- The frontend README contained default Vite documentation.

No Critical or High severity issues were reported.

### Implementation and Independent Verification

After reviewing the suggestions, I prepared a reusable `normalizeSkills.js` utility to handle case differences, whitespace, duplicates and common skill aliases.

The normalization utility is shared across the skill-gap calculation, user skills controller and application controller in the proposed changes.

Four additional unit tests were prepared to verify Node.js, MongoDB and React aliases, along with duplicate alias handling.

I also reviewed the environment configuration and prepared corrected `.env.example` files containing placeholder values.

Code0 confirmed through read-only Git checks that the checked frontend and backend `.env` files were ignored and not tracked by Git.

The original six unit tests and frontend production build had already passed. Final verification of the additional changes is pending.

### Outcome

The review helped identify improvements in skill-matching accuracy, data consistency, environment configuration and project maintainability.

I prioritized essential improvements instead of introducing unnecessary features. Automated integration testing for authentication and application ownership remains an area for future improvement.


I independently verified the updated skill-gap implementation by running ten automated unit tests, all of which passed with zero failures. I also executed frontend ESLint checks and generated a successful production build to verify code quality and build readiness.