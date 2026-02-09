'use client';
import { useEffect, useState } from 'react';
import { apiFetch } from '@/app/lib/api';

export default function ProductsPage() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        apiFetch('/products')
            .then(data => setProducts(data))
            .catch(err => console.error("Error al traer productos:", err));
    }, []);

    return (
        <div className="p-8 bg-gray-50 min-h-screen text-gray-900">
            <h1 className="text-3xl font-bold mb-8 text-blue-800">Portafolio de Productos</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {products.map((product: any) => (
                    <div key={product.id} className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                        <h2 className="text-xl font-bold text-gray-800">{product.name}</h2>
                        <p className="text-gray-600 mt-2">{product.description}</p>
                        <div className="mt-4 flex justify-between items-center">
                            <span className="text-xs font-bold px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                                {product.type}
                            </span>
                            <button className="text-blue-600 font-medium hover:underline">Ver más</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}