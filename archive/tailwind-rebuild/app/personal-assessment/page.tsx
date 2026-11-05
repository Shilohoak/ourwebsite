"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight, RotateCcw, AlertCircle, ShieldCheck } from "lucide-react";

export default function PersonalAssessmentPage() {
  const questions = [
    {
      id: 1,
      category: "Mood & Well-being",
      question: "Over the last 2 weeks, how often have you felt down, depressed, or hopeless?",
      options: [
        { label: "Not at all", score: 0 },
        { label: "Several days", score: 1 },
        { label: "More than half the days", score: 2 },
        { label: "Nearly every day", score: 3 },
      ],
    },
    {
      id: 2,
      category: "Interest & Energy",
      question: "How often have you had little interest or pleasure in doing things you normally enjoy?",
      options: [
        { label: "Not at all", score: 0 },
        { label: "Several days", score: 1 },
        { label: "More than half the days", score: 2 },
        { label: "Nearly every day", score: 3 },
      ],
    },
    {
      id: 3,
      category: "Anxiety & Worry",
      question: "How often have you felt nervous, anxious, or on edge, or unable to stop or control worrying?",
      options: [
        { label: "Not at all", score: 0 },
        { label: "Several days", score: 1 },
        { label: "More than half the days", score: 2 },
        { label: "Nearly every day", score: 3 },
      ],
    },
    {
      id: 4,
      category: "Focus & Attention",
      question: "Do you struggle with concentration, staying organized, restlessness, or finishing tasks (ADHD-like symptoms)?",
      options: [
        { label: "Rarely or never", score: 0 },
        { label: "Occasionally", score: 1 },
        { label: "Frequently", score: 2 },
        { label: "Constantly impacts my day", score: 3 },
      ],
    },
    {
      id: 5,
      category: "Sleep & Physical Symptoms",
      question: "Have you experienced trouble falling or staying asleep, or sleeping too much alongside physical tension or fatigue?",
      options: [
        { label: "Not at all", score: 0 },
        { label: "Several days", score: 1 },
        { label: "More than half the days", score: 2 },
        { label: "Nearly every day", score: 3 },
      ],
    },
    {
      id: 6,
      category: "Daily Functioning",
      question: "How difficult have these emotional or mental symptoms made it for you to work, take care of things at home, or get along with people?",
      options: [
        { label: "Not difficult at all", score: 0 },
        { label: "Somewhat difficult", score: 1 },
        { label: "Very difficult", score: 2 },
        { label: "Extremely difficult", score: 3 },
      ],
    },
  ];

  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [showResults, setShowResults] = useState<boolean>(false);

  const handleSelect = (questionId: number, score: number) => {
    setAnswers({ ...answers, [questionId]: score });
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResults(true);
    }
  };

  const totalScore = Object.values(answers).reduce((acc, curr) => acc + curr, 0);

  const getResultRecommendation = (score: number) => {
    if (score <= 4) {
      return {
        level: "Mild Symptoms",
        color: "text-emerald-700 bg-emerald-50 border-emerald-200",
        summary:
          "Your responses indicate minimal to mild mental health symptoms. While you appear to be managing daily stressors, proactive support or lifestyle counseling can help maintain your emotional resilience.",
        recommendation: "A routine check-in or preventive wellness consultation can keep you feeling your best.",
      };
    } else if (score <= 9) {
      return {
        level: "Moderate Symptoms",
        color: "text-amber-800 bg-amber-50 border-amber-200",
        summary:
          "Your responses suggest moderate symptoms of anxiety, stress, or mood shifts that may be impacting your quality of life, productivity, or sleep.",
        recommendation:
          "A formal psychiatric evaluation is strongly recommended. Chinwe A. Ojiyi can help determine whether medication management or supportive therapy would provide relief.",
      };
    } else {
      return {
        level: "Significant Symptoms",
        color: "text-rose-800 bg-rose-50 border-rose-200",
        summary:
          "Your responses indicate significant symptoms that are actively interfering with your emotional well-being, work, or relationships.",
        recommendation:
          "You do not have to carry this alone. Same-week psychiatric appointments are available at Shiloh Oak for both Texas and New Mexico residents to begin a targeted healing plan.",
      };
    }
  };

  const result = getResultRecommendation(totalScore);

  const resetAssessment = () => {
    setAnswers({});
    setCurrentStep(0);
    setShowResults(false);
  };

  return (
    <div className="bg-[#f4eee7] text-[#434856] min-h-screen py-16 sm:py-24">
      {/* Header Banner */}
      <div className="max-w-4xl mx-auto px-6 text-center mb-12">
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1b1f29] font-normal mb-4">
          Your Personal Mental Health Assessment
        </h1>
        <p className="text-[#3e5e49] font-medium text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Answer a few brief questions so you can better understand your mental health needs and we
          recommend the most helpful next step.
        </p>
      </div>
          <p className="text-base sm:text-lg text-[#434856] leading-relaxed font-light">
            Answer a few brief questions so you can better understand your mental health needs and receive personalized, clinically backed next steps.
          </p>
        </div>
      </section>

      {/* Main Assessment Container */}
      <section className="py-16 bg-[#faf8f5]">
        <div className="container-custom max-w-2xl">
          <div className="bg-white p-6 sm:p-10 rounded-3xl shadow-xl border border-gray-100">
            {!showResults ? (
              <div>
                {/* Progress bar */}
                <div className="mb-8">
                  <div className="flex justify-between items-center text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 font-heading">
                    <span>
                      Question {currentStep + 1} of {questions.length}
                    </span>
                    <span>{Math.round(((currentStep + 1) / questions.length) * 100)}% Complete</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#3e5e49] transition-all duration-300 rounded-full"
                      style={{
                        width: `${((currentStep + 1) / questions.length) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>

                {/* Question */}
                <div className="space-y-6">
                  <span className="text-xs font-bold text-[#3e5e49] uppercase tracking-wider font-heading">
                    {questions[currentStep].category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1b1f29] leading-snug">
                    {questions[currentStep].question}
                  </h3>

                  {/* Options */}
                  <div className="space-y-3 pt-2">
                    {questions[currentStep].options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelect(questions[currentStep].id, opt.score)}
                        className="w-full text-left p-4 rounded-xl border border-gray-200 hover:border-[#3e5e49] hover:bg-[#eafdf0]/40 text-sm sm:text-base font-medium text-gray-800 transition-all duration-200 flex items-center justify-between group"
                      >
                        <span>{opt.label}</span>
                        <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#3e5e49] group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>

                  {currentStep > 0 && (
                    <div className="pt-4">
                      <button
                        onClick={() => setCurrentStep(currentStep - 1)}
                        className="text-xs text-gray-500 hover:text-gray-900 underline"
                      >
                        ← Previous question
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Results View */
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 rounded-full bg-[#eafdf0] text-[#3e5e49] flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1b1f29]">
                    Assessment Summary
                  </h3>
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-heading">
                    Clinical Screening Result
                  </p>
                </div>

                <div className={`p-6 rounded-2xl border ${result.color} space-y-3`}>
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-base uppercase tracking-wider">
                      {result.level}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/70">
                      Score: {totalScore} / 18
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed">{result.summary}</p>
                  <p className="text-sm font-semibold pt-1">
                    Recommendation: {result.recommendation}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href="https://secure.helloalma.com/providers/chinwe-ojiyi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full text-center py-3.5 shadow-lg"
                  >
                    Schedule Free 15-Min Consultation <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                  <button
                    onClick={resetAssessment}
                    className="w-full text-center py-2.5 text-xs text-gray-500 hover:text-gray-800 flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Retake Assessment
                  </button>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-start gap-2.5 text-xs text-gray-400">
                  <AlertCircle className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                  <span>
                    Disclaimer: This tool is an educational screening and does not constitute a definitive medical diagnosis. A comprehensive clinical evaluation with a board-certified psychiatric practitioner is needed for diagnostic verification.
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
