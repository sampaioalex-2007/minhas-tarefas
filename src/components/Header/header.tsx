
import { Calendar1, EllipsisVertical, ListChecks } from "lucide-react";
import styles from "./header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <h1 className={styles.title}>Minhas Tarefas</h1>

        <div className={styles.info}>
          <Calendar1 />
          <span>Dom, 1 de nov de 2026</span>
          <EllipsisVertical />
          <span>0 tarefas</span>
        </div>

        <div className={styles.filter}>
          <ListChecks />
          <span>Todas as tarefas</span>
        </div>
      </div>
    </header>
  );
}
