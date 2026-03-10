import { useState } from "react";
import Input from "../components/form/Input";
import Select from "../components/form/Select";
import Textarea from "../components/form/Textarea";
import FileUpload from "../components/form/FileUpload";
import Checkbox from "../components/form/Checkbox";

// Category and priority options for dropdowns
const categoryOptions = [
  { value: "academic", label: "Academic" },
  { value: "hostel", label: "Hostel" },
  { value: "facilities", label: "Facilities" },
  { value: "administration", label: "Administration" },
  { value: "examination", label: "Examination" },
  { value: "other", label: "Other" },
];

const priorityOptions = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

/**
 * Submit Grievance Page Component
 * Handles form state, validation, and submission for creating new complaints.
 */
function SubmitGrievance() {
  // Form state management
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    priority: "",
    isAnonymous: false,
  });

  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Handle text input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Handle file upload
  const handleFileChange = (uploadedFile) => {
    setFile(uploadedFile);
  };

  // Form validation logic
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Complaint title is required";
    } else if (formData.title.trim().length < 10) {
      newErrors.title = "Title must be at least 10 characters";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    } else if (formData.description.trim().length < 20) {
      newErrors.description = "Description must be at least 20 characters";
    }

    if (!formData.priority) {
      newErrors.priority = "Please select a priority level";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Mock form submission handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call with timeout
    setTimeout(() => {
      // Log form data (mock submission)
      console.log("=== Grievance Submission ===");
      console.log("Title:", formData.title);
      console.log("Category:", formData.category);
      console.log("Description:", formData.description);
      console.log("Priority:", formData.priority);
      console.log("Anonymous:", formData.isAnonymous);
      console.log("File:", file?.name || "No file uploaded");
      console.log("===========================");

      // Show success message
      setShowSuccess(true);

      // Reset form
      setFormData({
        title: "",
        category: "",
        description: "",
        priority: "",
        isAnonymous: false,
      });
      setFile(null);
      setIsSubmitting(false);

      // Hide success message after 5 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Page header */}
      <header>
        <h1 className="font-heading text-2xl font-bold text-slate-900">
          Submit Grievance
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Fill out the form below to submit your complaint. We'll review it
          promptly.
        </p>
      </header>

      {/* Success message banner */}
      {showSuccess && (
        <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 shadow-sm">
          <div className="shrink-0 text-emerald-600">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-emerald-900">
              Grievance submitted successfully!
            </h3>
            <p className="mt-0.5 text-xs text-emerald-700">
              Your complaint has been registered. You'll receive a tracking ID
              via email shortly.
            </p>
          </div>
          <button
            onClick={() => setShowSuccess(false)}
            className="shrink-0 text-emerald-600 hover:text-emerald-800"
            aria-label="Close notification"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* Main form card */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8"
      >
        {/* Complaint Title */}
        <Input
          label="Complaint Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Brief summary of your grievance"
          required
          error={errors.title}
          icon={
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" />
              <path d="M14 2v6h6M12 18v-6M9 15h6" />
            </svg>
          }
        />

        {/* Category and Priority in grid */}
        <div className="grid gap-5 sm:grid-cols-2">
          <Select
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            options={categoryOptions}
            placeholder="Select category"
            required
            error={errors.category}
            icon={
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z" />
              </svg>
            }
          />

          <Select
            label="Priority Level"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            options={priorityOptions}
            placeholder="Select priority"
            required
            error={errors.priority}
            icon={
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2 2 7l10 5 10-5-10-5ZM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            }
          />
        </div>

        {/* Description with character counter */}
        <Textarea
          label="Detailed Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Provide a detailed explanation of your grievance..."
          required
          rows={6}
          maxLength={1000}
          showCounter
          error={errors.description}
        />

        {/* File Upload */}
        <FileUpload
          label="Supporting Document (Optional)"
          name="file"
          onChange={handleFileChange}
          accept=".pdf,.jpg,.jpeg,.png"
          error={errors.file}
        />

        {/* Anonymous Submission Toggle */}
        <div className="rounded-xl bg-slate-50 p-4">
          <Checkbox
            label="Submit Anonymously"
            name="isAnonymous"
            checked={formData.isAnonymous}
            onChange={handleChange}
            description="Your identity will be kept confidential during the review process."
          />
        </div>

        {/* Action buttons */}
        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => {
              setFormData({
                title: "",
                category: "",
                description: "",
                priority: "",
                isAnonymous: false,
              });
              setFile(null);
              setErrors({});
            }}
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            disabled={isSubmitting}
          >
            Clear Form
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500"
          >
            {isSubmitting ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m5 12 14-7v14l-7-3.5L5 12Z" />
                </svg>
                <span>Submit Grievance</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Help section */}
      <div className="rounded-xl bg-blue-50 p-4 ring-1 ring-blue-100">
        <div className="flex gap-3">
          <div className="shrink-0 text-blue-600">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
          </div>
          <div className="text-sm text-blue-900">
            <p className="font-semibold">Need help?</p>
            <p className="mt-0.5 text-blue-700">
              Contact the Grievance Cell at{" "}
              <span className="font-medium">grievance@university.edu</span> or
              call <span className="font-medium">+91-XXXX-XXXXXX</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubmitGrievance;
