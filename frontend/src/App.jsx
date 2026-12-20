// import axios from 'axios';
// import React from 'react'
// import { useState,useEffect } from 'react';


// const App = () => {
//   const [urls, setUrls] = useState([]);
//   const [inputvalue, setInputvalue] = useState("");
//   const [currenturl, setCurrenturl] = useState(null);

//   async function fetchurls() {
//     const response = await axios.get("http://localhost:5173/api/url");
//     const responsedata = response.data  
//     setUrls(responsedata.data.urls);
//     console.log(responsedata.data);
    
//   }
//   async function createshorturls() {
//     const response = await axios.post("http://localhost:5173/api/url",{
//       url : inputvalue
//     })
//     setCurrenturl({
//       originalurl : response.data.data.originalurl,
//       shortcode : response.data.data.shortcode
//     })
//     setInputvalue("")
//     fetchurls();
//   }
//   async function deleteurl(id) {
//     let response = await axios.delete(`http://localhost:5173/api/url/${id}`);
//     fetchurls();
//   }
//   useEffect(() => {
//     fetchurls();
// }, []);

//   return (
//     <div className='p-4 flex flex-col gap-4'>
//       <div className='w-full max-w-4xl p-2'>
//         <input type="text" placeholder='Enter long url'value={inputvalue} onChange={(e)=>{setInputvalue(e.target.value)}} />
//         <button onClick={createshorturls}>Shorten</button>
//       </div>
//       <div className='w-full max-w-4xl p-2'></div>
//       <div className='w-full max-w-4xl p-2'>
//         {
//           urls.map(url =>{
//             return (
//               <div key={url._id} className='border border-neutral-200 p-2 gap-8 flex justify-evenly'>
//                 <a href={`http://localhost:3000/${url.shortcode}`} target='_blank'>{url.shortcode}</a>
//                 <p className='truncate'>{url.originalurl}</p>
//                 <p>{url.clicks}</p>
//                 <div className='flex gap-2'>
//                   <button className='p-2 rounded bg-orange-600 text-white'>Copy</button>
//                   <button onClick={()=>deleteurl(url._id)} className='p-2 rounded bg-orange-600 text-white'>Delete</button>
//                 </div>
//               </div>
//             )
//           })
//         }
//       </div>
//     </div>
//   )
// }

// export default App





import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "/api/url";
const BASE_URL = "http://localhost:3000";

