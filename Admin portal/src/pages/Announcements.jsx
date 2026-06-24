import React, { useState, useEffect } from "react";
import {
  Megaphone,
  Send,
  CheckCircle,
  Trash2,
  Loader2,
  AlertTriangle,
} from "lucide-react";
import { supabase } from "../lib/supabase";

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState("info");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [success, setSuccess] = useState(false);

  // NEW: State to control the custom delete modal
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  async function fetchAnnouncements() {
    try {
      const { data, error } = await supabase
        .from("announcements")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setAnnouncements(data || []);
    } catch (error) {
      console.error("Error fetching announcements:", error);
    } finally {
      setIsLoading(false);
    }
  }

  const handleBroadcast = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await supabase
        .from("announcements")
        .update({ is_active: false })
        .neq("id", 0);

      const { error } = await supabase
        .from("announcements")
        .insert([{ title, message, priority, is_active: true }]);

      if (error) throw error;

      setSuccess(true);
      setTitle("");
      setMessage("");

      fetchAnnouncements();

      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error("Error posting announcement:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // NEW: The actual delete function called by the custom modal
  const confirmDelete = async () => {
    if (!deletingId) return;

    try {
      const { error } = await supabase
        .from("announcements")
        .delete()
        .eq("id", deletingId);

      if (error) throw error;

      fetchAnnouncements();
    } catch (error) {
      console.error("Error deleting announcement:", error);
    } finally {
      setDeletingId(null); // Close the modal after deleting
    }
  };

  return (
    <div className="max-w-4xl space-y-8 pb-10">
      <div>
        <div className="mb-6">
          <h3 className="font-bold text-xl text-slate-800 flex items-center">
            <Megaphone className="w-6 h-6 mr-2 text-[#EC8020]" />
            Broadcast Center
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Push live announcements to all employee dashboards.
          </p>
        </div>

        <div className="bg-white border border-slate-200 border-t-4 border-t-[#EC8020] rounded-2xl p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
          {success ? (
            <div className="text-center py-10">
              <CheckCircle className="w-16 h-16 text-[#EC8020] mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-slate-800">
                Broadcast Live!
              </h3>
              <p className="text-slate-500">
                All clients will now see this on their dashboard.
              </p>
            </div>
          ) : (
            <form onSubmit={handleBroadcast} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Announcement Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., 4th Floor Maintenance"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#EC8020] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Message
                </label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your announcement details here..."
                  rows="3"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#EC8020] focus:outline-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Priority Level
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#EC8020] focus:outline-none"
                >
                  <option value="info">General Info (Blue)</option>
                  <option value="warning">
                    High Priority / Warning (Orange)
                  </option>
                </select>
              </div>

              <button
                type="submit"
                disabled={!title || !message || isSubmitting}
                className="w-full py-3 bg-[#EC8020] text-white font-bold rounded-lg hover:bg-[#CC6B1A] transition flex items-center justify-center disabled:opacity-50"
              >
                {isSubmitting ? (
                  "Broadcasting..."
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" /> Post Announcement
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      <div>
        <h3 className="font-bold text-lg text-slate-800 mb-4 border-b pb-2">
          Announcement History
        </h3>

        {isLoading ? (
          <div className="flex justify-center py-10 text-[#EC8020]">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
        ) : announcements.length === 0 ? (
          <div className="text-center p-8 bg-slate-50 border border-dashed border-slate-300 rounded-xl">
            <p className="text-slate-500 text-sm">
              No announcements have been posted yet.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {announcements.map((item) => (
              <div
                key={item.id}
                className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between group transition-all duration-200 hover:border-slate-300"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-1">
                    <h4 className="font-bold text-slate-800">{item.title}</h4>
                    {item.is_active && (
                      <span className="bg-[#FDF3E8] text-[#EC8020] text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                        Currently Live
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{item.message}</p>
                  <div className="flex items-center text-xs text-slate-400 font-medium space-x-4">
                    <span>
                      {new Date(item.created_at).toLocaleDateString()}
                    </span>
                    <span className="capitalize">Type: {item.priority}</span>
                  </div>
                </div>

                {/* Trigger the custom modal instead of a browser alert */}
                <button
                  onClick={() => setDeletingId(item.id)}
                  className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete Announcement"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* NEW: Custom Delete Confirmation Modal */}
      {deletingId && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="flex items-center space-x-3 mb-4 text-red-600">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-800">
                Delete Announcement?
              </h3>
            </div>
            <p className="text-slate-600 text-sm mb-6">
              This action cannot be undone. The announcement will be permanently
              removed from the system and all employee dashboards.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setDeletingId(null)}
                className="flex-1 py-2.5 bg-slate-100 text-slate-700 font-bold rounded-lg hover:bg-slate-200 transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 py-2.5 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 shadow-sm transition"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
