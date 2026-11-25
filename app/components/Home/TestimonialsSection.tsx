"use client";

import { useRef, useState } from "react";

import {
  Star,
  Play,
  X,
  MapPin,
  Quote,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";

/* =========================================
   VIDEO TESTIMONIALS
========================================= */

const videoTestimonials = [
  {
    name: "Srinivas",
    profession: "Software",
    location: "Germany",
    videoId: "kBZdeKnqKRo",
    rating: 5,
  },
  {
    name: "Pankaj Sharma",
    profession: "Corporate Employee",
    location: "Hyderabad, Telangana",
    videoId: "7a98pci5Pqk",
    rating: 5,
  },
  {
    name: "K.V.Bhaskara Rao",
    profession: "Govt Rtd Bank Officer",
    location: "Vijayawada, Andhra Pradesh",
    videoId: "1_wd6QOt6Xg",
    rating: 5,
  },
  {
    name: "Prasanna Kumar Pattam",
    profession: "Software",
    location: "Hyderabad, Telangana",
    videoId: "46o_C2gv_Ec",
    rating: 5,
  },
];

/* =========================================
   GOOGLE REVIEWS
========================================= */

const googleReviews = [
  {
    name: "Stephen Paul",
    profession: "Business",
    location: "Dubai",
    rating: 5,
    review:
      "Always provided excellent advice, knowledge of the current market and was always available for the questions and siteshowing what we requested. Thanks, Aarna Infra Developers team for all your hardwork and we'll be using you again soon to buy our next property.!",
  },
  {
    name: "Md. Abdulgaffar",
    profession: "Business",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "They are very professional and made sound recommendations to all real estate buyers. The market assessment and marketing presentations speak for themselves unique. The price which they were offered me can't get lesser than that. I would recommend AID services to anyone.",
  },
  {
    name: "Nandakumar",
    profession: "Software",
    location: "Chennai, India",
    rating: 5,
    review:
      "Very good Hospitality, Reviewed our plan and suggested the options matching to our needs. Highly appreciated service.",
  },
  {
    name: "Abhishek",
    profession: "Private Employee",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "Thanks, Aarna Infra Developers. I am very happy and satisfied with your wonderful services and updates.",
  },
  {
    name: "Sandeep",
    profession: "Private Employee",
    location: "Chicago, USA",
    rating: 5,
    review:
      "Thank you so much Aarna Infra Developers. You did a fantastic job. It was quick, efficient and very professional. I was very satisfied. I had to re-locate out of state and they were able to close on the deal before I was moving.",
  },
  {
    name: "Mohit",
    profession: "Software",
    location: "Mumbai, India",
    rating: 5,
    review:
      "I am very happy with Aarna Infra Developers. They are very sharp, knowledgeable and very efficient. They are very nice people and I am happy with them and their work. They did what others couldn't do and within a short span of time. Very genuine and honest people. keep up the good work and keep bringing a smile on someone's face like you did for me. Lots of the best wishes, love, light, Prosperity, and Power to you and your team.",
  },
  {
    name: "Anika",
    profession: "Software",
    location: "New Jersey, USA",
    rating: 5,
    review:
      "They are one of a kind professional real-estate consultants - dependable, hard working and always cheerful to give various options. Even if you are not from Hyderabad, they can do the work so smoothly that you need to come in only for the Registration! It was a pleasure to be a part of them & I strongly recommend Aarna Infra Developers for a genuine property buyers.",
  },
  {
    name: "Ramarao",
    profession: "Govt Employee",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "It is a good experience in dealing with Aarna Infra Developers, mainly because of their commitment & time consciousness. Further, this is one of the realtors giving feedback & updates of the clients & their visit. Last but not least is AID works as a real consultant to the buyers. Although I haven't got the genuine property for 6 months. After approaching AID, I feel very confident that will get me a good open plot. Within a day they did it. I am very happy now for the plot cost and within a year price appreciation.",
  },
  {
    name: "Siva Shankar",
    profession: "Business",
    location: "Bangalore, India",
    rating: 5,
    review:
      "Aarna Infra Developers & their team are different type of real-estate people in Hyderabad. They are frank, friendly & open. They understand the needs of the customer & advise. They dont push you to buy the property Immediately. They will explain about entire Project Developments, Location Advantages, Future Price Appreciations & will give us enough time to take our own decision. In one word, they are honest in their approach & dealings. I purchased 1000 sq yards open plot though them & I am very satisfied with the price & services. Best wishes to them.",
  },
  {
    name: "Praveen Kumar Sharma",
    profession: "Private Employee",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "“AARNA INFRA DEVELOPERS” – (AID) managed by Mr. Arjun Kommalapati entire team, of course himself (Mr. K. Arjun) made me buying/ investing in lands with futuristic vision along with a smooth & pleasant experience. He knew exactly what to do at every step of the process & an excellent guidance along the way. He is extremely helpful & responsive. I couldn't have been happier working without him. He remained confident when i encountered challenges & always kept me on target. I would highly recommend AID group to anyone for better not of course for the best investments. AID is an ultimate professionals Company.",
  },
  {
    name: "Nageswar Reddy",
    profession: "Software",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "AARNA INFRA DEVELOPERS managed by Arjun Kommalapati. He made me buying / investing in land with futuristic vision along with smooth and pleasant experience. He is extremly helpful & responsive. He remained confident when i encountered challenges & always kept me on target. I would highly recommend AID group to any one for better / best investments. He was treated me like his younger brother. My heartfull thanks to Arjun. Thanks, Arjun, Aarna Infra Developers. I am Very happy and satisfied with your wonderful services and updates.",
  },
  {
    name: "Amith Kumar",
    profession: "Medical & Pharma",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "I Would Highly Recommended Aarna Infra Developers For Your Real-estate Investments, The Proprietor Of Aarna Infra Mr. Arjun K Is Highly Knowledgeable, Experienced, Very Kind & Friendly Loyal Person, He Really Showed Me A Excellent Property As Per My Budget. With Him I Owned One Property, It Appreciated Very Well. Remember My Words Meet Him & Find out Your Property You Will Also Get Same Opinion.",
  },
  {
    name: "Ricky Shah",
    profession: "Business",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "Mr. Arjun Kommalapati is having excellent knowledge in Hyderabad real estate market. He always provided excellent advice and many investment options. I have taken 1500 sq yards recently. I am really happy with the service. I strongly recommend Aarna Infra Developers to all the investors. Thanks Mr.Arjun.",
  },
  {
    name: "Penumuchu Anil Kumar",
    profession: "Pharma",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      'Finding and buying a property was not an easy task but, "Aarna infra developers" made it possible in a very easy way. Mr Arjun Kommalpati was so down to earth and soft spoken & Trust worthy person. He guided us in a right way and helped us obtain the excellent property. I would highly recommend "Aarna infra developers" to anyone looking to purchase property. Thanks Arjun Garu.',
  },
  {
    name: "Prasanna Kumar Pattam",
    profession: "Software",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "Arjun is an expert in futuristic investments. When I am looking to invest, he recommended me Karthikeya Green County, which is within an hour from airport and 20 mins from Regional Ring Road. When I visited the site, It has everything, I am looking for an investment. Huge upcoming IT park, Olectra electric bus manufacturing unit, Amar Raja gigafactory, Karvena reservoir, SEZs, schools & colleges. I immediately bought 1.5 acres in this venture. Arjun helped me to get best plots for this acre investment. Arjun made the entire process from site visit to registration very smooth and hassle free. In addition, he also gives continuous updates on ongoing developments around this area, so that you know how your investment is growing. Thanks Arjun and Aarna Infra for recommending Karthikeya Green County.",
  },
  {
    name: "Thatithoti Mallikarjun",
    profession: "Business",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "After several projects visits I was quite confused to buy a property in Hyderabad. One fine day i visited Aarna Infra Developers project and met Mr.Arjun. He is very honest and geniune information given. He understood our needs and suggested 300 sq yards plot with very affordable budget. Now my family is so happy my investment got 2x returns within in a year. Thanks my dear brother Arjun you made my kids future secure. All the very best to entire team of Aarna for your future endorsements. I strongly recommend to all the investors Aarna Infra is one of the best real estate company.",
  },
  {
    name: "Poja Mythili",
    profession: "Doctor",
    location: "Australia",
    rating: 5,
    review:
      "Finding and buying a property is not an easy task. Aarna Infra Developers team made it possible in a very easy way. They are so down to earth and soft spoken. Mr. Arjun guided us in a right way and helped us obtain our ready to construct dream plot. We are planing to construct our dream home in next couple of months. I would highly recommend Aarna Infra Developers to all my friends and relatives who are looking to purchase a house/plot property. Thanks Arjun & co",
  },
  {
    name: "Abhishek Tompe",
    profession: "Civil Engineering",
    location: "Bidar, Karnataka",
    rating: 5,
    review:
      "It was an amazing experience with Aarna infra developers with the energetic leadership humbleness value for money with great quality and quick response from the team. Thank you for your professional ethics and value to the customers.",
  },
  {
    name: "Venugopal Sambarapu",
    profession: "Software",
    location: "Hyderabad",
    rating: 5,
    review:
      "Aarna Infra Developers is a promising real estate venture that prioritizes customer satisfaction by offering valuable plots. When you purchase a plot with Aarna, you can trust that its value will grow significantly due to its prime location. It is worth mentioning Arjun's remarkable assistance, as he is exceptionally helpful and provides transparent information. He will guide you throughout the process, from showcasing the plot to handling the registration formalities. All the best.",
  },
  {
    name: "Sri Harsha Kapaganty",
    profession: "Software",
    location: "Dallas, USA",
    rating: 5,
    review:
      "Aarna Infra developers is very professional and responsive. I worked with Arjun for several investments and he is very helpful in finding good investments with great value and prospects.",
  },
  {
    name: "Sudarsan Konda",
    profession: "Software",
    location: "Hyderabad",
    rating: 5,
    review:
      "Arjun Garu helped us buying few properties. With his guidance, not only one property but we made few investments in land. Thanks for all your inputs.",
  },
  {
    name: "Praneeth Reddy",
    profession: "Corporate Employee",
    location: "Ramagundam, Telangana",
    rating: 5,
    review:
      "Recently Mr. Arjun ji had shown a very good property and would have a very bright & wealthy investment. His advise and the way of demonstration of the area arround & also timeline of doing all the documentation is also well appreciated. Once again I strongly recommend Aarna Infra Developers.",
  },
  {
    name: "Avinash",
    profession: "Corporate Employee",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "Aarna infra developers provide zero litigation property for investment. Mr.Arjun who understands our requirements and suggests the ventures as per it. From site visit to Documentation till the end will be taken care by them. Looking forward to work with them again. Thank you Aarna infra Developers.",
  },
  {
    name: "Gopala Naidu",
    profession: "Retd Govt Employee",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "Quite impressed with the narration with necessary facts by K Arjun of Aarna regarding the upcoming Kartikeya project @ Bhoothpur under MUDA limits. Decided to participate as a stake holder. Arjun & his team have scheduled visits to MRO offices, conveniently in a planned way and completed the Dharani procedures for registration / compliances. In a nutshell, Arjun K is excellent in his approach & attitude and is sincere in presentation of the project & also has good comprehension about growth prospects of the investors. I am a satisfied customer of Aarna and wish Arjun the very best in his business endeavours.",
  },
  {
    name: "Narasimha Reddy Yella",
    profession: "Retired Dean",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "It has been a pleasure to deal with Arjun of Vibrant realty while conducting the deal regarding purchase of plot at Bhoothpur. He has been most helpful in showing the details of the project, project visit, and prefect planning at the the time of registration and development agreement. I wish him all the best.",
  },
  {
    name: "Abhishek G",
    profession: "Software Engineer",
    location: "Hyderabad, Telangana",
    rating: 5,
    review:
      "Mr Arjun was excellent from the first moment we met. He was professional, friendly and was immensely patient with our seemingly endless questions. He was really focused on making sure I was satisfied through the process and with the outcome. I really appreciate how he went above and beyond to help us during every stage of the process. I will definitely recommend them to everyone I know!",
  },
];

/* =========================================
   STAR RATING COMPONENT
========================================= */

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-1 text-[#AA7C11]"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: rating }).map((_, index) => (
        <Star
          key={index}
          size={14}
          fill="currentColor"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

/* =========================================
   GOOGLE LOGO
========================================= */

function GoogleLogo() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-6 w-6 shrink-0"
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M43.61 24.46c0-1.36-.12-2.66-.34-3.92H24v7.42h11a9.4 9.4 0 0 1-4.08 6.17v5.14h6.6c3.85-3.55 6.09-8.78 6.09-14.81z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.5 0 10.12-1.82 13.5-4.93l-6.6-5.14c-1.83 1.22-4.16 1.95-6.9 1.95-5.32 0-9.83-3.59-11.44-8.42H5.76v5.29A20 20 0 0 0 24 44z"
      />
      <path
        fill="#FBBC05"
        d="M12.56 27.46a12 12 0 0 1 0-6.92v-5.29H5.76a20 20 0 0 0 0 17.5l6.8-5.29z"
      />
      <path
        fill="#EA4335"
        d="M24 12.12c3.02 0 5.72 1.04 7.85 3.08l5.88-5.88A19.7 19.7 0 0 0 24 4 20 20 0 0 0 5.76 15.25l6.8 5.29C14.17 15.71 18.68 12.12 24 12.12z"
      />
    </svg>
  );
}

