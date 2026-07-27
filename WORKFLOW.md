# AI Workflow Comparison

## Overview

For this exercise, I implemented the same settings form using two different AI prompting approaches to compare the quality of the generated code and the amount of manual review required.

## Round 1 – Vague Prompt

The first implementation used a very simple prompt: "Create a React settings form."

The generated code produced a basic working form using React state and inline styles. It allowed users to enter a name, email, theme, and notification preference, but it lacked validation, accessibility improvements, reusable components, and automated testing. The Save button was always enabled, and invalid data could be submitted without any feedback.

Although the implementation was quick, it required significant manual review to identify missing functionality and potential issues.

## Round 2 – Detailed Prompt

For the second implementation, I used a structured prompt with clear requirements, including React Hook Form, Zod validation, accessibility, responsive design, reusable components, separate CSS, unit testing, and a verification step.

The generated implementation was significantly more structured. Form validation was handled using React Hook Form and Zod, inline validation messages were displayed, semantic HTML and accessible labels were used, and the Save button remained disabled until the form became valid. Unit tests using Vitest and React Testing Library verified the validation behavior and button state.

Although this approach required a more detailed prompt, the generated code needed much less manual correction.

## AI Mistake I Caught

During implementation, the testing setup was incomplete because the required testing configuration and one dependency were missing. I identified the issue while running the test suite, added the missing setup file and dependency, and verified that all tests passed successfully.

## Conclusion

This exercise demonstrated that precise prompts produce higher-quality results. Spending additional time defining constraints, expected behavior, and verification reduced debugging effort and produced cleaner, more maintainable code.