import React from 'react';

const SubscriptionSettings = () => {
  const currentPlan = {
    name: 'Pro Plan',
    price: '₹0',
    interval: 'forever',
    features: [
      'Unlimited Resume Uploads',
      'AI-Powered Resume Rewriting',
      'Job Description Matching',
      'Cover Letter Generation',
      'Interview Preparation Tools',
      'Priority Support',
      'Advanced Analytics',
      'Export to PDF/DOCX'
    ],
    status: 'active',
    nextBilling: 'Never'
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Subscription</h2>
        <p className="text-gray-600 dark:text-gray-300">
          Manage your subscription plan and billing information
        </p>
      </div>

      {/* Current Plan Card */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold">{currentPlan.name}</h3>
            <p className="text-purple-100">Your current subscription plan</p>
          </div>
          <div className="bg-white text-purple-600 px-3 py-1 rounded-full text-sm font-semibold">
            {currentPlan.status.toUpperCase()}
          </div>
        </div>

        <div className="text-3xl font-bold mb-2">
          {currentPlan.price}
          <span className="text-xl font-normal text-purple-100">/{currentPlan.interval}</span>
        </div>

        <div className="flex items-center space-x-2 text-purple-100 text-sm">
          <span>🎉</span>
          <span>Full access to all features</span>
        </div>
      </div>

      {/* Plan Features */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          Included Features
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentPlan.features.map((feature, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-green-600 dark:text-green-400 text-sm">✓</span>
              </div>
              <span className="text-gray-700 dark:text-gray-300 text-sm">{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Billing Information */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          Billing Information
        </h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
            <span className="text-gray-600 dark:text-gray-300">Plan</span>
            <span className="font-medium text-gray-800 dark:text-white">{currentPlan.name}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
            <span className="text-gray-600 dark:text-gray-300">Price</span>
            <span className="font-medium text-gray-800 dark:text-white">{currentPlan.price}/{currentPlan.interval}</span>
          </div>
          
          <div className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-700">
            <span className="text-gray-600 dark:text-gray-300">Status</span>
            <span className="font-medium text-green-600 dark:text-green-400">Active</span>
          </div>
          
          <div className="flex justify-between items-center py-2">
            <span className="text-gray-600 dark:text-gray-300">Next Billing</span>
            <span className="font-medium text-gray-800 dark:text-white">{currentPlan.nextBilling}</span>
          </div>
        </div>
      </div>

      {/* Upgrade Message */}
      <div className="mt-6 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">🚀</div>
          <div>
            <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-1">
              Enjoying Applismart?
            </h4>
            <p className="text-sm text-blue-700 dark:text-blue-300">
              You're currently on our Pro Plan with full access to all features. 
              No payment required - we're happy to have you here!
            </p>
          </div>
        </div>
      </div>

      {/* Future Plans */}
      <div className="mt-6 p-6 bg-gray-100 dark:bg-gray-700 rounded-lg">
        <h3 className="font-semibold text-gray-800 dark:text-white mb-3">📈 Future Plans</h3>
        <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
          <div className="flex items-center space-x-2 opacity-60">
            <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
              💼
            </div>
            <span>Team plans for companies</span>
          </div>
          <div className="flex items-center space-x-2 opacity-60">
            <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
              🎯
            </div>
            <span>Advanced AI matching algorithms</span>
          </div>
          <div className="flex items-center space-x-2 opacity-60">
            <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
              📊
            </div>
            <span>Detailed analytics dashboard</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionSettings;