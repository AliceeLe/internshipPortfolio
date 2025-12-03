import { useState } from 'react';
import projectsRaw from './projectData.json';
import './App.css';
import './index.css';

// Helpers to normalize project fields
function normalizeProjects(projects) {
  return projects
    .filter(p => !String(p["Hidden"]).trim())
    .map(data => {
      // Heuristic for DS/ML
      const typeGuess = (/data|ml|regress|network|deep|neural|predict|analysis|learning|nlp|classification|cnn|rnn|pytorch|tensorflow|statistics|analytics|dashboard/i.test(data["Category "] + data["Tech stack "]))
        ? 'DS/ML' : 'SWE';
      return {
        name: data["Project Name"],
        techStack: (data["Tech stack "] || '').trim(),
        category: (data["Category "] || typeGuess),
        class: (data["Class "] || '').trim(),
        shortDescription: data["Project Description (Short)"] || '',
        longDescription: data["Project Description (Long)"] || '',
        type: typeGuess,
      };
    });
}

function AboutMe() {
  return (
    <section className="relative max-w-3xl mx-auto py-12 mb-10 rounded-xl overflow-hidden bg-gradient-to-br from-blue-100 via-indigo-100 to-blue-50 shadow-xl border border-blue-200 flex flex-col items-center text-center">
      <div className="w-24 h-24 rounded-full flex items-center justify-center text-5xl bg-blue-200 border-4 border-white shadow-lg mb-4 mt-2">
        <span role="img" aria-label="profile">👩🏻‍💻</span>
      </div>
      <h1 className="text-5xl sm:text-6xl font-black text-blue-900 mb-2 tracking-tight">Alice Le</h1>
      <h2 className="text-2xl text-indigo-600 mb-4 font-semibold">Stat/ML, CS Junior @ CMU</h2>
      <div className="max-w-xl mx-auto">
        <p className="mb-2 text-lg text-gray-700 leading-relaxed">
          I am a passionate SWE/DS/ML engineer with experience building end-to-end systems, tackling web, data, and ML problems, and communicating through analytics and technology.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Add academic background, research or leadership roles, and a line about your software or ML journey here to make it stand out more. Feel free to customize this section to truly reflect your unique story, interests, and career focus.
        </p>
      </div>
    </section>
  );
}

function App() {
  const [projects] = useState(() => normalizeProjects(projectsRaw));
  const [modalProject, setModalProject] = useState(null);

  return (

    <div className="min-h-screen bg-white text-gray-900">
      <AboutMe className="border-solid"/>

      {/* Projects Section */}
      <section className="max-w-6xl mx-auto py-4">
        <h2 className="text-2xl font-semibold mb-4">Featured Projects</h2>
        {/* Grid for Projects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.length === 0 ? (
            <div>Loading projects…</div>
          ) : (
            projects.map((project, idx) => (
              <div
                key={project.name + idx}
                className={`rounded border shadow-md hover:shadow-lg p-4 cursor-pointer flex flex-col gap-2 
                  ${project.type === 'DS/ML' ? 'border-blue-400 bg-blue-50' : 'border-green-300 bg-green-50'}`}
                onClick={() => setModalProject(project)}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-lg">{project.name}</span>
                  <span className={`inline-block px-2 py-1 text-xs rounded uppercase ml-3 ${project.type === 'DS/ML' ? 'bg-blue-200 text-blue-800' : 'bg-green-100 text-green-700'}`}>{project.type}</span>
                </div>
                <div className="text-gray-700 mt-1">{project.shortDescription}</div>
                <div className="mt-2 text-xs text-gray-500">{project.techStack} {!!project.class && <span className="ml-2">({project.class})</span>}</div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Modal popup for project details */}
      {modalProject && (
        <div className="fixed z-40 inset-0 bg-black bg-opacity-60 flex items-center justify-center" onClick={() => setModalProject(null)}>
          <div
            className="bg-white rounded shadow-xl max-w-lg w-full p-6 relative"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 p-2 text-gray-400 hover:text-black"
              onClick={() => setModalProject(null)}
              title="Close"
            >
              &times;
            </button>
            <h3 className="text-2xl font-bold mb-2">{modalProject.name}</h3>
            <div className="mb-3 text-xs uppercase text-gray-400">{modalProject.category} {!!modalProject.class && <>— {modalProject.class}</>}</div>
            <div className="mb-2 text-gray-800 whitespace-pre-line">{modalProject.longDescription}</div>
            {/* Link if present */}
            {modalProject.link && (
              <div className="mt-4">
                <a href={modalProject.link} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-bold">Visit Project Website</a>
              </div>
            )}
            <div className="mt-4 text-xs text-gray-500">Stack: {modalProject.techStack}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
