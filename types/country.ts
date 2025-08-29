export interface Country {
  id: number;
  name: string;
  iso2: string;
  iso3: string;
  region_id: number;
  currency_id: number;
  flag?: string | null;
  status: number;
  created_at?: Date;
  updated_at?: Date;
}
