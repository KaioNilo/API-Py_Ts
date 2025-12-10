export interface Product {
    id?: number;
    name: string;
    description: string;
    price: string;
    image: string; 
}

// Tipo para estado do formulário
export type NewProductForm = Omit<Product, 'id'>;