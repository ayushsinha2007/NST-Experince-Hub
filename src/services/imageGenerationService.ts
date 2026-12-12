import { AI_CREATOR_ITEMS, type AICreatorPrompt } from '../data/aiCreatorData';

export interface ImageGenerationResult {
  imageUrl: string;
  fallbackUrl: string;
  prompt: string;
  description: string;
  source: 'local-pregenerated' | 'live-api';
  providerNote: string;
}

/**
 * Provider contract so NST Experience Hub can seamlessly swap from
 * offline pre-generated artwork to a live image-generation API later.
 */
export interface ImageGenerationProvider {
  readonly id: string;
  generate(promptItem: AICreatorPrompt): Promise<ImageGenerationResult>;
}

class LocalPresetImageProvider implements ImageGenerationProvider {
  readonly id = 'local-preset-studio';

  async generate(promptItem: AICreatorPrompt): Promise<ImageGenerationResult> {
    return {
      imageUrl: promptItem.imagePath,
      fallbackUrl: promptItem.fallbackSvgPath,
      prompt: promptItem.promptText,
      description: promptItem.description,
      source: 'local-pregenerated',
      providerNote: 'Rendered instantly from local pre-generated studio gallery',
    };
  }
}

/**
 * Example live API adapter skeleton for future deployments.
 * Keep disabled during offline live events unless an API proxy is configured.
 */
export class LiveApiImageProvider implements ImageGenerationProvider {
  readonly id = 'live-api-adapter';
  private readonly endpointUrl: string;

  constructor(endpointUrl: string) {
    this.endpointUrl = endpointUrl;
  }

  async generate(promptItem: AICreatorPrompt): Promise<ImageGenerationResult> {
    const response = await fetch(this.endpointUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: promptItem.promptText,
        category: promptItem.category,
      }),
    });
    if (!response.ok) {
      throw new Error(`Live image API returned ${response.status}`);
    }
    const payload = (await response.json()) as { imageUrl?: string };
    return {
      imageUrl: payload.imageUrl || promptItem.imagePath,
      fallbackUrl: promptItem.fallbackSvgPath,
      prompt: promptItem.promptText,
      description: promptItem.description,
      source: 'live-api',
      providerNote: 'Generated via live API endpoint',
    };
  }
}

const activeProvider: ImageGenerationProvider = new LocalPresetImageProvider();

export async function generateStudioArtwork(
  promptItem: AICreatorPrompt
): Promise<ImageGenerationResult> {
  try {
    return await activeProvider.generate(promptItem);
  } catch {
    const fallback =
      AI_CREATOR_ITEMS.find((item) => item.id === promptItem.id) ?? promptItem;
    return {
      imageUrl: fallback.imagePath,
      fallbackUrl: fallback.fallbackSvgPath,
      prompt: fallback.promptText,
      description: fallback.description,
      source: 'local-pregenerated',
      providerNote: 'Offline fallback gallery active',
    };
  }
}
