import { Tabs } from '@base-ui/react/tabs';
import { flows } from '../data/flows';
import './flow-tabs.css';

// Flow explorer: Base UI handles the tab semantics and keyboard; the look is ours (global.css .tab*, flow-tabs.css).
export default function FlowTabs() {
  return (
    <Tabs.Root defaultValue={flows[0].name}>
      <Tabs.List className="tabs-list" aria-label="Flows">
        {flows.map((f, i) => (
          <Tabs.Tab key={f.name} value={f.name} className="tab">
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>{f.name}
          </Tabs.Tab>
        ))}
        <Tabs.Indicator className="tab-indicator" />
      </Tabs.List>
      {flows.map((f) => (
        <Tabs.Panel key={f.name} value={f.name} className="tab-panel">
          <div className="flow">
            <ol className="flow-steps">
              {f.steps.map((s, i) => (
                <li key={i} data-kind={s.k.split(' ')[0].toLowerCase()}>
                  <span className="flow-k mono">{s.k}</span>
                  <span className="flow-t">{s.t}</span>
                  {s.yes && (
                    <span className="flow-split">
                      <span><span className="mono">Yes</span>{s.yes}</span>
                      <span><span className="mono">No</span>{s.no}</span>
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <aside className="flow-why">
              <span className="mono">Why it's built this way</span>
              <p>{f.why}</p>
            </aside>
          </div>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
