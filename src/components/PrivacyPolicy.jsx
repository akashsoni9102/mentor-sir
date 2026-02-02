import React, { useEffect } from "react";

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black px-6 py-12">
      <div className="max-w-5xl mx-auto space-y-4">
        <h1 className="text-3xl font-bold mb-6">
          Privacy Policy
        </h1>

        <p>
          This Privacy Policy describes how https://www.mentorsir.com/
          (Mentorsir) collects, uses, shares, protects or otherwise processes
          your personal data through the Platform.
        </p>

        <p>
          We do not offer any product or service outside India and your
          personal data will primarily be stored and processed in India.
        </p>

        <p>
          By using this Platform, you agree to be bound by this Privacy
          Policy, the Terms of Use and applicable Indian laws.
        </p>

        <h2 className="text-xl font-semibold mt-6">
          Collection
        </h2>
        <p>
          We collect personal data such as name, address, contact details,
          payment information, and usage behaviour when you interact with
          our Platform.
        </p>

        <h2 className="text-xl font-semibold mt-6">
          Usage
        </h2>
        <p>
          Personal data is used to provide services, improve user experience,
          communicate updates, prevent fraud, and enforce legal rights.
        </p>

        <h2 className="text-xl font-semibold mt-6">
          Sharing
        </h2>
        <p>
          We may share your data with affiliates, service providers,
          payment partners, or government authorities when legally required.
        </p>

        <h2 className="text-xl font-semibold mt-6">
          Security Precautions
        </h2>
        <p>
          We use reasonable security practices. However, data transmission
          over the internet cannot be guaranteed as completely secure.
        </p>

        <h2 className="text-xl font-semibold mt-6">
          Data Retention & Deletion
        </h2>
        <p>
          You may request deletion of your account. We retain data only as
          required by law or legitimate business needs.
        </p>

        <h2 className="text-xl font-semibold mt-6">
          Your Rights
        </h2>
        <p>
          You may access, update or rectify your personal data through
          the Platform.
        </p>

        <h2 className="text-xl font-semibold mt-6">
          Consent
        </h2>
        <p>
          By providing information, you consent to its collection and
          processing in accordance with this Privacy Policy.
        </p>

        <h2 className="text-xl font-semibold mt-6">
          Changes
        </h2>
        <p>
          We may update this Privacy Policy periodically. Please review
          it regularly.
        </p>

        <h2 className="text-xl font-semibold mt-6">
          Grievance Officer
        </h2>
        <p>
          {/* Name: mentor|sir <br /> */}
          {/* Designation: __________ <br /> */}
          Company: Mentorsir <br />
          Phone: +91 8826629459 <br />
          Time: Monday – Friday (9:00 – 18:00)
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
