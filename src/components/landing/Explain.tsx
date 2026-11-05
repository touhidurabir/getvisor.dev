import { ConfigMock } from "./ConfigMock";
import section from "./Section.module.css";

export function Explain() {
  return (
    <section aria-labelledby="explain-title" className={`${section.section} ${section.split}`}>
      <div className={section.copy}>
        <span className="num">02</span>
        <h2 id="explain-title" className={`disp ${section.title}`}>
          Know what a config does before you touch it.
        </h2>
        <p className={section.lede}>
          Each program gets a card with its live state and one line on what it runs. Open the
          one that’s failing to see every setting next to what it means, the problem, and the
          fix.
        </p>
        <ul className={section.list}>
          <li>Failing programs open first; healthy ones stay folded.</li>
          <li>Missing folders and log files are flagged on disk.</li>
          <li>Fixes apply in the editor, with a diff before saving.</li>
        </ul>
      </div>
      <ConfigMock />
    </section>
  );
}