/* =========================================
   GOOGLE REVIEW CARD
========================================= */

type Review = (typeof googleReviews)[number];

function ReviewCard({ item }: { item: Review }) {
  const [expanded, setExpanded] = useState(false);

  const initials = item.name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <article className="flex h-full flex-col rounded-2xl border border-[#D4AF37]/25 bg-white p-5 shadow-sm transition-all duration-300 hover:border-[#D4AF37]/60 hover:shadow-lg md:p-6">

      {/* CUSTOMER PROFILE */}

      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#5C0612] text-sm font-bold text-white">
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-extrabold text-[#5C0612] md:text-base">
            {item.name}
          </h3>

          <p className="mt-1 text-xs font-semibold text-[#89620D]">
            {item.profession}
          </p>

          <div className="mt-1.5 flex items-center gap-1 text-xs text-slate-500">
            <MapPin
              size={12}
              className="shrink-0 text-[#AA7C11]"
            />

            <span>{item.location}</span>
          </div>
        </div>

        <GoogleLogo />
      </div>

      {/* RATING */}

      <div className="my-4">
        <StarRating rating={item.rating} />
      </div>

      {/* REVIEW TEXT */}

      <Quote
        size={26}
        className="mb-2 text-[#D4AF37]"
        aria-hidden="true"
      />

      <p
        className={`text-sm leading-7 text-slate-600 ${
          expanded ? "" : "line-clamp-5"
        }`}
      >
        {item.review}
      </p>

      {/* READ MORE */}

      {item.review.length > 120 && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="mt-3 self-start text-xs font-bold text-[#5C0612] hover:text-[#AA7C11] hover:underline"
        >
          {expanded ? "Read Less" : "Read More"}
        </button>
      )}

      {/* FOOTER */}

      <div className="mt-auto pt-5">
        <div className="border-t border-slate-100 pt-3">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            Customer Experience
          </span>
        </div>
      </div>
    </article>
  );
}

