'use server';
/**
 * @fileOverview Provides personalized feedback and insights to users based on their initial assessment and daily check-ins.
 *
 * - personalizedSpinalFeedback - A function that generates personalized feedback for the user.
 * - PersonalizedSpinalFeedbackInput - The input type for the personalizedSpinalFeedback function.
 * - PersonalizedSpinalFeedbackOutput - The return type for the personalizedSpinalFeedback function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PersonalizedSpinalFeedbackInputSchema = z.object({
  userName: z.string().describe('The name of the user for personalization.'),
  initialAssessment: z.object({
    painLevel: z.number().min(0).max(10).describe('Initial pain level (0-10).'),
    morningPain: z.number().min(0).max(10).describe('Initial pain upon waking (0-10).'),
    sittingPain: z.number().min(0).max(10).describe('Initial pain when sitting (0-10).'),
    walkingPain: z.number().min(0).max(10).describe('Initial pain when walking (0-10).'),
    morningStiffness: z.number().min(0).max(10).describe('Initial morning stiffness (0-10).'),
    difficultyBending: z.number().min(0).max(10).describe('Initial difficulty bending (0-10).'),
  }).describe('The user\'s initial assessment results.'),
  dailyCheckIns: z.array(z.object({
    date: z.string().describe('Date of the check-in (YYYY-MM-DD).'),
    lumbarStatus: z.enum(['Muito melhor', 'Melhor', 'Igual', 'Pior', 'Muito pior']).describe('User\'s self-reported lumbar status.'),
  })).describe('A history of daily check-ins from the user.'),
});
export type PersonalizedSpinalFeedbackInput = z.infer<typeof PersonalizedSpinalFeedbackInputSchema>;

const PersonalizedSpinalFeedbackOutputSchema = z.object({
  feedbackMessage: z.string().describe('A personalized and motivational message for the user.'),
  overallProgressSummary: z.string().describe('A summary of the user\'s overall progress since the initial assessment.'),
  insights: z.array(z.string()).describe('Key insights or recommendations based on the user\'s data.'),
});
export type PersonalizedSpinalFeedbackOutput = z.infer<typeof PersonalizedSpinalFeedbackOutputSchema>;

export async function personalizedSpinalFeedback(input: PersonalizedSpinalFeedbackInput): Promise<PersonalizedSpinalFeedbackOutput> {
  return personalizedSpinalFeedbackFlow(input);
}

const feedbackPrompt = ai.definePrompt({
  name: 'personalizedSpinalFeedbackPrompt',
  input: { schema: PersonalizedSpinalFeedbackInputSchema },
  output: { schema: PersonalizedSpinalFeedbackOutputSchema },
  prompt: `Você é um coach de saúde especializado em recuperação da coluna vertebral e um especialista em bem-estar.
Seu objetivo é fornecer feedback personalizado, motivador e compreensivo para o usuário, reforçando sua jornada de recuperação.
Evite jargões médicos complexos e foque na percepção de evolução e segurança do usuário.

Com base nas seguintes informações do usuário, crie uma mensagem de feedback, um resumo do progresso geral e insights claros:

Nome do Usuário: {{{userName}}}

Avaliação Inicial:
  Nível de Dor: {{{initialAssessment.painLevel}}}/10
  Dor ao Acordar: {{{initialAssessment.morningPain}}}/10
  Dor ao Sentar: {{{initialAssessment.sittingPain}}}/10
  Dor ao Caminhar: {{{initialAssessment.walkingPain}}}/10
  Rigidez Matinal: {{{initialAssessment.morningStiffness}}}/10
  Dificuldade para Abaixar: {{{initialAssessment.difficultyBending}}}/10

Check-ins Diários:
{{#if dailyCheckIns}}
{{#each dailyCheckIns}}
  - Data: {{{date}}}, Status Lombar: {{{lumbarStatus}}}
{{/each}}
{{else}}
  Nenhum check-in diário registrado ainda.
{{/if}}

Por favor, forneça o feedback no seguinte formato:

feedbackMessage: Uma mensagem calorosa e encorajadora que ressalta o esforço do usuário e o progresso percebido.
overallProgressSummary: Um breve resumo de como o usuário evoluiu desde o início, destacando as áreas de melhoria ou as que precisam de mais atenção.
insights: Uma lista de 1-2 insights práticos ou pontos de reflexão para o usuário continuar em sua jornada.

Lembre-se da persona:
"Estou seguro."
"Estou cuidando da minha saúde."
"Estou melhorando a cada dia."
`,
});

const personalizedSpinalFeedbackFlow = ai.defineFlow(
  {
    name: 'personalizedSpinalFeedbackFlow',
    inputSchema: PersonalizedSpinalFeedbackInputSchema,
    outputSchema: PersonalizedSpinalFeedbackOutputSchema,
  },
  async (input) => {
    const { output } = await feedbackPrompt(input);
    return output!;
  }
);
