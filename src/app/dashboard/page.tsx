import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BotMessageSquare, ClipboardList, ArrowRight } from "lucide-react";

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Welcome, Student!</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <BotMessageSquare className="w-8 h-8 text-primary-foreground bg-primary p-1.5 rounded-md" />
              <div>
                <CardTitle>AI Study Assistant</CardTitle>
                <CardDescription>Get help with any concept.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground">
              Our AI is here to provide instant, clear explanations on any topic you're struggling with.
            </p>
            <Button asChild>
              <Link href="/dashboard/study-ai">
                Start Chatting <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <ClipboardList className="w-8 h-8 text-primary-foreground bg-primary p-1.5 rounded-md" />
              <div>
                <CardTitle>Custom Quiz Generator</CardTitle>
                <CardDescription>Test your knowledge.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground">
              Generate custom quizzes on any subject to practice and prepare for your exams effectively.
            </p>
            <Button asChild>
              <Link href="/dashboard/quiz-generator">
                Create Quiz <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
