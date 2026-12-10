const columns = [
  { name: 'To do', color: '#A995EE', cards: [['Write launch brief', 'Marketing'], ['Plan user interviews', 'Research'], ['Set sprint goals', 'Team']] },
  { name: 'In progress', color: '#48CADD', cards: [['Landing page design', 'Design'], ['Task API', 'Engineering']] },
  { name: 'Done', color: '#8DE8D0', cards: [['Project kickoff', 'Team'], ['Wireframes', 'Design'], ['Database schema', 'Engineering']] },
];

export default function Kanban3D() {
  return (
    <div className="k3d" role="img" aria-label="Three-dimensional Kanban board with tasks in To do, In progress and Done">
      <div className="k3d-board" aria-hidden="true">
        {columns.map((column) => (
          <div className="k3d-column" key={column.name} style={{ color: column.color }}>
            <b><i />{column.name}</b>
            {column.cards.map(([title, team]) => (
              <div className="k3d-card" key={title}><span>{title}</span><small>{team}</small><em /></div>
            ))}
          </div>
        ))}
        <div className="k3d-card k3d-moving"><span>Review prototype</span><small>Design</small><em /></div>
        <div className="k3d-badge">✓ Sprint on track</div>
      </div>
      <i className="k3d-orb k3d-orb-a" aria-hidden="true" /><i className="k3d-orb k3d-orb-b" aria-hidden="true" /><i className="k3d-orb k3d-orb-c" aria-hidden="true" />
    </div>
  );
}
