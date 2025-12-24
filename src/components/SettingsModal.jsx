import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { preferencesAPI } from "../services/api";

const SettingsModal = ({ isOpen, onClose }) => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    roles: [],
    skills: [],
    experience: {
      totalYears: 0,
      level: "mid",
      positions: [],
    },
    preferredLocations: [],
    remoteOnly: false,
    salaryRange: {
      min: "",
      max: "",
    },
    excludedCompanies: [],
    excludedKeywords: [],
  });

  const [roleInput, setRoleInput] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [locationInput, setLocationInput] = useState("");
  const [excludedCompanyInput, setExcludedCompanyInput] = useState("");
  const [excludedKeywordInput, setExcludedKeywordInput] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["preferences"],
    queryFn: () => preferencesAPI.getPreferences(),
    enabled: isOpen,
  });

  const updateMutation = useMutation({
    mutationFn: (data) => preferencesAPI.updatePreferences(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["preferences"] });
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      onClose();
    },
  });

  useEffect(() => {
    if (data?.data?.preferences) {
      const prefs = data.data.preferences;
      setFormData({
        roles: prefs.roles || [],
        skills: prefs.skills || [],
        experience: prefs.experience || {
          totalYears: 0,
          level: "mid",
          positions: [],
        },
        preferredLocations: prefs.preferredLocations || [],
        remoteOnly: prefs.remoteOnly || false,
        salaryRange: {
          min: prefs.salaryRange?.min || "",
          max: prefs.salaryRange?.max || "",
        },
        excludedCompanies: prefs.excludedCompanies || [],
        excludedKeywords: prefs.excludedKeywords || [],
      });
    }
  }, [data]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const submitData = {
      ...formData,
      salaryRange: {
        min: formData.salaryRange.min ? Number(formData.salaryRange.min) : undefined,
        max: formData.salaryRange.max ? Number(formData.salaryRange.max) : undefined,
      },
    };
    updateMutation.mutate(submitData);
  };

  const addItem = (field, value, setter) => {
    if (value.trim()) {
      setFormData((prev) => ({
        ...prev,
        [field]: [...prev[field], value.trim()],
      }));
      setter("");
    }
  };

  const removeItem = (field, index) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {isLoading ? (
            <div className="text-center py-8">Loading preferences...</div>
          ) : (
            <>
              {/* Profile Section */}
              <div className="border-b border-gray-200 pb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Profile (Who You Are)
                </h3>

                {/* Roles */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Roles *
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={roleInput}
                      onChange={(e) => setRoleInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addItem("roles", roleInput, setRoleInput);
                        }
                      }}
                      placeholder="Enter role (e.g., Software Engineer)"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => addItem("roles", roleInput, setRoleInput)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.roles.map((role, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                      >
                        {role}
                        <button
                          type="button"
                          onClick={() => removeItem("roles", idx)}
                          className="ml-2 text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Skills *
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addItem("skills", skillInput, setSkillInput);
                        }
                      }}
                      placeholder="Enter skill (e.g., JavaScript)"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => addItem("skills", skillInput, setSkillInput)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => removeItem("skills", idx)}
                          className="ml-2 text-green-600 hover:text-green-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Total Years of Experience
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={formData.experience.totalYears}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          experience: {
                            ...prev.experience,
                            totalYears: Number(e.target.value),
                          },
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Experience Level
                    </label>
                    <select
                      value={formData.experience.level}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          experience: {
                            ...prev.experience,
                            level: e.target.value,
                          },
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="entry">Entry</option>
                      <option value="mid">Mid</option>
                      <option value="senior">Senior</option>
                      <option value="lead">Lead</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Preferences Section */}
              <div className="border-b border-gray-200 pb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Job Search Preferences
                </h3>

                {/* Preferred Locations */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Locations
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={locationInput}
                      onChange={(e) => setLocationInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addItem("preferredLocations", locationInput, setLocationInput);
                        }
                      }}
                      placeholder="Enter location (e.g., New York)"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        addItem("preferredLocations", locationInput, setLocationInput)
                      }
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.preferredLocations.map((loc, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm"
                      >
                        {loc}
                        <button
                          type="button"
                          onClick={() => removeItem("preferredLocations", idx)}
                          className="ml-2 text-purple-600 hover:text-purple-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Remote Only */}
                <div className="mb-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={formData.remoteOnly}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          remoteOnly: e.target.checked,
                        }))
                      }
                      className="mr-2 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      Remote Only
                    </span>
                  </label>
                </div>

                {/* Salary Range */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Min Salary
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={formData.salaryRange.min}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          salaryRange: {
                            ...prev.salaryRange,
                            min: e.target.value,
                          },
                        }))
                      }
                      placeholder="e.g., 50000"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Max Salary
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={formData.salaryRange.max}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          salaryRange: {
                            ...prev.salaryRange,
                            max: e.target.value,
                          },
                        }))
                      }
                      placeholder="e.g., 150000"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Excluded Companies */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Excluded Companies
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={excludedCompanyInput}
                      onChange={(e) => setExcludedCompanyInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addItem(
                            "excludedCompanies",
                            excludedCompanyInput,
                            setExcludedCompanyInput
                          );
                        }
                      }}
                      placeholder="Enter company name to exclude"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        addItem(
                          "excludedCompanies",
                          excludedCompanyInput,
                          setExcludedCompanyInput
                        )
                      }
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.excludedCompanies.map((company, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm"
                      >
                        {company}
                        <button
                          type="button"
                          onClick={() => removeItem("excludedCompanies", idx)}
                          className="ml-2 text-red-600 hover:text-red-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Excluded Keywords */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Excluded Keywords
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={excludedKeywordInput}
                      onChange={(e) => setExcludedKeywordInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addItem(
                            "excludedKeywords",
                            excludedKeywordInput,
                            setExcludedKeywordInput
                          );
                        }
                      }}
                      placeholder="Enter keyword to exclude"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        addItem(
                          "excludedKeywords",
                          excludedKeywordInput,
                          setExcludedKeywordInput
                        )
                      }
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.excludedKeywords.map((keyword, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm"
                      >
                        {keyword}
                        <button
                          type="button"
                          onClick={() => removeItem("excludedKeywords", idx)}
                          className="ml-2 text-orange-600 hover:text-orange-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Form Actions */}
          <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={updateMutation.isPending || formData.roles.length === 0 || formData.skills.length === 0}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {updateMutation.isPending ? "Saving..." : "Save Preferences"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SettingsModal;

