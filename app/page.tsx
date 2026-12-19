
"use client";

import { useState } from "react";

const navItems = [
  { name: "Overview", icon: "◫" },
  { name: "Analytics", icon: "▥" },
  { name: "AI Assistant", icon: "✧" },
  { name: "Users", icon: "♙" },
  { name: "Reports", icon: "▤" },
];

const transactions = [
  { name: "Ritika", email: "ritika@example.com", amount: "$249.00", status: "Completed" },
  { name: "Sarthak", email: "sarthak@example.com", amount: "$129.00", status: "Pending" },
  { name: "Bhumika", email: "bhumika@example.com", amount: "$399.00", status: "Completed" },
  { name: "Shalvi", email: "shalvi@example.com", amount: "$89.00", status: "Failed" },
];

const users = [
  { name: "Ritika", email: "ritika@example.com", role: "Admin", status: "Active" },
  { name: "Sarthak", email: "sarthak@example.com", role: "User", status: "Active" },
  { name: "Bhumika", email: "bhumika@example.com", role: "Editor", status: "Active" },
  { name: "Shalvi", email: "shalvi@example.com", role: "User", status: "Inactive" },
  { name: "Paphie", email: "paphie@example.com", role: "Editor", status: "Active" },
];

const chartValues = [38, 55, 43, 72, 51, 65, 47, 84, 59, 73, 55, 94];

const initialMessages = [
  {
    sender: "AI",
    text: "Hello! I'm your AiDashboard AI Assistant. Ask me about your business performance, users or revenue.",
  },
];

