export interface ProductListCategoriesName {
  id: number;
  name: string;
  page: string;
  list:ProductListCategoriesNameList[] | any
}

export interface ProductListCategoriesNameList {
  id: number;
  parentNameId: number;
  parentName: string;
  name: string;
  searchKeyword: string;
}
