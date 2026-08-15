
import {
  ArrowUpRight,
  Code2,
  Info,
} from "lucide-react";


export const CoreTechSpecs: React.FC = () => {

  const specs = [
    "JWT Authentication Architecture",
    "REST API Endpoints (Signup, Login, Logout)",
  ];

  return (
    <main className="max-w-3xl mx-auto space-y-8 pt-8 sm:pt-0 bg-white text-gray-900 px-4 text-left mt-6">
      
      {/* Hero & Tech Stack Badges */}
      <section className="space-y-4">
        <div className="flex flex-wrap gap-2 text-[11px] font-mono font-bold tracking-wide">
          <span className="px-2.5 py-1 rounded-md bg-teal-50 border border-teal-200 text-teal-700 shadow-sm">
            React (Frontend UI)
          </span>
          <span className="px-2.5 py-1 rounded-md bg-gray-100 border border-gray-200 text-gray-700">
            Target Stack: Spring Boot + MySQL
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-900">
          Core Authentication Module
        </h1>

        <p className="text-base md:text-lg text-gray-600 leading-relaxed">
          Stateless Gateway — Email & Password setup to secure your MVP instantly.
        </p>

        {/* Clear Deployment & Architecture Disclaimer Banner */}
    <div className="flex items-start gap-2.5 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium max-w-xl">
  <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
  <span>
    <strong>UI Preview Note:</strong> This Vercel build runs the standalone React frontend
    with client-side mock auth state. The full Spring Boot & MySQL
    backend code is in the repository.
  </span>
</div>
      </section>

      {/* Technical Specifications Section */}
      <section className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
          Technical Specifications Included:
        </h2>
        <ul className="space-y-3">
          {specs.map((item, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="w-2 h-2 bg-emerald-500 rounded-full shrink-0" />
              <span className="font-semibold text-sm text-gray-800">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Primary Actions Section */}
      <section className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
          Explore
        </h2>

        {/* Left-Aligned GitHub Card */}
        <div>
          <a
            href="https://github.com/rani-rangari/authentication-system"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col justify-between p-6 rounded-2xl bg-purple-50/40 border border-purple-200 hover:border-purple-400 hover:bg-purple-50 transition-all duration-200 shadow-sm hover:shadow-md w-full max-w-md"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="p-2.5 rounded-xl bg-purple-100 text-purple-700 border border-purple-200">
                  <Code2 className="w-4 h-4" />
                </span>
                <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider">
                  Full Repository
                </span>
              </div>

              <h3 className="text-base font-bold text-gray-900 mb-1">
                Explore Full Source Code
              </h3>

              <p className="text-xs text-gray-600 leading-normal">
                Access full-stack React, Spring Boot & SQL code.
              </p>
            </div>

            <div className="mt-5 flex items-center gap-1.5 text-xs font-bold text-purple-700">
              <span>View Repo on GitHub</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>
        </div>
      </section>

    </main>
  );
};

export default CoreTechSpecs;
