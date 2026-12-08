import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import PageHeading from "../../Components/Decision/Dashboard/PageHeading";
import ComplaintInfoCard from "../../Components/Decision/Complaints/ComplaintInfoCard";
import ActivityTimeline from "../../Components/Decision/Complaints/ActivityTimeline";
import ManageComplaintCard from "../../Components/Decision/Complaints/ManageComplaintCard";
import ReportedLocationCard from "../../Components/Decision/Complaints/ReportedLocationCard";

import {
  getComplaintById,
  getCitizenComplaintCount,
  updateComplaint,
} from "../../Data/complaints";

import { ComplaintStatus } from "../../Constants/complaintStatus";

export default function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [complaint, setComplaint] = useState(() => getComplaintById(id));

  const handleSave = (updates) => {
    const updatedComplaint = updateComplaint(id, updates);

    if (!updatedComplaint) {
      return {
        success: false,
        error: "Complaint could not be found.",
      };
    }

    setComplaint({ ...updatedComplaint });

    return { success: true };
  };

  if (!complaint) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Complaint not found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          The requested complaint does not exist or is no longer available.
        </p>
        <button
          onClick={() => navigate("/dashboard/complaints")}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white"
        >
          <ArrowLeft size={16} />
          Back to complaints
        </button>
      </div>
    );
  }

  const status = ComplaintStatus[complaint.status];
  const citizenComplaintCount = getCitizenComplaintCount(
    complaint.reportedBy.name,
  );

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => navigate("/dashboard/complaints")}
            aria-label="Back to complaints"
            className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-slate-50"
          >
            <ArrowLeft size={17} />
          </button>

          <div>
            <PageHeading
              title="Complaint details"
              description={`Review and manage complaint ${complaint.reference}.`}
            />

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-primary">
                {complaint.reference}
              </span>

              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  status.tone === "warning"
                    ? "bg-amber-50 text-amber-700"
                    : status.tone === "assigned"
                      ? "bg-violet-50 text-violet-700"
                      : status.tone === "primary"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-emerald-50 text-emerald-700"
                }`}
              >
                {status.label}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.9fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          <ComplaintInfoCard
            complaint={complaint}
            citizenComplaintCount={citizenComplaintCount}
          />

          <ActivityTimeline events={complaint.activityTimeline} />
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          <ManageComplaintCard
            key={complaint.id}
            complaint={complaint}
            onSave={handleSave}
          />

          <ReportedLocationCard location={complaint.location} />
        </div>
      </div>
    </div>
  );
}
