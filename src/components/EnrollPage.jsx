import React, { useEffect } from "react";
import { Mail, Phone } from "lucide-react";
import QR from "../assets/QR.jpeg";

export default function EnrollPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          borderRadius: "22px",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
          maxWidth: "440px",
          width: "100%",
          padding: "32px 26px",
          textAlign: "center",
          fontFamily: "Poppins, sans-serif",
        }}
      >
        {/* Heading */}
        <h2
          style={{
            background: "linear-gradient(90deg, #8e24aa, #6a1b9a)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontSize: "2.2rem",
            marginBottom: "20px",
            fontWeight: "700",
            letterSpacing: "0.7px",
          }}
        >
          Pay & Enroll
        </h2>

        {/* QR Image */}
        <div
          style={{
            width: "230px",
            height: "230px",
            borderRadius: "16px",
            margin: "0 auto 24px",
            overflow: "hidden",
            boxShadow: "inset 0 0 12px rgba(120, 0, 180, 0.1)",
          }}
        >
          <img
            src={QR}
            alt="QR Code for Payment"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />
        </div>

        {/* Price Section */}
        <div style={{ marginBottom: "28px" }}>
          <p
            style={{
              fontSize: "1.1rem",
              color: "#4527A0",
              margin: "6px 0",
              fontWeight: "500",
            }}
          >
            <b>Regular Price:</b>{" "}
            <span style={{ fontWeight: "800", color: "#FF0000" }}>
              <strong>₹11,999</strong>
            </span>
          </p>

          <p
            style={{
              fontSize: "1rem",
              color: "#5E35B1",
              margin: "10px 0",
              lineHeight: "1.6",
              borderRadius: "10px",
              padding: "0 8px",
              fontWeight: "600",
            }}
          >
            Students interested in the{" "}
            <span style={{ color: "#4A148C", fontWeight: "700" }}>
              Bring a Friend
            </span>{" "}
            offer are requested to{" "}
            <span style={{ color: "#6A1B9A", fontWeight: "700" }}>
              contact us before proceeding with the payment.
            </span>
          </p>
        </div>

        {/* Note */}
        <p
          style={{
            color: "#7B1FA2",
            fontSize: "0.95rem",
            marginBottom: "10px",
            fontStyle: "italic",
            opacity: "0.9",
          }}
        >
          <strong>***</strong>Kindly take a screenshot for future reference.
        </p>

        {/* Instruction */}
        <p
          style={{
            color: "#4A148C",
            fontSize: "1rem",
            marginBottom: "24px",
            fontWeight: "600",
          }}
        >
          After payment, please send the screenshot to the contact details
          below.
        </p>

        {/* Contact Info */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <a
            href="mailto:contact.mentorsir@gmail.com"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              textDecoration: "none",
              color: "#6A1B9A",
              fontWeight: "600",
              transition: "all 0.3s ease",
              fontSize: "0.95rem",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#4A148C")}
            onMouseLeave={(e) => (e.target.style.color = "#6A1B9A")}
          >
            <Mail size={18} /> contact.mentorsir@gmail.com
          </a>

          <a
            href="tel:+918826629459"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              textDecoration: "none",
              color: "#6A1B9A",
              fontWeight: "600",
              transition: "all 0.3s ease",
              fontSize: "0.95rem",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#4A148C")}
            onMouseLeave={(e) => (e.target.style.color = "#6A1B9A")}
          >
            <Phone size={18} /> +91 8826629459
          </a>
        </div>
      </div>
    </div>
  );
}
