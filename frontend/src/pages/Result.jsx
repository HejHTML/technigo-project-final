import { useQuiz } from "../context/QuizContext"
// import { useState, useEffect } from "react"
// import axios from "axios"
import { useNavigate } from "react-router-dom"

// const API_URL = "https://technigo-project-final-8cry.onrender.com"

export const Result = () => {
    const {
        score,
        // name,
        // setName,
        // saved,
        // setSaved,
        setScore
    } = useQuiz()

    const navigate = useNavigate()

    // const [leaderboard, setLeaderboard] = useState([])
    // const [errorMessage, setErrorMessage] = useState("")

    // 🏆 fetch leaderboard
    // const fetchLeaderboard = async () => {
    //     try {
    //         const res = await axios.get(`${API_URL}/scores`)
    //         setLeaderboard(res.data)
    //     } catch (error) {
    //         setErrorMessage("Kunde inte ladda leaderboard")
    //     }
    // }

    // useEffect(() => {
    //     fetchLeaderboard()
    // }, [])

    // 💾 save score
    // const saveScoreToBackend = async () => {
    //     const trimmedName = name.trim()

    //     if (trimmedName.length < 4) {
    //         setErrorMessage("Namn måste vara minst 4 tecken")
    //         return
    //     }

    //     try {
    //         await axios.post(`${API_URL}/scores`, {
    //             name: trimmedName,
    //             score
    //         })

    //         setSaved(true)
    //         setErrorMessage("")
    //         fetchLeaderboard()
    //     } catch (error) {
    //         setErrorMessage("Kunde inte spara resultatet")
    //     }
    // }

    // 🔄 play again
    const handlePlayAgain = () => {
        setScore(0)
        // setName("")
        // setSaved(false)
        // setErrorMessage("")
        navigate("/")
    }

    return (
        <div className="app">
            <div className="result-screen">

                <h1>Test avklarat! 🎉</h1>
                <h2>Ditt resultat: {score}</h2>

                {/* INPUT + SAVE */}
                {/* {!saved && (
                    <>
                        <input
                            placeholder="Fyll i ditt namn (valfritt)"
                            value={name}
                            onChange={(e) => {
                                setName(e.target.value)
                                setErrorMessage("")
                            }}
                        />

                        <button
                            onClick={saveScoreToBackend}
                            disabled={!name.trim()}
                        >
                            Spara resultat
                        </button>

                        {errorMessage && (
                            <p className="error-message">{errorMessage}</p>
                        )}
                    </>
                )} */}

                {/* SAVED MESSAGE */}
                {/* {saved && (
                    <p>Ditt resultat är sparat ✅</p>
                )} */}

                {/* 🔄 ALWAYS AVAILABLE BUTTON */}
                <div style={{ marginTop: "20px" }}>
                    <button
                        onClick={handlePlayAgain}
                        className="play-again-btn"
                    >
                        Spela igen 🔄
                    </button>
                </div>

                {/* 🏆 Leaderboard */}
                {/* <div className="leaderboard">
                    <h2>🏆 Resultat</h2>

                    {leaderboard.map((item, index) => (
                        <div className="leaderboard-card" key={item._id}>
                            <span className="rank">#{index + 1}</span>
                            <span className="player-name">{item.name}</span>
                            <span className="player-score">{item.score} poäng</span>
                        </div>
                    ))}
                </div> */}

            </div>
        </div>
    )
}