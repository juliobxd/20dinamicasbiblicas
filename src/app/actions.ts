
'use server';

import {
  generateActivityIdeas,
  type GenerateActivityIdeasInput,
} from '@/ai/flows/generate-activity-ideas';

export async function getAIActivityIdeas(input: GenerateActivityIdeasInput) {
  try {
    const result = await generateActivityIdeas(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error generating AI ideas:', error);
    return { success: false, error: 'Não foi possível gerar as ideias no momento. Tente novamente mais tarde.' };
  }
}
