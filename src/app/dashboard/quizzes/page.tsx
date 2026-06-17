
"use client";

import { useState } from "react";
import { Target, HelpCircle, Loader2, PlayCircle, BarChart, ChevronRight } from "lucide-react";
import { generateQuiz, GenerateQuizOutput } from "@/ai/flows/ai-quiz-generator-flow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export default function QuizzesPage() {
  const [loading, setLoading] = useState(false);
  const [topic, setTopic] = useState("Kinematics");
  const [difficulty, setDifficulty] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [quizData, setQuizData] = useState<GenerateQuizOutput | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const startQuiz = async () => {
    setLoading(true);
    setQuizData(null);
    setShowResults(false);
    setAnswers({});
    setCurrentQuestion(0);
    
    try {
      const result = await generateQuiz({
        topic,
        difficulty,
        numberOfQuestions: 5,
        questionTypes: ['MCQ', 'Numerical']
      });
      setQuizData(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswer = (value: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestion]: value }));
  };

  const nextQuestion = () => {
    if (quizData && currentQuestion < quizData.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
            <Target className="text-primary" /> Adaptive Assessments
          </h1>
          <p className="text-muted-foreground">Tailored tests powered by Generative AI.</p>
        </div>
      </header>

      {!quizData && !loading && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Configure Your Practice Test</CardTitle>
            <CardDescription>Choose a topic and level to generate a custom quiz</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Chapter / Topic</Label>
              <Input 
                placeholder="e.g. Circular Motion, Wave Interference" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="bg-background"
              />
            </div>
            <div className="space-y-2">
              <Label>Difficulty</Label>
              <Select value={difficulty} onValueChange={(v: any) => setDifficulty(v)}>
                <SelectTrigger className="bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={startQuiz} className="w-full gap-2 h-12 text-lg font-semibold">
              <PlayCircle size={20} /> Generate and Start Quiz
            </Button>
          </CardFooter>
        </Card>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-6">
          <div className="relative">
            <Loader2 className="w-16 h-16 animate-spin text-primary" />
            <Target className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary w-6 h-6" />
          </div>
          <div className="text-center">
            <h3 className="text-xl font-headline font-bold mb-2">Generating Questions...</h3>
            <p className="text-muted-foreground">Analyzing "{topic}" at {difficulty} level</p>
          </div>
        </div>
      )}

      {quizData && !showResults && (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between items-center bg-card p-4 rounded-xl border border-border">
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="px-3 py-1">Question {currentQuestion + 1} of {quizData.length}</Badge>
              <span className="text-sm font-semibold">{topic} • {difficulty}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground text-sm font-mono">
              <Loader2 size={14} className="animate-spin" /> Timer: 12:45
            </div>
          </div>

          <Card className="border-border/50">
            <CardContent className="pt-10 pb-12 px-10">
              <div className="mb-8">
                <Badge className="mb-4">{quizData[currentQuestion].type}</Badge>
                <h2 className="text-2xl font-semibold leading-relaxed">
                  {quizData[currentQuestion].question}
                </h2>
              </div>

              {quizData[currentQuestion].options ? (
                <RadioGroup 
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  value={answers[currentQuestion]}
                  onValueChange={handleAnswer}
                >
                  {quizData[currentQuestion].options?.map((option, idx) => (
                    <div key={idx} className={`relative flex items-center p-4 rounded-xl border-2 transition-all cursor-pointer ${answers[currentQuestion] === option ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/30'}`}>
                      <RadioGroupItem value={option} id={`opt-${idx}`} className="mr-3" />
                      <Label htmlFor={`opt-${idx}`} className="flex-1 cursor-pointer font-medium">{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
              ) : (
                <div className="space-y-4">
                  <Label>Your Numerical Answer</Label>
                  <Input 
                    type="text" 
                    placeholder="Enter final calculated value" 
                    className="h-14 text-xl font-mono"
                    value={answers[currentQuestion] || ''}
                    onChange={(e) => handleAnswer(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">Round to 2 decimal places if applicable.</p>
                </div>
              )}
            </CardContent>
            <CardFooter className="bg-muted/30 border-t border-border p-6 flex justify-between">
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <HelpCircle size={14} /> Need a hint? You can ask the AI Tutor later.
              </p>
              <Button onClick={nextQuestion} disabled={!answers[currentQuestion]} className="gap-2 px-8 font-bold">
                {currentQuestion === quizData.length - 1 ? 'Finish Quiz' : 'Next Question'} <ChevronRight size={18} />
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}

      {showResults && quizData && (
        <div className="space-y-8 animate-in zoom-in duration-500">
          <Card className="border-accent/20 overflow-hidden">
            <div className="bg-accent/10 p-12 text-center border-b border-accent/20">
              <div className="inline-flex items-center justify-center p-6 bg-accent/20 rounded-full mb-6">
                <BarChart className="w-12 h-12 text-accent" />
              </div>
              <h2 className="text-4xl font-headline font-bold mb-2">Quiz Complete!</h2>
              <p className="text-muted-foreground">Performance analysis for "{topic}"</p>
            </div>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <ResultStat label="Accuracy" value="80%" sub="4/5 Correct" />
                <ResultStat label="Avg. Time" value="42s" sub="Fast learner" />
                <ResultStat label="XP Earned" value="+150" sub="Level up soon!" />
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-semibold border-b pb-4">Detailed Review</h3>
                {quizData.map((q, idx) => {
                  const isCorrect = answers[idx] === q.correctAnswer;
                  return (
                    <div key={idx} className={`p-6 rounded-2xl border-l-4 ${isCorrect ? 'border-l-green-500 bg-green-500/5' : 'border-l-red-500 bg-red-500/5'}`}>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-bold opacity-60">Question {idx + 1}</span>
                        <Badge variant={isCorrect ? 'default' : 'destructive'} className={isCorrect ? 'bg-green-600' : ''}>
                          {isCorrect ? 'Correct' : 'Incorrect'}
                        </Badge>
                      </div>
                      <p className="font-semibold mb-4 leading-relaxed">{q.question}</p>
                      <div className="text-sm space-y-2">
                        <p><span className="text-muted-foreground">Your Answer:</span> <span className={isCorrect ? 'text-green-600' : 'text-red-600'}>{answers[idx]}</span></p>
                        {!isCorrect && <p><span className="text-muted-foreground">Correct Answer:</span> <span className="text-green-600 font-bold">{q.correctAnswer}</span></p>}
                        <div className="mt-4 p-4 bg-background/50 rounded-lg border border-white/5 italic text-muted-foreground">
                          <strong>Explanation:</strong> {q.explanation}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
            <CardFooter className="p-8 flex justify-center gap-4">
              <Button onClick={() => setQuizData(null)} variant="outline" size="lg" className="rounded-full px-8">Try Another Topic</Button>
              <Button size="lg" className="rounded-full px-8" asChild>
                <a href="/dashboard/tutor">Discuss with AI Tutor</a>
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  );
}

function ResultStat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="text-center p-6 bg-muted/30 rounded-2xl border border-border">
      <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider mb-1">{label}</p>
      <p className="text-3xl font-bold mb-1">{value}</p>
      <p className="text-xs text-accent font-semibold">{sub}</p>
    </div>
  );
}
