import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const MOMENTOS = {
  jejum: "Jejum",
  pre_refeicao: "Pré-refeição",
  pos_refeicao: "Pós-refeição",
  antes_dormir: "Antes de dormir",
};

function fmt(iso) {
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export function exportarPdf(medicoes, email) {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.setTextColor(66, 153, 225);
  doc.text("GlicoTrack — Relatório de Glicemia", 14, 20);

  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Paciente: ${email}`, 14, 30);
  doc.text(`Gerado em: ${new Date().toLocaleString("pt-BR")}`, 14, 36);
  doc.text(`Total de medições: ${medicoes.length}`, 14, 42);

  const valores = medicoes.map((m) => m.valor);
  if (valores.length) {
    const media = Math.round(valores.reduce((a, b) => a + b, 0) / valores.length);
    const min = Math.min(...valores);
    const max = Math.max(...valores);
    doc.text(`Média: ${media} mg/dL  |  Mín: ${min} mg/dL  |  Máx: ${max} mg/dL`, 14, 48);
  }

  autoTable(doc, {
    startY: 56,
    head: [["Data/Hora", "Glicemia (mg/dL)", "Momento", "Insulina", "Sintomas"]],
    body: medicoes.map((m) => [
      fmt(m.medido_em),
      `${m.valor} mg/dL`,
      MOMENTOS[m.momento_dia] ?? "—",
      m.insulina ? `${m.insulina} un` : "—",
      m.sintomas ?? "—",
    ]),
    headStyles: { fillColor: [66, 153, 225] },
    alternateRowStyles: { fillColor: [235, 248, 255] },
    styles: { fontSize: 9 },
  });

  doc.save(`glicotrack_${new Date().toISOString().slice(0, 10)}.pdf`);
}
