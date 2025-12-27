import React from "react";
import successIcon from "../assets/images/icon-success-check.svg";

export default function SuccessMessage() {
  return (
    <section className="bg-(--clr-green900-hsl) text-white p-6 rounded-lg">
      <div className="flex gap-2">
        <img src={successIcon} alt="Success" />
        <h2 className="text-lg font-bold">Message Sent !</h2>
      </div>
      <p className="text-(--clr-green200-hsl)">
        Thanks for completing the form. We'll be in touch soon!
      </p>
    </section>
  );
}
