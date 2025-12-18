"use client";
import { useSearchParams } from "next/navigation";
import JobCard from "./JobCard";
import { Jobitems } from "./Jobitems";

export default function RecentJobs({ showAll }) {
  const searchParams = useSearchParams();
  const q = (searchParams.get("q") || "").toLowerCase();
  const location = (searchParams.get("location") || "").toLowerCase();
  const category = (searchParams.get("category") || "").toLowerCase();

  const filteredJobs = Jobitems.filter((job) => {
    const matchText =
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q);

    const matchLocation = location
      ? job.location.toLowerCase() === location
      : true;

    const matchCategory = category
      ? job.category.toLowerCase() === category
      : true;

    return matchText && matchLocation && matchCategory;
  });

  const jobsToShow = showAll ? filteredJobs : filteredJobs.slice(0, 5);

  return (
    <div className="space-y-4">
      {jobsToShow.map((job) => (
        <JobCard key={job.id} job={job}></JobCard>
      ))}

      {jobsToShow.length === 0 && (
        <p className="text-center text-gray-500">No jobs found</p>
      )}
    </div>
  );
}
