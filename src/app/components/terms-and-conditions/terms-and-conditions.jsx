'use client';
import React from "react";

const TermsAndConditionsContent = () => {
  const sections = [
    {
      title: "Terms and Conditions for Crescentic Digital",
      content:
        "Hello and welcome to Crescentic Digital! These Terms and Conditions tell you how to use our website and services at crescenticdigital.com (\"Site\"). Please take the time to read them. You agree to obey these rules by using our Site or services. If you don't agree, don't come back.",
    },
    {
      title: "Who We Are and What We Agree On",
      content:
        "Crescentic Digital (“we,” “us,” “our”) provides digital marketing, web design, and other creative services. You agree to these Terms when you visit our Site, sign up for newsletters, ask for services, or talk to us.\nThese Terms are a legally binding agreement between you (or your business) and Crescentic Digital. If you are a business representative, you agree that you have the right to accept these Terms on their behalf.",
    },
    {
      title: "How to Use Our Site and Services",
      content:
        "You may use our Site and services for legal, personal, or commercial reasons only. Do not try to damage or exploit our Site, or utilize our material for illegal commercial benefit.\nIf you break these rules or do anything detrimental, we may restrict, suspend, or take away your access. We want everyone to be safe while they are here.",
    },
    {
      title: "User Accounts and Safety",
      content:
        "If you establish an account with us (e.g., to get quotes), you’re responsible for safeguarding your login details. Don't give out your passwords or let those who shouldn't have access to our Site via your account.\nIf your credentials are stolen, let us know right away. If we think your account has been abused or is a security concern, we may suspend or cancel it.",
    },
    {
      title: "Property of the Mind",
      content:
        "Crescentic Digital or one of our partners owns all of the text, photos, graphics, logos, and code on our Site. You may look at it and use it for personal or educational reasons, but you can't duplicate, distribute, or publish it without our prior permission.\nYou give us permission to utilize the materials you provide us to finish your project if you send them to us. Most of the contents are yours after you've paid in full, save for our exclusive tools or templates.",
    },
    {
      title: "Quotes and Payments",
      content:
        "We provide quotations that list the services, costs, and time frames. You may use quotes for 30 days. Once we agree to work with you, we start right away and anticipate payment on the agreed-upon timetable. This might mean paying in advance or getting a bill every month.\nIf you don't pay on time, your work may be delayed or stopped. You are liable for any fees we incur because of delays, such as subscriptions or tools from other companies.",
    },
    {
      title: "Changes and Cancellations",
      content:
        "You may ask for adjustments to your project at any time. We will go over the quotation and provide you with a new one if necessary. You will have to pay for the time and costs up to that point if you cancel after work has started.\nWe also have the right to stop or terminate services if you don't pay on time or if your project goes against our Terms.",
    },
    {
      title: "Warranties and Disclaimers",
      content:
        "We try to provide good service, but we can't promise particular results like sales or rankings. We provide our services \"as-is.\" We do not make any promises, either written or implied, to the greatest degree permitted by law.",
    },
    {
      title: "Limitation of Liability",
      content:
        "Crescentic Digital, its team, and its partners are not responsible for indirect or special damages, such as lost profits or data, to the fullest extent that the law allows. The most we may be held responsible for under these Terms is the amount you paid us in the past six months.\nThis restriction applies to all types of claims, including contract, tort, and others.",
    },
    {
      title: "Indemnity",
      content:
        "You promise to protect and defend us against any claims, damages, or expenses (including legal fees) that come up because:\n- you misused our Site or services.\n- If you break any laws or the rights of third parties\n- Any mistakes in the documents you sent",
    },
    {
      title: "Governing Law & Dispute Resolution",
      content:
        "Idaho, USA, laws govern these Terms. If issues emerge, we'll initially attempt to address them via informal talks. If the parties can't agree, they must proceed to binding arbitration in Meridian, Idaho, according to local regulations.",
    },
    {
      title: "Updating These Terms",
      content:
        "We could alter these Terms from time to time to include new services, changes in the law, or enhancements. We'll put the revised Terms on our Site and change the date that says \"Last updated.\" Continued usage indicates you accept the changes.",
    },
    {
      title: "Privacy & Other Policies",
      content:
        "Please read our Privacy Policy carefully to find out how we collect, use, and protect your personal information. These Terms also include all of the other rules, such as those on cookies and refunds.",
    },
    {
      title: "",
      content:
        "Thanks for working with Crescentic Digital! We promise to treat you and your data with respect as we work to provide exceptional digital experiences.",
    },
  ];

  return (
    <div className="py-32 text-white bg-black">
      <div className="max-w-7xl mx-auto text-center px-4 mb-12">
        <h1
          className="text-4xl md:text-5xl font-bold mb-10"
          data-aos="fade-up"
        >
          Terms and Conditions
        </h1>
        <p
          className="text-lg text-gray-300"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Please read these Terms and Conditions carefully before using Crescentic Digital’s website or services.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {sections.map((section, idx) => (
          <div className="mb-8" key={idx}>
            {section.title && (
              <h4
                className="text-xl font-semibold mb-2"
                data-aos="fade-up"
              >
                {section.title}
              </h4>
            )}
            <p
              className="text-base text-gray-300 whitespace-pre-line"
              data-aos="fade-up"
            >
              {section.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TermsAndConditionsContent;
