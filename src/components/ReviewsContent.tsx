// "use client";

// import { useEffect, useRef, useState } from "react";
// import { ChevronLeft, ChevronRight, Star } from "lucide-react";
// import type { Review, ReviewsData } from "@/lib/reviews";

// type Props = {
//   data: ReviewsData;
// };

// function ReviewCard({ review }: { review: Review }) {
//   const rating = Math.max(0, Math.min(5, review.rating));

//   return (
//     <article className="rounded-xl border border-gray-100 bg-white p-3 shadow-[0_3px_12px_rgba(0,0,0,0.07)] sm:rounded-2xl sm:p-4">

//       {/* Reviewer Information */}
//       <div className="flex items-center gap-2.5 sm:gap-3">
//         <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d81b60] to-[#a50050] text-sm font-bold text-white sm:h-11 sm:w-11 sm:text-base">
//           {review.initials}
//         </div>

//         <div className="min-w-0">
//           <h3 className="break-words text-lg font-bold leading-tight text-black sm:text-xl">
//             {review.name}
//           </h3>

//           <p className="mt-0.5 text-sm text-black">
//             Google Reviewer
//           </p>
//         </div>
//       </div>

//       {/* Star Rating */}
//       <div
//         className="mt-3 flex gap-0.5 text-[#c2185b]"
//         aria-label={`${rating} out of 5 stars`}
//       >
//         {Array.from({ length: 5 }).map((_, index) => (
//           <Star
//             key={index}
//             className={`h-4 w-4 ${
//               index < rating ? "fill-current" : "fill-none"
//             }`}
//             strokeWidth={1}
//             aria-hidden="true"
//           />
//         ))}
//       </div>

//       {/* Review Description */}
//       <p className="mt-2.5 whitespace-pre-line break-words text-sm leading-6 text-black sm:text-base sm:leading-relaxed">
//         {review.text}
//       </p>

//     </article>
//   );
// }

// export default function ReviewsContent({ data }: Props) {
//   const [reviewsPerPage, setReviewsPerPage] = useState(1);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [isDragging, setIsDragging] = useState(false);

//   const sliderRef = useRef<HTMLDivElement>(null);
//   const dragStartX = useRef(0);
//   const dragStartScrollLeft = useRef(0);
//   const hasDragged = useRef(false);

//   useEffect(() => {
//     function updateReviewsPerPage() {
//       if (window.innerWidth >= 1024) {
//         setReviewsPerPage(3);
//       } else if (window.innerWidth >= 640) {
//         setReviewsPerPage(2);
//       } else {
//         setReviewsPerPage(1);
//       }
//     }

//     updateReviewsPerPage();
//     window.addEventListener("resize", updateReviewsPerPage);

//     return () => {
//       window.removeEventListener("resize", updateReviewsPerPage);
//     };
//   }, []);

//   const reviews = data.googleReviews;

//   const maxStart = Math.max(0, reviews.length - reviewsPerPage);
//   const safeStartIndex = Math.min(activeIndex, maxStart);
//   const progress =
//     maxStart === 0 ? 100 : (safeStartIndex / maxStart) * 100;

//   function getCardDistance() {
//     const container = sliderRef.current;
//     if (!container) return 0;

//     const firstCard = container.firstElementChild as HTMLElement | null;
//     if (!firstCard) return 0;

//     const gap =
//       parseFloat(window.getComputedStyle(container).columnGap) || 0;

//     return firstCard.offsetWidth + gap;
//   }

//   function scrollReviews(direction: "left" | "right") {
//     const container = sliderRef.current;
//     if (!container) return;

//     const distance = getCardDistance();
//     if (!distance) return;

//     const targetIndex =
//       direction === "left"
//         ? Math.max(0, safeStartIndex - 1)
//         : Math.min(maxStart, safeStartIndex + 1);

//     container.scrollTo({
//       left: targetIndex * distance,
//       behavior: "smooth",
//     });
//   }

//   function previous() {
//     scrollReviews("left");
//   }

//   function next() {
//     scrollReviews("right");
//   }

//   // Start dragging with the mouse.
//   function handleMouseDown(e: React.MouseEvent<HTMLDivElement>) {
//     if (e.button !== 0 || !sliderRef.current) return;

//     dragStartX.current = e.pageX;
//     dragStartScrollLeft.current = sliderRef.current.scrollLeft;
//     hasDragged.current = false;
//     setIsDragging(true);
//   }

