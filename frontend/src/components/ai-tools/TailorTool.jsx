import React, { useState } from 'react';

const TailorTool = () => {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [tailoredResume, setTailoredResume] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [matchScore, setMatchScore] = useState(0);

  const handleTailor = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) return;
    
    setIsLoading(true);
    
    // Simulate AI processing delay
    setTimeout(() => {
      // This would be replaced with actual API call
      const sampleOutput = `# Tailored Resume for Software Engineer Role

## Professional Summary
Results-driven Software Engineer with 5+ years of experience in full-stack development, specializing in React, Node.js, and cloud technologies. Proven track record of delivering scalable solutions that improve performance by 40% and reduce costs by 25%.

## Technical Skills
- **Frontend:** React, Vue.js, TypeScript, HTML5, CSS3, Tailwind CSS
- **Backend:** Node.js, Python, Express.js, REST APIs, GraphQL
- **Cloud:** AWS, Docker, Kubernetes, CI/CD pipelines
- **Databases:** MongoDB, PostgreSQL, Redis

## Experience
### Senior Software Engineer | Tech Company Inc. | 2020-Present
- Engineered scalable microservices architecture using React and Node.js, improving system performance by 40%
- Developed and maintained RESTful APIs serving 100K+ daily requests with 99.9% uptime
- Implemented CI/CD pipelines reducing deployment time by 60% and improving team productivity
- Led migration from monolithic to microservices architecture, reducing latency by 200ms

### Key Achievements
- Reduced application load time by 30% through performance optimization techniques
- Increased test coverage from 60% to 90%, reducing production bugs by 75%
- Mentored 3 junior developers, improving team velocity by 25%`;

      setTailoredResume(sampleOutput);
      setMatchScore(87);
      setIsLoading(false);
    }, 3000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(tailoredResume);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Resume Tailor</h2>
        <p className="text-gray-600 dark:text-gray-300">
          Optimize your resume to match specific job descriptions and increase your chances
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Resume Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Your Resume Text
          </label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your resume content here..."
            rows={8}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          />
        </div>

        {/* Job Description Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Job Description
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description you're applying for..."
            rows={8}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
          />
        </div>
      </div>

      <div className="text-center mb-6">
        <button
          onClick={handleTailor}
          disabled={isLoading || !resumeText.trim() || !jobDescription.trim()}
          className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Analyzing Match...
            </span>
          ) : (
            'Tailor My Resume'
          )}
        </button>
      </div>

      {isLoading && (
        <div className="text-center py-8">
          <div className="animate-pulse text-gray-400">
            <div className="text-4xl mb-2">🔍</div>
            <p>Analyzing job description and optimizing your resume...</p>
          </div>
        </div>
      )}

      {tailoredResume && !isLoading && (
        <div>
          {/* Match Score */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6 rounded-2xl mb-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">{matchScore}%</div>
              <p className="text-blue-100">Resume Match Score</p>
              <div className="w-full bg-blue-400 bg-opacity-50 rounded-full h-2 mt-4">
                <div
                  className="bg-white h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${matchScore}%` }}
                />
              </div>
              <p className="text-blue-100 text-sm mt-2">
                {matchScore >= 80 ? 'Excellent match! Ready to apply' : 
                 matchScore >= 60 ? 'Good match - consider some tweaks' : 
                 'Needs significant optimization'}
              </p>
            </div>
          </div>

          {/* Tailored Resume Output */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                Tailored Resume
              </h3>
              <button
                onClick={handleCopy}
                className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                📋 Copy Entire Resume
              </button>
            </div>

            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
              <div className="prose dark:prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-gray-800 dark:text-gray-200">
                  {tailoredResume}
                </pre>
              </div>
            </div>

            {/* Improvement Suggestions */}
            <div className="mt-6 p-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <h4 className="font-semibold text-yellow-800 dark:text-yellow-300 mb-3">
                💡 Optimization Suggestions
              </h4>
              <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-2">
                <li>• Added more specific metrics to quantify achievements</li>
                <li>• Emphasized React and Node.js experience mentioned in job description</li>
                <li>• Included cloud technologies (AWS, Docker) that were required</li>
                <li>• Highlighted leadership and mentoring experience</li>
                <li>• Reordered skills to match job priority</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {!tailoredResume && !isLoading && (
        <div className="text-center py-12 text-gray-400 dark:text-gray-500">
          <div className="text-6xl mb-4">🎯</div>
          <p>Paste your resume and a job description to get started</p>
          <p className="text-sm">We'll analyze and tailor your resume for the specific role</p>
        </div>
      )}
    </div>
  );
};

export default TailorTool;