const suggestions = [
  "What is my total revenue?",
  "How many users do I have?",
  "Tell me about business growth.",
  "What are my traffic sources?",
];

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [period, setPeriod] = useState("Last 12 months");
  const [search, setSearch] = useState("");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState(initialMessages);

  async function sendMessage(e?: React.FormEvent<HTMLFormElement>, selectedQuestion?: string) {
    e?.preventDefault();

    const userQuestion = (selectedQuestion ?? question).trim();

    if (!userQuestion || loading) return;

    setMessages((previous) => [
      ...previous,
      { sender: "You", text: userQuestion },
      { sender: "AI", text: "Thinking..." },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userQuestion }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((previous) => {
        const updated = [...previous];
        updated[updated.length - 1] = {
          sender: "AI",
          text: data.reply,
        };
        return updated;
      });
    } catch (error) {
      setMessages((previous) => {
        const updated = [...previous];
        updated[updated.length - 1] = {
          sender: "AI",
          text: error instanceof Error
            ? error.message
            : "Unable to connect to the assistant.",
        };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    setMessages(initialMessages);
    setQuestion("");
  }

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const filteredTransactions = transactions.filter((t) =>
    `${t.name} ${t.email}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f7f8fc] text-slate-800 md:flex">

      {/* SIDEBAR */}
      <aside className="w-full bg-[#111827] text-white md:fixed md:inset-y-0 md:left-0 md:flex md:w-64 md:flex-col">
        <div className="flex items-center gap-3 border-b border-white/10 px-6 py-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 text-xl font-bold">
            N
          </div>
          <div>
            <h1 className="text-lg font-bold">
              AiDashboard
            </h1>
            <p className="text-xs text-slate-400">AI SaaS Platform</p>
          </div>
        </div>

        <div className="px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Workspace
          </p>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setActive(item.name);
                  setSearch("");
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                  active === item.name
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/30"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.name}

                {item.name === "AI Assistant" && (
                  <span className="ml-auto rounded-md bg-indigo-400/20 px-2 py-1 text-xs text-indigo-300">
                    AI
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto hidden p-4 md:block">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="mb-2 text-xl">✧</div>
            <p className="text-sm font-semibold">Upgrade your plan</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Unlock more insights and AI-powered features.
            </p>
            <button
              onClick={() => setActive("Reports")}
              className="mt-4 w-full rounded-lg bg-indigo-600 py-2 text-xs font-semibold hover:bg-indigo-500"
            >
              Explore plans
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 p-5 md:ml-64 md:p-8 lg:p-10">

        {/* HEADER */}
        <header className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-slate-500">Workspace / {active}</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              {active === "Overview" ? "Dashboard Overview" : active}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Welcome back! Here's what's happening with your business.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-36 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-400 sm:w-48"
            />

            <button className="relative rounded-xl border border-slate-200 bg-white p-3">
              ♧
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
              JS
            </div>
          </div>
        </header>

        {/* OVERVIEW */}
        {active === "Overview" && (
          <>
            <section className="mb-7 overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 to-violet-600 p-6 text-white shadow-lg shadow-indigo-200 sm:p-8">
              <div className="max-w-xl">
                <p className="mb-2 text-sm font-medium text-indigo-200">
                  YOUR BUSINESS AT A GLANCE
                </p>
                <h3 className="text-2xl font-bold sm:text-3xl">
                  Make smarter decisions with AI.
                </h3>
                <p className="mt-2 text-sm leading-6 text-indigo-100">
                  Track performance, understand your audience and grow your business with powerful analytics.
                </p>
                <button
                  onClick={() => setActive("AI Assistant")}
                  className="mt-5 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-50"
                >
                  ✧ Explore AI Assistant →
                </button>
              </div>
            </section>

            <section className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { title: "Total Revenue", value: "$48,294", change: "+12.8%", icon: "$", color: "bg-indigo-100 text-indigo-700" },
                { title: "Total Users", value: "12,840", change: "+8.2%", icon: "♙", color: "bg-emerald-100 text-emerald-700" },
                { title: "Conversion Rate", value: "6.84%", change: "+2.4%", icon: "%", color: "bg-amber-100 text-amber-700" },
                { title: "Growth Rate", value: "24.6%", change: "+5.6%", icon: "↗", color: "bg-pink-100 text-pink-700" },
              ].map((stat) => (
                <div key={stat.title} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                    <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold ${stat.color}`}>
                      {stat.icon}
                    </div>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold text-slate-900">{stat.value}</h3>
                  <p className="mt-2 text-xs font-medium text-emerald-600">
                    ↑ {stat.change} <span className="font-normal text-slate-400">vs last month</span>
                  </p>
                </div>
              ))}
            </section>

            <section className="mb-7 grid grid-cols-1 gap-6 xl:grid-cols-3">
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm xl:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-900">Revenue Analytics</h3>
                    <p className="mt-1 text-xs text-slate-400">Monthly revenue performance</p>
                  </div>

                  <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none"
                  >
                    <option>Last 12 months</option>
                    <option>Last 6 months</option>
                    <option>Last 30 days</option>
                  </select>
                </div>

                <div className="mt-8 flex h-52 items-end gap-2 border-b border-slate-100 sm:gap-4">
                  {chartValues.map((height, i) => (
                    <div key={i} className="group flex h-full flex-1 flex-col justify-end">
                      <div
                        title={`Revenue: ${height}%`}
                        style={{ height: `${height}%` }}
                        className={`w-full rounded-t-md transition-all group-hover:bg-violet-500 ${
                          i === 11 ? "bg-indigo-600" : "bg-indigo-200"
                        }`}
                      />
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex justify-between text-[10px] text-slate-400 sm:text-xs">
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <h3 className="font-bold text-slate-900">Traffic Sources</h3>
                <p className="mt-1 text-xs text-slate-400">Where your visitors come from</p>

                <div
                  className="mx-auto my-8 flex h-36 w-36 items-center justify-center rounded-full"
                  style={{
                    background: "conic-gradient(#4f46e5 0% 45%, #818cf8 45% 72%, #c4b5fd 72% 88%, #e2e8f0 88% 100%)",
                  }}
                >
                  <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white">
                    <strong className="text-2xl text-slate-900">68%</strong>
                    <span className="text-[10px] text-slate-400">Organic</span>
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  {[
                    ["Organic Search", "45%", "bg-indigo-600"],
                    ["Social Media", "27%", "bg-indigo-400"],
                    ["Direct", "16%", "bg-violet-300"],
                    ["Other", "12%", "bg-slate-200"],
                  ].map(([name, percent, color]) => (
                    <div key={name} className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-slate-500">
                        <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
                        {name}
                      </span>
                      <strong className="text-slate-800">{percent}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <h3 className="mb-5 font-bold text-slate-900">Recent Transactions</h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[550px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-xs text-slate-400">
                      <th className="pb-4">Customer</th>
                      <th className="pb-4">Amount</th>
                      <th className="pb-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTransactions.map((t) => (
                      <tr key={t.email} className="border-b border-slate-50 last:border-0">
                        <td className="py-4">
                          <p className="font-semibold">{t.name}</p>
                          <p className="text-xs text-slate-400">{t.email}</p>
                        </td>
                        <td className="py-4 font-semibold">{t.amount}</td>
                        <td className="py-4">
                          <span className={`rounded-full px-3 py-1 text-xs ${
                            t.status === "Completed"
                              ? "bg-emerald-50 text-emerald-700"
                              : t.status === "Pending"
                              ? "bg-amber-50 text-amber-700"
                              : "bg-red-50 text-red-600"
                          }`}>
                            {t.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredTransactions.length === 0 && (
                  <p className="py-6 text-center text-sm text-slate-400">
                    No transactions found.
                  </p>
                )}
              </div>
            </section>
          </>
        )}

        {/* ANALYTICS */}
        {active === "Analytics" && (
          <section className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {[["Revenue", "$48,294"], ["Visitors", "32,590"], ["Conversion", "6.84%"]].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-white p-6 shadow-sm">
                  <p className="text-sm text-slate-500">{label}</p>
                  <h3 className="mt-3 text-3xl font-bold">{value}</h3>
                  <p className="mt-2 text-xs text-emerald-600">↑ Growing this month</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="font-bold">Monthly Performance</h3>
              <p className="mt-1 text-sm text-slate-400">
                Revenue performance throughout the year
              </p>

              <div className="mt-8 flex h-64 items-end gap-2 border-b sm:gap-4">
                {chartValues.map((height, i) => (
                  <div key={i} className="flex h-full flex-1 items-end">
                    <div
                      title={`${height}%`}
                      style={{ height: `${height}%` }}
                      className="w-full rounded-t-md bg-indigo-500 hover:bg-violet-600"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-3 flex justify-between text-xs text-slate-400">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* AI ASSISTANT */}
        {active === "AI Assistant" && (
          <section className="rounded-2xl bg-white p-6 shadow-sm">

            {/* AI HEADER */}
            <div className="mb-6 flex items-center justify-between border-b pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-2xl text-indigo-600">
                  ✧
                </div>
                <div>
                  <h3 className="font-bold">AiDashboard AI</h3>
                  <p className="text-xs text-emerald-600">
                    Free demo assistant · Ready
                  </p>
                </div>
              </div>

              <button
                onClick={clearChat}
                disabled={loading}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
              >
                Clear Chat
              </button>
            </div>

            {/* CHAT MESSAGES */}
            <div className="mb-5 min-h-64 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`max-w-xl rounded-xl p-4 text-sm ${
                    message.sender === "You"
                      ? "ml-auto bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  <p className="mb-1 text-xs font-bold opacity-70">
                    {message.sender}
                  </p>
                  {message.text}
                </div>
              ))}
            </div>

            {/* SUGGESTED QUESTIONS */}
            <div className="mb-5">
              <p className="mb-3 text-xs font-semibold text-slate-500">
                TRY ASKING:
              </p>

              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    disabled={loading}
                    onClick={() => sendMessage(undefined, suggestion)}
                    className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs text-indigo-700 hover:bg-indigo-100 disabled:opacity-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* CHAT INPUT */}
            <form onSubmit={sendMessage} className="flex gap-2">
              <input
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask something about your business..."
                disabled={loading}
                className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-400 disabled:bg-slate-50"
              />

              <button
                type="submit"
                disabled={loading || !question.trim()}
                className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Wait..." : "Send"}
              </button>
            </form>

            <p className="mt-3 text-xs text-slate-400">
              Free demo assistant · Responses are based on sample dashboard data.
            </p>
          </section>
        )}

        {/* USERS */}
        {active === "Users" && (
          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-bold">User Management</h3>
                <p className="mt-1 text-xs text-slate-400">
                  Manage your platform users
                </p>
              </div>

              <span className="rounded-lg bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-700">
                {filteredUsers.length} users
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[550px] text-left text-sm">
                <thead>
                  <tr className="border-b text-xs text-slate-400">
                    <th className="pb-4">Name</th>
                    <th className="pb-4">Email</th>
                    <th className="pb-4">Role</th>
                    <th className="pb-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.email} className="border-b border-slate-50">
                      <td className="py-4 font-semibold">{user.name}</td>
                      <td className="py-4 text-slate-500">{user.email}</td>
                      <td className="py-4">{user.role}</td>
                      <td className="py-4">
                        <span className={`rounded-full px-3 py-1 text-xs ${
                          user.status === "Active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}>
                          {user.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredUsers.length === 0 && (
                <p className="py-6 text-center text-sm text-slate-400">
                  No users found.
                </p>
              )}
            </div>
          </section>
        )}

        {/* REPORTS */}
        {active === "Reports" && (
          <section className="space-y-5">
            <div className="rounded-2xl bg-gradient-to-r from-indigo-700 to-violet-600 p-7 text-white">
              <h3 className="text-2xl font-bold">Business Reports</h3>
              <p className="mt-2 text-sm text-indigo-100">
                Review your business performance and key statistics.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { title: "Revenue Report", detail: "Total revenue: $48,294", icon: "$" },
                { title: "User Report", detail: "Total registered users: 12,840", icon: "♙" },
                { title: "Conversion Report", detail: "Conversion rate: 6.84%", icon: "%" },
                { title: "Growth Report", detail: "Growth rate: 24.6%", icon: "↗" },
              ].map((report) => (
                <div key={report.title} className="rounded-2xl bg-white p-6 shadow-sm">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 font-bold text-indigo-700">
                    {report.icon}
                  </div>

                  <h3 className="font-bold">{report.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{report.detail}</p>

                  <button
                    onClick={() => window.print()}
                    className="mt-5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
                  >
                    Print report
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FOOTER */}
        <footer className="py-7 text-center text-xs text-slate-400">
          © 2026 AiDashboard. All rights reserved. Built with intelligence ✧
        </footer>
      </main>
    </div>
  );
}
