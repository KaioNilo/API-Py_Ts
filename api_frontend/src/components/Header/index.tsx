import React from 'react';
import styles from './Header.module.css';

const Header: React.FC = () => {
    return (
        <header className={styles.header}>
            <div className="container mx-auto flex justify-between items-center">
                
                <h1 className="text-2xl font-bold tracking-wider">
                    ProductManager 📝
                </h1>
                
                <nav>
                    <a href="/" className="hover:text-gray-400 transition-colors">
                        Home
                    </a>
                </nav>
            </div>
        </header>
    );
};

export default Header;