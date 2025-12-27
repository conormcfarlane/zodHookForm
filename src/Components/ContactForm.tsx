import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema } from "../utils/formTypes";
import type { ContactFormData } from "../utils/formTypes";
import SuccessMessage from "./SuccessMessage";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = (data: ContactFormData) => {
    console.log(data);
    reset();
  };
  return (
    <section className="relative z-1 bg-white p-6 rounded-4 mx-auto max-w-184 rounded-2xl">
      {/* Success Message */}
      {isSubmitSuccessful && (
        <div className="absolute z-10 w-9/10 md:max-w-fit left-0 right-0 mx-auto -top-4">
          <SuccessMessage />
        </div>
      )}

      {/* Mian Form */}
      <h1>Contact Us</h1>
      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        {/* Names Container */}
        <div className="space-y-6 md:flex md:gap-4">
          {/* First Name */}
          <div className="md:w-1/2">
            <label htmlFor="first-name">
              First Name <span>*</span>
            </label>
            <input type="text" {...register("firstName")} />
            {errors.firstName && (
              <p className="error-message">{errors.firstName.message}</p>
            )}
          </div>
          {/* Last Name */}
          <div className="md:w-1/2">
            <label htmlFor="last-name">
              Last Name <span>*</span>
            </label>
            <input type="text" {...register("lastName")} />
            {errors.lastName && (
              <p className="error-message">{errors.lastName.message}</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email">
            Email Address <span>*</span>
          </label>
          <input type="email" {...register("email")} />
          {errors.email && (
            <p className="error-message">{errors.email.message}</p>
          )}
        </div>
        {/* Query Type */}
        <div>
          <label htmlFor="query-type">Query Type</label>
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="radio-container md:w-1/2">
              <input
                type="radio"
                {...register("queryType")}
                value="general-enquiry"
                id="general-enquiry"
              />
              <label htmlFor="general-enquiry">General Enquiry</label>
            </div>
            <div className="radio-container md:w-1/2">
              <input
                type="radio"
                {...register("queryType")}
                value="support-request"
                id="support-request"
              />
              <label htmlFor="support-request">Support Request</label>
            </div>
          </div>
          {errors.queryType && (
            <p className="error-message">{errors.queryType.message}</p>
          )}
        </div>
        {/* Message */}
        <div>
          <label htmlFor="message">
            Message <span>*</span>
          </label>
          <textarea
            {...register("message")}
            rows={5}
            className="bg-white"
          ></textarea>
          {errors.message && (
            <p className="error-message">{errors.message.message}</p>
          )}
        </div>
        {/* Consent */}
        <div className="">
          <div className="flex gap-4">
            <input type="checkbox" {...register("consent")} />
            <label htmlFor="consent">
              I consent to being contacted by the team <span>*</span>
            </label>
          </div>

          {errors.consent && (
            <p className="error-message">{errors.consent.message}</p>
          )}
        </div>
        <button
          type="submit"
          className="w-full rounded-lg py-4 text-white cursor-pointer"
        >
          Submit
        </button>
      </form>
    </section>
  );
}