/* =========================================
   MAIN TESTIMONIALS COMPONENT
========================================= */

export default function TestimonialsSection() {
  const [activeVideo, setActiveVideo] = useState<
    string | null
  >(null);

  const videoRef = useRef<HTMLDivElement>(null);
  const reviewRef = useRef<HTMLDivElement>(null);

  /* SLIDER FUNCTION */

  const scrollSlider = (
    element: HTMLDivElement | null,
    direction: number
  ) => {
    if (!element) return;

    const firstCard = element.firstElementChild;

    if (!firstCard) return;

    const gap =
      parseFloat(getComputedStyle(element).columnGap) || 0;

    const cardWidth =
      firstCard.getBoundingClientRect().width + gap;

    element.scrollBy({
      left: direction * cardWidth,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "auto"
        : "smooth",
    });
  };

  const arrowClass =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-white text-[#5C0612] transition-all duration-300 hover:bg-[#5C0612] hover:text-white";

  return (
    <div className="w-full">

      {/* =====================================
          VIDEO TESTIMONIALS SECTION
      ====================================== */}

      <section
        id="video-testimonials"
        aria-labelledby="video-heading"
        className="overflow-hidden bg-[#FFFDF8] py-12 md:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 md:px-8">

          {/* SECTION HEADING */}

          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#AA7C11] md:text-xs">
                Video Stories
              </p>

              <h2
                id="video-heading"
                className="text-2xl font-extrabold leading-tight text-[#5C0612] md:text-4xl"
              >
                Our Client Testimonials
              </h2>

              <div className="mt-3 h-1 w-16 rounded-full bg-[#D4AF37]" />

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
                Real People. Real Experiences.
                Discover the investment journeys of our
                valued clients.
              </p>
            </div>

            {/* NAVIGATION BUTTONS */}

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                aria-label="Previous videos"
                className={arrowClass}
                onClick={() =>
                  scrollSlider(videoRef.current, -1)
                }
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                aria-label="Next videos"
                className={arrowClass}
                onClick={() =>
                  scrollSlider(videoRef.current, 1)
                }
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* VIDEO CARDS */}

          <div
            ref={videoRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-6"
          >
            {videoTestimonials.map((item) => (
              <article
                key={item.videoId}
                className="group w-[85%] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-white shadow-sm transition-all duration-300 hover:shadow-lg sm:w-[calc((100%_-_1rem)/2)] md:w-[calc((100%_-_1.5rem)/2)] lg:w-[calc((100%_-_4.5rem)/4)]"
              >

                {/* YOUTUBE VIDEO */}

                <div className="relative aspect-video overflow-hidden bg-slate-950">
                  {activeVideo === item.videoId ? (
                    <>
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${item.videoId}?autoplay=1&rel=0&playsinline=1`}
                        title={`${item.name} - Client Testimonial`}
                        className="absolute inset-0 h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />

                      <button
                        type="button"
                        onClick={() => setActiveVideo(null)}
                        aria-label="Close video"
                        className="absolute right-2 top-2 z-10 rounded-full bg-black/80 p-2 text-white"
                      >
                        <X size={15} />
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveVideo(item.videoId)
                      }
                      aria-label={`Play testimonial by ${item.name}`}
                      className="absolute inset-0 h-full w-full overflow-hidden"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`}
                        alt={`${item.name} testimonial`}
                        loading="lazy"
                        width={480}
                        height={360}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* VIDEO OVERLAY */}

                      <div className="absolute inset-0 bg-black/15" />

                      {/* PLAY BUTTON */}

                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-10 w-14 items-center justify-center rounded-xl bg-[#5C0612] text-white shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#AA7C11]">
                          <Play
                            size={20}
                            fill="currentColor"
                            className="translate-x-0.5"
                          />
                        </span>
                      </div>
                    </button>
                  )}
                </div>

                {/* INVESTOR DETAILS */}

                <div className="p-4 md:p-5">
                  <StarRating rating={item.rating} />

                  <h3 className="mt-3 text-sm font-extrabold text-[#5C0612] md:text-base">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#AA7C11]">
                    {item.profession}
                  </p>

                  <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-600">
                    <MapPin
                      size={13}
                      className="shrink-0 text-[#AA7C11]"
                    />

                    <span>{item.location}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          GOOGLE REVIEWS SECTION
      ====================================== */}

      <section
        id="google-reviews"
        aria-labelledby="reviews-heading"
        className="overflow-hidden bg-[#F8F6F0] py-12 md:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 md:px-8">

          {/* SECTION HEADER */}

          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#AA7C11] md:text-xs">
                Trust & Testimonials
              </p>

              <div className="flex items-center gap-3">
                <GoogleLogo />

                <h2
                  id="reviews-heading"
                  className="text-2xl font-extrabold leading-tight text-[#5C0612] md:text-4xl"
                >
                  Google Reviews
                </h2>
              </div>

              <div className="mt-3 h-1 w-16 rounded-full bg-[#D4AF37]" />

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
                Hear from our valued customers across
                India and around the world.
              </p>
            </div>

            {/* NAVIGATION BUTTONS */}

            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                aria-label="Previous reviews"
                className={arrowClass}
                onClick={() =>
                  scrollSlider(reviewRef.current, -1)
                }
              >
                <ChevronLeft size={20} />
              </button>

              <button
                type="button"
                aria-label="Next reviews"
                className={arrowClass}
                onClick={() =>
                  scrollSlider(reviewRef.current, 1)
                }
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* GOOGLE REVIEW CARDS */}

          <div
            ref={reviewRef}
            className="flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-6"
          >
            {googleReviews.map((item, index) => (
              <div
                key={`${item.name}-${index}`}
                className="w-[90%] shrink-0 snap-start sm:w-[calc((100%_-_1rem)/2)] md:w-[calc((100%_-_1.5rem)/2)] lg:w-[calc((100%_-_3rem)/3)]"
              >
                <ReviewCard item={item} />
              </div>
            ))}
          </div>

          {/* VIEW GOOGLE REVIEWS */}

          <div className="mt-8 flex justify-center">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Aarna+Infra+Developers+Hyderabad"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#5C0612] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-300 hover:bg-[#AA7C11]"
            >
              <GoogleLogo />

              View Google Reviews

              <ArrowUpRight size={16} />
            </a>
          </div>

          <p className="mt-5 text-center text-xs leading-relaxed text-slate-500">
            Individual customer experiences may vary.
            Past investment performance does not guarantee
            future returns.
          </p>
        </div>
      </section>
    </div>
  );
}
