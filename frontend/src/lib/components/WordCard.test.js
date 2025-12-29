import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/svelte';
import WordCard from '$lib/components/WordCard.svelte';

describe('WordCard Component', () => {
    it('renders word and definition', () => {
        const wordMock = {
            id: 1,
            word: 'TestWord',
            partOfSpeech: 'n',
            korean: '테스트',
            englishDefinition: 'Test definition',
            koreanDefinition: '테스트 정의',
            imageUrl: '/test.png'
        };

        render(WordCard, { word: wordMock });

        expect(screen.getByText('TestWord')).toBeTruthy();
        expect(screen.getByText('Test definition')).toBeTruthy();
    });
});
