"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { BsBriefcaseFill } from "react-icons/bs";
import { IoPersonAddOutline } from "react-icons/io5";
import { HiOfficeBuilding } from "react-icons/hi";
import { FaSpotify, FaSlack, FaBriefcase } from "react-icons/fa";
import { SiAdobe, SiAsana, SiLinear } from "react-icons/si";
import { Jobitems } from "./Jobitems";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Jobs", path: "/Jobs" },
  { name: "About Us ", path: "/About" },
  { name: "Contact Us", path: "/Contact" },
];
export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const query = searchParams.get("q") || "";
  const locationQ = searchParams.get("location") || "";
  const categoryQ = searchParams.get("category") || "";

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");

  const locations = [...new Set(Jobitems.map((job) => job.location))];
  const categories = [...new Set(Jobitems.map((job) => job.category))];

  useEffect(() => {
    setSearch(query);
    setLocation(locationQ);
    setCategory(categoryQ);
  }, [query, locationQ, categoryQ]);

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (search) params.set("q", search);
    if (location) params.set("location", location);
    if (category) params.set("category", category);

    router.push(`/?${params.toString()}`);
  };

  return (
    <div className=" ">
      <nav className="container mx-auto py-8   flex  justify-between">
        <div className="flex items-center text-2xl gap-4">
          <FaBriefcase />
          <h2 className=" font bold ">Job Hunt</h2>
        </div>

        <div className="flex justify-between gap-6">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              {item.name}
            </Link>
          ))}
        </div>

        <div className="space-x-6">
          <Link href="/login">Login</Link>
          <Link href="/register" className="bg-[#2DD4BF] rounded-lg px-3 py-2">
            Register
          </Link>
        </div>
      </nav>
      {pathname === "/" && (
        <div className="flex flex-col items-center py-8 bg-gray-600 ">
          <h2 className="text-5xl font-bold">
            Find your dream job or hire top talent
          </h2>
          <p className="text-lg my-3">
            Connecting Talent with Oppurtunity:Your Gateway to career success
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-0 overflow-hidden rounded-xl bg-white shadow-lg">
            <input
              className="w-full md:w-[280px] px-2 py-4 text-sm text-gray-700 outline-none"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Job Title or Company"
            />
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full md:w-[200px] px-2 py-4 text-sm text-gray-700 outline-none border-l"
            >
              <option value=""> Locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc.toLowerCase()}>
                  {loc}
                </option>
              ))}
            </select>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full md:w-[200px] mx-2 px-2 py-4 text-sm text-gray-700 outline-none border-l"
            >
              <option>Select Category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat.toLowerCase()}>
                  {cat}
                </option>
              ))}
            </select>
            <button
              onClick={handleSearch}
              className="flex w-full md:w-auto items-center justify-center gap-2 bg-[#2DD4BF] px-4 py-4 text-sm font-medium text-white cursor-pointer"
            >
              🔍 Search Job
            </button>
          </div>
          <div className="flex mt-12 justify-between items-center space-x-16">
            <div className="flex items-center gap-4">
              <BsBriefcaseFill className="bg-[#2DD4BF] rounded-full p-4 h-16 w-16" />

              <div>
                <p className="text-xl font-bold">25,850</p>
                <p>Jobs</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <IoPersonAddOutline className="bg-[#2DD4BF] rounded-full p-4 h-16 w-16" />

              <div>
                <p className="text-xl font-bold">10,250</p>
                <p>Candidates</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <HiOfficeBuilding className="bg-[#2DD4BF] rounded-full p-4 h-16 w-16" />

              <div>
                <p className="text-xl font-bold">18,400</p>
                <p>Companies</p>
              </div>
            </div>
          </div>
          <div className="flex text-3xl mt-16 justify-between  container">
            <div className="flex items-center gap-3 ">
              <FaSpotify className="w-12 h-12" />
              <p>Spotify</p>
            </div>
            <div className="flex items-center gap-3 ">
              <FaSlack className="w-12 h-12" />
              <p>Slack</p>
            </div>
            <div className="flex items-center gap-3 ">
              <SiAdobe className="w-12 h-12" />
              <p>Adobe</p>
            </div>
            <div className="flex items-center gap-3 ">
              <SiAsana className="w-12 h-12" />
              <p>asana</p>
            </div>
            <div className="flex items-center gap-3 ">
              <SiLinear className="w-12 h-12" />
              <p>Linear</p>
            </div>
          </div>
        </div>
      )}

      {pathname === "/Jobs" && (
        <div className="text-center py-8 text-4xl font-bold">Jobs</div>
      )}
      {pathname.startsWith("/Jobs/") && (
        <div className="text-center py-8 text-4xl font-bold">Job Details</div>
      )}

      {pathname === "/About" && (
        <div className="text-center py-8 text-4xl font-bold">About Us</div>
      )}
      {pathname === "/Contact" && (
        <div className="text-center py-8 text-4xl font-bold">Contact Us</div>
      )}
    </div>
  );
}