//   // Move the carousel while dragging.
//   function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
//     if (!isDragging || !sliderRef.current) return;

//     const distance = e.pageX - dragStartX.current;

//     if (Math.abs(distance) > 3) {
//       hasDragged.current = true;
//     }

//     if (hasDragged.current) {
//       e.preventDefault();
//       sliderRef.current.scrollLeft =
//         dragStartScrollLeft.current - distance;
//     }
//   }

//   // Stop dragging when the mouse is released or leaves the carousel.
//   function stopDragging() {
//     setIsDragging(false);
//   }

//   return (
//     <section
//       id="reviews"
//       aria-labelledby="reviews-heading"
//       className="scroll-mt-24 bg-white px-4 pb-0 pt-12 text-black sm:px-6 sm:pb-0 sm:pt-16 lg:px-12 lg:pb-0"
//     >
//       <div className="mx-auto max-w-[1370px]">

//         {/* Section Heading */}
//         <header className="text-center">
// <h2
//   id="reviews-heading"
//   className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]"
// >
//   {data.heading}
// </h2>

//           <p className="mx-auto mt-3 max-w-[780px] text-base leading-relaxed text-black sm:mt-5">
//             {data.description}
//           </p>
//         </header>

//         {/* Slider Arrows */}
//         {reviews.length > reviewsPerPage && (
//           <div className="mt-5 flex items-center justify-end gap-3 sm:mt-7">
//             <button
//               type="button"
//               onClick={previous}
//               disabled={safeStartIndex === 0}
//               aria-label="Previous reviews"
//               className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#c2185b] text-base shadow-sm transition hover:border-[#c2185b] hover:bg-[#fff5f8] disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:w-11"
//             >
//               <ChevronLeft className="h-5 w-5" />
//             </button>

//             <button
//               type="button"
//               onClick={next}
//               disabled={safeStartIndex >= maxStart}
//               aria-label="Next reviews"
//               className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#c2185b] text-base shadow-sm transition hover:border-[#c2185b] hover:bg-[#fff5f8] disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:w-11"
//             >
//               <ChevronRight className="h-5 w-5" />
//             </button>
//           </div>
//         )}

//         {/* Reviews Carousel */}
//         <div
//           id="reviews-panel"
//           role="tabpanel"
//           aria-label="Google reviews"
//           className="mt-5 overflow-hidden"
//         >
//           <div
//             ref={sliderRef}
//             onMouseDown={handleMouseDown}
//             onMouseMove={handleMouseMove}
//             onMouseUp={stopDragging}
//             onMouseLeave={stopDragging}
//             onDragStart={(e) => e.preventDefault()}
//             onScroll={(event) => {
//               const container = event.currentTarget;
//               const distance = getCardDistance();

//               if (distance > 0) {
//                 const currentIndex = Math.max(
//                   0,
//                   Math.min(
//                     maxStart,
//                     Math.round(container.scrollLeft / distance)
//                   )
//                 );

//                 setActiveIndex(currentIndex);
//               }
//             }}
//             className={`flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 select-none sm:gap-6 lg:gap-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
//               isDragging ? "cursor-grabbing" : "cursor-grab"
//             }`}
//           >
//             {reviews.map((review, index) => (
//               <div
//                 key={`${review.initials}-${index}`}
//                 className="w-full min-w-0 shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]"
//               >
//                 <ReviewCard review={review} />
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Progress Indicator */}
//         {reviews.length > reviewsPerPage && (
//           <div className="mt-3 flex items-center">
//             <div
//               className="h-1.5 w-full overflow-hidden rounded-full bg-gray-300"
//               role="progressbar"
//               aria-label="Review carousel position"
//               aria-valuemin={0}
//               aria-valuemax={100}
//               aria-valuenow={Math.round(progress)}
//             >
//               <div
//                 className="h-full rounded-full bg-[#c2185b] transition-all duration-300"
//                 style={{ width: `${progress}%` }}
//               />
//             </div>
//           </div>
//         )}

//       </div>
//     </section>
//   );
// }



"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Review, ReviewsData } from "@/lib/reviews";

type Props = {
  data: ReviewsData;
};

