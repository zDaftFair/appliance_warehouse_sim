
import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const NewAppointmentScreen: React.FC = () => {
    React.useEffect(() => {
        document.title = "Create New Appointment";
    }, []);

  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    address: '',
    applianceType: '',
    serviceDate: '',
    timeSlot: '',
    problemDescription: '',
    purchasedFromAW: false,
    hasServicePlan: false,
    technician: '',
  });

  const [costMessage, setCostMessage] = useState('Please specify purchase and service plan status.');

  useEffect(() => {
    if (formData.purchasedFromAW && formData.hasServicePlan) {
      setCostMessage('Result: Customer only pays cost of parts.');
    } else {
      setCostMessage('Result: Customer must pay full service & parts cost.');
    }
  }, [formData.purchasedFromAW, formData.hasServicePlan]);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
        const { checked } = e.target as HTMLInputElement;
        setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Appointment submitted!');
    // Here you would typically send data to a server
    console.log(formData);
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header type="page" />
      <main className="flex-grow p-8">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-4">Create New Appointment</h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <fieldset className="border p-4 rounded-md">
              <legend className="text-xl font-semibold text-gray-700 px-2">Customer Information</legend>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div>
                  <label htmlFor="customerName" className="block text-sm font-medium text-gray-700">Customer Name:</label>
                  <input type="text" id="customerName" name="customerName" value={formData.customerName} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div>
                  <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">Phone Number:</label>
                  <input type="tel" id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address:</label>
                  <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
              </div>
            </fieldset>

            <fieldset className="border p-4 rounded-md">
              <legend className="text-xl font-semibold text-gray-700 px-2">Service Details</legend>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                <div>
                  <label htmlFor="applianceType" className="block text-sm font-medium text-gray-700">Appliance Type:</label>
                  <select id="applianceType" name="applianceType" value={formData.applianceType} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required>
                    <option value="">Select an appliance</option>
                    <option>Refrigerator</option>
                    <option>Washer</option>
                    <option>Dryer</option>
                    <option>Stove</option>
                    <option>Oven</option>
                    <option>Dishwasher</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="serviceDate" className="block text-sm font-medium text-gray-700">Requested Service Date:</label>
                  <input type="date" id="serviceDate" name="serviceDate" value={formData.serviceDate} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div>
                  <label htmlFor="timeSlot" className="block text-sm font-medium text-gray-700">Requested Time Slot:</label>
                  <select id="timeSlot" name="timeSlot" value={formData.timeSlot} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required>
                    <option value="">Select a time slot</option>
                    <option>8am - 12pm</option>
                    <option>12pm - 4pm</option>
                    <option>4pm - 8pm</option>
                  </select>
                </div>
              </div>
              <div className="mt-6">
                <label htmlFor="problemDescription" className="block text-sm font-medium text-gray-700">Problem Description:</label>
                <textarea id="problemDescription" name="problemDescription" rows={4} value={formData.problemDescription} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
              </div>
            </fieldset>

            <fieldset className="border p-4 rounded-md">
                <legend className="text-xl font-semibold text-gray-700 px-2">Billing & Assignment</legend>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                    <div className="space-y-4">
                        <div className="flex items-start">
                            <div className="flex items-center h-5">
                                <input id="purchasedFromAW" name="purchasedFromAW" type="checkbox" checked={formData.purchasedFromAW} onChange={handleChange} className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded" />
                            </div>
                            <div className="ml-3 text-sm">
                                <label htmlFor="purchasedFromAW" className="font-medium text-gray-700">Appliance purchased at Appliance Warehouse?</label>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="flex items-center h-5">
                                <input id="hasServicePlan" name="hasServicePlan" type="checkbox" checked={formData.hasServicePlan} onChange={handleChange} className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded" />
                            </div>
                            <div className="ml-3 text-sm">
                                <label htmlFor="hasServicePlan" className="font-medium text-gray-700">Customer has an active service plan?</label>
                            </div>
                        </div>
                        <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-500 rounded-r-lg">
                            <p className="text-sm font-semibold text-blue-800">{costMessage}</p>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="technician" className="block text-sm font-medium text-gray-700">Assign Technician:</label>
                        <select id="technician" name="technician" value={formData.technician} onChange={handleChange} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required>
                            <option value="">Select a technician</option>
                            <option>Robles</option>
                            <option>Wong</option>
                            <option>Henson</option>
                        </select>
                    </div>
                </div>
            </fieldset>


            <div className="flex justify-end space-x-4 pt-4">
              <button type="button" className="px-6 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500">Cancel</button>
              <button type="submit" className="px-6 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">Submit Appointment</button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NewAppointmentScreen;