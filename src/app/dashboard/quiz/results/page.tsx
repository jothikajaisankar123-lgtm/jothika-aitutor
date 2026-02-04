"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { useUser, useFirestore, setDocumentNonBlocking } from "@/firebase";
import { doc, collection } from "firebase/firestore";

type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: string;
};

type QuizResultsStorage = {
  quiz: {
    quizId: string;
    topic: string;
    quiz: QuizQuestion[];
  };
  userAnswers: string[];
};

export default function ResultsPage() {
  const [results, setResults] = useState<QuizResultsStorage | null>(null);
  const [score, setScore] = useState(0);
  const router = useRouter();
  const { user } = useUser();
  const firestore = useFirestore();

  useEffect(() => {
    const resultsDataString = localStorage.getItem("quizResults");
    if (resultsDataString) {
      try {
        const parsedData: QuizResultsStorage = JSON.parse(resultsDataString);
        setResults(parsedData);

        let correctCount = 0;
        parsedData.quiz.quiz.forEach((q, index) => {
          if (q.correctAnswer === parsedData.userAnswers[index]) {
            correctCount++;
          }
        });
        const finalScore =
          (correctCount / parsedData.quiz.quiz.length) * 100;
        setScore(finalScore);

        if (user && firestore) {
          const quizResultCollectionRef = collection(
            firestore,
            `users/${user.uid}/quizResults`
          );
          const newQuizResultRef = doc(quizResultCollectionRef);

          const quizResultToSave = {
            id: newQuizResultRef.id,
            userId: user.uid,
            quizId: parsedData.quiz.quizId,
            score: finalScore,
            completedAt: new Date().toISOString(),
            topic: parsedData.quiz.topic,
          };

          setDocumentNonBlocking(newQuizResultRef, quizResultToSave, {});
        }

        localStorage.removeItem("currentQuiz");
        localStorage.removeItem("quizResults");
      } catch (e) {
        router.push("/dashboard");
      }
    } else {
      router.push("/dashboard");
    }
  }, [router, user, firestore]);

  if (!results) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-8rem)]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2">Loading Results...</p>
      </div>
    );
  }

  const correctAnswersCount = Math.round(
    (score / 100) * results.quiz.quiz.length
  );

  return (
    <div className="flex justify-center items-start pt-10 pb-10">
      <Card className="w-full max-w-3xl">
        <CardHeader className="text-center items-center">
          <CardTitle className="text-3xl">Quiz Results</CardTitle>
          <CardDescription>Topic: {results.quiz.topic}</CardDescription>
          <div className="relative mt-4">
            <p className="text-6xl font-bold text-primary-foreground">
              {score.toFixed(0)}%
            </p>
          </div>
          <p className="text-muted-foreground">
            You answered {correctAnswersCount} out of {results.quiz.quiz.length}{" "}
            questions correctly.
          </p>
        </CardHeader>
        <CardContent>
          <h3 className="text-lg font-semibold mb-4 text-center">
            Review Your Answers
          </h3>
          <Accordion type="single" collapsible className="w-full">
            {results.quiz.quiz.map((q, index) => {
              const userAnswer = results.userAnswers[index];
              const isCorrect = q.correctAnswer === userAnswer;
              return (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger>
                    <div className="flex items-center gap-2">
                      {isCorrect ? (
                        <CheckCircle className="text-success" />
                      ) : (
                        <XCircle className="text-destructive" />
                      )}
                      <span>Question {index + 1}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="font-semibold mb-4">{q.question}</p>
                    <ul className="space-y-2">
                      {q.options.map((option, optIndex) => (
                        <li
                          key={optIndex}
                          className={cn(
                            "p-3 rounded-md border",
                            option === q.correctAnswer &&
                              "bg-success/20 border-success/30",
                            option === userAnswer &&
                              !isCorrect &&
                              "bg-destructive/20 border-destructive/30"
                          )}
                        >
                          {option}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </CardContent>
        <CardFooter className="flex justify-center gap-4 mt-6">
          <Button asChild>
            <Link href="/dashboard/quiz-generator">Create New Quiz</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/dashboard">Back to Dashboard</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
