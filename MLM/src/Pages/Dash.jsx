import React, { useContext } from 'react';
import Mycontext from '../Context/Mycontext';

const Dash = () => {
  const { mode } = useContext(Mycontext);

  return (
    <div className='p-14 w-full'>
        <div className={`min-h-full transition-colors duration-200 ${
      mode === "dark" ? "bg-gray-900 text-white" : "bg-white text-gray-700"
    }`}>
      {/* Dashboard Header */}
      <div className={`p-6 border-b transition-colors duration-200 ${
        mode === "dark" ? "border-gray-700" : "border-gray-200"
      }`}>
        <h1 className={`text-2xl font-bold ${
          mode === "dark" ? "text-gray-100" : "text-gray-800"
        }`}>
          Dashboard Overview
        </h1>
      </div>

      {/* Dashboard Content */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className={`rounded-lg shadow-sm p-6 transition-colors duration-200 ${
          mode === "dark" ? "bg-gray-800 text-gray-100" : "bg-gray-50 text-gray-800"
        }`}>
          <h3 className={mode === "dark" ? "text-gray-300" : "text-gray-600"}>Total Balance</h3>
          <p className="text-2xl font-bold mt-2">$24,500.00</p>
          <span className="text-green-500 text-sm">↑ 2.5%</span>
        </div>

        {/* Card 2 */}
        <div className={`rounded-lg shadow-sm p-6 transition-colors duration-200 ${
          mode === "dark" ? "bg-gray-800 text-gray-100" : "bg-gray-50 text-gray-800"
        }`}>
          <h3 className={mode === "dark" ? "text-gray-300" : "text-gray-600"}>Active Trades</h3>
          <p className="text-2xl font-bold mt-2">12</p>
          <span className="text-blue-500 text-sm">↔ Stable</span>
        </div>

        {/* Card 3 */}
        <div className={`rounded-lg shadow-sm p-6 transition-colors duration-200 ${
          mode === "dark" ? "bg-gray-800 text-gray-100" : "bg-gray-50 text-gray-800"
        }`}>
          <h3 className={mode === "dark" ? "text-gray-300" : "text-gray-600"}>Total Profit</h3>
          <p className="text-2xl font-bold mt-2">$1,234.56</p>
          <span className="text-green-500 text-sm">↑ 4.3%</span>
        </div>
      </div>
    </div>
    </div>
    
  );
};

export default Dash;