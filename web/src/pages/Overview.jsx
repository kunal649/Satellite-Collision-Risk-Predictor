import { Link } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { headline, pipeline, report, sampleEvents } from "../data";

const tipStyle = {
  background: "#ffffff",
  border: "1px solid #e6e5e0",
  borderRadius: 8,
  fontSize: 13,
  color: "#26251e",
};

export function Overview() {
  return (
    <div className="page">
      <section className="section">
        <div className="wrap">
          <p className="kicker">ESA Kelvins · ECE minor project · {report.date}</p>
          <h1>Triage the close approach before the maneuver.</h1>
          <p className="lede">
            Conjunction messages pile up days before closest approach, when the uncertainty
            ellipsoid is still wide. This pipeline reads those sequences, keeps the same
            recall as a last-risk rule, and drops false alarms from 48 to 15 on a 1,659-event hold-out.
          </p>
          <div className="hero-actions">
            <Link to="/analytics" className="btn btn-ink">Open the results</Link>
            <Link to="/methodology" className="btn btn-text">Read the method</Link>
          </div>
        </div>
      </section>

      <section className="section" id="findings">
        <div className="wrap stack">
          <div className="grid-4">
            <article className="card">
              <div className="stat-value">0.473</div>
              <div className="stat-label">F2-score, up from 0.327. Recall is weighted twice as heavily as precision.</div>
            </article>
            <article className="card">
              <div className="stat-value">15</div>
              <div className="stat-label">False alarms on the hold-out. The last-risk baseline raised 48.</div>
            </article>
            <article className="card">
              <div className="stat-value">7 / 13</div>
              <div className="stat-label">High-risk events caught. Recall stays 0.538 for both methods.</div>
            </article>
            <article className="card">
              <div className="stat-value">0.318</div>
              <div className="stat-label">Precision, up from 0.127. About one in three alerts is a real threat.</div>
            </article>
          </div>
          <div className="split">
            <article className="featured">
              <p className="kicker" style={{ color: "#c08532" }}>Hold-out, 1,659 events</p>
              <h3>Same threats caught. Thirty-three fewer false alarms.</h3>
              <p>
                Both the naive rule (latest risk ≥ −6.0) and the F2-tuned XGBoost model detect 7 of 13
                high-risk conjunctions and miss 6. True negatives rise from 1,598 to 1,631. Accuracy
                moves from 0.967 to 0.987, and a constant “always safe” classifier would still score 0.992
                while catching nothing.
              </p>
            </article>
            <article className="card chart-card">
              <h4>False alarms and caught threats</h4>
              <div className="legend">
                <span><i className="swatch" style={{ background: "#a09c92" }} />Baseline</span>
                <span><i className="swatch" style={{ background: "#26251e" }} />XGBoost + SMOTE</span>
              </div>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={[
                  { name: "False alarms", baseline: headline.fpBaseline, model: headline.fp },
                  { name: "Caught", baseline: headline.tp, model: headline.tp },
                  { name: "Missed", baseline: headline.fn, model: headline.fn },
                ]} barGap={4}>
                  <CartesianGrid stroke="#efeee8" vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: "#807d72", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#807d72", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={tipStyle} cursor={{ fill: "#f7f7f4" }} />
                  <Bar dataKey="baseline" fill="#a09c92" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="model" fill="#26251e" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="pipeline">
        <div className="wrap">
          <p className="kicker">In-product timeline</p>
          <h2>How a conjunction is scored</h2>
          <p className="lede">Five stages, from raw CDM rows to a serialized threshold. Pastel marks stay on this timeline.</p>
          <div className="timeline" style={{ marginTop: 32 }}>
            {pipeline.map((step) => (
              <article className="timeline-row" key={step.label}>
                <span className={`pill pill-${step.pill}`}>{step.label}</span>
                <div>
                  <h4>{step.title}</h4>
                  <p>{step.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">sample_test_events.json · threshold 0.15</p>
          <h2>Verification run</h2>
          <p className="lede">
            Five events, three of them high-risk. The script flags two true threats, misses one, and raises no false alarms.
            These five rows check the software. The scientific claims sit on the 1,659-event split.
          </p>
          <div className="card" style={{ marginTop: 32, overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Actual</th>
                  <th>Probability</th>
                  <th>Prediction</th>
                  <th>Miss (m)</th>
                  <th>log10 risk</th>
                  <th>Outcome</th>
                </tr>
              </thead>
              <tbody>
                {sampleEvents.map((event) => (
                  <tr key={event.id}>
                    <td className="num">{event.id}</td>
                    <td className={event.actual === "HIGH RISK" ? "tag-high" : "tag-low"}>{event.actual}</td>
                    <td className="num">{event.probability.toFixed(4)}</td>
                    <td className={event.prediction === "HIGH RISK" ? "tag-high" : "tag-low"}>{event.prediction}</td>
                    <td className="num">{event.miss.toLocaleString()}</td>
                    <td className="num">{event.risk.toFixed(3)}</td>
                    <td>{event.outcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>The model assists the analyst. It does not fly the spacecraft.</h2>
        <Link to="/methodology" className="btn btn-primary">Read the limits</Link>
      </section>
    </div>
  );
}
