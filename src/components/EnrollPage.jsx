import React, { useEffect } from "react";
import { Mail, Phone } from "lucide-react";

export default function EnrollPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f9f9fb",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
          maxWidth: "420px",
          width: "100%",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            color: "#6A1B9A", // purple-700
            fontSize: "1.8rem",
            marginBottom: "16px",
          }}
        >
          <b>Pay & Enroll</b>
        </h2>

        {/* QR Image Placeholder */}
        <div
          style={{
            width: "220px",
            height: "220px",
            borderRadius: "12px",
            border: "2px dashed #9C27B0",
            margin: "0 auto 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#9C27B0",
            fontWeight: "500",
          }}
        >
          QR Image Here
        </div>

        {/* Prices Section */}
        <div style={{ marginBottom: "20px" }}>
          <p style={{ fontSize: "1.1rem", color: "#4A148C", margin: "8px 0" }}>
            Regular Price: <strong>₹11,999</strong>
          </p>
          <p style={{ fontSize: "1.1rem", color: "#4A148C", margin: "8px 0" }}>
            Bring a Friend Offer: <strong>₹10,999</strong> each
          </p>
        </div>

        {/* Note */}
        <p
          style={{
            color: "#6A1B9A",
            fontSize: "0.95rem",
            marginBottom: "10px",
            fontStyle: "italic",
          }}
        >
          NOTE: Kindly take a screenshot for future reference.
        </p>

        {/* New Instruction */}
        <p
          style={{
            color: "#6A1B9A",
            fontSize: "0.95rem",
            marginBottom: "20px",
            fontWeight: "600",
          }}
        >
          After payment, kindly send the screenshot to the given contact number.
        </p>

        {/* Contact Info with Clickable Icons */}
        <div
          style={{
            color: "#4A148C",
            fontSize: "0.95rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          {/* Clickable Email */}
          <a
            href="mailto:contact.mentorsir@gmail.com"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              textDecoration: "none",
              color: "#6A1B9A",
              fontWeight: "600",
            }}
          >
            <Mail size={18} color="#6A1B9A" />
            contact.mentorsir@gmail.com
          </a>

          {/* Clickable Phone */}
          <a
            href="tel:+919131470459"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              textDecoration: "none",
              color: "#6A1B9A",
              fontWeight: "600",
            }}
          >
            <Phone size={18} color="#6A1B9A" />
            +91 9131470459
          </a>
        </div>
      </div>
    </div>
  );
}
