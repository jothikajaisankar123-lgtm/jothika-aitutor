"use client";

import { useMemo } from "react";
import {
  useCollection,
  useUser,
  useFirestore,
  useMemoFirebase,
} from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2, History } from "lucide-react";
import { format } from "date-fns";

type QuizResult = {
  id: string;
  topic: string;
  score: number;
  completedAt: string;
};

export default function HistoryPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const quizResultsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, `users/${user.uid}/quizResults`),
      orderBy("completedAt", "desc")
    );
  }, [user, firestore]);

  const { data: quizResults, isLoading } =
    useCollection<QuizResult>(quizResultsQuery);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <History className="w-8 h-8 text-primary-foreground bg-primary p-1.5 rounded-md" />
          <div>
            <CardTitle>Quiz History</CardTitle>
            <CardDescription>
              A record of all the quizzes you've taken.
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-2">Loading History...</p>
          </div>
        )}
        {!isLoading && quizResults && quizResults.length > 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Topic</TableHead>
                <TableHead className="text-right">Score</TableHead>
                <TableHead className="text-right">Date Completed</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {quizResults.map((result) => (
                <TableRow key={result.id}>
                  <TableCell className="font-medium">{result.topic}</TableCell>
                  <TableCell className="text-right">
                    {result.score.toFixed(0)}%
                  </TableCell>
                  <TableCell className="text-right">
                    {format(new Date(result.completedAt), "PPP p")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
        {!isLoading && (!quizResults || quizResults.length === 0) && (
          <div className="text-center p-8 text-muted-foreground">
            <p>You haven't taken any quizzes yet.</p>
            <p>Go to the Quiz Generator to create one!</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
