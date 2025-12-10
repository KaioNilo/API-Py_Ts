import React, { useState, useEffect, useCallback } from 'react';
import api from '../../api/axios';
import { type Product } from '../../types/Product'; 

const ProductList: React.FC = () => {
    // Estado para lista
    const [products, setProducts] = useState<Product[]>([]);
    // Estado para carregamento
    const [isLoading, setIsLoading] = useState<boolean>(true); 
    // Estado para erros
    const [error, setError] = useState<string | null>(null);

    // Função GET
    const fetchProducts = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await api.get('/api_rest/products/'); 
            
            setProducts(response.data); 
        } catch (err) {
            console.error("Erro ao buscar produtos:", err);
            setError("Falha ao carregar a lista de produtos. Verifique a API e as configurações de CORS.");
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Efeito carregar produtos
    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]); 


    // Renderização Condicional e Exibição

    if (isLoading) {
        return <div className="text-center p-8 text-gray-500">Carregando produtos...</div>;
    }

    if (error) {
        return <div className="text-center p-8 text-red-600 border border-red-300 bg-red-50 rounded-lg">{error}</div>;
    }

    if (products.length === 0) {
        return <div className="text-center p-8 text-gray-500 border border-gray-300 bg-gray-50 rounded-lg">Nenhum produto cadastrado. Crie um novo ao lado!</div>;
    }

    // Renderização da Lista
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden transition-shadow hover:shadow-xl">
                    
                    {/* Imagem */}
                    <img 
                        src={product.image || 'https://via.placeholder.com/400x200?text=Sem+Imagem'} 
                        alt={product.name} 
                        className="w-full h-48 object-cover" 
                    />
                    
                    {/* Detalhes */}
                    <div className="p-4">
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                        
                        <p className="text-2xl font-extrabold text-indigo-600 mb-3">
                            R$ {parseFloat(product.price).toFixed(2).replace('.', ',')}
                        </p>
                        
                        <p className="text-gray-600 text-sm line-clamp-2">{product.description}</p>
                    </div>
                    
                </div>
            ))}
        </div>
    );
};

export default ProductList;