"use client";

// 1. Import External Library
import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "next-i18next";

// 5. Import Reusable Component
import ShaderBackdrop from "@/shared/components/ShaderBackdrop";
import Water from "@/shared/components/Water";

// 7. Static Data
import { landingTestimonials } from "../static/landingData";

const TESTIMONIAL_AUTOPLAY_INTERVAL_MS = 6000;

interface TestimonialText {
  quote: string;
}

export default function LandingTestimonial() {
  // 8. State
  const { t } = useTranslation("common");
  const testimonialText = t("testimonials", {
    returnObjects: true,
  }) as TestimonialText[];
  const testimonials = landingTestimonials.map((testimonial, index) => ({
    ...testimonial,
    quote: testimonialText[index].quote,
  }));
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // 9. Effects
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveTestimonial((index) => (index + 1) % testimonials.length);
    }, TESTIMONIAL_AUTOPLAY_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [activeTestimonial, testimonials.length]);

  // 11. Methods / Handlers
  const handlePrevTestimonial = () => {
    setActiveTestimonial(
      (index) => (index - 1 + testimonials.length) % testimonials.length,
    );
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((index) => (index + 1) % testimonials.length);
  };

  const testimonial = testimonials[activeTestimonial];

  return (
    <section className="relative overflow-hidden px-6 py-28 sm:px-8 sm:py-40">
      <ShaderBackdrop />
      {/* Fade both edges into the page, so the backdrop has no hard seam. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-neutral-950 via-transparent to-neutral-950" />
      <Water className="relative mx-auto max-w-2xl">
          {/* Testimonial carousel */}
          <div className="flex flex-col justify-between rounded-2xl border border-surface-border bg-black p-6 ">
            <div>
              <span className="mb-4 block text-3xl font-serif text-brand">
                &ldquo;
              </span>
              <p className="whitespace-pre-line text-lg leading-relaxed text-foreground sm:text-xl">
                {testimonial.quote}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <a
                href={testimonial.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3"
              >
                {"avatar" in testimonial && testimonial.avatar && (
                  <div className="relative size-9 shrink-0 overflow-hidden rounded-full border border-surface-border bg-neutral-900">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <p className="text-sm font-semibold text-foreground group-hover:text-brand group-hover:underline">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-neutral-300">{testimonial.role}</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.name}
                      type="button"
                      aria-label={t("overview.showTestimonialFrom", {
                        name: item.name,
                      })}
                      onClick={() => setActiveTestimonial(index)}
                      className={`size-1.5 rounded-full transition-colors ${
                        index === activeTestimonial
                          ? "bg-brand"
                          : "bg-neutral-600"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handlePrevTestimonial}
                    aria-label={t("overview.previousTestimonial")}
                    className="flex size-8 items-center justify-center rounded-full border border-surface-border text-foreground hover:bg-surface-hover"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTestimonial}
                    aria-label={t("overview.nextTestimonial")}
                    className="flex size-8 items-center justify-center rounded-full border border-surface-border text-foreground hover:bg-surface-hover"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
      </Water>
    </section>
  );
}
