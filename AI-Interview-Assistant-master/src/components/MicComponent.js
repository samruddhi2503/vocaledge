import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import "../App.css";

function MicComponent() {
  const [questions, setQuestions] = useState([
    "Give me your introduction.",
    "Tell us the details about the recent project that you have done.",
  ]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [transcription, setTranscription] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Fetch generated questions after the first two static ones
  useEffect(() => {
    const fetchGeneratedQuestions = async () => {
      try {
        const response = await axios.post("http://localhost:5000/generate-questions", {
          technicalSkills: "JavaScript, React, Node.js",
          softSkills: "communication, problem-solving, teamwork",
          domainOfInterest: "Full Stack Development"
        });

        if (response.data && Array.isArray(response.data.questions)) {
          // Add the fetched questions to the state after the first two
          setQuestions((prevQuestions) => [
            ...prevQuestions,
            ...response.data.questions,  // Add the fetched questions
          ]);
        }
      } catch (error) {
        console.error("Error fetching generated questions:", error);
      }
    };

    fetchGeneratedQuestions();
  }, []);

  const startRecording = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Sorry, your browser does not support voice recognition.");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = true;

    recognition.onstart = () => {
      setIsRecording(true);
      setTranscription("");
      setMessage("");
    };

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join("");
      setTranscription(transcript);
    };

    recognition.onerror = (event) => {
      alert(`Error occurred: ${event.error}`);
      setIsRecording(false);
    };

    recognition.onend = () => {
      setIsRecording(false);
      if (transcription.trim()) {
        alert("Transcription saved successfully!");

        // If it's the last question, check for mumbling
        if (currentQuestionIndex === questions.length - 1) {
          const isMumbled = checkForMumbling(transcription);
          if (isMumbled) {
            alert("The transcription contains mumble-like words. You have failed.");
          } else {
            alert("The transcription seems clear. You have passed.");
          }
        }

        // Move to the next question if it's not the last one
        setCurrentQuestionIndex((prevIndex) =>
          prevIndex < questions.length - 1 ? prevIndex + 1 : prevIndex
        );
      } else {
        alert("No transcription detected.");
      }
    };

    recognition.start();
  };

  const stopRecording = () => {
    setIsRecording(false);
    alert("Recording stopped.");
  };

  // Check for mumbling in the transcription
  const checkForMumbling = (transcript) => {
    const mumblePatterns = [
      /(\b[a-zA-Z]{1,3}\b)/, // Detects very short words (1-3 characters)
      /(.*\b(\w+)\s+\1\b.*)/, // Detects repetitive words (e.g., "hello hello")
    ];

    for (let pattern of mumblePatterns) {
      if (pattern.test(transcript)) {
        return true; // Found mumbling pattern
      }
    }

    return false; // No mumbling detected
  };

  const redirectToDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div className="mic-container">
      <h2>{questions[currentQuestionIndex]}</h2>
      <button
        className={`mic-button ${isRecording ? "recording" : ""}`}
        onClick={isRecording ? stopRecording : startRecording}
      >
        🎤
      </button>
      <p className="mic-text">
        {isRecording ? "Recording..." : "Click to Start Recording"}
      </p>
      {transcription && (
        <p className="transcription">Transcription: {transcription}</p>
      )}
      {currentQuestionIndex === questions.length - 1 && (
        <button
          className="next-button"
          onClick={redirectToDashboard}
        >
          Finish
        </button>
      )}
    </div>
  );
}

export default MicComponent;
