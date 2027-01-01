import type { ReactNode } from "react";

import styles from "./site-entrance-reveal.module.css";

export function SiteEntranceReveal({ children }: { children: ReactNode }) {
  return <div className={styles.reveal}>{children}</div>;
}
