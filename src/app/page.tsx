"use client";

import { useState } from "react";
import { generateText } from "ai";
import { createDeepSeek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return createDeepSeek({
    apiKey: "sk-48987c1a1dc246ecb1b52a01647e8b16",
  });
}

export default function ParentingStrategyPage() {
  const [form, setForm] = useState({
    childAges: "",
    childTemperaments: "",
    parentingChallenges: "",
    familyValues: "",
    parentingStyle: "",
    coParenting: "",
    availableTime: "",
    resourcesSupport: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");

    try {
      const { text } = await generateText({
        model: getDeepSeekClient()("deepseek-chat"),
        system: `You are an expert parenting coach and family therapist grounded in developmental psychology. You specialize in helping parents build intentional, evidence-based parenting strategies that align with their family's unique values, dynamics, and circumstances. You draw from attachment theory, authoritative parenting research, emotion coaching (Gottman), positive discipline, and family systems theory. Be warm, practical, and non-judgmental. Format output with clear markdown headers and structured sections.`,
        prompt: `Generate a comprehensive parenting strategy and family dynamics guide based on the following information:

**Child(ren) Ages & Temperaments:** ${form.childAges || "Not specified"}
**Child Temperaments:** ${form.childTemperaments || "Not specified"}
**Parenting Challenges (behavioral / sleep / school / sibling / screen time):** ${form.parentingChallenges || "Not specified"}
**Family Values (topics you want to emphasize):** ${form.familyValues || "Not specified"}
**Parenting Style Self-Assessment:** ${form.parentingStyle || "Not specified"}
**Co-Parenting Situation:** ${form.coParenting || "Not specified"}
**Available Time for Intentional Parenting:** ${form.availableTime || "Not specified"}
**Resources and Support Available:** ${form.resourcesSupport || "Not specified"}

Please generate a complete parenting strategy package including:

# Parenting Strategy & Family Dynamics Guide

## 1. Articulated Family Values (Top 5)
Clear, specific statements of what your family stands for and why these values matter.

## 2. Parenting Philosophy Statement
A personalized statement of your parenting philosophy drawing from your values, style, and children's needs.

## 3. Communication Guide by Age / Developmental Stage
How to communicate effectively with each child given their age and temperament.

## 4. Current Challenge Resolution Plan
A specific, actionable plan for the top 1-2 parenting challenges described.

## 5. Family Meeting Structure
How to run effective family meetings — agenda format, ground rules, and frequency.

## 6. Screen Time Policy Framework
A practical screen time policy tailored to your children's ages and your family values.

## 7. One-on-One Connection Plan Per Child
Age-appropriate one-on-one activities and how to make each child feel seen and valued.

## 8. Chore & Responsibility System
How to assign and sustain household responsibilities in a developmentally appropriate way.

## 9. School Engagement Strategy
How to support your child's education and engage with teachers/school effectively.

## 10. Quarterly Family Check-In Format
A structured format for a quarterly family conversation to assess what's working and what's not.
`,
      });
      setOutput(text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen text-white"
      style={{ background: "linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%)" }}
    >
      <header className="border-b border-purple-500/20 px-6 py-5">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-2xl font-bold text-purple-300">
            👨‍👩‍👧‍👦 Parenting Strategy & Family Dynamics Guide Generator
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Generate a personalized, evidence-based parenting philosophy and strategy
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-6 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Child(ren) Ages *
              </label>
              <input
                type="text"
                name="childAges"
                value={form.childAges}
                onChange={handleChange}
                required
                placeholder="e.g., 3 and 7, 12 and 15"
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Child Temperaments
              </label>
              <input
                type="text"
                name="childTemperaments"
                value={form.childTemperaments}
                onChange={handleChange}
                placeholder="e.g., spirited, anxious, easy-going, shy"
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Top Parenting Challenges *
              </label>
              <textarea
                name="parentingChallenges"
                value={form.parentingChallenges}
                onChange={handleChange}
                required
                rows={3}
                placeholder="Describe your biggest challenges: behavioral issues, sleep, school, sibling conflict, screen time, mealtime, etc."
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Family Values (or topics you want to emphasize)
              </label>
              <textarea
                name="familyValues"
                value={form.familyValues}
                onChange={handleChange}
                rows={2}
                placeholder="What do you want your children to learn? e.g., kindness, resilience, curiosity, independence..."
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Parenting Style Self-Assessment
              </label>
              <select
                name="parentingStyle"
                value={form.parentingStyle}
                onChange={handleChange}
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select style (if known)</option>
                <option value="authoritative">Authoritative (warm + firm boundaries)</option>
                <option value="attachment">Attachment / Gentle Parenting</option>
                <option value="conscious">Conscious / Mindful Parenting</option>
                <option value="positive">Positive Discipline</option>
                <option value="unaware">Not sure / still figuring it out</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Co-Parenting Situation
              </label>
              <select
                name="coParenting"
                value={form.coParenting}
                onChange={handleChange}
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              >
                <option value="">Select situation</option>
                <option value="two-parent">Two-parent household</option>
                <option value="single-parent">Single parent</option>
                <option value="co-parenting">Co-parenting with ex</option>
                <option value="extended-family">Extended family involved</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Available Time for Intentional Parenting
              </label>
              <input
                type="text"
                name="availableTime"
                value={form.availableTime}
                onChange={handleChange}
                placeholder="e.g., Weekday evenings, weekends only, flexible"
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-300 mb-1.5">
                Resources & Support Available
              </label>
              <input
                type="text"
                name="resourcesSupport"
                value={form.resourcesSupport}
                onChange={handleChange}
                placeholder="e.g., No outside help, grandparents nearby, therapy access"
                className="w-full bg-gray-900/60 border border-purple-500/30 rounded-lg px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-6 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors text-sm"
          >
            {loading ? "Generating Parenting Strategy..." : "Generate Parenting Strategy"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}

        {output && (
          <div className="bg-gray-900/50 border border-purple-500/30 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-purple-300 mb-4">Your Parenting Strategy</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
