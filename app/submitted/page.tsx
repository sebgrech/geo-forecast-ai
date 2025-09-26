"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function SubmittedPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Subtle animated gradient orbs */}
      <motion.div
        className="absolute top-[-10%] left-[-10%] h-64 w-64 rounded-full bg-purple-200 opacity-30 blur-3xl"
        animate={{ x: [0, 30, -30, 0], y: [0, -20, 20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-10%] right-[-10%] h-72 w-72 rounded-full bg-blue-200 opacity-30 blur-3xl"
        animate={{ x: [0, -40, 40, 0], y: [0, 20, -20, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md rounded-2xl bg-white p-10 text-center shadow-2xl"
      >
        {/* Checkmark animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1, rotate: 360 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100"
        >
          <span className="text-3xl">✅</span>
        </motion.div>

        <h1 className="text-2xl font-semibold text-gray-900">Thanks for signing up!</h1>
        <p className="mt-2 text-gray-600">
          We’ve received your request. We’ll be in touch shortly.
        </p>

        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-md transition hover:from-purple-700 hover:to-blue-700"
        >
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