function ReviewCard({ review }: { review: Review }) {
  const rating = Math.max(0, Math.min(5, review.rating));
  const [isExpanded, setIsExpanded] = useState(false);

  const needsReadMore = review.text.split("\n").length > 4;

  return (
    <article className="rounded-xl border border-gray-100 bg-white p-3 shadow-[0_3px_12px_rgba(0,0,0,0.07)] sm:rounded-2xl sm:p-4">

      {/* Reviewer Information */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d81b60] to-[#a50050] text-sm font-bold text-white sm:h-11 sm:w-11 sm:text-base">
          {review.initials}
        </div>

        <div className="min-w-0">
          <h3 className="break-words text-lg font-bold leading-tight text-black sm:text-xl">
            {review.name}
          </h3>

          <p className="mt-0.5 text-sm text-black">
            Google Reviewer
          </p>
        </div>
      </div>

      {/* Star Rating */}
      <div
        className="mt-3 flex gap-0.5 text-[#c2185b]"
        aria-label={`${rating} out of 5 stars`}
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={`h-4 w-4 ${
              index < rating ? "fill-current" : "fill-none"
            }`}
            strokeWidth={1}
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Review Description */}
      <p
        className={`mt-2.5 whitespace-pre-line break-words text-sm leading-6 text-black sm:text-base sm:leading-relaxed ${
          needsReadMore && !isExpanded ? "line-clamp-4" : ""
        }`}
      >
        {review.text}
      </p>

      {needsReadMore && (
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="mt-1 text-sm font-semibold text-[#c2185b] hover:underline"
          aria-expanded={isExpanded}
        >
          {isExpanded ? "Read Less" : "Read More"}
        </button>
      )}

    </article>
  );
}

