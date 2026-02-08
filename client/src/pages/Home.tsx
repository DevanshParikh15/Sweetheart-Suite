import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Sparkles, ArrowRight, Check, Timer } from "lucide-react";
import { MusicToggle } from "@/components/MusicToggle";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { PhotoSlideshow } from "@/components/PhotoSlideshow";
import { useCreateResponse } from "@/hooks/use-responses";
import { useToast } from "@/hooks/use-toast";

type Screen = "welcome" | "journey" | "gallery" | "quiz" | "quiz-intro" | "setup" | "proposal" | "success";

const QUESTIONS = [
  {
    question: "Who is usually right?",
    options: ["Vedu", "Deva", "We both know it's Vedu"],
    correct: 2
  },
  {
    question: "Who is the better cook?",
    options: ["Vedu", "Deva", "Of course Deva"],
    correct: 0
  },
  {
    question: "Who loves the other more?",
    options: ["Deva", "Deva", "Definitely Deva"],
    correct: 0
  },
  {
    question: "Who keeps bathroom clean?",
    options: ["Deva", "Vedu"],
    correct: 2
  },
  {
    question: "Who is more Chapli?",
    options: ["Deva", "Vedu", "Both 🤣"],
    correct: 2
  },
  {
    question: "Who is more Dodh Daahyi?",
    options: ["Deva", "Vedu", "Both 🤣"],
    correct: 2
  }
];

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [quizStep, setQuizStep] = useState(0);
  const [showQuizComplete, setShowQuizComplete] = useState(false);
  const [setupCount, setSetupCount] = useState(3);
  const { mutate: submitResponse } = useCreateResponse();
  const { toast } = useToast();

  const encouragingPhrases = [
    { title: "Absolutely correct! ✨", message: "I'm impressed!" },
    { title: "Nailed it! 🎯", message: "You know me so well!" },
    { title: "Perfect answer! 💕", message: "You get me!" },
    { title: "Spot on! 🌟", message: "My heart just skipped a beat!" },
    { title: "Amazing! 🔥", message: "You're the best!" },
    { title: "Brilliant! 🎉", message: "I knew you'd know this one!" }
  ];

  // Setup countdown effect
  useEffect(() => {
    if (screen === "setup") {
      const interval = setInterval(() => {
        setSetupCount((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [screen]);

  const handleProposal = (answer: string) => {
    // Fire confetti immediately
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    submitResponse(
      { answer },
      {
        onSuccess: () => setScreen("success"),
        onError: () => {
          // Even if backend fails, show success UI because this is a proposal!
          setScreen("success");
          console.error("Failed to save response, but ignoring for user experience");
        }
      }
    );
  };

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden relative">
      <MusicToggle />

      <AnimatePresence mode="wait">
        {screen === "welcome" && (
          <motion.div
            key="welcome"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="text-center max-w-md"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-24 h-24 bg-white rounded-full mx-auto mb-8 flex items-center justify-center shadow-xl shadow-primary/20"
            >
              <Heart className="w-12 h-12 text-primary fill-current" />
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl font-display text-foreground mb-6 leading-tight">
              Hey Vaidangi...
            </h1>
            <p className="text-xl text-muted-foreground mb-12 font-medium">
              I made something special, because simple proposals are very common. This is for youuuu.... My Veduu....My Babyyy....My Chakudi 😘
            </p>

            <Button onClick={() => setScreen("journey")} className="w-full sm:w-auto">
              Continue <ArrowRight className="ml-2 w-5 h-5 inline" />
            </Button>
          </motion.div>
        )}

        {screen === "journey" && (
          <motion.div
            key="journey"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full max-w-lg space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-4xl font-display mb-4">A few lines from me for you</h2>
            </div>

            <Card delay={0.1}>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-pink-100 rounded-2xl text-primary">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">My lucky charm</h3>
                  <p className="text-muted-foreground">You are my lucky charm. Happiness started following me the day you did.</p>
                </div>
              </div>
            </Card>

            <Card delay={0.3}>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-100 rounded-2xl text-purple-500">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Every ordinary day</h3>
                  <p className="text-muted-foreground">Somehow every day with you became my favorite day.</p>
                </div>
              </div>
            </Card>

            <Card delay={0.5}>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-100 rounded-2xl text-orange-500">
                  <Timer className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">Making memories</h3>
                  <p className="text-muted-foreground">You turned ordinary plans into my favorite memories.</p>
                </div>
              </div>
            </Card>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
            >
              <Button onClick={() => setScreen("gallery")} variant="outline">
                View Our Memories 📸
              </Button>
              
            </motion.div>
          </motion.div>
        )}

        {screen === "gallery" && (
          <motion.div
            key="gallery"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full max-w-6xl space-y-8"
          >
            <div className="text-center mb-8">
              <h2 className="text-4xl font-display mb-4">How can someone not fall in love with you?</h2>
              <p className="text-lg text-muted-foreground">Here's why I did... ✨</p>
            </div>

            <PhotoSlideshow />

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex justify-center pt-4"
            >
              <Button onClick={() => setScreen("quiz-intro")}>
                Continue <ArrowRight className="ml-2 w-5 h-5 inline" />
              </Button>
            </motion.div>
          </motion.div>
        )}

        {screen === "quiz-intro" && (
          <motion.div
            key="quiz-intro"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="text-center max-w-md"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-24 h-24 bg-white rounded-full mx-auto mb-8 flex items-center justify-center shadow-xl shadow-primary/20"
            >
              <Sparkles className="w-12 h-12 text-primary fill-current" />
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl font-display text-foreground mb-6 leading-tight">
              Let's play a quiz!
            </h1>
            <p className="text-xl text-muted-foreground mb-12 font-medium">
              Are you ready? Let's see how well you know me... 😜
            </p>

            <Button onClick={() => setScreen("quiz")} className="w-full sm:w-auto">
              Start Quiz <ArrowRight className="ml-2 w-5 h-5 inline" />
            </Button>
          </motion.div>
        )}

        {screen === "quiz" && (
          <motion.div
            key="quiz"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full max-w-md text-center"
          >
            {!showQuizComplete && quizStep < QUESTIONS.length ? (
              <>
                <div className="mb-8">
                  <span className="text-sm font-bold tracking-widest text-primary uppercase bg-primary/10 px-4 py-2 rounded-full">
                    Question {quizStep + 1} of {QUESTIONS.length}
                  </span>
                </div>
                
                <h2 className="text-3xl font-display mb-8">
                  {QUESTIONS[quizStep].question}
                </h2>

                <div className="space-y-4">
                  {QUESTIONS[quizStep].options.map((option, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setShowQuizComplete(true)}
                      className="w-full p-6 text-left bg-white hover:bg-pink-50 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all font-medium text-lg flex items-center justify-between group"
                    >
                      {option}
                      <span className="w-6 h-6 rounded-full border-2 border-muted group-hover:border-primary group-hover:bg-primary/10 transition-colors" />
                    </motion.button>
                  ))}
                </div>
              </>
            ) : showQuizComplete && quizStep < QUESTIONS.length ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12"
              >
                <motion.div
                  animate={{ rotate: [0, 10, -10, 10, 0] }}
                  transition={{ duration: 0.6 }}
                  className="inline-block mb-8"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <Check className="w-10 h-10" />
                  </div>
                </motion.div>
                <h3 className="text-3xl font-bold mb-4 text-green-600">
                  {encouragingPhrases[quizStep].title}
                </h3>
                <p className="text-muted-foreground mb-8 text-lg">
                  {encouragingPhrases[quizStep].message}
                </p>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                >
                  <Button 
                    onClick={() => {
                      setShowQuizComplete(false);
                      setQuizStep(prev => prev + 1);
                    }}
                  >
                    {quizStep === QUESTIONS.length - 1 ? "See Results" : "Next Question"} 
                    <ArrowRight className="ml-2 w-5 h-5 inline" />
                  </Button>
                </motion.div>
              </motion.div>
            ) : (
              <Card className="text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-green-100 text-green-600 rounded-full mx-auto mb-6 flex items-center justify-center"
                >
                  <Check className="w-10 h-10" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4">Result: Extremely Compatible</h3>
                <p className="text-muted-foreground mb-8 text-lg">
                  Lifetime subscription strongly recommended.
                </p>
                <Button onClick={() => setScreen("setup")}>
                  Proceed to Final Level
                </Button>
              </Card>
            )}
          </motion.div>
        )}

        {screen === "setup" && (
          <motion.div
            key="setup"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="text-center"
          >
            <h2 className="text-3xl font-display mb-12">
              Okay, serious mode for 5 seconds.
            </h2>
            
            <AnimatePresence mode="wait">
              {setupCount > 0 ? (
                <motion.div
                  key="count"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 1.5, opacity: 0 }}
                  className="text-8xl font-display text-primary/20 font-bold"
                >
                  {setupCount}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                   <Button onClick={() => setScreen("proposal")} size="lg" className="px-12 py-6 text-xl">
                    I'm ready
                   </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {screen === "proposal" && (
          <motion.div
            key="proposal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center w-full max-w-2xl px-4"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-display text-foreground mb-16 leading-tight"
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              Will you marry me?
            </motion.h1>

            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <Button 
                onClick={() => handleProposal("Yes")}
                className="w-full md:w-auto px-12 py-6 text-xl bg-gradient-to-r from-primary to-pink-500 border-none transform hover:scale-110 transition-transform duration-300 shadow-xl shadow-primary/30"
              >
                Yes ❤️
              </Button>
              
              <Button 
                onClick={() => handleProposal("Definitely Yes")}
                className="w-full md:w-auto px-12 py-6 text-xl bg-gradient-to-r from-primary to-pink-500 border-none transform hover:scale-110 transition-transform duration-300 shadow-xl shadow-primary/30"
              >
                Definitely Yes ❤️
              </Button>
            </div>
          </motion.div>
        )}

        {screen === "success" && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-lg bg-white/60 backdrop-blur-md p-12 rounded-[3rem] shadow-2xl border border-white/50"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="inline-block mb-8"
            >
              <Heart className="w-24 h-24 text-red-500 fill-current" />
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl font-display mb-6 text-foreground">
              Best decision ever.
            </h1>
            <p className="text-2xl text-muted-foreground font-handwriting">
              I love you so much.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
