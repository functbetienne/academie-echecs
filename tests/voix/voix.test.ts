import { describe, expect, it } from 'vitest';
import { choisirVoix, decouperPhrases, voixFrancaises } from '../../src/voix/voix';

const v = (name: string, lang = 'fr-FR') => ({ name, lang }) as SpeechSynthesisVoice;

describe('voixFrancaises', () => {
  it('garde le français et met Premium puis Améliorée en tête', () => {
    const liste = voixFrancaises([v('Samantha', 'en-US'), v('Jacques'), v('Thomas (Améliorée)'), v('Audrey (Premium)'), v('Amélie', 'fr-CA')]);
    expect(liste.map((x) => x.name)).toEqual(['Audrey (Premium)', 'Thomas (Améliorée)', 'Jacques', 'Amélie']);
  });

  it('reconnaît aussi les libellés anglais Enhanced', () => {
    expect(voixFrancaises([v('Thomas'), v('Thomas (Enhanced)')])[0].name).toBe('Thomas (Enhanced)');
  });

  it('écarte les voix de fantaisie du Mac', () => {
    expect(voixFrancaises([v('Grandma (Français (France))'), v('Rocko (Français (France))'), v('Thomas')]).map((x) => x.name)).toEqual(['Thomas']);
  });
});

describe('choisirVoix', () => {
  const liste = [v('Jacques'), v('Audrey (Premium)')];
  it('reprend la voix enregistrée si elle existe encore', () => {
    expect(choisirVoix(liste, 'Jacques')?.name).toBe('Jacques');
  });
  it('sinon prend la meilleure voix française', () => {
    expect(choisirVoix(liste, 'Disparue')?.name).toBe('Audrey (Premium)');
    expect(choisirVoix(liste, null)?.name).toBe('Audrey (Premium)');
  });
  it('renvoie null sans voix française', () => {
    expect(choisirVoix([v('Samantha', 'en-US')], null)).toBeNull();
  });
});

describe('decouperPhrases', () => {
  it('coupe aux fins de phrase', () => {
    expect(decouperPhrases('Une phrase. Une autre ! Et une question ?')).toEqual(['Une phrase.', 'Une autre !', 'Et une question ?']);
  });
  it('coupe une phrase trop longue aux virgules', () => {
    const longue = Array.from({ length: 30 }, (_, i) => `morceau ${i}`).join(', ') + '.';
    const morceaux = decouperPhrases(longue, 80);
    expect(morceaux.length).toBeGreaterThan(1);
    for (const m of morceaux) expect(m.length).toBeLessThanOrEqual(80);
    expect(morceaux.join(' ').replace(/\s+/g, ' ')).toBe(longue);
  });
  it('ignore les morceaux vides', () => {
    expect(decouperPhrases('   ')).toEqual([]);
  });
});
