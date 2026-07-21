import { useState, useEffect } from "react";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import Footer from "../components/Footer";

function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchRepos = () => {
    setLoading(true);
    setError(null);

    fetch("https://api.github.com/users/Dhrumil1435/repos")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`GitHub API returned status ${res.status}: ${res.statusText}`);
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setRepos(data);
        } else {
          setError(data.message || "Received invalid response from server.");
        }
      })
      .catch((err) => {
        setError(err.message || "Network error. Failed to load repositories.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchRepos();
  }, []);

  const filteredRepos = repos.filter((repo) => {
    const term = searchTerm.toLowerCase();
    const nameMatch = repo.name ? repo.name.toLowerCase().includes(term) : false;
    const descMatch = repo.description ? repo.description.toLowerCase().includes(term) : false;
    return nameMatch || descMatch;
  });

  return (
    <div className="page-wrapper">
      <div className="content-container">
        <div className="section">
          <h2>Projects</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>
            Fetched dynamically from GitHub API
          </p>

          {!loading && !error && (
            <div className="search-box">
              <input
                type="text"
                className="search-input"
                placeholder="Search repositories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          )}

          {loading && <Spinner />}

          {!loading && error && (
            <ErrorMessage message={error} onRetry={fetchRepos} />
          )}

          {!loading && !error && filteredRepos.length === 0 && (
            <p>No repositories found matching "{searchTerm}".</p>
          )}

          {!loading && !error && filteredRepos.length > 0 && (
            <div className="repo-grid">
              {filteredRepos.map((repo) => (
                <div className="repo-card" key={repo.id}>
                  <div>
                    <h3 className="repo-name">{repo.name}</h3>
                    <p className="repo-desc">
                      {repo.description || "No description provided."}
                    </p>
                  </div>

                  <div className="repo-meta">
                    <span className="repo-stars">⭐ {repo.stargazers_count}</span>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on GitHub ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer email="dhrumil@example.com" />
    </div>
  );
}

export default Projects;