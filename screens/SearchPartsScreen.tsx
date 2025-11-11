
import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const SearchPartsScreen: React.FC = () => {
    React.useEffect(() => {
        document.title = "Search Parts Stock";
    }, []);

  const [searchTerm, setSearchTerm] = useState('');
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setShowResults(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header type="page" />
      <main className="flex-grow p-8">
        <div className="max-w-5xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Search Parts Stock</h1>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex items-center gap-4 mb-8 p-4 bg-slate-50 rounded-md border">
            <label htmlFor="search" className="font-medium text-gray-700">Enter Part # or Name:</label>
            <input
              type="text"
              id="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-grow px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Water Filter 88-123"
            />
            <button type="submit" className="flex items-center px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
              Search
            </button>
          </form>

          {/* Results Area */}
          {showResults && (
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Results for "{searchTerm}"</h2>
              <div className="overflow-x-auto border rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Part #</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Qty on Hand</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">88-123</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Ice Maker Filter XF100</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">17</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Warehouse B-12</td>
                    </tr>
                    {/* More rows could be added here */}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SearchPartsScreen;
