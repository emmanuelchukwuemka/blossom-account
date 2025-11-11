export interface Unit {
  metadata: {
    moreDesc?: string;
    sizeGuide?: string;
  };
  id: number;
  product_id: number;
  name: string;
  value: string;
  price: string;
  stock: number;
  status: number;
  unitMedia: Array<{
    id: number;
    product_id: number;
    unit_id: number;
    url: string;
    type: string;
    description: string | null;
    status: number;
  }>;
}

export interface ProductSection {
  title: string;
  description: string;
  data: Unit[];
}

export type SelectedCombo = {
  [sectionTitle: string]: string;
};
