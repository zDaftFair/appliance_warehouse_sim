
import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PrimaryMenuButton: React.FC<{ to: string; children: React.ReactNode; icon: React.ReactNode }> = ({ to, children, icon }) => (
  <Link
    to={to}
    className="flex flex-col items-center justify-center w-72 h-48 bg-white rounded-lg shadow-lg hover:shadow-xl hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-1"
  >
    <div className="text-blue-600 mb-4">{icon}</div>
    <span className="text-2xl font-semibold text-gray-700 text-center px-4">{children}</span>
  </Link>
);

const SecondaryMenuButton: React.FC<{ to: string; children: React.ReactNode; icon: React.ReactNode }> = ({ to, children, icon }) => (
    <Link
      to={to}
      className="flex items-center justify-center text-center p-4 bg-white rounded-lg shadow-md hover:shadow-lg hover:bg-slate-50 transition-all duration-300 h-full flex-col"
    >
      <div className="text-blue-600 mb-2">{icon}</div>
      <span className="text-base font-medium text-gray-700">{children}</span>
    </Link>
  );

const MenuScreen: React.FC = () => {
    React.useEffect(() => {
        document.title = "SIMS - Main Menu";
    }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header type="menu" />
      <main className="flex-grow flex items-center justify-center p-8">
        <div className="flex flex-col items-center gap-12">
            
            {/* Primary Actions */}
            <div className="flex flex-wrap justify-center gap-10">
                <PrimaryMenuButton to="/new-appointment" icon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                }>
                    Create New Appointment
                </PrimaryMenuButton>
                <PrimaryMenuButton to="/search-customer" icon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4z" />
                    </svg>
                }>
                    Search/Edit Customer
                </PrimaryMenuButton>
            </div>
            
            {/* Secondary Actions */}
            <div className="w-full max-w-3xl">
                <h2 className="text-center text-lg font-semibold text-gray-600 uppercase tracking-wider mb-4">Tools & Support</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <SecondaryMenuButton to="/search-parts" icon={
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    }>
                        Search Parts Stock
                    </SecondaryMenuButton>
                    <SecondaryMenuButton to="/reporting" icon={
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V7a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    }>
                        Reporting
                    </SecondaryMenuButton>
                    <SecondaryMenuButton to="/contact-support" icon={
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    }>
                        Contact IT Support
                    </SecondaryMenuButton>
                </div>
            </div>

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MenuScreen;