export default function ReviewsContent({ data }: Props) {
  const [reviewsPerPage, setReviewsPerPage] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);
  const dragStartScrollLeft = useRef(0);
  const hasDragged = useRef(false);

  useEffect(() => {
    function updateReviewsPerPage() {
      if (window.innerWidth >= 1024) {
        setReviewsPerPage(3);
      } else if (window.innerWidth >= 640) {
        setReviewsPerPage(2);
      } else {
        setReviewsPerPage(1);
      }
    }

    updateReviewsPerPage();
    window.addEventListener("resize", updateReviewsPerPage);

    return () => {
      window.removeEventListener("resize", updateReviewsPerPage);
    };
  }, []);

  const reviews: Review[] = [
    {
      name: "Dr. Kalpa Oza",
      initials: "DK",
      rating: 5,
      text: "Got an amazing haircut and hair colour and 1st time Botox treatment from Rita's parlour. Treatment was awesome,, I just love my hair.... The salon is super clean, the staff is incredibly friendly, and they offered a lovely cup of tea while I waited. Great value for money-highly recommend…...",
    },
    {
      name: "shrutee khare",
      initials: "SK",
      rating: 5,
      text: "Had a great experience at this beauty parlour. The staff is very friendly and professional, and the place is clean and well-maintained. I got a facial and pedicure and both services were excellent. The results were exactly what I wanted. Prices are also reasonable. Highly recommended!",
    },
    {
      name: "Pronali Mukherjee",
      initials: "PM",
      rating: 5,
      text: "Been visiting here since a long time now and is my go-to parlour. Services are excellent and cost effective. Staff behaviour and care is brilliant and accommodating. The owner is present, warm and genuine. Location and premise is clean and well maintained.",
    },
    {
      name: "AAYUSHI DUBEY",
      initials: "AD",
      rating: 5,
      text: "I am coming to Rita's since 15 yrs. They did my Bridal also.. Very Hygienic, excellent services, trust worthy opinions polite, sweet & quick responding staff. Highly recommended",
    },
    {
      name: "parul khare",
      initials: "PK",
      rating: 5,
      text: "I have been a customer of Ritas Beauty World for more than 18 years, and I keep going back to them for their excellent services and pocket friendly prices.\n\nThey always make sure to consider my requests and make me feel pampered.\n\nI Highly recommend them for any beauty related services.",
    },
    {
      name: "shreya verma",
      initials: "SV",
      rating: 5,
      text: "l've been a loyal client of Rita's Beauty World for years, and I can confidently vouch for the consistently excellent quality of their services. What truly sets them apart is their exceptional attention to detail, every treatment is carried out with precision, care, and a genuine focus on client comfort. The staff is professional, warm, and attentive, making every visit a relaxing and pampering experience.",
    },
  ];

  const maxStart = Math.max(0, reviews.length - reviewsPerPage);
  const safeStartIndex = Math.min(activeIndex, maxStart);
  const progress =
    maxStart === 0 ? 100 : (safeStartIndex / maxStart) * 100;

  function getCardDistance() {
    const container = sliderRef.current;
    if (!container) return 0;

    const firstCard = container.firstElementChild as HTMLElement | null;
    if (!firstCard) return 0;

    const gap =
      parseFloat(window.getComputedStyle(container).columnGap) || 0;

    return firstCard.offsetWidth + gap;
  }

  function scrollReviews(direction: "left" | "right") {
    const container = sliderRef.current;
    if (!container) return;

    const distance = getCardDistance();
    if (!distance) return;

    const targetIndex =
      direction === "left"
        ? Math.max(0, safeStartIndex - 1)
        : Math.min(maxStart, safeStartIndex + 1);

    container.scrollTo({
      left: targetIndex * distance,
      behavior: "smooth",
    });
  }

  function previous() {
    scrollReviews("left");
  }

  function next() {
    scrollReviews("right");
  }

  // Start dragging with the mouse.
  function handleMouseDown(e: React.MouseEvent<HTMLDivElement>) {
    if (e.button !== 0 || !sliderRef.current) return;

    dragStartX.current = e.pageX;
    dragStartScrollLeft.current = sliderRef.current.scrollLeft;
    hasDragged.current = false;
    setIsDragging(true);
  }

  // Move the carousel while dragging.
  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!isDragging || !sliderRef.current) return;

    const distance = e.pageX - dragStartX.current;

    if (Math.abs(distance) > 3) {
      hasDragged.current = true;
    }

    if (hasDragged.current) {
      e.preventDefault();
      sliderRef.current.scrollLeft =
        dragStartScrollLeft.current - distance;
    }
  }

  // Stop dragging when the mouse is released or leaves the carousel.
  function stopDragging() {
    setIsDragging(false);
  }

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-24 bg-white px-4 pb-0 pt-12 text-black sm:px-6 sm:pb-0 sm:pt-16 lg:px-12 lg:pb-0"
    >
      <div className="mx-auto max-w-[1370px]">

        {/* Section Heading */}
        <header className="text-center">
          <h2
            id="reviews-heading"
            className="bg-gradient-to-r from-[#d4145a] via-[#8e0754] to-[#35053f] bg-clip-text text-[26px] font-bold leading-tight tracking-tight text-transparent sm:text-[32px]"
          >
            {data.heading}
          </h2>

          <p className="mx-auto mt-3 max-w-[780px] text-base leading-relaxed text-black sm:mt-5">
            {data.description}
          </p>
        </header>

        {/* Slider Arrows */}
        {reviews.length > reviewsPerPage && (
          <div className="mt-5 flex items-center justify-end gap-3 sm:mt-7">
            <button
              type="button"
              onClick={previous}
              disabled={safeStartIndex === 0}
              aria-label="Previous reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#c2185b] text-base shadow-sm transition hover:border-[#c2185b] hover:bg-[#fff5f8] disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={next}
              disabled={safeStartIndex >= maxStart}
              aria-label="Next reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-[#c2185b] text-base shadow-sm transition hover:border-[#c2185b] hover:bg-[#fff5f8] disabled:cursor-not-allowed disabled:opacity-40 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* Reviews Carousel */}
        <div
          id="reviews-panel"
          role="tabpanel"
          aria-label="Google reviews"
          className="mt-5 overflow-hidden"
        >
          <div
            ref={sliderRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
            onDragStart={(e) => e.preventDefault()}
            onScroll={(event) => {
              const container = event.currentTarget;
              const distance = getCardDistance();

              if (distance > 0) {
                const currentIndex = Math.max(
                  0,
                  Math.min(
                    maxStart,
                    Math.round(container.scrollLeft / distance)
                  )
                );

                setActiveIndex(currentIndex);
              }
            }}
            className={`flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-1 select-none sm:gap-6 lg:gap-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {reviews.map((review, index) => (
              <div
                key={`${review.initials}-${index}`}
                className="w-full min-w-0 shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)]"
              >
                <ReviewCard review={review} />
              </div>
            ))}
          </div>
        </div>

        {/* Progress Indicator */}
        {/* {reviews.length > reviewsPerPage && (
          <div className="mt-0 flex items-center">
            <div
              className="h-1.5 w-full overflow-hidden rounded-full bg-gray-300"
              role="progressbar"
              aria-label="Review carousel position"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
            >
              <div
                className="h-full rounded-full bg-[#c2185b] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )} */}

      </div>
    </section>
  );
}
