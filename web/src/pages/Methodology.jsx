import { categories, engineered, future, limitations, literature, questions, references, report } from "../data";

const contract = `artifact = joblib.load("collision_model_pipeline.joblib")
preprocessor = artifact["preprocessor"]   # median imputer + one-hot
classifier   = artifact["model"]          # XGBClassifier, SMOTE train split
tau          = artifact["threshold"]      # F2-maximized cutoff (0.15 in this run)
columns      = artifact["feature_cols"]

X = input_df.reindex(columns=columns)
p = classifier.predict_proba(preprocessor.transform(X))[:, 1]
label = "HIGH RISK" if p >= tau else "LOW RISK"`;

export function Methodology() {
  return (
    <div className="page">
      <section className="section">
        <div className="wrap">
          <p className="kicker">{report.institution} · supervised by {report.supervisor}</p>
          <h1>Method, limits, and what we would do next.</h1>
          <p className="lede">
            {report.title}. Built by {report.team.map((m) => m.name).join(", ")}, {report.date}.
            High risk means the final log collision probability is at least −6, a probability of 10⁻⁶ or higher.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2>Three questions the evaluation had to answer</h2>
          <div className="grid-3" style={{ marginTop: 32 }}>
            {questions.map((item) => (
              <article className="card" key={item.q}>
                <h4>{item.q}</h4>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap stack">
          <div>
            <p className="kicker">Table 3.1 · 103 attributes</p>
            <h2>What a conjunction message contains</h2>
          </div>
          <div className="grid-2">
            {categories.map((item) => (
              <article className="card" key={item.name}>
                <span className="badge">{item.name}</span>
                <p className="num" style={{ margin: "12px 0 8px", color: "#5a5852" }}>{item.examples}</p>
                <p>{item.meaning}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-2">
          <div>
            <p className="kicker">Table 3.2</p>
            <h2>Sequence features</h2>
            <div className="stack" style={{ marginTop: 24 }}>
              {engineered.map((item) => (
                <article className="card" key={item.name}>
                  <h4 className="num">{item.name}</h4>
                  <p className="muted" style={{ margin: "6px 0" }}>{item.definition}</p>
                  <p>{item.value}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="stack">
            <article className="card">
              <p className="kicker">Table 3.3</p>
              <h4>Class balance</h4>
              <table>
                <thead>
                  <tr>
                    <th>Split</th>
                    <th>Low</th>
                    <th>High</th>
                    <th>Prevalence</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Hold-out test</td>
                    <td className="num">1,646</td>
                    <td className="num">13</td>
                    <td className="num">0.78%</td>
                  </tr>
                  <tr>
                    <td>Demo sample</td>
                    <td className="num">2</td>
                    <td className="num">3</td>
                    <td className="num">60%</td>
                  </tr>
                </tbody>
              </table>
              <p style={{ marginTop: 16 }}>Imbalance on the test split is about 126.6 low-risk events for each high-risk event.</p>
            </article>
            <article className="card">
              <h4>Leakage rules</h4>
              <p style={{ marginTop: 8 }}>Group every CDM by event_id before the split. Fit medians, one-hot categories, and column order on train only. Run SMOTE after the split, never before. The test events stay historical records.</p>
            </article>
            <pre className="code">{`F2 = 5 · TP / (5 · TP + 4 · FN + FP)

Baseline  5·7 / (35 + 24 + 48) = 0.327
Model     5·7 / (35 + 24 + 15) = 0.473

A missed threat weighs four times a false alarm.`}</pre>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">Chapter 2</p>
          <h2>Where this sits in the literature</h2>
          <div className="card" style={{ marginTop: 32, overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>Study</th>
                  <th>Scale</th>
                  <th>What it changed here</th>
                </tr>
              </thead>
              <tbody>
                {literature.map((row) => (
                  <tr key={row.study}>
                    <td>{row.study}</td>
                    <td>{row.scale}</td>
                    <td>{row.finding}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">Chapter 6</p>
          <h2>Limits that bound the claim</h2>
          <div className="grid-3" style={{ marginTop: 32 }}>
            {limitations.map((item) => (
              <article className="card" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="kicker">Chapter 7</p>
            <h2>Conclusion</h2>
            <p className="lede">
              Sequence features, training-only SMOTE, and an F2 threshold match the last-risk baseline
              on recall (0.538) and cut false alarms by 68.75 percent, from 48 to 15. Precision moves
              from 0.127 to 0.318 and F2 from 0.327 to 0.473. The packaged pipeline is a reproducible
              triage baseline for space situational awareness, with wide margins because only 13 positive
              test events exist.
            </p>
            <div className="stack" style={{ marginTop: 28 }}>
              {future.map((item, index) => (
                <article className="card" key={item}>
                  <span className="badge">Next {index + 1}</span>
                  <p style={{ marginTop: 12 }}>{item}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="stack">
            <article className="featured">
              <h3>Responsible use</h3>
              <p>
                NASA CARA’s review of more than 450,000 CDMs found no consistent reason to replace
                physics-based screening. This model may rank a queue. It must not silence an alert or
                command a burn. High-risk and borderline events still need orbit propagation, a covariance
                realism check, and a flight-dynamics signature.
              </p>
            </article>
            <pre className="code">{contract}</pre>
            <article className="card">
              <h4>Who built what</h4>
              <div className="stack" style={{ marginTop: 12 }}>
                {report.team.map((member) => (
                  <p key={member.roll}><strong className="ink">{member.name}</strong> · {member.roll}<br />{member.role}</p>
                ))}
              </div>
            </article>
            <article className="card">
              <h4>Endpoints</h4>
              <div className="pane" style={{ marginTop: 12 }}>
                GET /health{"\n"}
                POST /predict{"\n"}
                POST /predict/batch{"\n"}
                python main.py
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="kicker">Chapter 8</p>
          <h2>References</h2>
          <ol className="stack" style={{ marginTop: 24, paddingLeft: 20 }}>
            {references.map((item) => (
              <li key={item} style={{ color: "#5a5852" }}>{item}</li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
