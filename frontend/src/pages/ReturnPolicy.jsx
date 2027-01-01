
import React from "react";

const ReturnPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto my-10 px-5">
      <div className="bg-zinc-900 border border-white/5 rounded-xl p-6 md:p-10 text-zinc-400 leading-7">

        <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6">
          Return & Refund Policy
        </h2>

        <p className="mb-6">
          At GoShop, we want you to have a great shopping experience. If you
          are not satisfied with your purchase, you can request a return
          within 30 days of receiving your order.
        </p>

        <h4 className="text-orange-500 font-semibold text-lg mb-2">
          1. Eligibility for Returns
        </h4>
        <p className="mb-6">
          To qualify for a return, the product must be unused, in its original
          condition, and packed in its original packaging. You must also
          provide the order receipt or proof of purchase.
        </p>

        <h4 className="text-orange-500 font-semibold text-lg mb-2">
          2. Refund Processing
        </h4>
        <p className="mb-6">
          Once we receive and inspect the returned product, we will notify
          you about the refund approval. Approved refunds will be processed
          through the original payment method within 5–7 business days.
        </p>

        <h4 className="text-orange-500 font-semibold text-lg mb-2">
          3. Non-Returnable Items
        </h4>
        <p className="mb-6">
          Certain products, such as perishable goods, customized products,
          digital items, and damaged or tampered products, may not be
          eligible for returns or refunds.
        </p>

        <h4 className="text-orange-500 font-semibold text-lg mb-2">
          4. Shipping Costs
        </h4>
        <p>
          Customers may be responsible for the shipping costs associated
          with returning a product. Additional restocking fees may apply
          where applicable.
        </p>

      </div>
    </div>
  );
};

export default ReturnPolicy;
