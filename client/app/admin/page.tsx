"use client";

import { useState, ChangeEvent } from "react";
import toast from "react-hot-toast";
import { feedApi, ApiError } from "../../services/api";

interface FormState {
  title: string;
  description: string;
}

interface FormErrors {
  title?: string;
  description?: string;
}

const MAX_TITLE = 200;
const MAX_DESC = 2000;

export default function AdminPage() {
  const [form, setForm] = useState<FormState>({ title: "", description: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastPosted, setLastPosted] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    else if (form.title.trim().length < 3) newErrors.title = "Title must be at least 3 characters";
    if (!form.description.trim()) newErrors.description = "Description is required";
    else if (form.description.trim().length < 10) newErrors.description = "Description must be at least 10 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setIsSubmitting(true);

    try {
      const result = await feedApi.createFeed({
        title: form.title.trim(),
        description: form.description.trim(),
      });

      if (result.success) {
        toast.success("Feed posted successfully! 🚀");
        setLastPosted(form.title.trim());
        setForm({ title: "", description: "" });
        setErrors({});
      }
    } catch (err) {
      if (err instanceof ApiError) {
        toast.error(err.message);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const titlePct = (form.title.length / MAX_TITLE) * 100;
  const descPct = (form.description.length / MAX_DESC) * 100;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-signal/10 border border-signal/20 px-3 py-1 mb-4">
          <div className="h-2 w-2 rounded-full bg-signal" />
          <span className="text-xs font-mono text-signal uppercase tracking-wider">Admin Panel</span>
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-ink-50 leading-tight mb-2">
          Post an Update
        </h1>
        <p className="font-body text-ink-400 text-sm">
          All connected users will receive this update in real-time via Socket.IO.
        </p>
      </div>

      {/* Success Banner */}
      {lastPosted && (
        <div className="flex items-start gap-3 rounded-2xl border border-pulse/20 bg-pulse/5 p-4 animate-slide-in">
          <div className="h-6 w-6 rounded-full bg-pulse/15 border border-pulse/30 flex items-center justify-center shrink-0 mt-0.5">
            <svg className="h-3.5 w-3.5 text-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-pulse">Update broadcast successfully</p>
            <p className="text-xs text-ink-400 mt-0.5 font-mono truncate">"{lastPosted}"</p>
          </div>
        </div>
      )}

      {/* Form */}
      <div className="rounded-2xl border border-ink-700 bg-ink-800 p-6 sm:p-8 space-y-6">
        {/* Title Field */}
        <div className="space-y-2">
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="title" className="text-sm font-medium font-body text-ink-200">
              Title <span className="text-signal">*</span>
            </label>
            <span
              className={`text-xs font-mono tabular-nums ${
                form.title.length > MAX_TITLE * 0.9 ? "text-signal" : "text-ink-500"
              }`}
            >
              {form.title.length}/{MAX_TITLE}
            </span>
          </div>
          <input
            id="title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            maxLength={MAX_TITLE}
            placeholder="e.g., Weekly Training Focus: Power & Speed"
            className={`w-full rounded-xl border bg-ink-900 px-4 py-3 text-sm font-body text-ink-50 placeholder-ink-500 transition-all duration-200 outline-none
              ${
                errors.title
                  ? "border-signal/50 focus:border-signal focus:ring-1 focus:ring-signal/20"
                  : "border-ink-600 focus:border-pulse/50 focus:ring-1 focus:ring-pulse/20"
              }`}
          />
          {/* Progress bar */}
          <div className="h-0.5 rounded-full bg-ink-700 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                titlePct > 90 ? "bg-signal" : titlePct > 70 ? "bg-gold" : "bg-pulse"
              }`}
              style={{ width: `${titlePct}%` }}
            />
          </div>
          {errors.title && (
            <p className="text-xs text-signal font-mono flex items-center gap-1">
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.title}
            </p>
          )}
        </div>

        {/* Description Field */}
        <div className="space-y-2">
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="description" className="text-sm font-medium font-body text-ink-200">
              Description <span className="text-signal">*</span>
            </label>
            <span
              className={`text-xs font-mono tabular-nums ${
                form.description.length > MAX_DESC * 0.9 ? "text-signal" : "text-ink-500"
              }`}
            >
              {form.description.length}/{MAX_DESC}
            </span>
          </div>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            maxLength={MAX_DESC}
            rows={6}
            placeholder="Share your coaching insights, session plans, or team updates..."
            className={`w-full rounded-xl border bg-ink-900 px-4 py-3 text-sm font-body text-ink-50 placeholder-ink-500 transition-all duration-200 outline-none resize-none leading-relaxed
              ${
                errors.description
                  ? "border-signal/50 focus:border-signal focus:ring-1 focus:ring-signal/20"
                  : "border-ink-600 focus:border-pulse/50 focus:ring-1 focus:ring-pulse/20"
              }`}
          />
          {/* Progress bar */}
          <div className="h-0.5 rounded-full bg-ink-700 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                descPct > 90 ? "bg-signal" : descPct > 70 ? "bg-gold" : "bg-pulse"
              }`}
              style={{ width: `${descPct}%` }}
            />
          </div>
          {errors.description && (
            <p className="text-xs text-signal font-mono flex items-center gap-1">
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.description}
            </p>
          )}
        </div>

        {/* Info */}
        <div className="flex items-start gap-3 rounded-xl bg-ink-700/40 border border-ink-600/60 px-4 py-3">
          <svg className="h-4 w-4 text-ink-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs font-body text-ink-400 leading-relaxed">
            This update will be instantly broadcast to all users connected to the live feed via Socket.IO. It will also be cached in Redis and persisted to MongoDB.
          </p>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className={`w-full flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold font-body transition-all duration-200
            ${
              isSubmitting
                ? "bg-ink-700 text-ink-400 cursor-not-allowed"
                : "bg-gradient-to-r from-pulse to-pulse-dark text-ink-900 hover:shadow-[0_0_24px_rgba(0,217,166,0.35)] hover:scale-[1.01] active:scale-[0.99]"
            }`}
        >
          {isSubmitting ? (
            <>
              <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Broadcasting...
            </>
          ) : (
            <>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Broadcast Update
            </>
          )}
        </button>
      </div>

      {/* Tips */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { icon: "⚡", label: "Real-time", desc: "Updates sent instantly via WebSocket" },
          { icon: "📦", label: "Cached", desc: "Redis TTL caching for fast reads" },
          { icon: "🗄️", label: "Persisted", desc: "Stored permanently in MongoDB" },
        ].map(({ icon, label, desc }) => (
          <div key={label} className="rounded-xl border border-ink-700/80 bg-ink-800/60 p-4 text-center hover:border-ink-600 transition-colors duration-200">
            <div className="text-2xl mb-2">{icon}</div>
            <p className="text-xs font-semibold font-mono text-ink-200 mb-1">{label}</p>
            <p className="text-xs font-body text-ink-500 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
