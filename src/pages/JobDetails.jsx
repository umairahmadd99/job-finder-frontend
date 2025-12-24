import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { jobsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ["job", id],
    queryFn: () => jobsAPI.getJobById(id),
    enabled: !!id,
  });

  const job = data?.data?.job;

  const markViewedMutation = useMutation({
    mutationFn: (jobId) => jobsAPI.markAsViewed(jobId),
    onSuccess: () => {
      // Invalidate all jobs queries to refresh the list with updated isViewed status
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
  });

  // Mark job as viewed when component mounts and job is loaded
  useEffect(() => {
    if (id && job && !job.isViewed && !markViewedMutation.isPending) {
      markViewedMutation.mutate(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, job?.isViewed]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center py-12 text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error || !job) {
    const errorMessage =
      error?.response?.data?.error ||
      error?.response?.data?.message ||
      error?.message ||
      "Job not found";
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-red-50 text-red-700 p-4 rounded-lg border border-red-200 mb-4">
          {errorMessage}
        </div>
        <button
          onClick={() => navigate("/jobs")}
          className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium"
        >
          Back to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => navigate("/jobs")}
          className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors font-medium"
        >
          ← Back
        </button>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors font-medium"
        >
          Logout
        </button>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{job.title}</h1>
        <div className="mb-6 pb-6 border-b border-gray-200">
          <p className="text-xl text-gray-700 font-medium mb-2">
            {job.company}
          </p>
          {job.location && <p className="text-gray-600 mb-3">{job.location}</p>}
          {job.matchScore && (
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full font-medium">
              Match: {job.matchScore}%
            </div>
          )}
        </div>

        {job.description && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Description
            </h2>
            <div
              className="text-gray-700 leading-relaxed prose max-w-none"
              dangerouslySetInnerHTML={{ __html: job.description }}
            />
          </div>
        )}

        {job.requirements && job.requirements.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Requirements
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              {job.requirements.map((req, idx) => (
                <li key={idx}>{req}</li>
              ))}
            </ul>
          </div>
        )}

        {job.skills && job.skills.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {job.url && (
          <div className="mt-8">
            <a
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium text-center"
            >
              Apply Now
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobDetails;
