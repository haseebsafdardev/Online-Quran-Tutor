import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import StudentReviewModal from "../../components/StudentReviewModal";
import TutorFeedBack from "../../components/TutorFeedback";
import { Base_URL } from "../../config";
import "../../style/Class/Class.css";
import { usePeer } from "../../context/Peer";
import { useSocket } from "../../context/Socket";
import { useAuth } from "../../context/auth";

export default function Class() {
  const { socket } = useSocket();
  const { Peer, InitializePeer, createOffer, createAnswer, onCallAccepted } =
    usePeer();

  const { classID } = useParams();
  const navigate = useNavigate();
  const {user}= useAuth();

  const [showmodal, setshowmodal] = useState(false);
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);

  const [seconds, setSeconds] = useState(0);
  const [data, setData] = useState(null);

  const [activeAyah, setActiveAyah] = useState(null);

  // ================= TIMER =================
  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  // ================= FETCH CLASS DATA =================
  const fetchClass = useCallback(async () => {
    try {
      const res = await fetch(
        `${Base_URL}Classes/getClassDataByUsingClassID?ClassID=${classID}`,
      );
      const json = await res.json();
      setData(json?.data);
    } catch (err) {
      console.log(err);
    }
  }, [classID]);

  useEffect(() => {
    fetchClass();
  }, [fetchClass]);

  // ================= INIT PEER =================
  useEffect(() => {
    if (!Peer) InitializePeer();
  }, [Peer, InitializePeer]);

  // ================= MEDIA =================
  const startMedia = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      streamRef.current = stream;

      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      if (socket) {
        socket.emit("join-room", classID);
      }
    } catch (err) {
      console.log("Media error:", err);
    }
  }, [socket, classID]);

  useEffect(() => {
    if (!socket) return;
    startMedia();
  }, [socket, startMedia]);

  // ================= ADD TRACKS =================
  useEffect(() => {
    if (!Peer || !streamRef.current) return;

    streamRef.current.getTracks().forEach((track) => {
      const exists = Peer.getSenders().find((s) => s.track?.id === track.id);

      if (!exists) {
        Peer.addTrack(track, streamRef.current);
      }
    });
  }, [Peer]);

  // ================= REMOTE STREAM =================
  useEffect(() => {
    if (!Peer) return;

    Peer.ontrack = (event) => {
      const [stream] = event.streams;

      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = stream;
      }
    };
  }, [Peer]);

  //=================callback=========

  // ================= SOCKET EVENTS =================
  useEffect(() => {
    if (!socket || !Peer) return;

    socket.on("offer", async ({ offer }) => {
      await createAnswer(offer);

      socket.emit("answer", {
        answer: Peer.localDescription,
        room: classID,
      });
    });

    socket.on("answer", async ({ answer }) => {
      await onCallAccepted(answer);
    });

    socket.on("ice-candidate", async ({ candidate }) => {
      try {
        await Peer.addIceCandidate(candidate);
      } catch (e) {
        console.log("ICE error:", e);
      }
    });

    return () => {
      socket.off("offer");
      socket.off("answer");
      socket.off("ice-candidate");
    };
  }, [socket, Peer, classID, createAnswer, onCallAccepted]);

  // ================= START CALL =================
  const startCall = async () => {
    if (!Peer) return;

    streamRef.current?.getTracks().forEach((track) => {
      Peer.addTrack(track, streamRef.current);
    });

    const offer = await createOffer(Peer);

    socket.emit("offer", {
      offer,
      room: classID,
    });
  };

  // ================= CLICK AYAH =================
  const handleAyahClick = (index) => {
    setActiveAyah(index);
  };

  // ================= CONTROLS =================
  const toggleCamera = () => {
    const track = streamRef.current
      ?.getTracks()
      .find((t) => t.kind === "video");

    if (track) {
      track.enabled = !track.enabled;
      setCameraOn(track.enabled);
    }
  };

  const toggleMic = () => {
    const track = streamRef.current
      ?.getTracks()
      .find((t) => t.kind === "audio");

    if (track) {
      track.enabled = !track.enabled;
      setMicOn(track.enabled);
    }
  };

  const endCall = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    socket?.emit("end-call", { room: classID });
    Peer?.close();
    setshowmodal(true);
    navigate.apply(<TutorFeedBack />);
  };
  let handleSubmitTutorFeedBack = async (data) => {
    try {
      const { assignmentText, correction, startIndex, endIndex, badge, score } =
        data;
      console.log("data", data);
      const response = await fetch(Base_URL + "Progress/CompleteClass", {
        method: "POST",
        body: JSON.stringify({
          classID: classID,
          correction: correction,
          notes: assignmentText,
          startAyat: startIndex,
          endAyat: endIndex,
          badge: badge,
          score: score,
        }),
        headers: { "content-type": "application/json" },
      });
      console.log(response);
      if (response.ok) {
        const result = await response.json();
        console.log(result);
      }
    } catch (error) {
      console.log(error);
    }
  };
  if (showmodal && user?.userType ==='Tutor') {
    return (
      <div style={{ flex: 1 }}>
        <TutorFeedBack
          lessonData={data?.lessondata}
          onClose={() => setshowmodal(false)}
          visible={showmodal}
          onSubmit={handleSubmitTutorFeedBack}
        />
      </div>
    );
  }

  // =============== UI =================
  return (
    <div className="class-container">
      {/* HEADER */}
      <div className="class-header">
        <h2>{data?.surahName || "Class Room"}</h2>
        <p className="timer">{seconds}s</p>
      </div>

      {/* START CALL */}
      <div style={{ padding: "10px 20px" }}>
        <button onClick={startCall}>Start Call</button>
      </div>

      {/* BODY */}
      <div className="class-body">
        {/* LESSON */}
        <div className="lesson-box">
          {data?.lessondata?.map((item, i) => (
            <div
              key={i}
              onClick={() => handleAyahClick(i)}
              className={`ayat-card ${activeAyah === i ? "active-ayat" : ""}`}
            >
              <span>{item.AyahText}</span>
              <small>{item.VerseID}</small>
            </div>
          ))}
        </div>

        {/* VIDEO */}
        <div className="video-section">
          <video ref={localVideoRef} autoPlay muted className="video-box" />

          <video ref={remoteVideoRef} autoPlay className="video-box small" />
        </div>
      </div>

      {/* CONTROLS */}
      <div className="controls">
        <button onClick={toggleCamera}>
          {cameraOn ? "Stop Cam" : "Start Cam"}
        </button>

        <button onClick={toggleMic}>{micOn ? "Mute" : "Unmute"}</button>

        <button onClick={endCall} className="end-btn">
          End Call
        </button>
      </div>
    </div>
  );
}
