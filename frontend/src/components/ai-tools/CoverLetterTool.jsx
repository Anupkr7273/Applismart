import React, { useState } from 'react';

const CoverLetterTool = () => {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    hiringManager: '',
    yourName: '',
    yourEmail: '',
    yourPhone: '',
    whyInterest: '',
    keySkills: ''
  });

  const [coverLetter, setCoverLetter] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [tone, setTone] = useState('professional');

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateCoverLetter = async () => {
    if (!formData.company || !formData.role) return;
    
    setIsLoading(true);
    
    setTimeout(() => {
      const sampleLetter = `${formData.hiringManager ? `Dear ${formData.hiringManager},` : 'Dear Hiring Manager,'}

I am writing to express my enthusiastic interest in the ${formData.role} position at ${formData.company}, which I discovered on your company website. With my extensive experience in software development and my passion for creating innovative solutions, I am confident that I would be a valuable asset to your team.

${formData.whyInterest || 'The opportunity to work at a forward-thinking company like yours particularly excites me, as I admire your commitment to innovation and excellence in the tech industry.'}

${formData.keySkills || 'My technical expertise includes full-stack development with React and Node.js, cloud infrastructure management, and agile development methodologies. I have successfully delivered projects that improved system performance by 40% and reduced operational costs by 25%.'}

I am particularly drawn to this role because it aligns perfectly with my skills and career aspirations. I am eager to contribute to your team's success and help drive ${formData.company}'s mission forward.

Thank you for considering my application. I would welcome the opportunity to discuss how my experience and skills can benefit ${formData.company}. I have attached my resume for your review and look forward to the possibility of an interview.

Sincerely,
${formData.yourName || 'Your Name'}
${formData.yourEmail ? `Email: ${formData.yourEmail}` : ''}
${formData.yourPhone ? `Phone: ${formData.yourPhone}` : ''}`;

      setCoverLetter(sampleLetter);
      setIsLoading(false);
    }, 2500);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Cover Letter Generator</h2>
        <p className="text-gray-600 dark:text-gray-300">
          Create personalized cover letters tailored to specific job applications
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Google"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Role/Position *
                </label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => handleInputChange('role', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Software Engineer"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Hiring Manager Name (optional)
              </label>
              <input
                type="text"
                value={formData.hiringManager}
                onChange={(e) => handleInputChange('hiringManager', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="John Smith"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={formData.yourName}
                  onChange={(e) => handleInputChange('yourName', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Your Full Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tone
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                >
                  <option value="professional">Professional</option>
                  <option value="enthusiastic">Enthusiastic</option>
                  <option value="formal">Formal</option>
                  <option value="concise">Concise</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Why are you interested in this role? (optional)
              </label>
              <textarea
                value={formData.whyInterest}
                onChange={(e) => handleInputChange('whyInterest', e.target.value)}
                rows={2}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="I'm excited about the opportunity because..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Key skills/relevant experience (optional)
              </label>
              <textarea
                value={formData.keySkills}
                onChange={(e) => handleInputChange('keySkills', e.target.value)}
                rows={2}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="React, Node.js, 5+ years experience..."
              />
            </div>

            <button
              onClick={generateCoverLetter}
              disabled={isLoading || !formData.company || !formData.role}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Generating Cover Letter...' : 'Generate Cover Letter'}
            </button>
          </div>
        </div>

        {/* Output */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Generated Cover Letter
          </label>
          <div className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg p-6 min-h-[400px]">
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <div className="animate-pulse text-gray-400">Crafting your perfect cover letter...</div>
              </div>
            ) : coverLetter ? (
              <div className="prose dark:prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-gray-800 dark:text-gray-200 text-sm">
                  {coverLetter}
                </pre>
                <button
                  onClick={() => navigator.clipboard.writeText(coverLetter)}
                  className="mt-4 bg-gray-100 dark:bg-gray-600 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                >
                  📋 Copy Cover Letter
                </button>
              </div>
            ) : (
              <div className="text-center text-gray-400 dark:text-gray-500 h-full flex items-center justify-center">
                <div>
                  <div className="text-4xl mb-2">✉️</div>
                  <p>Fill out the form to generate your cover letter</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverLetterTool;