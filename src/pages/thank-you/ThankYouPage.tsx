import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import {
  CheckCircle2,
  Clock,
  FileText,
  Calendar,
  PhoneCall,
  ArrowRight,
  Home,
  Compass,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { useSEO } from "@/hooks/useSEO";

export function ThankYouPage() {
  useSEO(
    "Thank You | Kalamangala",
    "Thank you for contacting Kalamangala. Our property specialists will connect with you shortly."
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const checkmarkRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        checkmarkRef.current,
        { scale: 0, opacity: 0, rotate: -45 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.8, ease: "back.out(1.7)" }
      )
        .fromTo(
          "[data-anim='title']",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          "-=0.4"
        )
        .fromTo(
          "[data-anim='subtitle']",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.4"
        )
        .fromTo(
          cardRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.3"
        )
        .fromTo(
          "[data-anim='step']",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.15, duration: 0.6 },
          "-=0.5"
        )
        .fromTo(
          "[data-anim='action']",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.5 },
          "-=0.4"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[calc(100vh-80px)] w-full overflow-hidden bg-background pt-[110px] pb-[80px] md:pt-[130px] md:pb-[100px]"
    >
      {/* Background Subtle Pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[url('https://framerusercontent.com/images/vaS0nXWH3vvzP1FenR3MFCToc.png?width=1065&height=795')] bg-repeat bg-[length:426px_auto] opacity-[0.12]" />

      <div className="relative z-10 mx-auto w-full max-w-[1020px] px-5 sm:px-8">
        {/* Top Status & Heading */}
        <div className="flex flex-col items-center text-center">
          {/* Animated Success Badge */}
          <div
            ref={checkmarkRef}
            className="mb-6 flex h-[76px] w-[76px] items-center justify-center rounded-full bg-card-green text-primary shadow-xl ring-8 ring-primary/20 sm:h-[88px] sm:w-[88px]"
          >
            <CheckCircle2 className="h-10 w-10 sm:h-12 sm:w-12 text-primary stroke-[2.2]" />
          </div>

          {/* Eyebrow Label */}
          <div
            data-anim="subtitle"
            className="mb-3 flex items-center justify-center gap-2"
          >
            <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-primary animate-pulse" />
            <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-wider text-primary">
              Submission Confirmed
            </span>
          </div>

          {/* Main Heading */}
          <h1
            data-anim="title"
            className="font-pathway text-[clamp(42px,9vw,90px)] font-bold leading-[0.95] tracking-tight text-foreground"
          >
            Thank You For Reaching Out
          </h1>

          {/* Subtitle */}
          <p
            data-anim="subtitle"
            className="mt-4 max-w-[620px] text-[15px] sm:text-[17px] font-medium leading-relaxed text-foreground/80"
          >
            Your message has been received successfully. A Kalamangala property
            advisor is reviewing your details and will be in touch shortly.
          </p>
        </div>

        {/* What Happens Next Card */}
        <div
          ref={cardRef}
          className="mt-10 sm:mt-12 rounded-2xl border border-foreground/10 bg-[#faf5ea] p-6 sm:p-8 md:p-10 shadow-sm backdrop-blur-sm"
        >
          <div className="mb-6 flex items-center justify-between border-b border-foreground/10 pb-4">
            <h2 className="text-[18px] sm:text-[20px] font-bold text-foreground">
              What Happens Next?
            </h2>
            <span className="text-[12px] sm:text-[13px] font-medium text-foreground/60">
              Quick 3-Step Process
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Step 1 */}
            <div
              data-anim="step"
              className="flex flex-col rounded-xl bg-white/70 p-5 border border-foreground/5 transition-transform hover:-translate-y-1"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-card-green text-primary">
                <Clock className="h-5 w-5" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                Step 01
              </span>
              <h3 className="mt-1 text-[16px] font-bold text-foreground">
                Inquiry Review
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-foreground/70">
                Our property specialists review your requirements to prepare tailored project options and current availability.
              </p>
            </div>

            {/* Step 2 */}
            <div
              data-anim="step"
              className="flex flex-col rounded-xl bg-white/70 p-5 border border-foreground/5 transition-transform hover:-translate-y-1"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-card-green text-primary">
                <FileText className="h-5 w-5" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                Step 02
              </span>
              <h3 className="mt-1 text-[16px] font-bold text-foreground">
                Brochures & Pricing
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-foreground/70">
                We share detailed master layout plans, villa plot dimensions, and transparent pricing structures with you.
              </p>
            </div>

            {/* Step 3 */}
            <div
              data-anim="step"
              className="flex flex-col rounded-xl bg-white/70 p-5 border border-foreground/5 transition-transform hover:-translate-y-1"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-card-green text-primary">
                <Calendar className="h-5 w-5" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                Step 03
              </span>
              <h3 className="mt-1 text-[16px] font-bold text-foreground">
                Personalized Site Visit
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-foreground/70">
                Experience the beauty of The Waterfront firsthand with an exclusive guided property tour at your convenience.
              </p>
            </div>
          </div>
        </div>

        {/* Immediate Actions & Direct Links */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {/* WhatsApp Direct */}
          <a
            data-anim="action"
            href="https://wa.me/919489780258?text=Hello%20Kalamangala%20Team%2C%20I%20have%20submitted%20an%20enquiry%20on%20your%20website%20and%20would%20like%20to%20know%20more%20details."
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-xl bg-[#25D366] px-5 py-4 text-white shadow-md transition-all hover:bg-[#20ba5a] hover:shadow-lg active:scale-[0.98]"
          >
            <div className="flex items-center gap-3">
              <FaWhatsapp className="h-6 w-6" />
              <div className="text-left">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-white/90">
                  Instant Response
                </span>
                <span className="block text-[15px] font-bold">Chat on WhatsApp</span>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>

          {/* Call Sales Team */}
          <a
            data-anim="action"
            href="tel:09489780258"
            className="group flex items-center justify-between rounded-xl bg-card-green px-5 py-4 text-white shadow-md transition-all hover:bg-card-green/90 hover:shadow-lg active:scale-[0.98]"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary/20 text-primary">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div className="text-left">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-primary">
                  Direct Line
                </span>
                <span className="block text-[15px] font-bold">+91 94897 80258</span>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>

          {/* Explore Waterfront */}
          <Link
            data-anim="action"
            to="/the-waterfront"
            className="group flex items-center justify-between rounded-xl border border-foreground/15 bg-white px-5 py-4 text-foreground shadow-sm transition-all hover:border-primary hover:bg-[#faf5ea] hover:shadow-md active:scale-[0.98] sm:col-span-2 md:col-span-1"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-card-green text-primary">
                <Compass className="h-5 w-5" />
              </div>
              <div className="text-left">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-foreground/60">
                  Our Flagship Project
                </span>
                <span className="block text-[15px] font-bold">The Waterfront</span>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Back to Home Link */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-foreground/70 transition-colors hover:text-foreground"
          >
            <Home className="h-4 w-4" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
