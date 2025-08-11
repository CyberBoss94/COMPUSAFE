import { useState } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Brain, CheckCircle, XCircle } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface Question {
  id: string;
  question: string;
  options: Array<{ value: string; label: string }>;
  correctAnswer: string;
  explanation: string;
}

interface KnowledgeCheckProps {
  labType: string;
  questions: Question[];
}

export default function KnowledgeCheck({ labType, questions }: KnowledgeCheckProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const submitAnswerMutation = useMutation({
    mutationFn: async (answerData: {
      labType: string;
      questionId: string;
      answer: string;
      isCorrect: boolean;
    }) => {
      const response = await apiRequest("POST", "/api/knowledge-checks", answerData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/knowledge-checks", labType] });
    },
  });

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleSubmit = async () => {
    const question = questions[currentQuestion];
    const userAnswer = answers[question.id];
    
    if (!userAnswer) {
      toast({
        title: "Please select an answer",
        variant: "destructive",
      });
      return;
    }

    const isCorrect = userAnswer === question.correctAnswer;

    try {
      await submitAnswerMutation.mutateAsync({
        labType,
        questionId: question.id,
        answer: userAnswer,
        isCorrect,
      });

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResults(true);
      }
    } catch (error) {
      toast({
        title: "Failed to submit answer",
        variant: "destructive",
      });
    }
  };

  const getScore = () => {
    return questions.reduce((score, question) => {
      const userAnswer = answers[question.id];
      return score + (userAnswer === question.correctAnswer ? 1 : 0);
    }, 0);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
  };

  if (showResults) {
    const score = getScore();
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="bg-orange-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-edu-orange mb-4 flex items-center">
          <Brain className="mr-2" size={20} />
          Quiz Results
        </h3>
        
        <div className="text-center mb-6">
          <div className="text-3xl font-bold text-gray-900 mb-2">
            {score}/{questions.length}
          </div>
          <div className="text-xl text-gray-600 mb-4">{percentage}% Correct</div>
          
          <div className={`inline-flex items-center px-4 py-2 rounded-lg ${
            percentage >= 70 
              ? 'bg-green-100 text-green-800' 
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {percentage >= 70 ? (
              <>
                <CheckCircle className="mr-2" size={16} />
                Excellent work!
              </>
            ) : (
              <>
                <XCircle className="mr-2" size={16} />
                Keep practicing!
              </>
            )}
          </div>
        </div>

        <div className="space-y-4 mb-6">
          {questions.map((question, index) => {
            const userAnswer = answers[question.id];
            const isCorrect = userAnswer === question.correctAnswer;
            
            return (
              <div key={question.id} className="bg-white rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  {isCorrect ? (
                    <CheckCircle className="text-green-500 mt-1" size={16} />
                  ) : (
                    <XCircle className="text-red-500 mt-1" size={16} />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 mb-2">{question.question}</p>
                    <p className="text-sm text-gray-600">{question.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <Button onClick={resetQuiz} className="w-full" data-testid="button-retake-quiz">
          Retake Quiz
        </Button>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="bg-orange-50 rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-edu-orange flex items-center">
          <Brain className="mr-2" size={20} />
          Knowledge Check
        </h3>
        <span className="text-sm text-gray-500" data-testid="question-progress">
          Question {currentQuestion + 1} of {questions.length}
        </span>
      </div>

      <div className="mb-6">
        <p className="font-medium text-gray-900 mb-4" data-testid="question-text">
          {question.question}
        </p>
        
        <RadioGroup
          value={answers[question.id] || ""}
          onValueChange={(value) => handleAnswerChange(question.id, value)}
          data-testid="question-options"
        >
          {question.options.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem 
                value={option.value} 
                id={option.value}
                data-testid={`option-${option.value}`}
              />
              <Label htmlFor={option.value} className="text-sm cursor-pointer">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <Button
        onClick={handleSubmit}
        disabled={submitAnswerMutation.isPending}
        className="bg-edu-orange hover:bg-edu-orange text-white"
        data-testid="button-submit-answer"
      >
        {submitAnswerMutation.isPending ? "Submitting..." : "Submit Answer"}
      </Button>
    </div>
  );
}
