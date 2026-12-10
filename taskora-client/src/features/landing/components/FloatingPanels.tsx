import { ArrowUpRight, Check, Code2, Palette, Users } from 'lucide-react';

export function ResourcePanel() {
  return (
    <div className="float-panel resource-panel" aria-label="Smart resource preview">
      <div className="panel-heading"><div><span className="eyebrow">YOUR PROJECT WORKSPACE</span><h3>Project team</h3></div><ArrowUpRight size={17} /></div>
      <div className="resource-row"><span className="mini-icon mint"><Palette size={15} /></span><span><b>Product design</b><small>Landing page experience</small></span><span className="row-dot" /></div>
      <div className="resource-row"><span className="mini-icon blue"><Code2 size={15} /></span><span><b>Engineering</b><small>Task API development</small></span><span className="row-dot" /></div>
      <div className="resource-row"><span className="mini-icon slate"><Users size={15} /></span><span><b>Launch team</b><small>Release planning</small></span><span className="row-dot" /></div>
    </div>
  );
}

export function VelocityPanel() {
  return (
    <div className="float-panel velocity-panel" aria-label="Project velocity preview">
      <div className="panel-heading"><div><span className="eyebrow">TASK & PROJECT OVERVIEW</span><h3>Project progress</h3></div><span className="live-pill">LIVE</span></div>
      <div className="progress-item"><div><span>Website redesign</span><b>65%</b></div><div className="progress-track"><i style={{ width: '65%' }} /></div></div>
      <div className="progress-item"><div><span>Taskora dashboard</span><b>90%</b></div><div className="progress-track"><i style={{ width: '90%' }} /></div></div>
      <div className="success-strip"><Check size={14} /> Projects are moving on track</div>
    </div>
  );
}
