
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import MenuScreen from './screens/MenuScreen';
import NewAppointmentScreen from './screens/NewAppointmentScreen';
import ContactSupportScreen from './screens/ContactSupportScreen';
import SearchPartsScreen from './screens/SearchPartsScreen';
import PlaceholderScreen from './screens/PlaceholderScreen';
import SearchCustomerScreen from './screens/SearchCustomerScreen';
import ReportingScreen from './screens/ReportingScreen';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<MenuScreen />} />
        <Route path="/new-appointment" element={<NewAppointmentScreen />} />
        <Route path="/contact-support" element={<ContactSupportScreen />} />
        <Route path="/search-parts" element={<SearchPartsScreen />} />
        <Route 
          path="/search-customer" 
          element={<SearchCustomerScreen />} 
        />
        <Route path="/reporting" element={<ReportingScreen />} />
      </Routes>
    </HashRouter>
  );
};

export default App;