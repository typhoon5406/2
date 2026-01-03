export type Rarity = 'N' | 'R' | 'SR' | 'SSR' | 'UR' | 'LR';
export type Type = 'サイヤ人' | 'ナメック星人' | '地球人' | '人造人間' | '魔人' | 'フリーザ一族' | '神';

export interface Card {
  id: string;
  name: string;
  japaneseName: string;
  type: Type;
  rarity: Rarity;
  power: number;
  hp: number;
  attack: string;
  description: string;
  imageColor: string;
}
