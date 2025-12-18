import Link from "next/link";

export default function JobCard({ job }) {
  const { title, company, location, salary, type, emoji, category } = job;
  return (
    <div className=" bg-gray-50 rounded-lg p-8 flex justify-between items-center shadow-md transition">
      <div className="flex items-center gap-4">
        <h1 className="text-3xl">{emoji}</h1>
        <div>
          <h4 className="font-semibold text-3xl text-gray-700">{title}</h4>
          <p className="text-gray-700">{company}</p>
          <p className="text-sm text-gray-500 mt-4  space-x-6">
            <span>🏷️ {category}</span> <span>💼 {type}</span>{" "}
            <span>💰 {salary}</span>
            <span>📍 {location}</span>
          </p>
        </div>
      </div>
      <Link
        href={`/jobs/${job.id}`}
        className="bg-[#2DD4BF]  px-4 py-2 rounded text-sm font-medium"
      >
        Job Details
      </Link>
    </div>
  );
}
