import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import economicalImage from "../assets/selected-work/economical.webp";
import stayCoolCartImage from "../assets/selected-work/stay-cool-cart-products.webp";
import stayCoolCartSummaryImage from "../assets/selected-work/stay-cool-cart-summary.webp";
import stayCoolImage from "../assets/selected-work/staycool.webp";
import voltCoreImage from "../assets/selected-work/voltcore.webp";

const reveal = {
  initial: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

function CartSummaryDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  function returnFocus() {
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
        className="inline-flex min-h-10 w-full items-center justify-center bg-slate-950 px-4 py-2 text-center text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 motion-reduce:transition-none"
      >
        View cart summary
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="cart-summary-dialog-title"
        onCancel={() => setIsOpen(false)}
        onClose={returnFocus}
        onClick={(event) => {
          if (event.target === event.currentTarget) setIsOpen(false);
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-none border-0 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/80"
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-4 py-3 sm:px-5">
          <h3 id="cart-summary-dialog-title" className="text-base font-semibold">
            Stay-Cool cart summary
          </h3>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="min-h-10 px-2 text-sm font-semibold text-teal-800 underline decoration-1 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            Close
          </button>
        </div>
        <img
          src={stayCoolCartSummaryImage}
          alt="Stay-Cool cart summary showing a 160,000 naira merchandise subtotal, delivery to be confirmed, availability notice, and Continue on WhatsApp action."
          width="375"
          height="400"
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </dialog>
    </>
  );
}

function SelectedWork() {
  const shouldReduceMotion = useReducedMotion();
  const motionProps = shouldReduceMotion
    ? { initial: false }
    : {
        initial: reveal.initial,
        whileInView: reveal.visible,
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.6, ease: "easeOut" },
      };

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-heading"
      className="scroll-mt-24 pt-10 pb-12 sm:pt-12 sm:pb-14 lg:py-16"
    >
      <div className="section min-w-0">
        <motion.header {...motionProps} className="max-w-4xl">
          <p className="mb-5 text-sm uppercase tracking-normal text-teal-700">
            SELECTED WORK
          </p>
          <h2
            id="selected-work-heading"
            className="text-3xl font-semibold leading-tight text-slate-900 md:text-4xl lg:text-5xl"
          >
            Selected Work in Practice/Testimonials
          </h2>
          <p className="mt-5 max-w-3xl text-[1.0625rem] leading-relaxed text-slate-600 md:text-lg">
            A closer look at the storefronts, product experiences and customer
            journeys behind selected projects.
          </p>
        </motion.header>

        <div className="mt-12 min-w-0 sm:mt-14 lg:mt-16">
          <motion.article
            {...motionProps}
            aria-labelledby="voltcore-project-heading"
            className="grid min-w-0 gap-8 border-t border-slate-300/80 pt-10 lg:grid-cols-[minmax(15rem,0.7fr)_minmax(0,1.8fr)] lg:items-center lg:gap-14 lg:pt-12"
          >
            <div className="min-w-0">
              <h3
                id="voltcore-project-heading"
                className="text-3xl font-semibold leading-tight text-slate-900 md:text-4xl"
              >
                VoltCore
              </h3>
              <p className="mt-6 text-2xl font-semibold leading-snug text-slate-900">
                A multilingual storefront built around product discovery.
              </p>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-slate-600">
                Responsive browsing, catalog search and persistent cart
                interactions, with English and Arabic interface support.
              </p>
              <p className="mt-8 text-sm font-medium uppercase tracking-normal text-teal-700">
                Storefront frontend
              </p>
              <p className="mt-2 text-base text-slate-600">Pre-launch preview</p>
            </div>

            <figure className="min-w-0 overflow-hidden border border-slate-200 bg-white shadow-sm">
              <img
                src={voltCoreImage}
                alt="VoltCore electrical storefront with English, Arabic and Urdu language controls, a catalog hero, and product-discovery cards."
                width="1333"
                height="833"
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </figure>
          </motion.article>

          <motion.article
            {...motionProps}
            aria-labelledby="economical-project-heading"
            className="mt-16 grid min-w-0 gap-8 border-t border-slate-300/80 pt-10 md:mt-20 lg:mt-24 lg:grid-cols-[minmax(0,1.7fr)_minmax(15rem,0.85fr)] lg:items-center lg:gap-14 lg:pt-12"
          >
            <div className="min-w-0 lg:order-2">
              <h3
                id="economical-project-heading"
                className="text-3xl font-semibold leading-tight text-slate-900 md:text-4xl"
              >
                Economical Solutions
              </h3>
              <p className="mt-6 text-2xl font-semibold leading-snug text-slate-900">
                Connecting educational content with digital commerce.
              </p>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-slate-600">
                A focused product experience that brings the guide, purchase
                information and supporting details together.
              </p>
              <p className="mt-8 text-sm font-medium uppercase tracking-normal text-teal-700">
                Digital-product commerce
              </p>
            </div>

            <figure className="min-w-0 overflow-hidden border border-slate-200 bg-white shadow-sm lg:order-1">
              <img
                src={economicalImage}
                alt="Economical Solutions digital aromatherapy guide product page showing the cover, product details, price, quantity and Add to Bag action."
                width="1160"
                height="774"
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
            </figure>
          </motion.article>

          <motion.article
            {...motionProps}
            aria-labelledby="stay-cool-project-heading"
            className="mt-16 min-w-0 border-t border-slate-300/80 pt-10 md:mt-20 lg:mt-24 lg:pt-12"
          >
            <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
              <div className="min-w-0">
                <h3
                  id="stay-cool-project-heading"
                  className="text-3xl font-semibold leading-tight text-slate-900 md:text-4xl"
                >
                  Stay-Cool
                </h3>
                <p className="mt-6 max-w-2xl text-2xl font-semibold leading-snug text-slate-900">
                  A distinctive clothing storefront with a practical ordering
                  journey.
                </p>
              </div>
              <div className="min-w-0 lg:pt-1">
                <p className="text-[1.0625rem] leading-relaxed text-slate-600">
                  Product selection, size choices and a persistent cart lead
                  into a prepared WhatsApp order request.
                </p>
                <p className="mt-8 text-sm font-medium uppercase tracking-normal text-teal-700">
                  Brand experience / order requests
                </p>
              </div>
            </div>

            <div className="relative mt-10 min-w-0 lg:mt-12">
              <figure className="min-w-0 overflow-hidden border border-slate-200 bg-black shadow-sm">
                <img
                  src={stayCoolImage}
                  alt="Stay-Cool desktop storefront hero with a black-and-white fashion campaign and Shop the Drop action."
                  width="1333"
                  height="833"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
              </figure>

              <div className="mt-6 mx-auto w-full max-w-[23.4375rem] border border-slate-300 bg-white p-3 shadow-xl lg:absolute lg:top-[5%] lg:right-[2.5%] lg:mt-0 lg:w-[22%] lg:max-w-none lg:p-2 xl:p-3">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-teal-700 lg:mb-2 xl:mb-3">
                  Mobile cart
                </p>
                <img
                  src={stayCoolCartImage}
                  alt="Stay-Cool mobile cart with a Heavyweight Zip Hoodie and Wide Leg Sweatpants, both black in size M and quantity one."
                  width="375"
                  height="812"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full border border-slate-200"
                />
                <div className="mt-3 lg:mt-2 xl:mt-3">
                  <CartSummaryDialog />
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

export default SelectedWork;
