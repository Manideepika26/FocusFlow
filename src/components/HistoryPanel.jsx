export default function HistoryPanel({ history }) {
  return (
    <div className="panel">
      <h2 className="panel-title">Session history</h2>

      {history.length === 0 ? (
        <p className="empty-hint">No sessions yet. Start your first focus block!</p>
      ) : (
        <div className="history-list">
          {[...history].reverse().map((entry) => (
            <div key={entry.id} className="history-item">
              <span className="history-mode">✦ {entry.mins}min focus</span>
              <span className="history-time">{entry.time}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}