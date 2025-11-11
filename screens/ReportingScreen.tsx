
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ReportCard: React.FC<{ title: string; description: string; }> = ({ title, description }) => (
  <div className="bg-slate-50 p-6 rounded-lg border h-full flex flex-col">
    <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
    <p className="mt-2 text-gray-600 flex-grow">{description}</p>
    <button
      disabled
      className="mt-4 px-4 py-2 text-sm font-medium text-white bg-blue-400 rounded-md cursor-not-allowed w-full"
      aria-label={`Generate ${title} report (feature coming soon)`}
    >
      Generate Report
    </button>
  </div>
);

const ReportingScreen: React.FC = () => {
    React.useEffect(() => {
        document.title = "System Reports";
    }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header type="page" />
      <main className="flex-grow p-8">
        <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-4">System Reporting</h1>
          
          <p className="mb-8 text-gray-600">
            Generate reports to analyze service performance, track transactions, and identify operational issues.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ReportCard 
              title="Summary Report"
              description="High-level overview of key performance indicators, such as jobs completed, revenue, and customer satisfaction."
            />
            <ReportCard 
              title="Detail Report"
              description="Transaction-level logs of all service calls, parts used, and technician activities for a specific period."
            />
            <ReportCard 
              title="Exception Report"
              description="Flags operational anomalies, such as parts inventory falling below reorder levels or jobs that are repeatedly delayed."
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ReportingScreen;
