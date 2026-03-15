import React, { Suspense } from 'react';
import VisitorForm from '@/components/VisitorForm';
import VisitorList from '@/components/VisitorList';

export default function AccessControlPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Controle de Acesso Facial</h1>
          <p className="text-gray-600 mt-2">Gerencie visitantes e acessos diários</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="md:col-span-1">
            <VisitorForm />
          </div>

          <div className="md:col-span-1">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Visitantes do Dia</h2>
            <Suspense fallback={<div className="text-center p-4">Carregando lista...</div>}>
              <VisitorList />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
