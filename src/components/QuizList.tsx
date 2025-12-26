"use client";

import { useEffect, useState } from 'react';
import { useConnect } from '@stacks/connect-react';
import { STACKS_TESTNET } from '@stacks/network';
import { fetchCallReadOnlyFunction, cvToValue, standardPrincipalCV, uintCV } from '@stacks/transactions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from './ui/Card';
import { Button } from './ui/Button';
import { Play } from 'lucide-react';
import styles from './QuizList.module.css';

interface Quiz {
  id: number;
  title: string;
  creator: string;
  questionCount: number;
  totalAttempts: number;
}

export function QuizList() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      // For now, we'll fetch the total count and then fetch each quiz
      // In a production app, we'd want an indexer API
      const network = STACKS_TESTNET;
      const contractAddress = 'ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM'; // Deployer address (devnet default usually)
      const contractName = 'braingame';

      const countResult = await fetchCallReadOnlyFunction({
        contractAddress,
        contractName,
        functionName: 'get-total-quizzes',
        functionArgs: [],
        network,
        senderAddress: contractAddress,
      });

      const totalQuizzes = Number(cvToValue(countResult));
      const fetchedQuizzes: Quiz[] = [];

      for (let i = 0; i < totalQuizzes; i++) {
        const quizResult = await fetchCallReadOnlyFunction({
          contractAddress,
          contractName,
          functionName: 'get-quiz-info',
          functionArgs: [uintCV(i)],
          network,
          senderAddress: contractAddress,
        });
        
        const quizData = cvToValue(quizResult);
        if (quizData.value) { // It returns (ok optional)
             const q = quizData.value;
             fetchedQuizzes.push({
               id: i,
               title: q.title.value,
               creator: q.creator.value,
               questionCount: Number(q['question-count'].value),
               totalAttempts: Number(q['total-attempts'].value)
             });
        }
      }

      setQuizzes(fetchedQuizzes);
    } catch (error) {
      console.error("Failed to fetch quizzes:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className={styles.loading}>Loading quizzes from Stacks...</div>;
  }

  if (quizzes.length === 0) {
    return (
       <div className={styles.empty}>
         <p>No quizzes available yet. Be the first to create one!</p>
       </div>
    );
  }

  return (
    <div className={styles.grid}>
      {quizzes.map((quiz) => (
        <Card key={quiz.id} hoverable className={styles.quizCard}>
          <CardHeader>
            <CardTitle>{quiz.title}</CardTitle>
            <CardDescription>Created by {quiz.creator.slice(0, 6)}...</CardDescription>
          </CardHeader>
          <CardContent>
            <div className={styles.stats}>
              <span>{quiz.questionCount} Questions</span>
              <span>{quiz.totalAttempts} Plays</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button fullWidth>
              <Play size={16} style={{ marginRight: '0.5rem' }} />
              Play Now
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
