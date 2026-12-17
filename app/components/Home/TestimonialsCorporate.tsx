"use client";

import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Lora } from "next/font/google";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const testimonials = [
  {
    name: "Prasanna Kumar Pattam",
    profession: "Software Professional",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "Arjun is an expert in futuristic investments. He recommended Karthikeya Green County, which is within an hour from airport. The entire process from site visit to registration was very smooth and hassle-free. He also gives continuous updates on ongoing developments around the area.",
    highlight: "2x Returns in 1 Year",
  },
  {
    name: "Stephen Paul",
    profession: "Business Owner",
    location: "Dubai",
    rating: 5,
    review:
      "Always provided excellent advice, knowledge of the current market and was always available for questions and site showing. Thanks, Aarna Infra Developers team for all your hard work and we'll be using you again soon to buy our next property!",
    highlight: "International Client",
  },
  {
    name: "Thatithoti Mallikarjun",
    profession: "Business Professional",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "After several project visits I was quite confused. Met Mr. Arjun who gave honest and genuine information. He understood our needs and suggested a 300 sq yards plot with very affordable budget. My investment got 2x returns within a year.",
    highlight: "Excellent ROI",
  },
  {
    name: "Dr. Poja Mythili",
    profession: "Medical Professional",
    location: "Australia",
    rating: 5,
    review:
      "Aarna Infra Developers team made finding and buying property so easy. They are down to earth and soft spoken. Mr. Arjun guided us perfectly and helped us obtain our ready-to-construct dream plot. Highly recommend to all my friends and relatives!",
    highlight: "Dream Plot Secured",
  },
  {
    name: "Md. Abdulgaffar",
    profession: "Business Owner",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "They are very professional and made sound recommendations to all real estate buyers. The market assessment and marketing presentations are unique. The price offered was the best. I would recommend AID services to anyone.",
    highlight: "Best Price Guarantee",
  },
  {
    name: "Anika",
    profession: "Software Professional",
    location: "New Jersey, USA",
    rating: 5,
    review:
      "One of a kind professional real-estate consultants - dependable, hard working and always cheerful. Even if you're not from Hyderabad, they can work so smoothly that you need to come in only for Registration! Strongly recommend Aarna Infra Developers.",
    highlight: "NRI Friendly Process",
  },
];

export default function TestimonialsCorporate() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-maroon to-maroon-dark px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-white/5 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-gold backdrop-blur-sm">
            <Star className="h-4 w-4 fill-gold" />
            Client Testimonials
          </span>

          <h2 className={`${lora.className} mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl`}>
            What Our Clients Say About{" "}
            <span className="text-gold">Their Experience</span>
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-white/90">
            Real stories from satisfied property owners who trusted us with their investment decisions
          </p>
        </div>

        {/* Main Testimonial Card */}
        <div className="relative mx-auto mt-12 max-w-5xl">
          <div className="overflow-hidden rounded-2xl border-2 border-gold/20 bg-white p-8 shadow-2xl sm:p-12">
            {/* Quote Icon */}
            <div className="absolute left-8 top-8 opacity-10">
              <Quote className="h-20 w-20 text-maroon" />
            </div>

            {/* Stars */}
            <div className="relative flex items-center justify-center gap-1">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-gold text-gold" />
              ))}
            </div>

            {/* Highlight Badge */}
            {currentTestimonial.highlight && (
              <div className="mt-6 text-center">
                <span className="inline-flex rounded-full bg-gold/10 px-4 py-1.5 text-sm font-semibold text-maroon">
                  {currentTestimonial.highlight}
                </span>
              </div>
            )}

            {/* Review Text */}
            <blockquote className="relative mt-8">
              <p className="text-center text-lg leading-relaxed text-gray-700 sm:text-xl">
                "{currentTestimonial.review}"
              </p>
            </blockquote>

            {/* Client Info */}
            <div className="mt-10 text-center">
              <h3 className={`${lora.className} text-2xl font-bold text-gray-900`}>
                {currentTestimonial.name}
              </h3>
              <p className="mt-2 text-base text-gray-600">
                {currentTestimonial.profession}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 text-sm text-gray-500">
                <MapPin className="h-4 w-4" />
                {currentTestimonial.location}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                onClick={prevTestimonial}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-maroon/20 bg-white text-maroon transition-all hover:border-maroon hover:bg-maroon hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              {/* Indicators */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? "w-8 bg-maroon"
                        : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-maroon/20 bg-white text-maroon transition-all hover:border-maroon hover:bg-maroon hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
            <div className={`${lora.className} text-4xl font-bold text-gold`}>5000+</div>
            <div className="mt-2 text-sm text-white/80">Happy Customers</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
            <div className={`${lora.className} text-4xl font-bold text-gold`}>4.9</div>
            <div className="mt-2 text-sm text-white/80">Average Rating</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
            <div className={`${lora.className} text-4xl font-bold text-gold`}>15+</div>
            <div className="mt-2 text-sm text-white/80">Years Experience</div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm">
            <div className={`${lora.className} text-4xl font-bold text-gold`}>100%</div>
            <div className="mt-2 text-sm text-white/80">Client Satisfaction</div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-lg text-white/90">
            Ready to start your property journey with us?
          </p>
          <a
            href="/contact"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-8 py-4 font-semibold text-maroon-dark shadow-lg shadow-black/20 transition-all hover:-translate-y-1 hover:bg-gold-light hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-maroon"
          >
            Schedule Your Site Visit
            <ChevronRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
