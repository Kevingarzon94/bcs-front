'use client';
import { useState, useEffect } from 'react';
import { apiFetch } from '@/app/lib/api';

export default function OnboardingPage() {
    const [formData, setFormData] = useState({
        name: '', document: '', email: '', initialAmount: 0
    });
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchRequests = async () => {
        try {
            const data = await apiFetch('/onboarding');
            setRequests(data);
        } catch (err) {
            console.error("Error cargando solicitudes", err);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await apiFetch('/onboarding', {
                method: 'POST',
                body: JSON.stringify({
                    ...formData,
                    initialAmount: Number(formData.initialAmount)
                }),
            });
            setFormData({ name: '', document: '', email: '', initialAmount: 0 });
            (e.target as HTMLFormElement).reset();
            await fetchRequests();
            alert('¡Solicitud creada con éxito!');
        } catch (err: any) {
            alert('Error: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-6xl mx-auto min-h-screen bg-gray-100 text-gray-900">
            <h1 className="text-3xl font-bold mb-8 text-blue-900">Gestión de Onboarding</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 space-y-4">
                        <h2 className="font-bold text-xl text-gray-800 border-b pb-3">Nueva Solicitud</h2>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Nombre Completo</label>
                            <input
                                required
                                placeholder="Ej. Kevin"
                                className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Documento</label>
                            <input
                                required
                                placeholder="Número de identidad"
                                className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                                onChange={(e) => setFormData({ ...formData, document: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Correo Electrónico</label>
                            <input
                                required
                                type="email"
                                placeholder="correo@ejemplo.com"
                                className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Monto Inicial</label>
                            <input
                                required
                                type="number"
                                placeholder="0.00"
                                className="w-full p-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                                onChange={(e) => setFormData({ ...formData, initialAmount: Number(e.target.value) })}
                            />
                        </div>

                        <button
                            disabled={loading}
                            className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 active:transform active:scale-95 disabled:bg-gray-400 transition-all shadow-md"
                        >
                            {loading ? 'Enviando...' : 'Registrar Cliente'}
                        </button>
                    </form>
                </div>

                <div className="lg:col-span-2">
                    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-bold tracking-wider">
                                    <th className="p-4 border-b">Nombre</th>
                                    <th className="p-4 border-b">Documento</th>
                                    <th className="p-4 border-b">Monto</th>
                                    <th className="p-4 border-b text-center">Estado</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {requests.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="p-10 text-center text-gray-400 italic">No hay solicitudes registradas</td>
                                    </tr>
                                ) : (
                                    requests.map((req: any) => (
                                        <tr key={req.id || req.onboardingId} className="hover:bg-blue-50/50 transition-colors">
                                            <td className="p-4 text-gray-800 font-medium">{req.name}</td>
                                            <td className="p-4 text-gray-600">{req.document}</td>
                                            <td className="p-4 text-gray-900 font-semibold">${req.initialAmount?.toLocaleString()}</td>
                                            <td className="p-4 text-center">
                                                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full border border-green-200">
                                                    {req.status || 'REQUESTED'} [cite: 19]
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}