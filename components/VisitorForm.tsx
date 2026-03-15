'use client';

import React, { useState, useTransition } from 'react';
import Camera from './Camera';
import { createVisitor, getVisitorByCpf } from '@/app/access-control/actions';

export default function VisitorForm() {
  const [cpf, setCpf] = useState('');
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState('');
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    if (!cpf) return;
    setIsLoading(true);
    setMessage('');
    try {
      const visitor = await getVisitorByCpf(cpf);
      if (visitor) {
        setName(visitor.name);
        setPhoto(visitor.photo); // If we want to show existing photo
        setMessage('Visitante encontrado!');
      } else {
        setMessage('Visitante não encontrado. Preencha os dados para cadastrar.');
        setName('');
        setPhoto('');
      }
    } catch (error) {
      console.error(error);
      setMessage('Erro ao buscar visitante.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !cpf || !photo) {
      setMessage('Preencha todos os campos e tire uma foto.');
      return;
    }

    startTransition(async () => {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('cpf', cpf);
      formData.append('photo', photo);

      const result = await createVisitor(formData);
      if (result.success) {
        setMessage('Visitante registrado com sucesso!');
        // Reset form
        setName('');
        setCpf('');
        setPhoto('');
      } else {
        setMessage(result.error || 'Erro ao registrar visitante.');
      }
    });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md max-w-2xl mx-auto mb-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Novo Acesso / Cadastro</h2>
      
      <div className="space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="CPF"
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
            className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="button"
            onClick={handleSearch}
            disabled={isLoading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {isLoading ? 'Buscando...' : 'Buscar'}
          </button>
        </div>

        <div>
          <input
            type="text"
            placeholder="Nome Completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="border-t border-gray-200 pt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Foto do Visitante</label>
          {photo ? (
            <div className="flex flex-col items-center">
              <img src={photo} alt="Visitor" className="w-64 h-48 object-cover rounded mb-2 border" />
              <button 
                onClick={() => setPhoto('')}
                className="text-sm text-red-600 hover:text-red-800"
              >
                Remover foto
              </button>
            </div>
          ) : (
            <Camera onCapture={setPhoto} />
          )}
        </div>

        {message && (
          <div className={`p-3 rounded ${message.includes('sucesso') ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
            {message}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={isPending || !name || !cpf || !photo}
          className="w-full py-3 bg-green-600 text-white font-bold rounded hover:bg-green-700 disabled:opacity-50 transition-colors"
        >
          {isPending ? 'Registrando...' : 'Registrar Acesso'}
        </button>
      </div>
    </div>
  );
}
