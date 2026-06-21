import React, { useState } from 'react';

const CallControls = ({ onStartCall, onEndCall, activeCall }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [agentType, setAgentType] = useState('customer_service');
  const [callPurpose, setCallPurpose] = useState('');

  const handleStartCall = (e) => {
    e.preventDefault();
    if (!phoneNumber.trim()) {
      alert('Please enter a phone number');
      return;
    }

    onStartCall({
      phone_number: phoneNumber,
      agent_type: agentType,
      purpose: callPurpose,
    });

    // Reset form
    setPhoneNumber('');
    setCallPurpose('');
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h3 className="text-xl font-semibold mb-4">Call Controls</h3>
      
      {!activeCall ? (
        <form onSubmit={handleStartCall} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="w-full p-3 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              placeholder="+1234567890"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Agent Type
            </label>
            <select
              value={agentType}
              onChange={(e) => setAgentType(e.target.value)}
              className="w-full p-3 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
            >
              <option value="customer_service">Customer Service</option>
              <option value="sales">Sales</option>
              <option value="support">Technical Support</option>
              <option value="appointment">Appointment Scheduler</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Call Purpose (Optional)
            </label>
            <textarea
              value={callPurpose}
              onChange={(e) => setCallPurpose(e.target.value)}
              className="w-full p-3 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:outline-none"
              placeholder="Describe the purpose of this call..."
              rows="3"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition duration-200"
          >
            Start Call
          </button>
        </form>
      ) : (
        <div className="text-center">
          <div className="mb-6 p-4 bg-red-900/20 border border-red-700 rounded-lg">
            <p className="text-lg font-medium text-red-400">Call in Progress</p>
            <p className="text-gray-300 mt-2">Click below to end the call</p>
          </div>
          <button
            onClick={onEndCall}
            className="w-full py-3 bg-red-600 hover:bg-red-700 text-black font-semibold rounded-lg transition duration-200"
          >
            End Call
          </button>
        </div>
      )}
    </div>
  );
};

export default CallControls;