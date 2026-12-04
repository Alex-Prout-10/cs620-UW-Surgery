import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Understanding Your Adrenal Glands | UW Endocrine Surgery',
  description:
    'A patient education guide to adrenal glands, adrenal nodules, hormone testing, and adrenal surgery.',
};

const hormoneRows = [
  {
    part: 'Adrenal Cortex (Outer Layer)',
    hormone: 'Aldosterone',
    function:
      'Controls blood pressure by balancing sodium and potassium levels in your blood. Higher sodium retention raises blood pressure.',
  },
  {
    part: 'Adrenal Cortex (Middle Layer)',
    hormone: 'Cortisol ("Stress Hormone")',
    function:
      'Helps your body meet increased physical demands by regulating metabolism, blood sugar, blood pressure, bone health, connective tissue, kidneys, and immune function.',
  },
  {
    part: 'Adrenal Cortex (Inner Layer)',
    hormone: 'Androgens (Sex Steroids)',
    function:
      'Contributes to secondary sexual characteristics such as facial hair growth and breast development.',
  },
  {
    part: 'Adrenal Medulla (Inner Center)',
    hormone: 'Epinephrine & Norepinephrine',
    function:
      'Your "fight-or-flight" adrenaline hormones. They increase heart rate and blood pressure in response to acute stress.',
  },
];

type HormoneCondition = {
  name: string;
  hormone: string;
  description: string;
  note?: string;
};

const conditions: HormoneCondition[] = [
  {
    name: "Primary Hyperaldosteronism (Conn's Syndrome)",
    hormone: 'Aldosterone',
    description:
      'Causes the body to retain sodium and lose potassium. Often leads to high blood pressure that is hard to control even with multiple medications, along with low potassium (hypokalemia), which can cause muscle weakness and fatigue.',
  },
  {
    name: "Cushing's Syndrome",
    hormone: 'Cortisol',
    description:
      'Over time, high cortisol can cause weight gain (especially in the midsection and upper back/neck), a rounded face, thinning skin, purple abdominal stretch marks (striae), high blood pressure, high blood sugar, and bone loss.',
    note:
      'Mild excess cortisol without obvious physical signs (Mild Autonomous Cortisol Secretion) can still raise long-term risks for heart disease and worsening diabetes.',
  },
  {
    name: 'Pheochromocytoma',
    hormone: 'Adrenaline (Epinephrine / Norepinephrine)',
    description:
      'Originates in the inner adrenal medulla. Excess adrenaline can trigger severe spikes in blood pressure, headaches, a racing or irregular heartbeat, heavy sweating, chest pain, and sudden feelings of panic, increasing heart attack and stroke risk.',
  },
];

const surgerySteps = [
  {
    title: 'Pre-Surgery Preparation',
    description:
      'Depending on the type of nodule you have, you may need to take specific short-term medications before surgery to safely balance your hormones and blood pressure. You will stop taking these right after your operation.',
  },
  {
    title: 'Minimally Invasive Approach',
    description:
      'Most adrenal surgeries use small incisions, long instruments, and a tiny camera (performed either laparoscopically or robotically). Depending on your anatomy and nodule, your surgeon will place the incisions either on the front of your abdomen or through your back.',
  },
  {
    title: 'Anesthesia & Procedure Length',
    description:
      'You will be completely asleep under general anesthesia. The operation typically takes a couple of hours.',
  },
  {
    title: 'Hospital Stay',
    description:
      'Most patients stay in the hospital for just one night before going home.',
  },
  {
    title: 'Recovery & Return to Normal Activities',
    description:
      'Mild to moderate soreness is normal for the first few days. Most patients return to their everyday routines within 1 to 2 days and are back at work in about a week, though heavy lifting is restricted for at least 2 weeks.',
  },
];

