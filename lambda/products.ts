export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
}

export const products: Product[] = [
  { id: '1', title: 'ProductOne', description: 'Short Product Description1', price: 24 },
  { id: '2', title: 'ProductTwo', description: 'Short Product Description2', price: 15 },
  { id: '3', title: 'ProductThree', description: 'Short Product Description3', price: 23 },
  { id: '4', title: 'ProductFour', description: 'Short Product Description4', price: 15 },
  { id: '5', title: 'ProductFive', description: 'Short Product Description5', price: 10 },
];
