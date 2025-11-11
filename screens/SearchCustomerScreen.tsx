
import React, { useState, useMemo } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Data based on the provided service records sample
const allServiceRecords = [
    {
        id: 1,
        dateCalled: '1/6',
        dateOfService: '1/6',
        applianceType: 'Refrigerator',
        serialNumber: 'KN-78-215-896',
        partsNeeded: 'KN-1256',
        technician: 'Robles',
        customerName: 'Sophie Goldberg',
        customerAddress: '123 Main St, Hopkinton, MA',
        customerPhone: '508-555-1256',
    },
    {
        id: 2,
        dateCalled: '1/6',
        dateOfService: '1/7',
        applianceType: 'Dishwasher',
        serialNumber: 'WP-55-311-698',
        partsNeeded: 'WP-1788',
        technician: 'Wong',
        customerName: 'Mitch Chu',
        customerAddress: '5525 Winter Rd, Medford, MA',
        customerPhone: '617-555-9898',
    },
    {
        id: 3,
        dateCalled: '1/7',
        dateOfService: '1/7',
        applianceType: 'Refrigerator',
        serialNumber: 'WP-78-956-694',
        partsNeeded: 'WP-8877',
        technician: 'Henson',
        customerName: 'Jamie Fernandez',
        customerAddress: '2 Hope St, Hull, MA',
        customerPhone: '617-555-4125',
    },
    {
        id: 4,
        dateCalled: '1/8',
        dateOfService: '1/10',
        applianceType: 'Microwave',
        serialNumber: 'AB-99-357-753',
        partsNeeded: 'AB-3321',
        technician: 'Wong',
        customerName: 'Mike Singh',
        customerAddress: '15 Arch St, Tewksbury, MA',
        customerPhone: '508-555-3596',
    },
    {
        id: 5,
        dateCalled: '1/9',
        dateOfService: '1/9',
        applianceType: 'Washing machine',
        serialNumber: 'GE-10-122-542',
        partsNeeded: 'GE-2119',
        technician: 'Robles',
        customerName: 'George Kostanza',
        customerAddress: '369 Pike Circle, Danvers, MA',
        customerPhone: '508-555-6235',
    },
    {
        id: 6,
        dateCalled: '1/9',
        dateOfService: '1/10',
        applianceType: 'Dishwasher',
        serialNumber: 'KN-55-396-477',
        partsNeeded: 'KN-5511',
        technician: 'Robles',
        customerName: 'Felicia Parkinson',
        customerAddress: '50 Central Ave, Hopedale, MA',
        customerPhone: '508-555-2144',
    },
];

const SearchCustomerScreen: React.FC = () => {
    React.useEffect(() => {
        document.title = "Search/Edit Customer";
    }, []);

    const [searchTerm, setSearchTerm] = useState('');
    const [showResults, setShowResults] = useState(false);

    const filteredRecords = useMemo(() => {
        if (!searchTerm.trim()) {
            return [];
        }
        const lowercasedFilter = searchTerm.toLowerCase();
        return allServiceRecords.filter(record =>
            record.customerName.toLowerCase().includes(lowercasedFilter) ||
            record.customerPhone.toLowerCase().includes(lowercasedFilter) ||
            record.customerAddress.toLowerCase().includes(lowercasedFilter) ||
            record.serialNumber.toLowerCase().includes(lowercasedFilter)
        );
    }, [searchTerm]);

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
                <div className="max-w-7xl mx-auto bg-white p-8 rounded-lg shadow-lg">
                    <h1 className="text-3xl font-bold text-gray-800 mb-6">Search/Edit Customer</h1>
                    
                    <form onSubmit={handleSearch} className="flex items-center gap-4 mb-8 p-4 bg-slate-50 rounded-md border">
                        <label htmlFor="search" className="font-medium text-gray-700">Search by Name, Phone, Address, or Serial #:</label>
                        <input
                            type="text"
                            id="search"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                if (!e.target.value.trim()) {
                                    setShowResults(false);
                                }
                            }}
                            className="flex-grow px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Enter search term..."
                        />
                        <button type="submit" className="flex items-center px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                             </svg>
                            Search
                        </button>
                    </form>

                    {showResults && (
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                                Search Results for "{searchTerm}"
                            </h2>
                            {filteredRecords.length > 0 ? (
                                <div className="overflow-x-auto border rounded-lg">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer Name</th>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Appliance</th>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Serial #</th>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service Date</th>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Technician</th>
                                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="bg-white divide-y divide-gray-200">
                                            {filteredRecords.map((record) => (
                                                <tr key={record.id}>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{record.customerName}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.customerPhone}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.customerAddress}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.applianceType}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.serialNumber}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.dateOfService}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.technician}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                                        <button onClick={() => alert(`Editing record for ${record.customerName}`)} className="text-blue-600 hover:text-blue-900">Edit</button>
                                                        <button onClick={() => alert(`Viewing details for ${record.customerName}`)} className="text-indigo-600 hover:text-indigo-900">Details</button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="text-center py-10 px-6 bg-gray-50 rounded-lg">
                                    <p className="text-gray-500">No records found matching your search criteria.</p>
                                </div>
                            )}
                        </div>
                    )}

                </div>
            </main>
            <Footer />
        </div>
    );
};

export default SearchCustomerScreen;
