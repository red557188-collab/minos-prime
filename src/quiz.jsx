import React from 'react'
import { questions } from './data'
import { useState } from 'react'


const Quiz = () => {
    const [score, setScore] = useState(0)
    const [questionIndex, setQuestionIndex] = useState(0)
    const [userAnswer, setUserAnswer] = useState("")
    const [showresult, setShowResult] = useState(false)
    const data = questions
    const question = data[questionIndex]

    const handleNext = () => {
        if (!userAnswer) return

        if (userAnswer === question.correctAnswer) {
            setScore(prev => prev + 1)
        }

        if (questionIndex + 1 < data.length) {
            setQuestionIndex(prev => prev + 1)
            setUserAnswer("")
        } else {
            setShowResult(true)
        }
    }

    const handleBack = () => {
        if (questionIndex > 0) {
            setQuestionIndex(prev => prev - 1)
            setUserAnswer("")
        }
    }

    const restart = () => {
        setScore(0)
        setUserAnswer("")
        setQuestionIndex(0)
        setShowResult(false)
    }

    if (showresult == true) {
        return (
            <div className='container'>
                <div className='card result'>
                    <p>Количество баллов: {score}/{data.length}</p>
                    <button onClick={restart}>WEAK</button>
                </div>
            </div>
        )
    }

    return (
        <div className='container'>
            <div className='card'>
                <div className='hi'>
                    <p>Score: {score}</p>
                    <p>Количество вопросов {question.number}/{data.length}</p>
                </div>
                
                <p className='question'>{question.question}</p>
                <p className='description'>{question.description}</p>
                
                <div className='answers'>
                    {question.answers.map((answer, index) => (
                        <button 
                            onClick={() => setUserAnswer(answer)} 
                            key={index}
                            className={userAnswer === answer ? 'selected' : ''}
                        >
                            {answer}
                        </button>
                    ))}
                </div>
                
                <div className='nav'>
                    <button onClick={handleNext}>
                        {questionIndex === data.length - 1 ? "The end is now" : "next"}
                    </button>
                    <button onClick={handleBack}>
                        back
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Quiz