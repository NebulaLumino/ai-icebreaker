"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function IcebreakerPage() {
  const [form, setForm] = useState({
    groupSize: "",
    groupType: "",
    setting: "",
    timeAvailable: "",
    groupFamiliarity: "",
    energyLevel: "",
  });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: `**Group Size:** ${form.groupSize || "Not specified"}
**Group Type:** ${form.groupType || "Not specified"}
**Setting:** ${form.setting || "Not specified"}
**Time Available:** ${form.timeAvailable || "Not specified"}
**Group Familiarity:** ${form.groupFamiliarity || "Not specified"}
**Energy Level:** ${form.energyLevel || "Not specified"}`,
          options: {},
        }),
      });
      if (!res.ok) throw new Error("Generation failed");
      const data = await res.json();
      setOutput(data.output || "");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-white" style={{ background: "linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)" }}>
      <header className="border-b px-6 py-5" style={{ borderColor: "hsl(15, 70%, 55%, 0.3)", backgroundColor: "rgba(0,0,0,0.3)" }}>
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold" style={{ color: "hsl(15, 70%, 55%)" }}>❄️ Icebreaker Generator</h1>
          <p className="text-gray-400 text-sm mt-1">Fun, engaging activities to break the ice and build connection in groups</p>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <form onSubmit={handleSubmit} className="space-y-5 p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(15, 70%, 55%)" }}>Group Size *</label>
                <select name="groupSize" value={form.groupSize} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500/60">
                  <option value="">Select</option>
                  <option value="2-4">2-4 people</option>
                  <option value="5-8">5-8 people</option>
                  <option value="9-15">9-15 people</option>
                  <option value="16-30">16-30 people</option>
                  <option value="30+">30+ people</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(15, 70%, 55%)" }}>Group Type *</label>
                <select name="groupType" value={form.groupType} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500/60">
                  <option value="">Select</option>
                  <option value="corporate">Corporate / Professional</option>
                  <option value="students">Students</option>
                  <option value="friends">Friends / Social</option>
                  <option value="family">Family</option>
                  <option value="community">Community Group</option>
                  <option value="team-building">Team Building</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(15, 70%, 55%)" }}>Setting *</label>
                <select name="setting" value={form.setting} onChange={handleChange} required className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500/60">
                  <option value="">Select</option>
                  <option value="classroom">Classroom / Training</option>
                  <option value="conference">Conference / Workshop</option>
                  <option value="office">Office / Boardroom</option>
                  <option value="home">Home / Living Room</option>
                  <option value="outdoor">Outdoor</option>
                  <option value="virtual">Virtual / Online</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(15, 70%, 55%)" }}>Time Available</label>
                <select name="timeAvailable" value={form.timeAvailable} onChange={handleChange} className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500/60">
                  <option value="">Select</option>
                  <option value="2-5-min">2-5 minutes (quick)</option>
                  <option value="10-15-min">10-15 minutes</option>
                  <option value="20-30-min">20-30 minutes</option>
                  <option value="30+">30+ minutes</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(15, 70%, 55%)" }}>Group Familiarity</label>
                <select name="groupFamiliarity" value={form.groupFamiliarity} onChange={handleChange} className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500/60">
                  <option value="">Select</option>
                  <option value="all-new">All brand new to each other</option>
                  <option value="mostly-new">Mostly new with a few familiar faces</option>
                  <option value="some-familiar">Some familiar, some new</option>
                  <option value="mostly-familiar">Mostly familiar group</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "hsl(15, 70%, 55%)" }}>Desired Energy Level</label>
                <select name="energyLevel" value={form.energyLevel} onChange={handleChange} className="w-full bg-gray-900/70 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500/60">
                  <option value="">Select</option>
                  <option value="low">Low-key / Chill</option>
                  <option value="medium">Moderate / Balanced</option>
                  <option value="high">High energy / Fun and games</option>
                </select>
              </div>
              <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all disabled:opacity-50 text-sm" style={{ backgroundColor: loading ? "hsl(15, 70%, 45%)" : "hsl(15, 70%, 55%)" }}>
                {loading ? "Generating Activities..." : "Generate Icebreaker Activities"}
              </button>
            </form>
          </div>
          <div>
            {error && <div className="mb-6 p-4 bg-red-900/20 border border-red-500/40 rounded-xl text-red-300 text-sm">{error}</div>}
            {output ? (
              <div className="p-6 rounded-2xl border" style={{ backgroundColor: "rgba(15,15,15,0.8)", borderColor: "rgba(255,255,255,0.08)" }}>
                <h2 className="text-lg font-semibold mb-4" style={{ color: "hsl(15, 70%, 55%)" }}>Your Icebreaker Activities</h2>
                <div className="prose prose-invert prose-sm max-w-none text-gray-200"><ReactMarkdown>{output}</ReactMarkdown></div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center rounded-2xl border border-dashed border-white/10 p-12" style={{ backgroundColor: "rgba(15,15,15,0.4)" }}>
                <div className="text-center text-gray-500"><div className="text-4xl mb-4">❄️</div><p className="text-sm">Your activities will appear here</p></div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
