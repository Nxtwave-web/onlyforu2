
export enum AppState {
  HOME = 'HOME',
  ENVELOPE = 'ENVELOPE',
  LETTER = 'LETTER',
  MUSE = 'MUSE',
  REPLY = 'REPLY'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
