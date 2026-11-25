import React, { useEffect } from "react";

const RefundPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-800 px-6 py-12">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Refund &amp; Cancellation Policy
        </h1>
        <p className="text-sm text-gray-500">Last updated: November 2026</p>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">1. Overview</h2>
          <p>
            MentorSir is an online mentorship platform connecting UPSC/civil-services
            aspirants with experienced mentors. This policy governs refunds and
            cancellations for mentorship sessions, program enrollments, and any
            digital products purchased on our platform.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">2. Mentorship Session Bookings</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>
              <strong>Cancellations made 24 hours or more before the session:</strong>{" "}
              Full refund to the original payment method within 5–7 business days.
            </li>
            <li>
              <strong>Cancellations made within 24 hours of the session:</strong>{" "}
              No refund. The session slot may be rescheduled once at the mentor's
              discretion.
            </li>
            <li>
              <strong>No-shows:</strong> No refund for students who do not join
              within 15 minutes of the session start time.
            </li>
            <li>
              <strong>Mentor cancellations:</strong> If a mentor cancels, you will
              receive a full refund or a complimentary rescheduled session, at your
              choice.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">3. Program Enrollments</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>
              <strong>Within 7 days of purchase (no sessions consumed):</strong>{" "}
              Full refund, less payment gateway charges (up to 2%).
            </li>
            <li>
              <strong>After 7 days or after consuming one or more sessions:</strong>{" "}
              No refund. Unused session credits may be transferred or used within
              the program validity period.
            </li>
            <li>
              <strong>Technical failures:</strong> If a session cannot be delivered
              due to a platform-side technical issue, a full refund or free
              rescheduling will be offered.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">4. Non-Refundable Items</h2>
          <p>The following are not eligible for refunds:</p>
          <ul className="list-disc pl-5 space-y-1 text-gray-700">
            <li>Completed or attended sessions.</li>
            <li>Downloaded study materials and digital resources.</li>
            <li>Promotional or discounted purchases unless explicitly stated otherwise.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">5. How to Request a Refund</h2>
          <p>
            Email us at{" "}
            <a href="mailto:support@mentorsir.com" className="text-purple-600 hover:underline">
              support@mentorsir.com
            </a>{" "}
            with your registered email, order ID, and reason for the refund
            request. We aim to respond within 2 business days.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">6. Contact</h2>
          <p>
            For any queries, call us at{" "}
            <strong>+91 9131470459</strong> or write to{" "}
            <a href="mailto:support@mentorsir.com" className="text-purple-600 hover:underline">
              support@mentorsir.com
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
};

export default RefundPolicy;
