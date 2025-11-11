
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

interface PlaceholderScreenProps {
  title: string;
  message: string;
}

const PlaceholderScreen: React.FC<PlaceholderScreenProps> = ({ title, message }) => {
  React.useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header type="page" />
      <main className="flex-grow flex items-center justify-center p-8">
        <div className="text-center max-w-lg mx-auto bg-white p-12 rounded-lg shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h1 className="mt-4 text-3xl font-bold text-gray-800">{title}</h1>
            <p className="mt-2 text-lg text-gray-600">{message}</p>
            <Link 
                to="/" 
                className="mt-8 inline-block px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
                Return to Menu
            </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PlaceholderScreen;