const App = () => {
  const [urls, setUrls] = useState([]);
  const [inputvalue, setInputvalue] = useState("");
  const [currenturl, setCurrenturl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [copied, setCopied] = useState("");

  async function fetchurls() {
    try {
      setFetching(true);
      const response = await axios.get(API);
      const data = response.data?.data?.urls ?? [];
      setUrls(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch URLs:", error);
    } finally {
      setFetching(false);
    }
  }

  async function createshorturls(e) {
    e.preventDefault();

    if (!inputvalue.trim()) return;

    try {
      setLoading(true);

      const response = await axios.post(API, {
        url: inputvalue.trim(),
      });

      const newUrl = {
        originalurl: response.data.data.originalurl,
        shortcode: response.data.data.shortcode,
      };

      setCurrenturl(newUrl);
      setInputvalue("");
      await fetchurls();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to create short URL");
    } finally {
      setLoading(false);
    }
  }

  async function deleteurl(id) {
    try {
      await axios.delete(`${API}/${id}`);
      await fetchurls();

      if (currenturl?._id === id) {
        setCurrenturl(null);
      }
    } catch (error) {
      alert("Unable to delete URL");
    }
  }

  async function copyurl(shortcode) {
    const shortLink = `${BASE_URL}/${shortcode}`;

    try {
      await navigator.clipboard.writeText(shortLink);
      setCopied(shortcode);
      setTimeout(() => setCopied(""), 1800);
    } catch {
      alert("Copy failed. Please copy the link manually.");
    }
  }

  useEffect(() => {
    fetchurls();
  }, []);

  const totalLinks = urls.length;

  const totalClicks = urls.reduce(
    (total, item) => total + (Number(item.clicks) || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#080b16] text-white selection:bg-violet-500/30">

      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-violet-600/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-indigo-600/10 blur-[120px]" />
      </div>

      <main className="relative mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-12">

        {/* Navbar */}
        <nav className="flex items-center justify-between border-b border-white/[0.08] pb-6">

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-500/20">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.72-1.72" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight">Linkora</h1>
              <p className="text-[10px] tracking-[2px] text-slate-500">LINK MANAGEMENT</p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-2 sm:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span className="text-xs font-medium text-emerald-300">All systems operational</span>
          </div>

          <div className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-slate-300">
            URL Shortener
          </div>
        </nav>

        {/* Hero */}
        <section className="mx-auto max-w-3xl pb-14 pt-16 text-center sm:pt-20">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-4 py-2 text-xs font-medium text-violet-300">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            SHORTER LINKS. BIGGER POSSIBILITIES.
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Make every link
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-blue-400 bg-clip-text text-transparent">
              worth sharing.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            Transform long URLs into clean, powerful short links.
            Create, manage and share everything from one place.
          </p>

          {/* URL Input */}
          <form
            onSubmit={createshorturls}
            className="mt-10 rounded-2xl border border-white/10 bg-[#111626]/90 p-2 shadow-2xl shadow-black/30 sm:flex sm:items-center"
          >
            <div className="flex flex-1 items-center gap-3 px-3">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0 text-slate-500">
                <path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72M14 11a5 5 0 0 0-7.07 0l-3 3A5 5 0 0 0 11 21.07l1.72-1.72" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>

              <input
                type="url"
                value={inputvalue}
                onChange={(e) => setInputvalue(e.target.value)}
                placeholder="Paste your long URL here..."
                required
                className="h-12 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 text-sm font-semibold shadow-lg shadow-violet-600/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:mt-0 sm:w-auto"
            >
              {loading ? "Creating..." : "Shorten URL"}
              {!loading && <span>→</span>}
            </button>
          </form>

          <p className="mt-4 text-xs text-slate-600">
            Fast · Simple · Easy to share
          </p>

          {/* Latest created URL */}
          {currenturl && (
            <div className="mt-6 rounded-2xl border border-violet-400/20 bg-violet-500/[0.07] p-5 text-left">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-violet-300">
                <span>✓</span> Your short link is ready!
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="break-all text-base font-semibold text-white">
                    {BASE_URL}/{currenturl.shortcode}
                  </p>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    {currenturl.originalurl}
                  </p>
                </div>

                <button
                  onClick={() => copyurl(currenturl.shortcode)}
                  className="shrink-0 rounded-lg border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-xs font-semibold text-violet-200 transition hover:bg-violet-400/20"
                >
                  {copied === currenturl.shortcode ? "Copied ✓" : "Copy link"}
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Dashboard */}
        <section className="pb-16">

          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[2px] text-violet-400">
                Overview
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">Your dashboard</h3>
              <p className="mt-1 text-sm text-slate-500">
                Track and manage your shortened links.
              </p>
            </div>

            <div className="text-xs text-slate-500">
              {totalLinks} {totalLinks === 1 ? "link" : "links"} created
            </div>
          </div>

          {/* Stats */}
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="rounded-2xl border border-white/[0.08] bg-[#111626]/80 p-5 transition hover:border-violet-400/30">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">Total links</p>
                <span className="rounded-xl bg-violet-500/10 p-2 text-violet-300">↗</span>
              </div>
              <h4 className="mt-5 text-3xl font-bold">{totalLinks}</h4>
              <p className="mt-1 text-xs text-slate-600">Links in your collection</p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#111626]/80 p-5 transition hover:border-blue-400/30">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">Total clicks</p>
                <span className="rounded-xl bg-blue-500/10 p-2 text-blue-300">◎</span>
              </div>
              <h4 className="mt-5 text-3xl font-bold">{totalClicks}</h4>
              <p className="mt-1 text-xs text-slate-600">Clicks recorded by your API</p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#111626]/80 p-5 transition hover:border-emerald-400/30">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">Status</p>
                <span className="rounded-xl bg-emerald-500/10 p-2 text-emerald-300">✓</span>
              </div>
              <h4 className="mt-5 text-3xl font-bold text-emerald-300">Active</h4>
              <p className="mt-1 text-xs text-slate-600">Dashboard is ready</p>
            </div>

          </div>

          {/* URL Table */}
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111626]/80">

            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-5 sm:px-6">
              <div>
                <h4 className="font-semibold">Your links</h4>
                <p className="mt-1 text-xs text-slate-500">All your shortened URLs in one place</p>
              </div>

              <button
                onClick={fetchurls}
                className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 transition hover:bg-white/5"
              >
                ↻ Refresh
              </button>
            </div>

            {fetching ? (
              <div className="py-16 text-center text-sm text-slate-500">
                Loading your links...
              </div>
            ) : urls.length === 0 ? (
              <div className="px-5 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-2xl">
                  ↗
                </div>
                <h5 className="mt-4 font-semibold">No links yet</h5>
                <p className="mt-2 text-sm text-slate-500">
                  Your shortened links will appear here.
                </p>
              </div>
            ) : (
              <>
                {/* Desktop headings */}
                <div className="hidden grid-cols-12 gap-4 border-b border-white/[0.06] px-6 py-3 text-[10px] font-semibold uppercase tracking-[1.5px] text-slate-600 md:grid">
                  <div className="col-span-5">Original URL</div>
                  <div className="col-span-3">Short link</div>
                  <div className="col-span-1 text-center">Clicks</div>
                  <div className="col-span-3 text-right">Actions</div>
                </div>

                <div className="divide-y divide-white/[0.06]">
                  {urls.map((url) => (
                    <div
                      key={url._id}
                      className="grid grid-cols-1 gap-4 px-5 py-5 transition hover:bg-white/[0.025] md:grid-cols-12 md:items-center md:gap-4 md:px-6"
                    >
                      <div className="min-w-0 md:col-span-5">
                        <p className="mb-1 text-[10px] uppercase tracking-wider text-slate-600 md:hidden">
                          Original URL
                        </p>
                        <p className="truncate text-sm text-slate-300">
                          {url.originalurl}
                        </p>
                      </div>

                      <div className="min-w-0 md:col-span-3">
                        <p className="mb-1 text-[10px] uppercase tracking-wider text-slate-600 md:hidden">
                          Short link
                        </p>
                        <a
                          href={`${BASE_URL}/${url.shortcode}`}
                          target="_blank"
                          rel="noreferrer"
                          className="break-all text-sm font-semibold text-violet-300 transition hover:text-violet-200"
                        >
                          {BASE_URL}/{url.shortcode}
                        </a>
                      </div>

                      <div className="flex items-center justify-between md:col-span-1 md:justify-center">
                        <span className="text-[10px] uppercase tracking-wider text-slate-600 md:hidden">
                          Clicks
                        </span>
                        <span className="text-sm font-medium text-slate-300">
                          {Number(url.clicks) || 0}
                        </span>
                      </div>

                      <div className="flex gap-2 md:col-span-3 md:justify-end">
                        <button
                          onClick={() => copyurl(url.shortcode)}
                          className="flex-1 rounded-lg border border-violet-400/20 bg-violet-400/[0.07] px-3 py-2 text-xs font-medium text-violet-300 transition hover:bg-violet-400/15 md:flex-none"
                        >
                          {copied === url.shortcode ? "Copied ✓" : "Copy"}
                        </button>

                        <button
                          onClick={() => deleteurl(url._id)}
                          className="flex-1 rounded-lg border border-red-400/15 bg-red-400/[0.05] px-3 py-2 text-xs font-medium text-red-300 transition hover:bg-red-400/10 md:flex-none"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-600">
            © 2026 Linkora. Built for better sharing.
          </p>
          <p className="text-xs text-slate-600">
            Designed with care <span className="text-violet-400">✦</span>
          </p>
        </footer>

      </main>
    </div>
  );
};

export default App;
