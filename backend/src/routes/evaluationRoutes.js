// Pseudocode inside your evaluateAnswer controller
const interview = await Interview.findById(interviewId);

// Store feedback + rating
interview.evaluations.push({
  question: currentQuestion,
  answerText,
  transcript,
  technical: feedback.technical,
  clarity: feedback.clarity,
  technique: feedback.technique,
  improvement: feedback.improvement,
  rating: feedback.rating,
  audioUrl
});

// Now handle follow-up or next question
if (feedback.followUp) {
  // If AI suggested a follow-up
  interview.evaluations[interview.evaluations.length - 1].followUpAsked = true;
  interview.questions.splice(currentIndex + 1, 0, feedback.followUp); // insert follow-up right after current
} else {
  // If no follow-up, just move to the next
  interview.currentIndex += 1;
}

// If all questions done
if (interview.currentIndex >= interview.questions.length) {
  interview.status = "completed";
  // Calculate average rating
  const total = interview.evaluations.reduce((sum, e) => sum + (e.rating || 0), 0);
  interview.finalScore = total / interview.evaluations.length;
}

await interview.save();
