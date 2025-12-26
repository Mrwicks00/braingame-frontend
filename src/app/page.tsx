import { Button } from "@/components/ui/Button";
import Link from "next/link";
import styles from "./page.module.css";
import { Play } from "lucide-react";
import { QuizList } from "@/components/QuizList";

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <h1 className={styles.title}>
          Test Your Brain<br />on Blockchain
        </h1>
        <p className={styles.subtitle}>
          Compete in decentralized quizzes, earn rewards, and prove your knowledge on the Stacks network.
        </p>
        
        <div className={styles.cta_group}>
          <Link href="#quizzes">
            <Button size="lg">
              <Play size={20} style={{ marginRight: '0.5rem' }} />
              Start 
            </Button>
          </Link>
          <Link href="/create">
            <Button variant="outline" size="lg">Creating a Quiz</Button>
          </Link>
        </div>
      </section>

      <div id="quizzes">
        <h2 className={styles.section_title}>Featured Quizzes</h2>
        <div className={styles.grid}>
          <QuizList />
        </div>
      </div>
    </main>
  );
}
