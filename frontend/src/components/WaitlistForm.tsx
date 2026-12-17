"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

const field =
  "mt-1 w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#230871]";

export function WaitlistForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const data = new FormData(event.currentTarget);
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="px-4 pt-32 pb-20 sm:px-6">
      <div className="mx-auto max-w-lg">
        <h1 className="mb-3 text-center text-3xl sm:text-4xl" style={{ color: "#230871" }}>
          Join the MoSave App Waitlist
        </h1>
        <p className="mb-8 text-center text-gray-600">
          The MoSave customer app is on the way. Leave your details and we will tell you when it is ready. To open an account today, register in person with a MoSave agent.
        </p>

        {status === "done" ? (
          <p role="status" className="rounded-2xl bg-purple-50 p-8 text-center" style={{ color: "#230871" }}>
            Thank you. You are on the waitlist.
          </p>
        ) : (
          <form name="waitlist" onSubmit={handleSubmit} className="space-y-5 rounded-2xl bg-white p-8 shadow-lg">
            <input type="hidden" name="form-name" value="waitlist" />
            <p hidden>
              <label>
                Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>
            <label className="block">
              Full name
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="block">
              Email address
              <input name="email" type="email" required autoComplete="email" className={field} />
            </label>
            <label className="block">
              Phone number (optional)
              <input name="phone" type="tel" autoComplete="tel" className={field} />
            </label>
            <label className="block">
              I am joining as
              <select name="joining-as" className={field}>
                <option>Individual</option>
                <option>Cooperative</option>
                <option>Savings group</option>
                <option>Organisation</option>
              </select>
            </label>
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-lg px-6 py-3 font-semibold text-white disabled:opacity-60"
              style={{ backgroundColor: "#230871" }}
            >
              {status === "sending" ? "Sending..." : "Join the Waitlist"}
            </button>
            {status === "error" && (
              <p role="alert" className="text-sm text-red-600">
                We could not send your details. Please try again or email care@moloyal.com.
              </p>
            )}
            <p className="text-sm text-gray-500">
              We use these details to contact you about MoSave. See our{" "}
              <Link href="/privacy" className="underline">Privacy Policy</Link>.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
