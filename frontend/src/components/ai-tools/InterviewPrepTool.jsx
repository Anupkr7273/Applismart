import React, { useState, useRef, useEffect } from 'react';

const InterviewPrepTool = () => {
  const [jobDescription, setJobDescription] = useState('');
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [difficulty, setDifficulty] = useState('mixed');
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState(null);
  const [evaluation, setEvaluation] = useState(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const generateQuestions = async () => {
    if (!jobDescription.trim()) return;
    
    setIsLoading(true);
    
    setTimeout(() => {
      const sampleQuestions = [
        {
          id: 1,
          question: "Can you walk us through your experience with React and how you've used it in past projects?",
          type: "technical",
          tips: "Focus on specific projects, challenges overcome, and results achieved. Mention version control, state management, and performance optimization."
        },
        {
          id: 2,
          question: "How do you approach debugging complex issues in a production environment?",
          type: "technical",
          tips: "Discuss your systematic approach: reproduce, isolate, identify, fix, test. Mention tools you use and how you collaborate with team members."
        },
        {
          id: 3,
          question: "Describe a time when you had to work under tight deadlines. How did you prioritize and deliver?",
          type: "behavioral",
          tips: "Use STAR method: Situation, Task, Action, Result. Be specific about the project, your role, actions taken, and measurable outcomes."
        }
      ];
      
      setQuestions(sampleQuestions);
      setIsLoading(false);
    }, 2000);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedAudio(audioUrl);
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Please allow microphone access to use this feature');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setIsRecording(false);
    }
  };

  const evaluateResponse = async () => {
    if (!recordedAudio) return;
    
    setIsEvaluating(true);
    
    // Simulate AI evaluation (would be replaced with actual API call)
    setTimeout(() => {
      const score = Math.floor(Math.random() * 40) + 60; // Random score between 60-100
      
      const evaluations = [
        {
          score: score,
          feedback: [
            "Good structure but could use more specific examples",
            "Try to speak more slowly and clearly",
            "Excellent use of technical terminology",
            "Consider adding quantifiable results to strengthen your answer"
          ],
          strengths: [
            "Clear communication style",
            "Good technical knowledge",
            "Professional tone"
          ],
          improvements: [
            "Add more concrete examples from past projects",
            "Practice speaking with more confidence",
            "Structure answers using STAR method more consistently"
          ]
        }
      ];
      
      setEvaluation(evaluations[0]);
      setIsEvaluating(false);
    }, 3000);
  };

  const resetRecording = () => {
    setRecordedAudio(null);
    setEvaluation(null);
    if (recordedAudio) {
      URL.revokeObjectURL(recordedAudio);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-green-500';
    if (score >= 70) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreBadge = (score) => {
    if (score >= 85) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 60) return 'Fair';
    return 'Needs Practice';
  };

  useEffect(() => {
    // Clean up audio URLs when component unmounts
    return () => {
      if (recordedAudio) {
        URL.revokeObjectURL(recordedAudio);
      }
    };
  }, [recordedAudio]);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Interview Preparation</h2>
        <p className="text-gray-600 dark:text-gray-300">
          Practice with AI-generated questions and get feedback on your responses
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Questions & Recording */}
        <div className="space-y-6">
          {/* Job Description Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Job Description
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description to generate relevant interview questions..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
          </div>

          <button
            onClick={generateQuestions}
            disabled={isLoading || !jobDescription.trim()}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Generating Questions...' : 'Generate Interview Questions'}
          </button>

          {/* Questions List */}
          {questions.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                Practice Questions
              </h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {questions.map((q) => (
                  <div
                    key={q.id}
                    onClick={() => setSelectedQuestion(q)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedQuestion?.id === q.id
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                    }`}
                  >
                    <p className="text-sm text-gray-800 dark:text-white">{q.question}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recording Section */}
          {selectedQuestion && (
            <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h4 className="font-semibold text-gray-800 dark:text-white mb-3">
                Practice Your Answer
              </h4>
              
              {!recordedAudio ? (
                <div className="text-center">
                  <button
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`w-full py-3 rounded-lg font-semibold transition-all ${
                      isRecording
                        ? 'bg-red-500 text-white hover:bg-red-600'
                        : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:opacity-90'
                    }`}
                  >
                    {isRecording ? (
                      <span className="flex items-center justify-center">
                        <div className="w-3 h-3 bg-white rounded-full mr-2"></div>
                        Stop Recording
                      </span>
                    ) : (
                      'Start Recording Answer'
                    )}
                  </button>
                  {isRecording && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                      Recording... Speak clearly into your microphone
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  <audio controls src={recordedAudio} className="w-full" />
                  <div className="flex space-x-2">
                    <button
                      onClick={resetRecording}
                      className="flex-1 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500"
                    >
                      Record Again
                    </button>
                    <button
                      onClick={evaluateResponse}
                      disabled={isEvaluating}
                      className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-2 rounded-lg hover:opacity-90 disabled:opacity-50"
                    >
                      {isEvaluating ? 'Evaluating...' : 'Get AI Feedback'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Column - Evaluation & Results */}
        <div>
          {isEvaluating ? (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400">AI is analyzing your response...</p>
              </div>
            </div>
          ) : evaluation ? (
            <div className="space-y-6">
              {/* Score */}
              <div className="text-center p-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl">
                <div className="text-5xl font-bold mb-2">{evaluation.score}/100</div>
                <div className="text-xl font-semibold mb-2">{getScoreBadge(evaluation.score)}</div>
                <div className="w-full bg-blue-400 bg-opacity-50 rounded-full h-2">
                  <div
                    className="bg-white h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${evaluation.score}%` }}
                  />
                </div>
              </div>

              {/* Feedback */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-white mb-2">✅ Strengths</h4>
                  <ul className="list-disc list-inside text-sm text-green-700 dark:text-green-300 space-y-1">
                    {evaluation.strengths.map((strength, index) => (
                      <li key={index}>{strength}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-white mb-2">💡 Improvements</h4>
                  <ul className="list-disc list-inside text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                    {evaluation.improvements.map((improvement, index) => (
                      <li key={index}>{improvement}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-white mb-2">📝 Detailed Feedback</h4>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                    <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
                      {evaluation.feedback.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <span className="mr-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <button
                onClick={resetRecording}
                className="w-full bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 py-3 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500"
              >
                Try Another Question
              </button>
            </div>
          ) : selectedQuestion ? (
            <div className="p-6 bg-gray-50 dark:bg-gray-700 rounded-lg h-64 flex items-center justify-center">
              <div className="text-center text-gray-500 dark:text-gray-400">
                <div className="text-4xl mb-2">🎤</div>
                <p>Record your answer to get AI feedback</p>
                <p className="text-sm">Your response will be evaluated on clarity, content, and delivery</p>
              </div>
            </div>
          ) : (
            <div className="p-6 bg-gray-50 dark:bg-gray-700 rounded-lg h-64 flex items-center justify-center">
              <div className="text-center text-gray-500 dark:text-gray-400">
                <div className="text-4xl mb-2">💼</div>
                <p>Select a question to start practicing</p>
                <p className="text-sm">Generate questions from a job description or choose one to practice</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InterviewPrepTool;