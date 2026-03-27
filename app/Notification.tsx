"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Globe } from "lucide-react";

export default function TranslationBlocker() {
  const [showMessage, setShowMessage] = useState(false);
  const hasShownMessage = useRef(false);
  const messageTimeout = useRef<NodeJS.Timeout | null>(null);

  const showNotification = () => {
    if (!hasShownMessage.current) {
      setShowMessage(true);
      hasShownMessage.current = true;

      if (messageTimeout.current) {
        clearTimeout(messageTimeout.current);
      }

      messageTimeout.current = setTimeout(() => {
        setShowMessage(false);

        setTimeout(() => {
          hasShownMessage.current = false;
        }, 10000);
      }, 6000);
    }
  };

  const handleClose = () => {
    setShowMessage(false);
    if (messageTimeout.current) {
      clearTimeout(messageTimeout.current);
    }

    setTimeout(() => {
      hasShownMessage.current = false;
    }, 10000);
  };

  useEffect(() => {
    let isObserving = true;

    const observer = new MutationObserver((mutations) => {
      if (!isObserving) return;

      mutations.forEach((mutation) => {
        const target = mutation.target as HTMLElement;

        if (
          target.classList?.contains("translated-ltr") ||
          target.classList?.contains("translated-rtl")
        ) {
          showNotification();

          document.documentElement.classList.remove(
            "translated-ltr",
            "translated-rtl"
          );
          document.body.classList.remove("translated-ltr", "translated-rtl");
        }
      });
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
      subtree: false,
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
      subtree: false,
    });

    const checkForTranslateBar = setInterval(() => {
      const googleTranslateBar = document.querySelector(
        ".goog-te-banner-frame, #goog-gt-tt, .skiptranslate"
      );

      if (googleTranslateBar) {
        showNotification();

        googleTranslateBar.remove();
      }
    }, 1000);

    const detectBrowserTranslate = () => {
      const html = document.documentElement;
      const originalLang = html.getAttribute("lang");

      const langObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.attributeName === "lang") {
            const newLang = html.getAttribute("lang");
            if (newLang && newLang !== originalLang && newLang !== "en") {
              showNotification();
              html.setAttribute("lang", "en");
            }
          }
        });
      });

      langObserver.observe(html, {
        attributes: true,
        attributeFilter: ["lang"],
      });

      return () => langObserver.disconnect();
    };

    const cleanupLangObserver = detectBrowserTranslate();

    return () => {
      isObserving = false;
      observer.disconnect();
      clearInterval(checkForTranslateBar);
      cleanupLangObserver();
      if (messageTimeout.current) {
        clearTimeout(messageTimeout.current);
      }
    };
  }, []);

  return (
    <AnimatePresence>
      {showMessage && (
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] max-w-md w-full mx-4"
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-5 backdrop-blur-xl">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center">
                  <Globe className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Translation Not Available
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  This webpage cannot be translated to ensure accuracy and
                  maintain the intended user experience. The content is
                  optimized for English.
                </p>
              </div>

              <button
                title="Close"
                onClick={handleClose}
                className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <motion.div
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: 6, ease: "linear" }}
              className="h-1 bg-teal-500 rounded-full mt-4"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