export default function AdrenalGuidePage() {
  return (
    <article className="adrenal-guide-page">
      <header className="adrenal-guide-hero">
        <p className="adrenal-guide-kicker">UW Endocrine Surgery | Patient Education Guide</p>
        <h1>Understanding Your Adrenal Glands</h1>
        <p className="adrenal-guide-subtitle">
          What they do, what an adrenal nodule means, and what to expect from evaluation or surgery
        </p>
      </header>

      <nav className="adrenal-guide-contents" aria-label="Guide contents">
        <span>On this page</span>
        <a href="#adrenal-glands">The adrenal glands</a>
        <a href="#adrenal-nodule">Adrenal nodules</a>
        <a href="#hormone-conditions">Hormone conditions</a>
        <a href="#adrenal-surgery">Surgery</a>
      </nav>

      <section className="adrenal-guide-section" id="adrenal-glands" aria-labelledby="adrenal-glands-heading">
        <div className="adrenal-guide-section-heading">
          <span>01</span>
          <h2 id="adrenal-glands-heading">What Are the Adrenal Glands?</h2>
        </div>
        <div className="adrenal-guide-intro-layout">
          <div className="adrenal-guide-prose">
            <p>
              Each person has two adrenal glands located in the back of the abdomen, sitting right on top of each kidney. They are typically butterfly-shaped and measure about 1 to 2 inches in length.
            </p>
            <p>
              Although small, these glands produce essential hormones that regulate blood pressure, metabolism, blood sugar, and your body&apos;s response to stress. Each gland is made up of two main parts: the outer adrenal cortex (which has three distinct layers) and the inner adrenal medulla.
            </p>
          </div>
          <figure className="adrenal-guide-figure adrenal-guide-figure--location">
            <Image
              src="/adrenal-guide-gland-location.png"
              alt="Illustration of the adrenal glands sitting above the kidneys, with nearby blood vessels labeled."
              width={291}
              height={281}
              sizes="(max-width: 760px) 100vw, 320px"
            />
            <figcaption>Location of the adrenal glands on top of the kidneys</figcaption>
          </figure>
        </div>

        <div className="adrenal-guide-table-wrap" role="region" aria-label="Adrenal gland hormones and their functions" tabIndex={0}>
          <table className="adrenal-guide-table">
            <thead>
              <tr>
                <th scope="col">Part of the Gland</th>
                <th scope="col">Hormones Produced</th>
                <th scope="col">What These Hormones Do</th>
              </tr>
            </thead>
            <tbody>
              {hormoneRows.map((row) => (
                <tr key={row.part}>
                  <th scope="row">{row.part}</th>
                  <td>{row.hormone}</td>
                  <td>{row.function}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <figure className="adrenal-guide-figure adrenal-guide-figure--layers">
          <Image
            src="/adrenal-guide-gland-layers.png"
            alt="Cross-section of the adrenal gland showing the cortex layers and inner medulla."
            width={1985}
            height={996}
            sizes="(max-width: 900px) 100vw, 920px"
          />
          <figcaption>Cross-section of the adrenal gland showing the three layers of the outer cortex and the inner medulla</figcaption>
        </figure>
      </section>

      <section className="adrenal-guide-section" id="adrenal-nodule" aria-labelledby="adrenal-nodule-heading">
        <div className="adrenal-guide-section-heading">
          <span>02</span>
          <h2 id="adrenal-nodule-heading">What Is an Adrenal Incidentaloma?</h2>
        </div>
        <div className="adrenal-guide-prose">
          <p>
            An adrenal incidentaloma is a small lump, spot, or nodule found on an adrenal gland by accident during a CT or MRI scan ordered for a completely unrelated reason. They are quite common, seen in about 5% to 10% of people undergoing abdominal imaging. The goal of follow-up testing is simply to determine whether the nodule is harmless or if you would benefit from having the affected gland removed.
          </p>
        </div>

        <h3 className="adrenal-guide-subheading">The Two Main Questions Your Doctor Will Answer</h3>
        <div className="adrenal-guide-question-grid">
          <article className="adrenal-guide-question-card">
            <span>01</span>
            <h4>Is the nodule cancerous?</h4>
            <p>
              Almost always, no. Over 95% of adrenal nodules are benign (non-cancerous), and nearly 99% of nodules smaller than 4 cm are benign. Adrenal cancer is extremely rare (about 1 in a million people) and is evaluated based on size and appearance on a CT scan.
            </p>
          </article>
          <article className="adrenal-guide-question-card">
            <span>02</span>
            <h4>Is the nodule functional (making extra hormones)?</h4>
            <p>
              About 20% of nodules produce excess adrenal hormones that can cause health issues over time. A specialized set of blood tests is the primary way doctors check hormone activity.
            </p>
          </article>
        </div>
      </section>

      <section className="adrenal-guide-section" id="hormone-conditions" aria-labelledby="hormone-conditions-heading">
        <div className="adrenal-guide-section-heading">
          <span>03</span>
          <h2 id="hormone-conditions-heading">Hormone Conditions Doctors Test For</h2>
        </div>
        <div className="adrenal-guide-prose">
          <p>
            If blood or urine tests suggest your nodule is producing too much of a hormone, your care team evaluates for three specific conditions:
          </p>
        </div>
        <div className="adrenal-guide-condition-list">
          {conditions.map((condition) => (
            <article className="adrenal-guide-condition" key={condition.name}>
              <div className="adrenal-guide-condition-heading">
                <h3>{condition.name}</h3>
                <p><span>Excess hormone</span>{condition.hormone}</p>
              </div>
              <p>{condition.description}</p>
              {condition.note && <p className="adrenal-guide-note"><strong>Note:</strong> {condition.note}</p>}
            </article>
          ))}
        </div>
      </section>

      <section className="adrenal-guide-section" id="adrenal-surgery" aria-labelledby="adrenal-surgery-heading">
        <div className="adrenal-guide-section-heading">
          <span>04</span>
          <h2 id="adrenal-surgery-heading">What to Expect If You Need Surgery</h2>
        </div>
        <div className="adrenal-guide-prose">
          <p>
            If your doctors recommend removing the adrenal gland and nodule, modern adrenal surgery is typically straightforward and minimally invasive:
          </p>
        </div>
        <ol className="adrenal-guide-surgery-list">
          {surgerySteps.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <p className="adrenal-guide-disclaimer">
        For educational purposes only. Please discuss your specific test results and care plan with your doctor.
      </p>
    </article>
  );
}
