"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [searchTerm, setSearchTerm] = useState("");

  

  const [applications, setApplications] = useState<
    {
      company: string;
      role: string;
      status: string;
    }[]
  >([]);

  useEffect(() => {
    const savedApplications = localStorage.getItem(
      "applications"
    );

    if (savedApplications) {
      setApplications(JSON.parse(savedApplications));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "applications",
      JSON.stringify(applications)
    );
  }, [applications]);


  const handleSubmit = () => {
    if (!company.trim() || !role.trim()) {
      alert("Please fill all fields");
      return;
    }

    const newApplication = {
      company,
      role,
      status,
    };

    setApplications([...applications, newApplication]);

    setCompany("");
    setRole("");
    setStatus("Applied");
  };

  const appliedCount = applications.filter(
    (app) => app.status === "Applied"
  ).length;

  const oaCount = applications.filter(
    (app) => app.status === "OA"
  ).length;

  const interviewCount = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const rejectedCount = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  const offerCount = applications.filter(
    (app) => app.status === "Offer"
  ).length;

  const updateStatus = (
  index: number,
  newStatus: string
) => {
  const updatedApplications = [...applications];

  updatedApplications[index].status = newStatus;

  setApplications(updatedApplications);
};

  return (
    <main className="min-h-screen p-10">
      <h1 className="text-4xl font-bold mb-6">
        Job Application Tracker
      </h1>

      {/* Dashboard */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <div className="border p-4 rounded">
          <p className="font-semibold">Applied</p>
          <p className="text-2xl">{appliedCount}</p>
        </div>

        <div className="border p-4 rounded">
          <p className="font-semibold">OA</p>
          <p className="text-2xl">{oaCount}</p>
        </div>

        <div className="border p-4 rounded">
          <p className="font-semibold">Interview</p>
          <p className="text-2xl">{interviewCount}</p>
        </div>

        <div className="border p-4 rounded">
          <p className="font-semibold">Rejected</p>
          <p className="text-2xl">{rejectedCount}</p>
        </div>

        <div className="border p-4 rounded">
          <p className="font-semibold">Offer</p>
          <p className="text-2xl">{offerCount}</p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-md space-y-4">
        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <input
          type="text"
          placeholder="Job Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border p-2 rounded"
        >
          <option>Applied</option>
          <option>OA</option>
          <option>Interview</option>
          <option>Rejected</option>
          <option>Offer</option>
        </select>

        <button
          onClick={handleSubmit}
          className="px-4 py-2 border rounded"
        >
          Add Application
        </button>
      </div>

      {/* Applications List */}
      <div className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">
          Applications
        </h2>

        <input
  type="text"
  placeholder="Search by company..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="w-full max-w-md border p-2 rounded mb-4"
/>

        {applications.length === 0 ? (
          <p>No applications added yet.</p>
        ) : (
          applications
  .filter((app) =>
    app.company
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  )
  .map((app, index) => (
            <div
              key={index}
              className="border p-4 rounded mb-3"
            >
              <p>
                <strong>Company:</strong> {app.company}
              </p>

              <p>
                <strong>Role:</strong> {app.role}
              </p>

             <div className="mt-2">
  <strong>Status:</strong>

  <select
    value={app.status}
    onChange={(e) =>
      updateStatus(index, e.target.value)
    }
    className="ml-2 border p-1 rounded"
  >
    <option>Applied</option>
    <option>OA</option>
    <option>Interview</option>
    <option>Rejected</option>
    <option>Offer</option>
  </select>
</div>

              <button
                onClick={() =>
                  setApplications(
                    applications.filter(
                      (_, i) => i !== index
                    )
                  )
                }
                className="mt-2 px-3 py-1 border rounded"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </main>
  );
}