
import React from "react";

const Disclaimer = () => {
  return (
    <div className="max-w-4xl mx-auto my-10 px-5">
      <div className="bg-zinc-900 border border-white/5 rounded-xl p-6 md:p-10 text-zinc-400 leading-7">

        <h2 className="text-2xl font-bold text-white border-b border-white/10 pb-4 mb-6">
          Disclaimer
        </h2>

        <p className="mb-6">
          The information and products displayed on GoShop are provided
          for general shopping purposes. While we try to keep all
          information accurate and up to date, errors or omissions may
          occasionally occur.
        </p>

        <h4 className="text-orange-500 font-semibold text-lg mb-2">
          1. Product Information
        </h4>
        <p className="mb-6">
          Product descriptions, images, prices, and availability are
          provided for reference. Actual products may differ slightly
          from their displayed images or descriptions.
        </p>

        <h4 className="text-orange-500 font-semibold text-lg mb-2">
          2. Pricing and Availability
        </h4>
        <p className="mb-6">
          Product prices and availability may change without prior notice.
          We reserve the right to correct pricing errors and update
          product information whenever necessary.
        </p>

        <h4 className="text-orange-500 font-semibold text-lg mb-2">
          3. Payments and Transactions
        </h4>
        <p className="mb-6">
          Payments are processed through third-party payment providers.
          GoShop does not directly store sensitive payment information
          such as card details.
        </p>

        <h4 className="text-orange-500 font-semibold text-lg mb-2">
          4. External Services
        </h4>
        <p className="mb-6">
          GoShop may rely on third-party services for payment processing,
          product images, and other platform features. We are not
          responsible for interruptions or issues caused by these services.
        </p>

        <h4 className="text-orange-500 font-semibold text-lg mb-2">
          5. Limitation of Liability
        </h4>
        <p>
          GoShop shall not be held responsible for losses arising from
          temporary service interruptions, inaccurate product information,
          or circumstances beyond our reasonable control.
        </p>

      </div>
    </div>
  );
};

export default Disclaimer;
