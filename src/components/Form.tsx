"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

const fieldClassName =
  "mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500";

const labelClassName = "text-sm font-medium text-slate-700 dark:text-slate-200";

const Form = () => {
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "APPLIED",
    jobDescription: "",
    salaryRange: "",
    jobUrl: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const response = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    console.log("reponse: ", response.body);
  };

  return (
    <section
      aria-labelledby="application-form-heading"
      className="w-full max-w-2xl"
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-950">
        <header className="mb-8">
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
            APPLICATION TRACKER
          </p>
          <h1
            id="application-form-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white"
          >
            Add a job application
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
            Save the details and keep your job search organized.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="company" className={labelClassName}>
                Company <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                autoComplete="organization"
                maxLength={100}
                required
                className={fieldClassName}
                placeholder="e.g. Acme Inc."
              />
            </div>

            <div>
              <label htmlFor="role" className={labelClassName}>
                Job title <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                autoComplete="organization-title"
                maxLength={100}
                required
                className={fieldClassName}
                placeholder="e.g. Product Designer"
              />
            </div>

            <div>
              <label htmlFor="status" className={labelClassName}>
                Application status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={fieldClassName}
              >
                <option value="WISHLIST">Wishlist</option>
                <option value="APPLIED">Applied</option>
                <option value="INTERVIEWING">Interviewing</option>
                <option value="OFFER">Offer</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>

            <div>
              <label htmlFor="salaryRange" className={labelClassName}>
                Salary range
              </label>
              <input
                type="text"
                id="salaryRange"
                name="salaryRange"
                value={formData.salaryRange}
                onChange={handleChange}
                className={fieldClassName}
                placeholder="e.g. $90,000–$110,000"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="jobUrl" className={labelClassName}>
                Job posting URL
              </label>
              <input
                type="url"
                id="jobUrl"
                name="jobUrl"
                value={formData.jobUrl}
                onChange={handleChange}
                className={fieldClassName}
                placeholder="https://example.com/careers/role"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="jobDescription" className={labelClassName}>
                Job description
              </label>
              <textarea
                id="jobDescription"
                name="jobDescription"
                value={formData.jobDescription}
                onChange={handleChange}
                rows={5}
                className={`${fieldClassName} resize-y`}
                placeholder="Paste the job description here..."
              />
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end dark:border-slate-800">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30 active:bg-indigo-800 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              Save application
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Form;
