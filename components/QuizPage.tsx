import React, { useState, useEffect } from 'react';
import { Quiz } from '../types';
import { generateQuizFromContent } from '../services/geminiService';

interface QuizPageProps {
  bookTitle: string;
  contentSummary: string;
  onComplete: (rewards: { bonusPoints: number; bonusMileage: number }) => void;
}

const QuizPage: React.FC<QuizPageProps> = ({ bookTitle, contentSummary, onComplete }) => {
    const [quizzes, setQuizzes] = useState<Quiz[] | null>(null);
    const [loading, setLoading] = useState(true);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);
    const [quizFinished, setQuizFinished] = useState(false);

    useEffect(() => {
        const fetchQuizzes = async () => {
            setLoading(true);
            const generatedQuizzes = await generateQuizFromContent(bookTitle, contentSummary);
            setQuizzes(generatedQuizzes);
            setLoading(false);
        };
        fetchQuizzes();
    }, [bookTitle, contentSummary]);

    const handleAnswer = (option: string) => {
        if (isAnswered) return;
        setSelectedOption(option);
        setIsAnswered(true);
        if (quizzes && option === quizzes[currentQuestionIndex].correctAnswer) {
            setScore(prevScore => prevScore + 1);
        }
    };
    
    const handleNextQuestion = () => {
        if (quizzes && currentQuestionIndex < quizzes.length - 1) {
            setCurrentQuestionIndex(prevIndex => prevIndex + 1);
            setSelectedOption(null);
            setIsAnswered(false);
        } else {
            setQuizFinished(true);
        }
    };

    const handleComplete = () => {
        const bonusPoints = score * 100;
        const bonusMileage = score * 100;
        onComplete({ bonusPoints, bonusMileage });
    }

    const getOptionClass = (option: string) => {
        if (!isAnswered) return 'hover:bg-gray-600';
        if (quizzes && option === quizzes[currentQuestionIndex].correctAnswer) return 'bg-green-500/50 text-white';
        if (option === selectedOption && quizzes && option !== quizzes[currentQuestionIndex].correctAnswer) return 'bg-red-500/50 text-white';
        return 'bg-gray-700';
    };

    const renderQuizContent = () => {
        if (quizFinished) {
            const rewardAmount = score * 100;
            const successMessage = score > 0
                ? `You earned ${rewardAmount} bonus points & ${rewardAmount} mileage!`
                : "No rewards this time. Keep reading!";

            return (
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Quiz Complete!</h2>
                    <p className="text-xl mb-2">You answered {score} out of {quizzes?.length || 0} questions correctly.</p>
                    <p className="text-lg text-indigo-300 mb-8">{successMessage}</p>
                    <button 
                        onClick={handleComplete} 
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-lg transition-colors text-lg"
                    >
                        {score > 0 ? 'Claim Rewards & Finish' : 'Finish'}
                    </button>
                </div>
            );
        }

        const currentQuiz = quizzes?.[currentQuestionIndex];
        if (!currentQuiz) return null;

        return (
            <div>
                <p className="text-gray-400 mb-2">Question {currentQuestionIndex + 1} of {quizzes.length}</p>
                <p className="mb-6 text-xl text-gray-300">{currentQuiz.question}</p>
                <div className="space-y-3 mb-6">
                    {currentQuiz.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleAnswer(option)}
                            disabled={isAnswered}
                            className={`w-full text-left p-4 rounded-lg transition-colors duration-300 text-lg ${getOptionClass(option)} disabled:cursor-not-allowed`}
                        >
                            {option}
                        </button>
                    ))}
                </div>
                {isAnswered && (
                    <div className="mt-6 text-center">
                         {selectedOption === currentQuiz.correctAnswer ? (
                            <p className="text-xl text-green-400 font-bold mb-4">Correct!</p>
                        ) : (
                            <p className="text-xl text-red-400 font-bold mb-4">Incorrect. The answer was: {currentQuiz.correctAnswer}</p>
                        )}
                        <button 
                            onClick={handleNextQuestion} 
                            className="mt-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-lg transition-colors text-lg"
                        >
                            {currentQuestionIndex < quizzes.length - 1 ? 'Next Question' : 'Finish Quiz'}
                        </button>
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <div className="bg-gray-800 p-8 rounded-lg w-full max-w-2xl shadow-2xl border border-gray-700">
                <h1 className="text-3xl font-bold mb-6 text-indigo-400">Comprehension Quiz</h1>
                {loading && <div className="flex justify-center items-center h-48"><p className="text-lg">Generating your quiz...</p></div>}
                {!loading && !quizzes && (
                    <div>
                        <p className="text-lg text-gray-300 mb-6">Could not generate a quiz for this session.</p>
                        <button 
                            onClick={() => onComplete({ bonusPoints: 0, bonusMileage: 0 })} 
                            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-lg transition-colors text-lg"
                        >
                            Finish
                        </button>
                    </div>
                )}
                {!loading && quizzes && renderQuizContent()}
            </div>
        </div>
    );
};

export default QuizPage;