import React, { useEffect } from "react";

const RefundPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black px-6 py-12">
      <div className="max-w-5xl mx-auto space-y-4">
        <h1 className="text-3xl font-bold mb-6">
          Refund and Cancellation Policy
        </h1>

        <p>
          This refund and cancellation policy outlines how you can cancel
          or seek a refund for a product or service that you have purchased
          through the Platform. Under this policy:
        </p>

        <p>
          Cancellations will only be considered if the request is made within
          <strong> 7 days </strong> of placing the order. However, cancellation
          requests may not be entertained if the orders have been communicated
          to the sellers or merchants listed on the Platform and they have
          initiated the process of shipping or the product is out for delivery.
          In such cases, you may choose to reject the product at the doorstep.
        </p>

        <p>
          Mentorsir does not accept cancellation requests for perishable items
          such as flowers, eatables, or similar goods. However, refund or
          replacement may be considered if the user establishes that the
          quality of the product delivered is not satisfactory.
        </p>

        <p>
          In case of receipt of damaged or defective items, please report the
          issue to our customer service team. The request will be entertained
          once the seller or merchant listed on the Platform has verified and
          confirmed the issue at their end. Such complaints must be reported
          within <strong>7 days</strong> of receipt of the product.
        </p>

        <p>
          If you feel that the product received is not as shown on the website
          or does not meet your expectations, you must inform our customer
          service team within <strong>7 days</strong> of receiving the product.
          After reviewing your complaint, an appropriate decision will be
          taken.
        </p>

        <p>
          For products that come with a manufacturer’s warranty, please refer
          the issue directly to the respective manufacturer.
        </p>

        <p>
          In case of any refunds approved by <strong>Mentorsir</strong>, the
          refund process will be completed within <strong>7 days</strong> from
          the date of approval.
        </p>
      </div>
    </div>
  );
};

export default RefundPolicy;
