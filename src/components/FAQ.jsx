import React, { useState } from "react";
import { Collapse } from "react-bootstrap";

const faqs = [
  {
    question: "How do I create a Pecan account?",
    answer: (
      <div>
        Start by downloading our free mobile app from the App Store or Google Play Store. 
        Once it’s installed, all you need to open an online money account is:
        <ul>
          <li>An email address and phone number</li>
          <li>An ID document, like your voter’s card and NIMC slip (NIN)</li>
        </ul>
        We'll ask you for a short video selfie in the app to confirm your identity and protect you from fraud. Once that's done, all that's left is to start using your app to spend, stash and receive money.
      </div>
    ),
  },
  {
    question: "Will I need proof of address to create an online money account?",
    answer: "No, you don’t need proof of address for a basic online money account.",
  },
  {
    question: "How soon can I start using an online money account?",
    answer: "You can start using your account immediately after registration and verification.",
  },
  {
    question: "How can a customer make deposits into their savings account?",
    answer: "Customers can make deposits via bank transfer, card payments, or cash at partner locations.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="container my-5 w-75" >
      <h2 className="text-center mb-4">FAQs</h2>
      <div className="accordion" id="faqAccordion">
        {faqs.map((faq, index) => (
          <div key={index} className="mb-2 border rounded">
            <button
              className="accordion-button d-flex justify-content-between align-items-center"
              style={{ background: "#fff", border: "none" }}
              onClick={() => toggleFAQ(index)}
            >
              <span>{faq.question}</span>
              {/* <span>{openIndex === index ? "❌" : "➕"}</span> */}
            </button>
            <Collapse in={openIndex === index}>
              <div className="p-3 border-top">{faq.answer}</div>
            </Collapse>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
