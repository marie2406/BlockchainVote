import React, { useRef } from "react";
import "../../styles/dashCSS/votes.css";

const Votes = () => {
  const candidates = [
    { name: "Alice Dupont", votes: 1450 },
    { name: "Bruno Martin", votes: 980 },
    { name: "Céline Moreau", votes: 620 },
    { name: "David Lambert", votes: 350 }
  ];

  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);

  // Trouver le candidat avec le plus de votes
  const winner = candidates.reduce((prev, current) => {
    return current.votes > prev.votes ? current : prev;
  }, candidates[0]);

  const printRef = React.useRef();

  const handlePrint = () => {
    const printContent = printRef.current.innerHTML;
    const printWindow = window.open("", "", "height=700,width=900");
    printWindow.document.write("<html><head><title>Résultats des Votes</title>");
    printWindow.document.write("<style>");
    printWindow.document.write(`
      body { font-family: "Poppins", sans-serif; padding: 20px; color: #333; }
      h1, h2, h3 { text-align: center; }
      .results-container { max-width: 900px; margin: auto; }
      .stat-card, .candidate-card, .winner-card {
        background: #f4f6fa; padding: 20px; border-radius: 12px; margin-bottom: 20px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.06);
      }
      .progress-bar {
        height: 14px; width: 100%; background: #e5e5e5; border-radius: 7px; margin: 12px 0; overflow: hidden;
      }
      .progress-fill {
        height: 100%; background: linear-gradient(90deg, #007bff, #00b3ff); border-radius: 7px;
      }
      table { width: 100%; border-collapse: collapse; margin-top: 20px; }
      th, td { border: 1px solid #333; padding: 10px; text-align: center; }
    `);
    printWindow.document.write("</style></head><body>");
    printWindow.document.write(printContent);
    printWindow.document.write("</body></html>");
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  return (
    <div className="results-wrapper">
      <div className="results-container" ref={printRef}>
        <h1 className="title">Résultats des Votes</h1>

        <div className="stats">
          <div className="stat-card">
            <h2>Total des votes</h2>
            <p>{totalVotes}</p>
          </div>

          <div className="stat-card">
            <h2>Nombre de candidats</h2>
            <p>{candidates.length}</p>
          </div>
        </div>

        {/* Candidat gagnant */}
        <div className="winner-card">
          <h2>Candidat gagnant</h2>
          <h3>{winner.name}</h3>
          <p>
            {winner.votes} votes ({((winner.votes / totalVotes) * 100).toFixed(1)}%)
          </p>
        </div>

        <div className="candidates-section">
          {candidates.map((c, index) => {
            const percent = ((c.votes / totalVotes) * 100).toFixed(1);

            return (
              <div key={index} className="candidate-card">
                <div className="candidate-header">
                  <h3>{c.name}</h3>
                  <span className="percent">{percent}%</span>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>

                <p className="vote-count">{c.votes} votes</p>
              </div>
            );
          })}
        </div>
      </div>

      <button className="print-btn" onClick={handlePrint}>🖨️ Imprimer les résultats</button>
    </div>
  );
};

export default Votes;
