import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import { FaAppStoreIos, FaGithub, FaGooglePlay, FaPhp, FaPlay } from "react-icons/fa";
import { SiLaravel } from "react-icons/si";
import "swiper/css";

import { projects } from "../../data/projects.js";

const PUBLISHED = "On the stores";

const categories = [
  "All",
  PUBLISHED,
  "Flutter",
  "Full-Stack",
  "Firebase",
  "E-Commerce",
  "Game",
  "AI",
  "Tool",
  "Web",
];

const linkTypes = [
  { key: "googlePlay", label: "Google Play", Icon: FaGooglePlay, primary: true },
  { key: "appStore", label: "App Store", Icon: FaAppStoreIos, primary: true },
  { key: "video", label: "Demo", Icon: FaPlay },
  { key: "github", label: "GitHub", Icon: FaGithub },
];

const coverIcons = {
  laravel: { Icon: SiLaravel, className: "text-red-500" },
  php: { Icon: FaPhp, className: "text-indigo-300" },
};

const statuses = {
  live: { label: "Live", dot: "bg-green-400" },
  development: { label: "In development", dot: "bg-yellow-400" },
};

function Cover({ project, className = "", padding = "p-4" }) {
  const cover = coverIcons[project.icon];
  const isPhoto = project.imageFit === "cover";

  return (
    <div
      className={`flex items-center justify-center overflow-hidden bg-gray-800 ${className}`}
      style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
    >
      {cover ? (
        <cover.Icon className={`text-7xl ${cover.className}`} aria-hidden="true" />
      ) : (
        <img
          src={project.image}
          alt={`${project.title} logo`}
          loading="lazy"
          className={`w-full h-full ${isPhoto ? "object-cover" : `object-contain ${padding}`}`}
        />
      )}
    </div>
  );
}

function Status({ status }) {
  const info = statuses[status];
  if (!info) return null;

  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs text-gray-200">
      <span className={`w-2 h-2 rounded-full ${info.dot}`}></span>
      {info.label}
    </span>
  );
}

function ProjectLinks({ project }) {
  const available = linkTypes.filter(({ key }) => project.links[key]);
  if (available.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {available.map((link) => (
        <a
          key={link.key}
          href={project.links[link.key]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} - ${link.label}`}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition ${
            link.primary
              ? "bg-red-700 border-red-700 text-white hover:bg-red-600"
              : "border-gray-600 text-gray-200 hover:bg-gray-700"
          }`}
        >
          <link.Icon aria-hidden="true" />
          {link.label}
        </a>
      ))}
    </div>
  );
}

function matchesCategory(project, category) {
  if (category === "All") return true;
  if (category === PUBLISHED) return project.status === "live";
  return project.categories.includes(category);
}

function matchesSearch(project, term) {
  const query = term.trim().toLowerCase();
  return [project.title, project.description, ...project.categories, ...project.tech]
    .join(" ")
    .toLowerCase()
    .includes(query);
}

export default function ProjectsGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("Newest");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProjects = projects
    .filter((p) => matchesCategory(p, activeCategory) && matchesSearch(p, searchTerm))
    .sort((a, b) =>
      sortOrder === "Newest" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)
    );

  return (
    <div className="w-full min-w-0 mt-10 md:mt-0 mx-auto px-2 md:px-12 py-8">
      {/* Featured */}
      <h1 className="text-2xl font-[Sora] font-semibold mb-4">
        Featured Projects <span className="text-red-700">.</span>
      </h1>
      <div className="mb-12">
        <Swiper
          modules={[Autoplay, FreeMode]}
          spaceBetween={20}
          breakpoints={{
            0: { slidesPerView: 1.1 },
            640: { slidesPerView: 1.6 },
            1024: { slidesPerView: 2.3 },
            1280: { slidesPerView: 2.6 },
          }}
          loop={true}
          freeMode={true}
          autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          speed={1000}
        >
          {projects
            .filter((p) => p.featured)
            .map((proj) => (
              <SwiperSlide key={proj.id} style={{ height: "auto" }}>
                <div className="h-full flex gap-4 p-4 rounded-xl shadow-lg bg-gradient-to-br from-gray-800 to-gray-900">
                  <Cover
                    project={proj}
                    padding="p-1"
                    className="w-24 h-24 shrink-0 rounded-xl"
                  />
                  <div className="flex-1 min-w-0 flex flex-col">
                    <h2 className="text-white text-base font-semibold leading-snug">
                      {proj.title}
                    </h2>
                    <Status status={proj.status} />
                    <p className="text-gray-300 text-xs line-clamp-3 mt-1 mb-3">
                      {proj.description}
                    </p>
                    <div className="mt-auto">
                      <ProjectLinks project={proj} />
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
        </Swiper>
      </div>

      {/* Search + Sort + Categories */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start lg:justify-between gap-4 mb-8">
        <div className="flex flex-col md:flex-row items-center gap-3">
          <input
            type="text"
            placeholder="Search project"
            aria-label="Search project"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-3 py-1.5 rounded-md border border-gray-600 bg-transparent text-gray-200 placeholder-gray-400 text-sm focus:outline-none focus:border-red-500 w-64"
          />

          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-xs">Sort</span>
            <div className="flex rounded-full border border-gray-600 overflow-hidden">
              {["Newest", "Oldest"].map((opt) => (
                <button
                  key={opt}
                  onClick={() => setSortOrder(opt)}
                  className={`px-4 py-1.5 text-sm transition ${
                    sortOrder === opt
                      ? "bg-red-700 text-white"
                      : "bg-transparent text-gray-300 hover:bg-gray-700"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center lg:justify-end gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 text-sm rounded-full border transition ${
                activeCategory === cat
                  ? "bg-red-700 text-white border-red-700"
                  : "bg-transparent text-gray-300 border-gray-600 hover:bg-gray-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredProjects.length === 0 && (
        <p className="text-center text-gray-400 py-12">No projects match your search.</p>
      )}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((proj) => (
          <article
            key={proj.id}
            className="flex flex-col rounded-lg overflow-hidden shadow-md bg-gradient-to-br from-gray-800 to-gray-900 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <Cover project={proj} className="w-full h-40" />

            <div className="p-4 flex flex-col flex-1">
              <div className="flex items-center justify-between gap-3 text-xs text-gray-400 mb-1">
                <span>{proj.year}</span>
                <Status status={proj.status} />
              </div>
              <h2 className="text-white text-base font-semibold mb-1">{proj.title}</h2>
              <p className="text-gray-300 text-sm">{proj.description}</p>
              <p className="text-gray-400 text-xs mt-2 mb-4">{proj.tech.join(" · ")}</p>
              <div className="mt-auto">
                <ProjectLinks project={proj} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
