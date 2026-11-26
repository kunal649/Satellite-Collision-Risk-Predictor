import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import { confusion, demoMetrics, features, headline, metricsComparison, sampleEvents } from "../data";
import { EncounterScene } from "../viz/EncounterScene";

const tipStyle = {
  background: "#ffffff",
  border: "1px solid #e6e5e0",
  borderRadius: 8,
  fontSize: 13,
  color: "#26251e",
};

export function Analytics() {
  const [eventId, setEventId] = useState(sampleEvents[0].id);
  const [query, setQuery] = useState("");
  const event = sampleEvents.find((item) => item.id === eventId) ?? sampleEvents[0];

  const filteredFeatures = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return features;
    return features.filter((item) =>
      `${item.name} ${item.category} ${item.note}`.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="page">
      <section className="section">
        <div className="wrap">
          <p className="kicker">Chapter 5 · hold-out evaluation</p>
          <h1>What the test set actually did.</h1>
          <p className="lede">
            1,646 routine passes and 13 high-risk conjunctions. Imputers, SMOTE samples, and the
            threshold sweep never saw these events. Charts below use the published counts.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-2">
          <article className="card chart-card">
            <h4>Precision, recall, F2, accuracy</h4>
            <p className="chart-note">Naive last-risk versus F2-tuned XGBoost + SMOTE.</p>
            <div className="legend">
              <span><i className="swatch" style={{ background: "#a09c92" }} />Baseline</span>
              <span><i className="swatch" style={{ background: "#26251e" }} />Model</span>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={metricsComparison} barGap={6}>
                <CartesianGrid stroke="#efeee8" vertical={false} />
                <XAxis dataKey="metric" tick={{ fill: "#807d72", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 1]} tick={{ fill: "#807d72", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tipStyle} cursor={{ fill: "#f7f7f4" }} />
                <Bar dataKey="baseline" fill="#a09c92" radius={[4, 4, 0, 0]} />
                <Bar dataKey="model" fill="#26251e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </article>
          <article className="card chart-card">
            <h4>Confusion counts</h4>
            <p className="chart-note">TN 1,631 · FP 15 · FN 6 · TP 7. Baseline FP was 48.</p>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={confusion} layout="vertical" margin={{ left: 24 }}>
                <CartesianGrid stroke="#efeee8" horizontal={false} />
                <XAxis type="number" tick={{ fill: "#807d72", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="label" width={120} tick={{ fill: "#5a5852", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tipStyle} cursor={{ fill: "#f7f7f4" }} />
                <Bar dataKey="baseline" fill="#a09c92" radius={[0, 4, 4, 0]} />
                <Bar dataKey="model" fill="#26251e" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack">
          <div className="split">
            <div>
              <p className="kicker">Table 5.3</p>
              <h2>Twelve features that carry the split gain.</h2>
              <p className="lede">Latest risk is about nine times the next feature. All four engineered sequence attributes appear in this list.</p>
            </div>
            <label>
              <span className="kicker">Filter</span>
              <input
                className="input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search risk, covariance, debris…"
                aria-label="Filter features"
              />
            </label>
          </div>
          <article className="card chart-card">
            <ResponsiveContainer width="100%" height={Math.max(280, filteredFeatures.length * 36)}>
              <BarChart data={filteredFeatures} layout="vertical" margin={{ left: 16, right: 16 }}>
                <CartesianGrid stroke="#efeee8" horizontal={false} />
                <XAxis type="number" domain={[0, 0.34]} tick={{ fill: "#807d72", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={170} tick={{ fill: "#26251e", fontSize: 12, fontFamily: "JetBrains Mono, monospace" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={tipStyle}
                  cursor={{ fill: "#f7f7f4" }}
                  formatter={(value, _name, item) => [Number(value).toFixed(3), item.payload.note]}
                />
                <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                  {filteredFeatures.map((item) => (
                    <Cell key={item.name} fill={item.rank === 1 ? "#26251e" : "#807d72"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            {filteredFeatures.length === 0 && <p className="chart-note">No feature matches that filter.</p>}
          </article>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">sample_test_events.json · relative RTN position</p>
          <h2>Close approach in the target frame.</h2>
          <p className="lede">
            The ink sphere is the protected satellite. The second sphere is the chaser. Its direction is the latest relative position in radial, normal, and transverse meters, drawn at a common scale so each encounter fills the frame. Drag to orbit. The arrow follows relative velocity. Color is the model’s call at τ = {headline.threshold}. Miss distance stays in meters in the caption.
          </p>
          <article className="card scene-shell" style={{ marginTop: 32 }}>
            <div className="scene-head">
              <div>
                <h4>Event {event.id}</h4>
                <p className="muted" style={{ marginTop: 8 }}>
                  Miss {event.miss.toLocaleString()} m · relative speed {event.speed.toLocaleString()} m/s ·{" "}
                  {event.tcaDays.toFixed(2)} days to TCA · {event.cdm} CDMs · log10 risk {event.risk.toFixed(3)}
                </p>
                <p style={{ marginTop: 8 }}>
                  <span className={event.prediction === "HIGH RISK" ? "tag-high" : "tag-low"}>{event.prediction}</span>
                  <span className="muted"> · probability {event.probability.toFixed(4)} · {event.outcome}</span>
                </p>
              </div>
              <div className="event-switch">
                {sampleEvents.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={item.id === event.id ? "on" : ""}
                    onClick={() => setEventId(item.id)}
                  >
                    {item.id}
                  </button>
                ))}
              </div>
            </div>
            <div className="scene-canvas">
              <EncounterScene event={event} />
            </div>
            <div className="pane" style={{ margin: 16 }}>
              R {event.r.toFixed(1)} m · T {event.t.toFixed(1)} m · N {event.n.toFixed(1)} m
              {"  "}· vR {event.vr.toFixed(1)} · vT {event.vt.toFixed(1)} · vN {event.vn.toFixed(1)} m/s
              {"  "}· target SMA {event.tSma.toFixed(1)} km · chaser SMA {event.cSma.toFixed(1)} km
              {"  "}· inclinations {event.tInc.toFixed(2)}° / {event.cInc.toFixed(2)}°
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-2">
          <article className="card chart-card">
            <h4>Demo events: miss distance and log risk</h4>
            <p className="chart-note">High-risk labels sit near the −6 operational line. The two safe passes are far below it.</p>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart margin={{ left: 8, right: 8, bottom: 8 }}>
                <CartesianGrid stroke="#efeee8" />
                <XAxis
                  dataKey="miss"
                  name="Miss distance"
                  unit=" m"
                  tick={{ fill: "#807d72", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  label={{ value: "Miss distance (m)", position: "bottom", fill: "#807d72", fontSize: 12 }}
                />
                <YAxis
                  dataKey="risk"
                  name="log10 risk"
                  tick={{ fill: "#807d72", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <ZAxis range={[80, 80]} />
                <Tooltip
                  contentStyle={tipStyle}
                  formatter={(value, name) => [typeof value === "number" ? value.toFixed(3) : value, name]}
                  labelFormatter={(_, payload) => (payload?.[0] ? `Event ${payload[0].payload.id}` : "")}
                />
                <Scatter data={sampleEvents}>
                  {sampleEvents.map((item) => (
                    <Cell key={item.id} fill={item.actual === "HIGH RISK" ? "#cf2d56" : "#1f8a65"} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </article>
          <article className="card">
            <h4>Five-event software check</h4>
            <p className="muted" style={{ margin: "8px 0 16px" }}>
              Table 5.4. Positive prevalence here is 60 percent, so these scores are not the benchmark.
            </p>
            <table>
              <tbody>
                {demoMetrics.map((row) => (
                  <tr key={row.metric}>
                    <td>{row.metric}</td>
                    <td className="num">{row.value}</td>
                    <td className="muted">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>
        </div>
      </section>
    </div>
  );
}
