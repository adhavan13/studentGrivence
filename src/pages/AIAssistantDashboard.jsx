import { useMemo, useState } from "react";
import { Bot, BriefcaseBusiness, CheckCircle2, UserSearch } from "lucide-react";
import AIGrievanceTable from "../components/admin/AIGrievanceTable";
import GrievanceAIDetails from "../components/admin/GrievanceAIDetails";
import HumanReviewQueue from "../components/admin/HumanReviewQueue";

const initialAIGrievances = [
  {
    id: "SGP-2201",
    title: "Broken projector in Seminar Hall B",
    category: "Facilities",
    aiAssignedDepartment: "Infrastructure & Maintenance",
    aiSuggestedStaff: "Mr. S. Prakash",
    aiSuggestedResolution: "Replace HDMI board and run AV diagnostics.",
    aiResolutionSteps: [
      "Inspect projector input board and cabling.",
      "Replace faulty HDMI board from stock.",
      "Run calibration and display test.",
    ],
    aiStatus: "Assigned",
    aiConfidence: 86,
    aiEscalationReason: "",
  },
  {
    id: "SGP-2202",
    title: "Discrepancy in internal marks entry",
    category: "Academic",
    aiAssignedDepartment: "Academic Affairs",
    aiSuggestedStaff: "Dr. Neha Iyer",
    aiSuggestedResolution: "Cross-check marksheet and update portal record.",
    aiResolutionSteps: [
      "Verify submitted scripts and faculty sheet.",
      "Confirm discrepancy with course coordinator.",
      "Publish corrected score on portal.",
    ],
    aiStatus: "Auto Resolved",
    aiConfidence: 91,
    aiEscalationReason: "",
  },
  {
    id: "SGP-2203",
    title: "Hostel biometric attendance not syncing",
    category: "Hostel",
    aiAssignedDepartment: "Hostel Administration",
    aiSuggestedStaff: "Ms. Kavya Menon",
    aiSuggestedResolution: "Reset sync service and re-register terminal token.",
    aiResolutionSteps: [
      "Audit sync logs for terminal #H3.",
      "Reset auth token and restart scheduler.",
      "Verify successful sync for 24 hours.",
    ],
    aiStatus: "Assigned",
    aiConfidence: 49,
    aiEscalationReason:
      "Low confidence due to mixed error signatures from hardware and network layers.",
  },
  {
    id: "SGP-2204",
    title: "Fee payment reflected as failed but amount deducted",
    category: "Administration",
    aiAssignedDepartment: "Finance Office",
    aiSuggestedStaff: "Mr. Arjun Desai",
    aiSuggestedResolution:
      "Reconcile transaction with payment gateway and reverse duplicate hold.",
    aiResolutionSteps: [
      "Pull gateway transaction logs and bank reference.",
      "Verify settlement batch mismatch.",
      "Post ledger correction and notify student.",
    ],
    aiStatus: "Assigned",
    aiConfidence: 58,
    aiEscalationReason:
      "Transaction has partial settlement; requires manual finance verification.",
  },
];

function AIAssistantDashboard() {
  const [aiGrievances, setAIGrievances] = useState(initialAIGrievances);
  const [selectedId, setSelectedId] = useState(initialAIGrievances[0].id);
  const [toastMessage, setToastMessage] = useState("");

  const selectedGrievance = aiGrievances.find((item) => item.id === selectedId);

  const processedByAI = aiGrievances.filter(
    (item) => item.aiStatus === "Auto Resolved",
  ).length;
  const assignedByAI = aiGrievances.filter(
    (item) => item.aiStatus === "Assigned",
  ).length;
  const humanReviewQueue = aiGrievances.filter(
    (item) => item.aiConfidence < 60,
  );

  const processedList = useMemo(
    () =>
      aiGrievances.filter(
        (item) => item.aiConfidence >= 60 || item.aiStatus === "Auto Resolved",
      ),
    [aiGrievances],
  );

  const showToast = (message) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(""), 2200);
  };

  // Applies AI recommendation directly to grievance workflow state.
  const handleAccept = (id) => {
    setAIGrievances((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              aiStatus: "Assigned",
              aiConfidence: Math.max(item.aiConfidence, 75),
            }
          : item,
      ),
    );
    showToast("AI recommendation accepted and assignment updated.");
  };

  const handleModify = (id) => {
    setAIGrievances((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              aiAssignedDepartment: `${item.aiAssignedDepartment} (Manual Override)`,
              aiSuggestedStaff: "Admin Assigned",
              aiStatus: "Assigned",
            }
          : item,
      ),
    );
    showToast("Assignment modified by admin.");
  };

  const handleResolveManually = (id) => {
    setAIGrievances((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              aiStatus: "Auto Resolved",
              aiEscalationReason: "",
              aiConfidence: Math.max(item.aiConfidence, 70),
            }
          : item,
      ),
    );
    showToast("Grievance resolved manually.");
  };

  const handleSendToHumanReview = (id) => {
    setAIGrievances((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              aiConfidence: Math.min(item.aiConfidence, 45),
              aiEscalationReason:
                item.aiEscalationReason || "Admin requested human review.",
            }
          : item,
      ),
    );
    showToast("Moved to human review queue.");
  };

  const handleAssignManually = (id) => {
    handleModify(id);
    setSelectedId(id);
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-heading text-2xl font-bold text-slate-900">
          AI Grievance Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          AI analyzes grievances, suggests assignments, and flags low-confidence
          cases for human review.
        </p>
      </header>

      {toastMessage ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-700">
          {toastMessage}
        </div>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <div className="flex items-center gap-2 text-slate-600">
            <Bot className="h-4 w-4 text-teal-600" />
            <p className="text-sm">Total Grievances Received</p>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {aiGrievances.length}
          </p>
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-emerald-200">
          <div className="flex items-center gap-2 text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            <p className="text-sm">Resolved by AI</p>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {processedByAI}
          </p>
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-indigo-200">
          <div className="flex items-center gap-2 text-indigo-700">
            <BriefcaseBusiness className="h-4 w-4" />
            <p className="text-sm">Assigned by AI</p>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {assignedByAI}
          </p>
        </article>

        <article className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-amber-200">
          <div className="flex items-center gap-2 text-amber-700">
            <UserSearch className="h-4 w-4" />
            <p className="text-sm">Pending Human Review</p>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {humanReviewQueue.length}
          </p>
        </article>
      </section>

      <AIGrievanceTable
        grievances={processedList}
        onViewDetails={setSelectedId}
      />

      <HumanReviewQueue
        grievances={humanReviewQueue}
        onReview={setSelectedId}
        onAssignManually={handleAssignManually}
      />

      <GrievanceAIDetails
        grievance={selectedGrievance}
        onAccept={handleAccept}
        onModify={handleModify}
        onResolveManually={handleResolveManually}
        onSendToHumanReview={handleSendToHumanReview}
      />
    </div>
  );
}

export default AIAssistantDashboard;
