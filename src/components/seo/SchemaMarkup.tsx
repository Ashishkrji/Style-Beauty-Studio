export default function SchemaMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Where is Style Beauty Studio located?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We are located at SCO-22, Sector 32 Market, Ludhiana-Chandigarh NH, Near Domino's Pizza, Sector 32A, Ludhiana, Punjab 141003."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide Airbrush and HD Bridal Makeup?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we specialize in both HD and Airbrush bridal makeup tailored to provide a flawless, long-lasting look for your special day."
        }
      },
      {
        "@type": "Question",
        "name": "How can I book an appointment?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can book an appointment by calling us at 09915665037, messaging us on WhatsApp, or using the booking form on our website."
        }
      },
      {
        "@type": "Question",
        "name": "What are your operating hours?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Our salon is open Monday through Sunday from 10:00 AM to 8:00 PM."
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
