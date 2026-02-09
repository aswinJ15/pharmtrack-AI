import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Emergency = () => {
  const [hospitals, setHospitals] = useState([]);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState(null);

  useEffect(() => {
    getUserLocation();
    fetchEmergencyContacts();
  }, []);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          fetchNearbyHospitals(position.coords.latitude, position.coords.longitude);
        },
        (error) => {
          console.error('Error getting location:', error);
          setLoading(false);
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
      setLoading(false);
    }
  };

  const fetchNearbyHospitals = async (lat, lng) => {
    try {
      // This would be your actual API call to Google Places API
      const response = await axios.get(`/api/hospitals/nearby?lat=${lat}&lng=${lng}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      setHospitals(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching hospitals:', error);
      setLoading(false);
    }
  };

  const fetchEmergencyContacts = async () => {
    try {
      const response = await axios.get('/api/users/profile', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      setEmergencyContacts(response.data.emergencyContacts || []);
    } catch (error) {
      console.error('Error fetching emergency contacts:', error);
    }
  };

  const sendEmergencyAlert = async () => {
    try {
      await axios.post('/api/emergency/alert', {
        location,
        contacts: emergencyContacts
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      alert('Emergency alerts have been sent to your contacts');
    } catch (error) {
      console.error('Error sending emergency alert:', error);
      alert('Failed to send emergency alerts');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Emergency SOS Button */}
      <div className="text-center mb-8">
        <button
          onClick={sendEmergencyAlert}
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          <svg className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          SOS Emergency
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Nearby Hospitals */}
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Nearby Hospitals
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              Hospitals in your vicinity that you can reach out to in case of emergency.
            </p>
          </div>
          <div className="border-t border-gray-200">
            {loading ? (
              <div className="p-4 text-center">Loading nearby hospitals...</div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {hospitals.map((hospital) => (
                  <li key={hospital.id} className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">
                          {hospital.name}
                        </h4>
                        <p className="mt-1 text-sm text-gray-500">
                          {hospital.address}
                        </p>
                      </div>
                      <div className="ml-4">
                        <a
                          href={`tel:${hospital.phone}`}
                          className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                        >
                          Call
                        </a>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Emergency Contacts
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              People to contact in case of emergency.
            </p>
          </div>
          <div className="border-t border-gray-200">
            <ul className="divide-y divide-gray-200">
              {emergencyContacts.map((contact, index) => (
                <li key={index} className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">
                        {contact.name}
                      </h4>
                      <p className="mt-1 text-sm text-gray-500">
                        {contact.relationship}
                      </p>
                    </div>
                    <div className="ml-4">
                      <a
                        href={`tel:${contact.phone}`}
                        className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                      >
                        Call
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Emergency;