
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { Icons } from '../constants';

interface LoginProps {
  onLogin: (user: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validação básica
    if (!email || !password) {
        setIsLoading(false);
        setError('Por favor, preencha todos os campos.');
        return;
    }

    // Simulação de delay de API
    setTimeout(() => {
      let role = UserRole.EMPLOYEE;
      let userName = '';
      
      // Lógica de Autenticação Admin Específica
      if (email === 'rh@vuft.com.br') {
          if (password === 'VUFT@223344@') {
              role = UserRole.ADMIN;
              userName = 'Administrador RH';
          } else {
              setIsLoading(false);
              setError('Senha incorreta para o administrador.');
              return;
          }
      } else {
          // Qualquer outro email entra como funcionário para fins de teste
          role = UserRole.EMPLOYEE;
          // Capitaliza a primeira parte do email para usar como nome
          const namePart = email.split('@')[0];
          userName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
      }
      
      setIsLoading(false);

      onLogin({
        id: `U-${Date.now()}`,
        name: userName,
        email: email,
        role: role,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=${role === UserRole.ADMIN ? '4f46e5' : '10b981'}&color=fff`
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 animate-fade-in">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl">N</div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Nexus RH
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Acesse sua conta corporativa
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl sm:rounded-lg sm:px-10 border border-gray-100">
          <form className="space-y-6" onSubmit={handleLogin}>
            
            {error && (
                <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm text-center border border-red-100 flex items-center justify-center gap-2">
                    <Icons.X className="w-4 h-4" /> {error}
                </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Corporativo
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="ex: rh@vuft.com.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Senha
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                  Lembrar-me
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">
                  Esqueceu a senha?
                </a>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all"
              >
                {isLoading ? 'Autenticando...' : 'Entrar'}
              </button>
            </div>
          </form>

          <div className="mt-6">
             <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-400">
                    Segurança e Privacidade
                  </span>
                </div>
              </div>
              <div className="mt-4 flex justify-center gap-4 text-xs text-gray-400">
                  <div className="flex items-center gap-1">
                      <Icons.Lock className="w-3 h-3" /> Conexão Segura SSL
                  </div>
                  <div className="flex items-center gap-1">
                       <Icons.CheckCircle className="w-3 h-3" /> Dados Criptografados
                  </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};
