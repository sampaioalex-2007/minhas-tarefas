import { useState } from "react";
import Header from "./components/Header/header";

export default function App() {
  const [novaTarefa, setNovaTarefa] = useState("");
  const [tarefas, setTarefas] = useState<string[]>([]);

  function adicionarTarefa(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (novaTarefa.trim() === "") return;

    setTarefas([...tarefas, novaTarefa]);
    setNovaTarefa("");
  }

  return (
    <main className="app">
      <Header />

      <form className="task-form" onSubmit={adicionarTarefa}>
        <input
          type="text"
          placeholder="Nome da tarefa"
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
        />

        <button type="submit">Adicionar</button>
      </form>

      <section className="task-list">
        {tarefas.length === 0 ? (
          <div className="empty-state">
            <h3>Nenhuma tarefa ainda</h3>
            <p>Escreva no campo acima para começar</p>
          </div>
        ) : (
          tarefas.map((tarefa, index) => (
            <div className="task-item" key={index}>
              <span>{tarefa}</span>
            </div>
          ))
        )}
      </section>
    </main>
  );
}
