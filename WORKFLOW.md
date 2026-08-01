# WORKFLOW.md

## AI Prompt Comparison

To understand how prompt quality affects software development, I implemented the Resume Upload component using two different prompting strategies.

### Round One

The first implementation used a vague prompt asking Claude to create a React component for uploading resumes.

The generated component was functional but minimal. It lacked file validation, accessibility improvements, loading indicators, error handling, and automated tests. The code required significant manual review before it could be integrated into the project.

### Round Two

The second implementation used a structured prompt with clear requirements including the project stack, accessibility expectations, file constraints, testing requirements, and verification instructions.

The generated solution was significantly more complete. Claude added PDF validation, upload status handling, semantic HTML, accessibility attributes, reusable component structure, and accompanying Vitest tests.

### Comparison

Compared to the first version, the structured prompt produced code that required much less manual correction.

The most significant improvements were:

- Better accessibility
- Better validation
- Proper error handling
- More maintainable code
- Automated tests

### AI Mistake I Caught

Claude initially assumed an upload API already existed. My project does not yet contain this endpoint, so I removed the fake API call and replaced it with a placeholder service interface. This prevented the frontend from depending on nonexistent backend functionality.

### Lessons Learned

This exercise demonstrated that better prompts produce substantially better engineering outcomes. Explicit requirements, project context, accessibility expectations, and verification steps reduce review effort and improve code quality. AI should be treated as a collaborative engineering assistant rather than an autonomous developer.