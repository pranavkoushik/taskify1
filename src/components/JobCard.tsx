import { Bookmark } from "lucide-react";

interface JobCardProps {
  job: {
    date: string;
    company: string;
    title: string;
    logo: string;
    logoColor?: string;
    bgColor: string;
    tags: string[];
    rate: string;
    location: string;
    bookmarked?: boolean;
  };
}

export function JobCard({ job }: JobCardProps) {
  return (
    <div className={`${job.bgColor} rounded-3xl p-6 relative border border-gray-300`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="bg-white px-3 py-1 rounded-lg text-sm text-gray-700">
          {job.date}
        </div>
        <button className="text-gray-700 hover:text-gray-900">
          <Bookmark 
            className="w-5 h-5" 
            fill={job.bookmarked ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Company and Title */}
      <div className="mb-4">
        <div className="text-sm text-gray-700 mb-1">{job.company}</div>
        <h3 className="text-xl text-gray-900 mb-4">{job.title}</h3>
        
        {/* Company Logo */}
        <div className="absolute right-6 top-24">
          <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
            <span className={`text-2xl ${job.logoColor || 'text-white'}`}>
              {job.logo}
            </span>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6 min-h-[60px]">
        {job.tags.map((tag, index) => (
          <span 
            key={index}
            className="bg-white bg-opacity-60 px-3 py-1 rounded-full text-xs text-gray-700"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-300 border-opacity-30">
        <div>
          <div className="text-gray-900 text-lg mb-1">{job.rate}</div>
          <div className="text-gray-600 text-sm">{job.location}</div>
        </div>
        <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors">
          Details
        </button>
      </div>
    </div>
  );
}