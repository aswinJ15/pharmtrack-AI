import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';

const Dashboard = () => {
  const [adherenceData, setAdherenceData] = useState({
    labels: [],
    datasets: []
  });
  const [upcomingMedicines, setUpcomingMedicines] = useState([]);
  const [stats, setStats] = useState({
    totalMedicines: 0,
    adherenceRate: 0,
    missedDoses: 0
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch medicines and calculate stats
      const response = await axios.get('/api/medicines', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      const medicines = response.data;
      calculateStats(medicines);
      generateAdherenceChart(medicines);
      getUpcomingMedicines(medicines);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const calculateStats = (medicines) => {
    const total = medicines.length;
    let taken = 0;
    let missed = 0;

    medicines.forEach(medicine => {
      medicine.schedule.forEach(schedule => {
        if (schedule.taken) taken++;
        else if (new Date(schedule.date) < new Date()) missed++;
      });
    });

    const adherenceRate = total > 0 ? (taken / (taken + missed)) * 100 : 0;

    setStats({
      totalMedicines: total,
      adherenceRate: adherenceRate.toFixed(1),
      missedDoses: missed
    });
  };

  const generateAdherenceChart = (medicines) => {
    // Generate last 7 days data
    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toLocaleDateString();
    }).reverse();

    const takenData = Array(7).fill(0);
    const missedData = Array(7).fill(0);

    medicines.forEach(medicine => {
      medicine.schedule.forEach(schedule => {
        const scheduleDate = new Date(schedule.date).toLocaleDateString();
        const dayIndex = days.indexOf(scheduleDate);
        if (dayIndex !== -1) {
          if (schedule.taken) takenData[dayIndex]++;
          else missedData[dayIndex]++;
        }
      });
    });

    setAdherenceData({
      labels: days,
      datasets: [
        {
          label: 'Taken',
          data: takenData,
          borderColor: 'rgb(34, 197, 94)',
          tension: 0.1
        },
        {
          label: 'Missed',
          data: missedData,
          borderColor: 'rgb(239, 68, 68)',
          tension: 0.1
        }
      ]
    });
  };

  const getUpcomingMedicines = (medicines) => {
    const now = new Date();
    const upcoming = medicines
      .flatMap(medicine => 
        medicine.schedule
          .filter(s => new Date(s.date) > now && !s.taken)
          .map(s => ({
            ...medicine,
            scheduledTime: new Date(s.date)
          }))
      )
      .sort((a, b) => a.scheduledTime - b.scheduledTime)
      .slice(0, 5);

    setUpcomingMedicines(upcoming);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total Medicines
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {stats.totalMedicines}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Adherence Rate
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {stats.adherenceRate}%
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Missed Doses
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">
                      {stats.missedDoses}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Adherence Chart */}
      <div className="bg-white shadow rounded-lg p-6 mb-8">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
          Medicine Adherence
        </h3>
        <div className="h-64">
          <Line data={adherenceData} options={{ maintainAspectRatio: false }} />
        </div>
      </div>

      {/* Upcoming Medicines */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
          Upcoming Medicines
        </h3>
        <div className="flow-root">
          <ul className="-my-5 divide-y divide-gray-200">
            {upcomingMedicines.map((medicine, index) => (
              <li key={index} className="py-4">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <svg className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {medicine.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {medicine.dosage}
                    </p>
                  </div>
                  <div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {medicine.scheduledTime.toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;