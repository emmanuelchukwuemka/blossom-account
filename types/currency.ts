export interface Currency {
  id: number;
  code: string;
  name: string;
  symbol: string;
  decimal_places?: number;
  status: number;
  created_at?: Date;
  updated_at?: Date;
}
