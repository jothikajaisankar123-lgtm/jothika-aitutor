"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
};

type Quiz = {
  quizId: string;
  topic: string;
  quiz: QuizQuestion[];
};

export default function QuizPage() {
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const quizDataString = localStorage.getItem("currentQuiz");
    if (quizDataString) {
      try {
        const parsedData = JSON.parse(quizDataString);
        if (!parsedData.quizId || !parsedData.topic || !parsedData.quiz) {
            throw new Error("Invalid quiz data structure in localStorage.");
        }
        setQuiz(parsedData);
      } catch (e: any) {
        toast({ title: "Error loading quiz", description: e.message, variant: "destructive" });
        router.push("/dashboard/quiz-generator");
      }
    } else {
      router.push("/dashboard/quiz-generator");
    }
  }, [router, toast]);

  if (!quiz) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-8rem)]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2">Loading Quiz...</p>
      </div>
    );
  }

  const currentQuestion = quiz.quiz[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.quiz.length) * 100;

  const handleNext = () => {
    if (!selectedAnswer) {
      toast({ title: "Please select an answer", variant: "destructive" });
      return;
    }
    
    const newAnswers = [...userAnswers, selectedAnswer];
    setUserAnswers(newAnswers);

    if (currentQuestionIndex < quiz.quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    } else {
      localStorage.setItem("quizResults", JSON.stringify({ quiz, userAnswers: newAnswers }));
      router.push("/dashboard/quiz/results");
    }
  };

  return (
    <div className="flex justify-center items-start pt-10">
      <Card className="w-full max-w-3xl">
        <CardHeader>
          <CardTitle className="text-2xl">{quiz.topic} Quiz</CardTitle>
          <CardDescription>
            Question {currentQuestionIndex + 1} of {quiz.quiz.length}
          </CardDescription>
          <Progress value={progress} className="mt-2" />
        </CardHeader>
        <CardContent>
          <h2 className="text-lg font-semibold mb-6">{currentQuestion.question}</h2>
          <RadioGroup
            onValueChange={setSelectedAnswer}
            value={selectedAnswer || undefined}
            className="space-y-4"
          >
            {currentQuestion.options.map((option, index) => (
              <Label key={index} htmlFor={`option-${index}`} className="flex items-center space-x-3 p-4 border rounded-md has-[:checked]:border-primary has-[:checked]:bg-primary/10 cursor-pointer">
                <RadioGroupItem value={option} id={`option-${index}`} />
                <span className="text-base font-normal">{option}</span>
              </Label>
            ))}
          </RadioGroup>
        </CardContent>
        <CardFooter>
          <Button onClick={handleNext} className="ml-auto">
            {currentQuestionIndex < quiz.quiz.length - 1 ? "Next Question" : "Finish Quiz"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
