import React, { useState, useRef, useEffect } from 'react';

const InterviewPrepTool = () => {
  const [jobDescription, setJobDescription] = useState('');
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState(null);
  const [evaluation, setEvaluation] = useState(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [interviewId, setInterviewId] = useState(null);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  // -------------------- Interview --------------------
  const createInterview = async () => {
    if (!jobDescription.trim()) return;
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/interview/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "demo@applismart.com",
          jobDescription,
          role: "Frontend Developer",
          questions: []
        })
      });

      const data = await res.json();
      console.log("Interview created:", data);
      setInterviewId(data._id);
      alert("Interview created! You can now generate questions.");
    } catch (err) {
      console.error("Error creating interview:", err);
      alert("Failed to create interview. Check backend.");
    } finally {
      setIsLoading(false);
    }
  };

  const generateQuestionsFromJD = async () => {
    if (!jobDescription.trim()) return;
    setIsLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/interview/generate-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDescription })
      });

      const data = await res.json();
      console.log("Questions generated:", data.questions);
      setQuestions(data.questions.map((q, index) => ({
        id: index + 1,
        question: q
      })));

      alert("Questions generated successfully!");
    } catch (err) {
      console.error("Error generating questions:", err);
      alert("Failed to generate questions. Check backend.");
    } finally {
      setIsLoading(false);
    }
  };

  // -------------------- Recording --------------------
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedAudio(audioUrl);

        // Automatic upload after stop
        if (interviewId) {
          const formData = new FormData();
          formData.append("audioFile", audioBlob, "answer.webm");

          try {
            const uploadRes = await fetch(`http://localhost:5000/api/interview/${interviewId}/upload-audio`, {
              method: "POST",
              body: formData
            });
            const uploadData = await uploadRes.json();
            console.log("Audio uploaded automatically:", uploadData);
          } catch (err) {
            console.error("Error uploading audio:", err);
            alert("Failed to upload audio. Check backend.");
          }
        }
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


  const uploadAudio = async () => {
  if (!recordedAudio || !selectedQuestion || !interviewId) return;

  const blob = await fetch(recordedAudio).then(res => res.blob());
  const formData = new FormData();
  formData.append("audioFile", blob, "answer.webm");
  formData.append("question", selectedQuestion.question); // ✅ add question

  const res = await fetch(`http://localhost:5000/api/interview/${interviewId}/upload-audio`, {
    method: "POST",
    body: formData
  });
}

  // -------------------- Evaluation --------------------
  const evaluateResponse = async () => {
    if (!recordedAudio || !selectedQuestion || !interviewId) return;
    setIsEvaluating(true);

    try {
      // Backend already has uploaded audio, just call evaluate endpoint
      const evalRes = await fetch(`http://localhost:5000/api/interview/${interviewId}/evaluate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: selectedQuestion.question })
      });

      const evalData = await evalRes.json();
      setEvaluation(evalData.evaluation);
    } catch (err) {
      console.error("Error evaluating response:", err);
      alert("Failed to evaluate response. Check backend.");
    } finally {
      setIsEvaluating(false);
    }
  };

  const resetRecording = () => {
    setRecordedAudio(null);
    setEvaluation(null);
    if (recordedAudio) URL.revokeObjectURL(recordedAudio);
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (recordedAudio) URL.revokeObjectURL(recordedAudio);
    };
  }, [recordedAudio]);

  // -------------------- JSX --------------------
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Interview Preparation</h2>
        <p className="text-gray-600 dark:text-gray-300">
          Practice with AI-generated questions and get feedback on your responses
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Job Description
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
          </div>

          <button
            onClick={generateQuestionsFromJD}
            disabled={isLoading || !jobDescription.trim()}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Generating Questions...' : 'Generate Interview Questions'}
          </button>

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
                    {isRecording ? 'Stop Recording' : 'Start Recording Answer'}
                  </button>
                  {isRecording && <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Recording...</p>}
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

                {/* Right Column */}
        <div>
          {evaluation ? (
            <div className="border p-4 rounded">
              <h4 className="font-semibold mb-2">Evaluation</h4>
              <p><strong>Technical:</strong> {evaluation.technical}</p>
              <p><strong>Clarity:</strong> {evaluation.clarity}</p>
              <p><strong>Technique:</strong> {evaluation.technique}</p>
              <p><strong>Improvement:</strong> {evaluation.improvement}</p>
              <p><strong>Rating:</strong> {evaluation.rating}/10</p>

              <button
                onClick={resetRecording}
                className="w-full mt-4 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 py-3 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500"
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

