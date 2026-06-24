/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type GameMode =
  | 'times_battle'       // Ժամանակների մարտ (Batalla de tiempos)
  | 'imperativo_challenge' // Հրամայական հրամաններ (Imperativo Challenge)
  | 'travel_espana'      // Ճանապարհորդություն Իսպանիայում (Viaje a España)
  | 'error_detective'    // Սխալների դետեկտիվ (Detective de errores)
  | 'secret_door'        // Գաղտնի դուռ (Puerta secreta)
  | 'rapid_response'     // Արագ պատասխան (Respuesta rápida)
  | 'who_am_i'           // Ո՞վ եմ ես (¿Quién soy?)
  | 'story_dice';        // Պատմության խորանարդիկներ (Dados de historia)

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  mode: GameMode;
  question: string;         // Question in Spanish
  translation: string;      // Armenian translation
  options: string[];        // 4 options in Spanish
  correctAnswer: string;    // The correct option
  explanation: string;      // Explanation in Armenian
  points: number;           // Standard score base (e.g. 10)
  difficulty: Difficulty;
  diceWords?: string[];     // Used specifically for Story Dice: 3 words
  diceTense?: string;       // Used specifically for Story Dice: 1 tense
}

export interface Player {
  id: 1 | 2;
  name: string;
  avatar: string; // Emoji or SVG
  color: string;  // Tailwind gradient or brand color
  score: number;
  streak: number; // For normal game or Secret Door
  correctAnswersCount: number;
}

export interface DictionaryItem {
  id: string;
  spanish: string;
  armenian: string;
  theme: string;
  example: string; // Standard example in Spanish with Armenian meaning
}

export interface GameSettings {
  selectedMode: GameMode | 'all';
  selectedDifficulty: Difficulty | 'all';
  questionsCount: number;
}
