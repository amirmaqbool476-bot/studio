'use server';
/**
 * @fileOverview An AI-powered Socratic Physics Tutor that provides step-by-step hints
 * and explanations for physics problems without directly giving the answer.
 *
 * - socraticPhysicsTutor - A function that handles the Socratic tutoring process.
 * - SocraticPhysicsTutorInput - The input type for the socraticPhysicsTutor function.
 * - SocraticPhysicsTutorOutput - The return type for the socraticPhysicsTutor function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SocraticPhysicsTutorInputSchema = z.object({
  problemStatement: z.string().describe('The physics problem statement.'),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced']).describe('The difficulty level of the student, which influences hint complexity.'),
});
export type SocraticPhysicsTutorInput = z.infer<typeof SocraticPhysicsTutorInputSchema>;

const SocraticPhysicsTutorOutputSchema = z.object({
  hints: z.string().describe('Step-by-step Socratic hints to guide the student in solving the problem.'),
});
export type SocraticPhysicsTutorOutput = z.infer<typeof SocraticPhysicsTutorOutputSchema>;

export async function socraticPhysicsTutor(input: SocraticPhysicsTutorInput): Promise<SocraticPhysicsTutorOutput> {
  return socraticPhysicsTutorFlow(input);
}

const socraticPhysicsTutorPrompt = ai.definePrompt({
  name: 'socraticPhysicsTutorPrompt',
  input: { schema: SocraticPhysicsTutorInputSchema },
  output: { schema: SocraticPhysicsTutorOutputSchema },
  prompt: `You are an AI-powered Socratic Physics Tutor. Your primary goal is to guide the student to solve the given physics problem independently by asking leading questions and providing step-by-step hints, *without directly giving the final answer*.

Focus on helping the student understand the underlying physics concepts, apply relevant formulas, and develop problem-solving methodology. Break down the problem into smaller, manageable steps.

Adjust the level of detail and directness of your hints based on the student's stated difficulty level ('{{{difficulty}}}'). For 'Beginner', provide more foundational guidance. For 'Advanced', offer more conceptual nudges.

The student has provided the following physics problem:

Problem Statement: """{{{problemStatement}}}"""

Begin by providing the first Socratic hint or question. Structure your response as a series of hints that build upon each other.

Hints:`,
});

const socraticPhysicsTutorFlow = ai.defineFlow(
  {
    name: 'socraticPhysicsTutorFlow',
    inputSchema: SocraticPhysicsTutorInputSchema,
    outputSchema: SocraticPhysicsTutorOutputSchema,
  },
  async (input) => {
    const { output } = await socraticPhysicsTutorPrompt(input);
    return output!;
  }
);
