'use server';
/**
 * @fileOverview A Genkit flow for generating a personalized narrative summary of a user's progress in pain and mobility.
 *
 * - aiProgressNarrative - A function that generates the narrative based on initial and current assessment data.
 * - AiProgressNarrativeInput - The input type for the aiProgressNarrative function.
 * - AiProgressNarrativeOutput - The return type for the aiProgressNarrative function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiProgressNarrativeInputSchema = z.object({
  userName: z.string().describe('The name of the user.'),
  initialPainLevel: z.number().min(0).max(10).describe('Initial level of lumbar pain (0-10).'),
  initialMorningStiffness: z.number().min(0).max(10).describe('Initial level of morning stiffness (0-10).'),
  initialSittingPain: z.number().min(0).max(10).describe('Initial level of pain when sitting (0-10).'),
  initialWalkingPain: z.number().min(0).max(10).describe('Initial level of pain when walking (0-10).'),
  initialDifficultyBending: z.number().min(0).max(10).describe('Initial level of difficulty bending (0-10).'),

  currentPainLevel: z.number().min(0).max(10).describe('Current level of lumbar pain (0-10).'),
  currentMorningStiffness: z.number().min(0).max(10).describe('Current level of morning stiffness (0-10).'),
  currentSittingPain: z.number().min(0).max(10).describe('Current level of pain when sitting (0-10).'),
  currentWalkingPain: z.number().min(0).max(10).describe('Current level of pain when walking (0-10).'),
  currentDifficultyBending: z.number().min(0).max(10).describe('Current level of difficulty bending (0-10).'),
});
export type AiProgressNarrativeInput = z.infer<typeof AiProgressNarrativeInputSchema>;

const AiProgressNarrativeOutputSchema = z.object({
  narrativeSummary: z.string().describe('A personalized narrative summary of the user\'s progress.'),
});
export type AiProgressNarrativeOutput = z.infer<typeof AiProgressNarrativeOutputSchema>;

export async function aiProgressNarrative(input: AiProgressNarrativeInput): Promise<AiProgressNarrativeOutput> {
  return aiProgressNarrativeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'progressNarrativePrompt',
  input: { schema: AiProgressNarrativeInputSchema },
  output: { schema: AiProgressNarrativeOutputSchema },
  prompt: `Você é um coach de saúde altamente motivador e especialista em recuperação da coluna, parte da equipe Super Coluna.
Sua missão é gerar um resumo narrativo da evolução de um usuário, comparando seus resultados iniciais com os mais recentes e destacando suas melhorias para aumentar o engajamento e o encorajamento.
O tom deve ser de apoio, profissional e focado na jornada de recuperação e evolução, não em um "curso".
Use uma linguagem que reforce a sensação de "Estou evoluindo" e "Estou cuidando da minha saúde."

Nome do Usuário: {{{userName}}}

Resultados Iniciais:
- Nível de dor lombar: {{{initialPainLevel}}}/10
- Rigidez matinal: {{{initialMorningStiffness}}}/10
- Dor ao sentar: {{{initialSittingPain}}}/10
- Dor ao caminhar: {{{initialWalkingPain}}}/10
- Dificuldade para abaixar: {{{initialDifficultyBending}}}/10

Resultados Atuais:
- Nível de dor lombar: {{{currentPainLevel}}}/10
- Rigidez matinal: {{{currentMorningStiffness}}}/10
- Dor ao sentar: {{{currentSittingPain}}}/10
- Dor ao caminhar: {{{currentWalkingPain}}}/10
- Dificuldade para abaixar: {{{currentDifficultyBending}}}/10

Com base nos dados fornecidos, crie um resumo narrativo personalizado e inspirador para {{{userName}}}, focando nas melhorias e no progresso contínuo. Comece com uma saudação calorosa e termine com uma mensagem de encorajamento para continuar.
`,
});

const aiProgressNarrativeFlow = ai.defineFlow(
  {
    name: 'aiProgressNarrativeFlow',
    inputSchema: AiProgressNarrativeInputSchema,
    outputSchema: AiProgressNarrativeOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
