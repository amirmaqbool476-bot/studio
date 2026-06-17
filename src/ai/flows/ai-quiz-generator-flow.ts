'use server';
/**
 * @fileOverview A Genkit flow for generating custom practice quizzes on specific physics topics or chapters.
 *
 * - generateQuiz - A function that handles the quiz generation process.
 * - GenerateQuizInput - The input type for the generateQuiz function.
 * - GenerateQuizOutput - The return type for the generateQuiz function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const GenerateQuizInputSchema = z.object({
  topic: z.string().describe('The specific physics topic or chapter for the quiz.'),
  difficulty:
    z.enum(['Beginner', 'Intermediate', 'Advanced'])
      .describe('The difficulty level of the quiz questions.'),
  numberOfQuestions: z
    .number()
    .int()
    .min(1)
    .max(20)
    .describe('The desired number of questions in the quiz (between 1 and 20).'),
  questionTypes: z
    .array(
      z.enum([
        'MCQ',
        'Numerical',
        'Assertion Reasoning',
        'Match the Following',
        'Conceptual Questions',
      ])
    )
    .min(1)
    .describe('An array of desired question types for the quiz.'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

// Output Schema
const QuizQuestionSchema = z.object({
  type:
    z.enum([
      'MCQ',
      'Numerical',
      'Assertion Reasoning',
      'Match the Following',
      'Conceptual Questions',
    ])
    .describe('The type of the quiz question.'),
  question: z.string().describe('The text of the quiz question.'),
  options:
    z.array(z.string())
      .optional()
      .describe('For MCQ or Match the Following questions, the possible options.'),
  correctAnswer: z.string().describe('The correct answer to the question.'),
  explanation:
    z.string()
      .describe('A detailed explanation for the correct answer.'),
  numericalSolutionSteps:
    z.array(z.string())
      .optional()
      .describe('For numerical problems, a step-by-step solution.'),
});

const GenerateQuizOutputSchema = z.array(QuizQuestionSchema).describe('An array of quiz questions.');
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(
  input: GenerateQuizInput
): Promise<GenerateQuizOutput> {
  return aiQuizGeneratorFlow(input);
}

const quizGeneratorPrompt = ai.definePrompt({
  name: 'quizGeneratorPrompt',
  input: {schema: GenerateQuizInputSchema},
  output: {schema: GenerateQuizOutputSchema},
  prompt: `You are an expert physics tutor. Your goal is to generate a custom practice quiz for a student.
The quiz should cover the topic: "{{topic}}".
The difficulty level should be: "{{difficulty}}".
Generate {{numberOfQuestions}} questions.
Include the following question types: {{#each questionTypes}}"{{this}}"{{#unless @last}}, {{/unless}}{{/each}}.

For each question:
1. Provide the question itself.
2. Specify its 'type' (e.g., MCQ, Numerical).
3. If it's an MCQ or Match the Following, provide an array of 'options'.
4. Provide the 'correctAnswer'.
5. Provide a detailed 'explanation' for the correct answer.
6. If it's a 'Numerical' question, include 'numericalSolutionSteps' as an array of step-by-step instructions.

Ensure the questions are challenging but fair for the specified difficulty and topic. Provide clear and concise explanations.
`,
});

const aiQuizGeneratorFlow = ai.defineFlow(
  {
    name: 'aiQuizGeneratorFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async input => {
    const {output} = await quizGeneratorPrompt(input);
    return output!;
  }
);
