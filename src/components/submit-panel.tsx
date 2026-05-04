"use client";

import { useState } from "react";
import { X, Link2, Tag, FileText } from "lucide-react";

interface SubmitPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SubmitPanel({ isOpen, onClose }: SubmitPanelProps) {
  const [repoUrl, setRepoUrl] = useState("");
  const [serverName, setServerName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 bottom-0 z-[70] w-full max-w-md glass-surface border-l border-white/[0.08] overflow-y-auto animate-fade-in-up">
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-white">Submit MCP Server</h2>
            <button
              onClick={onClose}
              className="p-2 text-white/50 hover:text-white hover:bg-white/[0.05] rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            {/* Repo URL */}
            <div>
              <label className="block text-sm text-white/70 mb-2 flex items-center gap-2">
                <Link2 className="w-3.5 h-3.5" />
                Repository URL
              </label>
              <input
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/username/mcp-server"
                className="w-full px-4 py-3 bg-[#0D1117] border border-white/[0.08] rounded-lg text-sm text-white placeholder:text-white/30 focus:outline-none focus:glow-teal transition-all"
              />
            </div>

            {/* Server Name */}
            <div>
              <label className="block text-sm text-white/70 mb-2 flex items-center gap-2">
                <FileText className="w-3.5 h-3.5" />
                Server Name
              </label>
              <input
                type="text"
                value={serverName}
                onChange={(e) => setServerName(e.target.value)}
                placeholder="My MCP Server"
                className="w-full px-4 py-3 bg-[#0D1117] border border-white/[0.08] rounded-lg text-sm text-white placeholder:text-white/30 focus:outline-none focus:glow-teal transition-all"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm text-white/70 mb-2">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief description of what your MCP server does..."
                rows={3}
                className="w-full px-4 py-3 bg-[#0D1117] border border-white/[0.08] rounded-lg text-sm text-white placeholder:text-white/30 focus:outline-none focus:glow-teal transition-all resize-none"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm text-white/70 mb-2 flex items-center gap-2">
                <Tag className="w-3.5 h-3.5" />
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 bg-[#0D1117] border border-white/[0.08] rounded-lg text-sm text-white focus:outline-none focus:glow-teal transition-all"
              >
                <option value="" className="bg-[#161B22]">Select category...</option>
                <option value="databases" className="bg-[#161B22]">Databases</option>
                <option value="devops" className="bg-[#161B22]">DevOps</option>
                <option value="finance" className="bg-[#161B22]">Finance</option>
                <option value="browser" className="bg-[#161B22]">Browser Automation</option>
                <option value="ai-ml" className="bg-[#161B22]">AI & ML</option>
                <option value="communication" className="bg-[#161B22]">Communication</option>
                <option value="cloud" className="bg-[#161B22]">Cloud Services</option>
                <option value="security" className="bg-[#161B22]">Security</option>
                <option value="analytics" className="bg-[#161B22]">Analytics</option>
                <option value="storage" className="bg-[#161B22]">Storage</option>
                <option value="search" className="bg-[#161B22]">Search</option>
                <option value="monitoring" className="bg-[#161B22]">Monitoring</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-[#00E5C3] text-[#0D1117] font-semibold rounded-lg hover:bg-[#00E5C3]/90 transition-all hover:shadow-[0_0_20px_rgba(0,229,195,0.3)]"
            >
              Submit for Review
            </button>

            <p className="text-xs text-white/40 text-center">
              Submissions are reviewed within 24-48 hours.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
