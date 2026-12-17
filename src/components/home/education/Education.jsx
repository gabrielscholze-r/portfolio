import HomeSection from '../HomeSection'
import DetailItem from '../detailItem/DetailItem'
import './Education.css'
import { useLanguage } from '../../../context/Language.jsx'

const courses = {
  en: [
    { title: "Mobile Application Development", date: "2024 – 2026", place: "PUC-PR", description: "Postgraduate degree" },
    { title: "Scientific Initiation (PIBIC)", date: "2021", place: "PUC-PR", description: "Undergraduate Research — Process Mining", file: ["FinalReportPIBIC-GabrielScholzeRosa.pdf", "Download Report"] },
    { title: "Computer Science", date: "2020 – 2023", place: "PUC-PR", description: "Bachelor's degree" },
  ],
  pt: [
    { title: "Desenvolvimento de Aplicativos Móveis", date: "2024 – 2026", place: "PUC-PR", description: "Pós-graduação" },
    { title: "Iniciação Científica (PIBIC)", date: "2021", place: "PUC-PR", description: "Pesquisa na graduação — Mineração de Processos", file: ["FinalReportPIBIC-GabrielScholzeRosa.pdf", "Baixar relatório"] },
    { title: "Ciência da Computação", date: "2020 – 2023", place: "PUC-PR", description: "Bacharelado" },
  ],
}

export default function Education() {
  const { lang } = useLanguage()

  return (
    <HomeSection id="education" command="ls -la education/">
      <div className="education-list">
        {courses[lang].map(course => (
          <DetailItem key={course.title} {...course} />
        ))}
      </div>
    </HomeSection>
  )
}
