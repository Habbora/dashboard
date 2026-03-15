import React from 'react';
import { getDailyVisitors } from '@/app/access-control/actions';

export default async function VisitorList() {
  const logs = await getDailyVisitors();

  if (logs.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        Nenhum acesso registrado hoje.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
        <h3 className="text-lg font-semibold text-gray-800">Acessos de Hoje</h3>
      </div>
      <ul className="divide-y divide-gray-200">
        {logs.map((log) => (
          <li key={log.id} className="p-4 hover:bg-gray-50 flex items-center gap-4">
            <div className="flex-shrink-0 h-12 w-12">
              <img 
                className="h-12 w-12 rounded-full object-cover border border-gray-200" 
                src={log.visitor.photo} 
                alt={log.visitor.name} 
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {log.visitor.name}
              </p>
              <p className="text-sm text-gray-500 truncate">
                CPF: {log.visitor.cpf}
              </p>
            </div>
            <div className="text-sm text-gray-500">
              {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
