"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { generateCustomQuiz } from "@/ai/flows/generate-custom-quiz";

export default function QuizGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
        toast({
            title: "Error",
            description: "Please enter a topic.",
            variant: "destructive"
        })
        return;
    };
    setIsLoading(true);

    try {
      const response = await generateCustomQuiz({ topic });
      // The output is a stringified JSON, so we need to parse it.
      const quizData = JSON.parse(response.quiz);
      
      const questions = Array.isArray(quizData) ? quizData : quizData.quiz;

      if (!questions || !Array.isArray(questions) || questions.length === 0) {
        throw new Error("Generated quiz has no questions.");
      }

      localStorage.setItem("currentQuiz", JSON.stringify({ topic, quiz: questions }));
      router.push("/dashboard/quiz");
    } catch (error) {
      console.error("Failed to generate quiz:", error);
      toast({
        title: "Quiz Generation Failed",
        description: "Could not generate a quiz for this topic. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-start pt-10">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">Quiz Generator</CardTitle>
          <CardDescription>
            Enter a topic, and we'll create a custom quiz for you to test your
            knowledge.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="topic">Topic</Label>
              <Input
                id="topic"
                placeholder="e.g., Photosynthesis, The Renaissance, JavaScript Promises"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                disabled={isLoading}
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Quiz"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
