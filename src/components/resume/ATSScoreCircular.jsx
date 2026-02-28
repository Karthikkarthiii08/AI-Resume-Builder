import { useResumeStore } from '../../store/resumeStore';
import './ATSScoreCircular.css';

function ATSScoreCircular() {
  const store = useResumeStore();
  const { score, suggestions } = store.calculateATSScore();

  // Determine status based on score
  let status = 'needs-work';
  let statusText = 'Needs Work';
  let statusColor = '#ef4444';

  if (score >= 71) {
    status = 'strong';
    statusText = 'Strong Resume';
    statusColor = '#10b981';
  } else if (score >= 41) {
    status = 'getting-there';
    statusText = 'Getting There';
    statusColor = '#f59e0b';
  }

  // Calculate circle progress
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="ats-score-circular">
      <div className="score-header">
        <h3>ATS Readiness Score</h3>
      </div>

      <div className="score-circle-container">
        <svg className="score-circle" width="180" height="180">
          {/* Background circle */}
          <circle
            className="circle-bg"
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="12"
          />
          {/* Progress circle */}
          <circle
            className={`circle-progress ${status}`}
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke={statusColor}
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 90 90)"
          />
        </svg>
        <div className="score-content">
          <div className="score-number">{score}</div>
          <div className="score-max">/100</div>
        </div>
      </div>

      <div className={`score-status ${status}`}>
        {statusText}
      </div>

      {suggestions.length > 0 && (
        <div className="score-suggestions">
          <h4>Improve Your Score</h4>
          <ul>
            {suggestions.map((suggestion, index) => (
              <li key={index}>
                <span className="suggestion-text">{suggestion.text}</span>
                <span className="suggestion-points">+{suggestion.points}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ATSScoreCircular;
