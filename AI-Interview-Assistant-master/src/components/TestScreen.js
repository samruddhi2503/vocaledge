import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

const TestScreen = () => {
  const navigate = useNavigate();
  const [emotion, setEmotion] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timer, setTimer] = useState(5);
  const [positiveCount, setPositiveCount] = useState(0);
  const [negativeCount, setNegativeCount] = useState(0);
  const [averageRating, setAverageRating] = useState(0);
  const canvasRef = useRef(null);
  const intervalRef = useRef(null);
  const videoRef = useRef(null);

  const questions = [
    "Describe a time when you overcame a challenge.",
    "What motivates you to succeed?",
    "How do you handle conflict in a team setting?",
    "Give an example of a time you demonstrated leadership.",
    "What do you value most in a workplace?",
  ];

  useEffect(() => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert("Camera access is not supported in this browser.");
      return;
    }

    const setupStream = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        videoRef.current.srcObject = stream;

        await new Promise((resolve) => {
          videoRef.current.onloadedmetadata = () => resolve();
        });

        videoRef.current.play();
      } catch (err) {
        console.error("Error accessing camera:", err);
        alert("Unable to access the camera.");
      }
    };

    setupStream();

    return () => {
      const stream = videoRef.current.srcObject;
      if (stream) {
        const tracks = stream.getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    if (timer === 0) {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
        setTimer(5);
      } else {
        stopRecording();
        determineEligibility();
      }
    }

    const countdown = setInterval(() => {
      if (timer > 0) {
        setTimer((prevTimer) => prevTimer - 1);
      }
    }, 1000);

    return () => clearInterval(countdown);
  }, [timer, currentQuestionIndex]);

  const captureFrame = async () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    if (canvas && video) {
      const context = canvas.getContext("2d");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      const base64Image = canvas.toDataURL("image/jpeg");
      const cleanBase64 = base64Image.split(",")[1];

      try {
        const response = await axios.post("http://localhost:5000/analyze_emotion", {
          image: cleanBase64,
        });
        const detectedEmotion = response.data.emotion;
        setEmotion(detectedEmotion);
        if (["happy", "excited", "content"].includes(detectedEmotion)) {
          setPositiveCount((prevCount) => prevCount + 1);
        } else if (["sad", "angry", "fearful"].includes(detectedEmotion)) {
          setNegativeCount((prevCount) => prevCount + 1);
        }
      } catch (error) {
        console.error("Emotion analysis failed:", error);
      }
    }
  };

  const startRecording = () => {
    setIsRecording(true);
    intervalRef.current = setInterval(captureFrame, 1000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const determineEligibility = () => {
    const totalCount = positiveCount + negativeCount;
    const avgScore = totalCount > 0 ? ((positiveCount / totalCount) * 10).toFixed(2) : 0;
    setAverageRating(avgScore);

    let message = "Average Rating Score: " + avgScore + "\n";
    if (positiveCount > negativeCount) {
      message += "Congratulations! You are eligible for the HR interview.";
      navigate("/hr-interview");
    } else {
      message += "Sorry, you are not eligible for the HR interview.";
    }
    alert(message);
  };

  return (
    <div className="emotion-detection-container">
      <h1>Emotion Detection</h1>

      <div className="timer-container">
        <div className="timer">{timer}s</div>
      </div>

      <div className="question-container">
        <p>{questions[currentQuestionIndex]}</p>
      </div>

      <div className="video-container">
        <video ref={videoRef} className="video" />
        <canvas ref={canvasRef} style={{ display: "none" }}></canvas>
      </div>

      <div className="controls">
        {!isRecording ? (
          <button onClick={startRecording} className="start-button">
            Start Recording
          </button>
        ) : (
          <button onClick={stopRecording} className="stop-button">
            Stop Recording
          </button>
        )}
      </div>

      <div className="emotion-display">
        <p className="emotion">
          Last Detected Emotion: {emotion || "No emotion detected yet"}
        </p>
      </div>
    </div>
  );
};

export default TestScreen;
