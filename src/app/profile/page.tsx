"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { VideoCard } from "@/components/VideoCard";
import { mockVideos } from "@/data/videos";

export default function ProfilePage() {
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const channelVideos = mockVideos.slice(0, 8);

  const toggleSidebar = () => {
    setSidebarExpanded(!sidebarExpanded);
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <Header onMenuClick={toggleSidebar} />
      <Sidebar isExpanded={sidebarExpanded} />

      <main
        className={`pt-14 transition-all duration-200 ${
          sidebarExpanded ? "ml-[240px]" : "ml-[72px]"
        }`}
      >
        <div className="bg-[#0f0f0f] pb-10">
          <div className="relative h-[240px] overflow-hidden bg-[#141414]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_48%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(0,0,0,0.9))]" />
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-30" />
          </div>

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="-mt-16 flex flex-col gap-6 rounded-b-3xl border border-[#272727] bg-[#0f0f0f]/95 px-4 py-6 shadow-xl shadow-black/30 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
              <div className="flex items-end gap-5">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border border-[#272727] bg-[#181818]">
                  <img
                    src="https://yt3.ggpht.com/ytc/AMLnZu9TgEkdiPXz6CWoybZ_KeuZkCw5gdLixnNExTy-5A=s900-c-k-c0x00ffffff-no-rj"
                    alt="YouTube channel avatar"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2">
                      <h1 className="text-3xl font-semibold tracking-tight text-white">
                        YouTube Studio
                      </h1>
                      <span className="rounded-full border border-[#343434] bg-[#141414] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#aaa]">
                        Verified
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-[#aaa]">
                    5.1M subscribers • Joined Jan 2010
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-black shadow-sm transition hover:bg-[#f2f2f2]">
                  Subscribe
                </button>
                <Link
                  href="/"
                  className="rounded-full border border-[#272727] bg-[#141414] px-5 py-3 text-sm font-semibold text-[#f1f1f1] transition hover:bg-[#1f1f1f]"
                >
                  View channel
                </Link>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-[#272727] pb-3 text-sm text-[#aaa]">
              {[
                "HOME",
                "VIDEOS",
                "PLAYLISTS",
                "COMMUNITY",
                "CHANNELS",
                "ABOUT",
              ].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className="rounded-full border border-[#272727] bg-[#141414] px-4 py-2 text-white transition hover:bg-[#272727]"
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
              <section className="space-y-6">
                <div className="rounded-3xl border border-[#272727] bg-[#141414] p-6">
                  <h2 className="text-xl font-semibold text-white">About</h2>
                  <p className="mt-3 text-sm leading-6 text-[#ccc]">
                    Official YouTube channel for studio updates, tips, and creator tools.
                    Explore editing tutorials, community news, and the latest product highlights.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {channelVideos.map((video) => (
                    <VideoCard key={video.id} video={video} />
                  ))}
                </div>
              </section>

              <aside className="space-y-5">
                <div className="rounded-3xl border border-[#272727] bg-[#141414] p-6">
                  <h2 className="text-lg font-semibold text-white">Featured content</h2>
                  <div className="mt-4 space-y-4 text-sm text-[#ccc]">
                    <div className="rounded-2xl bg-[#0f0f0f] p-4">
                      <p className="font-medium text-white">Channel analytics</p>
                      <p className="mt-2 text-[#aaa]">Top performing uploads, real-time engagement, and recommendation insights.</p>
                    </div>
                    <div className="rounded-2xl bg-[#0f0f0f] p-4">
                      <p className="font-medium text-white">Community posts</p>
                      <p className="mt-2 text-[#aaa]">Engage with subscribers through polls, updates, and behind-the-scenes content.</p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
