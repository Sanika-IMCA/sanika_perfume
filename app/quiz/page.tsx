"use client"

import { useState } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { ArrowRight, CheckCircle } from "lucide-react"

interface QuizQuestion {
  id: number
  question: string
  options: Array<{
    text: string
    value: string
  }>
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What's your preferred scent profile?",
    options: [
      { text: "Floral & Sweet", value: "floral" },
      { text: "Fresh & Citrus", value: "fresh" },
      { text: "Warm & Oriental", value: "oriental" },
      { text: "Woody & Earthy", value: "woody" },
    ],
  },
  {
    id: 2,
    question: "When do you typically wear fragrance?",
    options: [
      { text: "Daytime/Work", value: "daytime" },
      { text: "Evening/Special Events", value: "evening" },
      { text: "Everyday", value: "everyday" },
      { text: "Occasionally", value: "occasional" },
    ],
  },
  {
    id: 3,
    question: "What's your fragrance intensity preference?",
    options: [
      { text: "Light & Subtle", value: "light" },
      { text: "Moderate", value: "moderate" },
      { text: "Strong & Bold", value: "strong" },
      { text: "No Preference", value: "any" },
    ],
  },
  {
    id: 4,
    question: "What's your budget range?",
    options: [
      { text: "Under $160", value: "budget" },
      { text: "$160 - $185", value: "mid" },
      { text: "$185 - $210", value: "premium" },
      { text: "Any", value: "any" },
    ],
  },
  {
    id: 5,
    question: "Which note appeals to you most?",
    options: [
      { text: "Rose & Floral", value: "rose" },
      { text: "Citrus & Bergamot", value: "citrus" },
      { text: "Vanilla & Musk", value: "vanilla" },
      { text: "Cedarwood & Oud", value: "wood" },
    ],
  },
]

interface Recommendation {
  id: number
  name: string
  price: number
  image: string
  notes: string
  matchPercentage: number
  reason: string
}

