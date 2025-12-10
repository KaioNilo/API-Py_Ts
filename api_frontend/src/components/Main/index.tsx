import React from 'react';
import styles from './Main.module.css';
import ProductList from '../ProductList';

const Main: React.FC = () => {
    return (
        <main>
            <h1 className={styles.title}>Cadastro e Listagem de Produtos</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Formulário Criação Produto - Post */}
            <section className="lg:col-span-1">
                <h2 className="text-xl font-semibold mb-4">Criar Novo Produto</h2>
 
            </section>

            {/* Lista de Produtos - Get */}
            <section className="lg:col-span-2">
                <h2 className="text-xl font-semibold mb-4">Produtos Cadastrados</h2>
                <ProductList />
            </section>

            </div>

        </main>
    );
};

export default Main;