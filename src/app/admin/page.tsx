"use client";

import { useState, useEffect } from "react";
import { FaSave, FaUpload, FaMusic, FaImage } from "react-icons/fa";

export default function AdminPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/content")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setMessage("Content saved successfully!");
      } else {
        setMessage("Failed to save content.");
      }
    } catch (e) {
      setMessage("Error saving content.");
    }
    setSaving(false);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: string, fileName: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);
    formData.append("fileName", fileName);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        alert(`${fileName} uploaded successfully!`);
      } else {
        alert("Upload failed.");
      }
    } catch (error) {
      alert("Error uploading file.");
    }
  };

  if (loading) return <div className="p-10 text-center text-white">Loading Admin...</div>;

  return (
    <div className="min-h-screen bg-neutral-900 text-white p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8 border-b border-neutral-700 pb-4">
          <h1 className="text-3xl font-serif text-pink-400">Content Admin</h1>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-pink-600 hover:bg-pink-500 text-white px-6 py-2 rounded shadow transition disabled:opacity-50"
          >
            <FaSave /> {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        {message && (
          <div className="mb-6 p-4 bg-green-900 text-green-200 border border-green-700 rounded">
            {message}
          </div>
        )}

        <div className="space-y-10">
          {/* Metadata Section */}
          <section className="bg-neutral-800 p-6 rounded-lg border border-neutral-700">
            <h2 className="text-xl text-pink-300 font-bold mb-4 border-b border-neutral-700 pb-2">Global Settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-neutral-400 mb-1">Website Title</label>
                <input
                  type="text"
                  value={data.title}
                  onChange={(e) => setData({ ...data, title: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded p-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-1">Relationship Start Date (ISO)</label>
                <input
                  type="text"
                  value={data.relationshipStartDate}
                  onChange={(e) => setData({ ...data, relationshipStartDate: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded p-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-1">Made For (Name)</label>
                <input
                  type="text"
                  value={data.names.madeFor}
                  onChange={(e) => setData({ ...data, names: { ...data.names, madeFor: e.target.value } })}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded p-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-1">Made By (Name)</label>
                <input
                  type="text"
                  value={data.names.madeBy}
                  onChange={(e) => setData({ ...data, names: { ...data.names, madeBy: e.target.value } })}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded p-2 text-white"
                />
              </div>
            </div>
          </section>

          {/* Texts Section */}
          <section className="bg-neutral-800 p-6 rounded-lg border border-neutral-700">
            <h2 className="text-xl text-pink-300 font-bold mb-4 border-b border-neutral-700 pb-2">Hero & Letter</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-neutral-400 mb-1">Opening Text</label>
                <textarea
                  value={data.opening.text}
                  onChange={(e) => setData({ ...data, opening: { text: e.target.value } })}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded p-2 text-white h-20"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-1">Hero Subtitle</label>
                <input
                  type="text"
                  value={data.hero.subtitle}
                  onChange={(e) => setData({ ...data, hero: { ...data.hero, subtitle: e.target.value } })}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded p-2 text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-1">Love Letter (Markdown supported)</label>
                <textarea
                  value={data.letter}
                  onChange={(e) => setData({ ...data, letter: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded p-2 text-white h-48"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-1">Reasons (JSON format)</label>
                <textarea
                  value={JSON.stringify(data.reasons, null, 2)}
                  onChange={(e) => {
                    try {
                      setData({ ...data, reasons: JSON.parse(e.target.value) });
                    } catch (err) {}
                  }}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded p-2 text-white h-48 font-mono text-sm"
                />
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-1">Little Things (JSON format)</label>
                <textarea
                  value={JSON.stringify(data.littleThings, null, 2)}
                  onChange={(e) => {
                    try {
                      setData({ ...data, littleThings: JSON.parse(e.target.value) });
                    } catch (err) {}
                  }}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded p-2 text-white h-48 font-mono text-sm"
                />
              </div>
            </div>
          </section>

          {/* Assets Upload Section */}
          <section className="bg-neutral-800 p-6 rounded-lg border border-neutral-700">
            <h2 className="text-xl text-pink-300 font-bold mb-4 border-b border-neutral-700 pb-2">Assets Replacement</h2>
            
            <div className="mb-4">
              <label className="block text-sm text-neutral-400 mb-1">Background Music (background.mp3)</label>
              <div className="flex items-center gap-4">
                <input
                  type="file"
                  accept="audio/mpeg"
                  onChange={(e) => handleFileUpload(e, "music", "background.mp3")}
                  className="text-sm text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-pink-900 file:text-pink-100 hover:file:bg-pink-800"
                />
              </div>
            </div>

            <p className="text-sm text-neutral-400 italic">
              Images can be updated manually by replacing files in the `public/images` directory, or by uploading via similar inputs here.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
