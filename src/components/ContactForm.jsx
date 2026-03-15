"use client";

import { useState } from "react";

// Format phone number as user types: (555) 555-5555
function formatPhoneNumber(value) {
    const digits = value.replace(/\D/g, "");
    if (digits.length === 0) return "";
    if (digits.length <= 3) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
}

// Validate email with a proper pattern
function isValidEmail(email) {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
}

// Validate phone has 10 digits
function isValidPhone(phone) {
    const digits = phone.replace(/\D/g, "");
    return digits.length === 10;
}

function RequiredMark() {
    return <span className="text-red-500 ml-0.5">*</span>;
}

function FieldError({ message }) {
    if (!message) return null;
    return <p className="mt-1.5 text-sm text-red-600">{message}</p>;
}

export default function ContactForm({ subject, nameLabel = "Name" }) {
    const [status, setStatus] = useState("idle"); // idle | loading | success | error
    const [errorMessage, setErrorMessage] = useState("");
    const [fieldErrors, setFieldErrors] = useState({});
    const [phone, setPhone] = useState("");

    function handlePhoneChange(e) {
        const formatted = formatPhoneNumber(e.target.value);
        setPhone(formatted);
        if (fieldErrors.phone) {
            setFieldErrors((prev) => ({ ...prev, phone: "" }));
        }
    }

    function handleFieldBlur(e) {
        const { name, value } = e.target;
        const errors = { ...fieldErrors };

        if (name === "email" && value && !isValidEmail(value)) {
            errors.email = "Please enter a valid email address.";
        } else if (name === "email") {
            errors.email = "";
        }

        if (name === "phone" && value && !isValidPhone(value)) {
            errors.phone = "Please enter a valid 10-digit phone number.";
        } else if (name === "phone") {
            errors.phone = "";
        }

        if (name === "name" && !value.trim()) {
            errors.name = `${nameLabel} is required.`;
        } else if (name === "name") {
            errors.name = "";
        }

        if (name === "message" && !value.trim()) {
            errors.message = "Message is required.";
        } else if (name === "message") {
            errors.message = "";
        }

        setFieldErrors(errors);
    }

    function validateForm(form) {
        const formData = new FormData(form);
        const errors = {};

        const name = formData.get("name")?.toString().trim();
        const email = formData.get("email")?.toString().trim();
        const phoneVal = formData.get("phone")?.toString().trim();
        const message = formData.get("message")?.toString().trim();

        if (!name) errors.name = `${nameLabel} is required.`;
        if (!email) errors.email = "Email is required.";
        else if (!isValidEmail(email)) errors.email = "Please enter a valid email address.";
        if (!phoneVal) errors.phone = "Phone number is required.";
        else if (!isValidPhone(phoneVal)) errors.phone = "Please enter a valid 10-digit phone number.";
        if (!message) errors.message = "Message is required.";

        return errors;
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const errors = validateForm(form);

        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            return;
        }

        setStatus("loading");
        setErrorMessage("");
        setFieldErrors({});

        const formData = new FormData(form);

        // Check honeypot
        if (formData.get("botcheck")) {
            setStatus("success");
            return;
        }

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (data.success) {
                setStatus("success");
                form.reset();
                setPhone("");
            } else {
                setStatus("error");
                setErrorMessage(data.message || "Something went wrong. Please try again.");
            }
        } catch (err) {
            setStatus("error");
            setErrorMessage("Network error. Please check your connection and try again.");
        }
    }

    if (status === "success") {
        return (
            <div className="rounded-2xl bg-primary-50 px-6 py-12 text-center sm:px-12">
                <svg className="mx-auto h-12 w-12 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">Message sent!</h3>
                <p className="mt-2 text-sm text-gray-600">
                    Thank you for reaching out. We typically respond within 24 hours.
                </p>
                <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-sm font-semibold text-primary-600 hover:text-primary-500 transition-colors"
                >
                    Send another message
                </button>
            </div>
        );
    }

    const ringClass = (field) => fieldErrors[field] ? "ring-red-500" : "ring-gray-300";

    return (
        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-y-6">
            {/* Web3Forms access key */}
            <input type="hidden" name="access_key" value="32c13d39-7ccf-4112-898e-da6333a4d855" />

            {/* Honeypot spam protection — hidden from humans */}
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

            {/* Optional subject line for the email */}
            {subject && <input type="hidden" name="subject" value={subject} />}

            {/* Name */}
            <div>
                <label htmlFor="name" className="block text-sm font-semibold leading-6 text-gray-900">{nameLabel}<RequiredMark /></label>
                <div className="mt-2.5">
                    <input type="text" name="name" id="name" autoComplete="name" required onBlur={handleFieldBlur} className={`block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 ${ringClass("name")}`} />
                </div>
                <FieldError message={fieldErrors.name} />
            </div>

            {/* Email */}
            <div>
                <label htmlFor="email" className="block text-sm font-semibold leading-6 text-gray-900">Email<RequiredMark /></label>
                <div className="mt-2.5">
                    <input type="email" name="email" id="email" autoComplete="email" required onBlur={handleFieldBlur} placeholder="you@example.com" className={`block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 ${ringClass("email")}`} />
                </div>
                <FieldError message={fieldErrors.email} />
            </div>

            {/* Phone */}
            <div>
                <label htmlFor="phone" className="block text-sm font-semibold leading-6 text-gray-900">Phone number<RequiredMark /></label>
                <div className="mt-2.5">
                    <input type="tel" name="phone" id="phone" autoComplete="tel" required value={phone} onChange={handlePhoneChange} onBlur={handleFieldBlur} placeholder="(555) 555-5555" className={`block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 ${ringClass("phone")}`} />
                </div>
                <FieldError message={fieldErrors.phone} />
            </div>

            {/* Message */}
            <div>
                <label htmlFor="message" className="block text-sm font-semibold leading-6 text-gray-900">Message<RequiredMark /></label>
                <div className="mt-2.5">
                    <textarea name="message" id="message" rows="4" required onBlur={handleFieldBlur} className={`block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 ${ringClass("message")}`}></textarea>
                </div>
                <FieldError message={fieldErrors.message} />
            </div>

            {/* Required note */}
            <p className="text-xs text-gray-500"><span className="text-red-500">*</span> All fields are required</p>

            {/* Error message */}
            {status === "error" && (
                <div className="rounded-md bg-red-50 px-4 py-3">
                    <p className="text-sm text-red-700">{errorMessage}</p>
                </div>
            )}

            {/* Submit button */}
            <div>
                <button
                    type="submit"
                    disabled={status === "loading"}
                    className="block w-full rounded-md bg-primary-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                    {status === "loading" ? "Sending..." : "Send message"}
                </button>
            </div>
        </form>
    );
}