const allRecommendations: Recommendation[] = [
  {
    id: 1,
    name: "Midnight Elegance",
    price: 185,
    image: "/luxury-perfume-bottle-midnight-blue.jpg",
    notes: "Vanilla, Musk, Sandalwood",
    matchPercentage: 95,
    reason: "Perfect match for warm, bold fragrances with vanilla notes",
  },
  {
    id: 2,
    name: "Rose Garden",
    price: 165,
    image: "/luxury-perfume-bottle-rose-gold.jpg",
    notes: "Rose, Peony, Amber",
    matchPercentage: 88,
    reason: "Your love for floral scents matches this collection perfectly",
  },
  {
    id: 3,
    name: "Ocean Breeze",
    price: 175,
    image: "/luxury-perfume-bottle-aqua-blue.jpg",
    notes: "Citrus, Aquatic, Cedar",
    matchPercentage: 85,
    reason: "Fresh citrus profile ideal for daytime wear",
  },
  {
    id: 4,
    name: "Golden Hour",
    price: 195,
    image: "/luxury-perfume-bottle-golden-yellow.jpg",
    notes: "Bergamot, Jasmine, Vetiver",
    matchPercentage: 82,
    reason: "Sophisticated blend perfect for evening occasions",
  },
  {
    id: 5,
    name: "Velvet Dreams",
    price: 210,
    image: "/luxury-perfume-bottle-midnight-blue.jpg",
    notes: "Oud, Rose, Musk",
    matchPercentage: 78,
    reason: "Luxurious oriental scent for special occasions",
  },
  {
    id: 6,
    name: "Forest Echo",
    price: 170,
    image: "/luxury-perfume-bottle-aqua-blue.jpg",
    notes: "Cedarwood, Fir, Moss",
    matchPercentage: 75,
    reason: "Woody notes create a sophisticated, earthy profile",
  },
]

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showResults, setShowResults] = useState(false)
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [quizQuestions[currentQuestion].id]: value })
  }

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      generateRecommendations()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const generateRecommendations = () => {
    // Score products based on quiz answers
    const scored = allRecommendations
      .map((rec) => {
        let score = 50 // Base score

        // Adjust score based on answers
        if (answers[1] === "floral" && rec.notes.toLowerCase().includes("rose")) score += 20
        if (answers[1] === "fresh" && rec.notes.toLowerCase().includes("citrus")) score += 20
        if (answers[1] === "oriental" && rec.notes.toLowerCase().includes("musk")) score += 20
        if (answers[1] === "woody" && rec.notes.toLowerCase().includes("cedarwood")) score += 20

        if (answers[2] === "daytime" && rec.id === 3) score += 15
        if (answers[2] === "evening" && rec.id === 4) score += 15
        if (answers[2] === "everyday" && (rec.id === 2 || rec.id === 3)) score += 10

        if (answers[3] === "light" && rec.price < 170) score += 10
        if (answers[3] === "strong" && rec.price > 190) score += 10

        if (answers[4] === "budget" && rec.price < 170) score += 10
        if (answers[4] === "premium" && rec.price > 190) score += 10

        if (answers[5] === "rose" && rec.notes.includes("Rose")) score += 15
        if (answers[5] === "citrus" && rec.notes.includes("Citrus")) score += 15
        if (answers[5] === "vanilla" && rec.notes.includes("Vanilla")) score += 15
        if (answers[5] === "wood" && rec.notes.includes("Cedar")) score += 15

        return { ...rec, matchPercentage: Math.min(score, 100) }
      })
      .sort((a, b) => b.matchPercentage - a.matchPercentage)

    setRecommendations(scored)
    setShowResults(true)
  }

  const question = quizQuestions[currentQuestion]
  const selectedAnswer = answers[question.id]

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-background min-h-screen">
        <div className="max-w-2xl mx-auto">
          {!showResults ? (
            <>
              <div className="mb-12">
                <h1 className="font-display text-4xl font-bold text-foreground mb-2">Find Your Perfect Fragrance</h1>
                <p className="font-body text-muted-foreground">
                  Answer a few questions to get personalized recommendations
                </p>
              </div>

              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-body text-sm text-muted-foreground">
                    Question {currentQuestion + 1} of {quizQuestions.length}
                  </span>
                  <span className="font-body text-sm text-accent font-semibold">
                    {Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}%
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent transition-all duration-300"
                    style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <div className="mb-12 bg-card border border-border rounded-lg p-8">
                <h2 className="font-display text-2xl font-bold text-foreground mb-8">{question.question}</h2>

                <div className="space-y-3">
                  {question.options.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleAnswer(option.value)}
                      className={`w-full p-4 text-left rounded-lg border-2 transition font-body ${
                        selectedAnswer === option.value
                          ? "border-accent bg-accent/10 text-foreground"
                          : "border-border bg-background hover:border-accent/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option.text}</span>
                        {selectedAnswer === option.value && <CheckCircle size={20} className="text-accent" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex gap-4 justify-between">
                <button
                  onClick={handlePrevious}
                  disabled={currentQuestion === 0}
                  className="px-6 py-3 border border-border text-foreground rounded-lg hover:bg-muted transition disabled:opacity-50 font-body"
                >
                  Previous
                </button>
                <button
                  onClick={handleNext}
                  disabled={!selectedAnswer}
                  className="px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition disabled:opacity-50 font-body flex items-center gap-2"
                >
                  {currentQuestion === quizQuestions.length - 1 ? "Get Recommendations" : "Next"}
                  <ArrowRight size={18} />
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="mb-12">
                <h1 className="font-display text-4xl font-bold text-foreground mb-2">Your Perfect Match</h1>
                <p className="font-body text-muted-foreground">
                  Based on your preferences, here are your personalized recommendations
                </p>
              </div>

              <div className="space-y-6 mb-12">
                {recommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="bg-card border border-border rounded-lg p-6 hover:border-accent transition"
                  >
                    <div className="flex gap-6">
                      <div className="w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                        <img
                          src={rec.image || "/placeholder.svg"}
                          alt={rec.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-display text-xl font-semibold text-foreground">{rec.name}</h3>
                            <p className="font-body text-sm text-muted-foreground">{rec.notes}</p>
                          </div>
                          <span className="font-display text-2xl font-bold text-accent">${rec.price}</span>
                        </div>
                        <p className="font-body text-sm text-muted-foreground mb-4">{rec.reason}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                              <div className="h-full bg-accent" style={{ width: `${rec.matchPercentage}%` }} />
                            </div>
                            <span className="font-body text-sm font-semibold text-accent">
                              {rec.matchPercentage}% match
                            </span>
                          </div>
                          <Link
                            href="/shop"
                            className="px-4 py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition font-body text-sm"
                          >
                            View Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 justify-between">
                <button
                  onClick={() => {
                    setShowResults(false)
                    setCurrentQuestion(0)
                    setAnswers({})
                  }}
                  className="px-6 py-3 border border-border text-foreground rounded-lg hover:bg-muted transition font-body"
                >
                  Retake Quiz
                </button>
                <Link
                  href="/shop"
                  className="px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition font-body flex items-center gap-2"
                >
                  Shop Now
                  <ArrowRight size={18} />
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}
