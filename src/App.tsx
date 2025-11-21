import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { SearchFilters } from "./components/SearchFilters";
import { JobListing } from "./components/JobListing";

export default function App() {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [salaryRange, setSalaryRange] = useState<[number, number]>([0, 500]);

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <Navigation />
      <SearchFilters 
        searchKeyword={searchKeyword}
        setSearchKeyword={setSearchKeyword}
        salaryRange={salaryRange}
        setSalaryRange={setSalaryRange}
      />
      <JobListing 
        searchKeyword={searchKeyword}
        salaryRange={salaryRange}
      />
    </div>
  );
}