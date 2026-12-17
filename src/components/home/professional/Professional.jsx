import HomeSection from '../HomeSection'
import DetailItem from '../detailItem/DetailItem'
import './Professional.css'
import { useLanguage } from '../../../context/Language.jsx'

const jobs = {
    en: [
        {
            title: "Full Stack Developer",
            date: "March 2023 – Present",
            place: "Sumersoft",
            description: "C# (.NET) · React · SQL Server",
            advancedDescription: [
                "Improved data consistency in the loan management system to reduce reporting discrepancies.",
                "Automated weekly and monthly reports, replacing manual data compilation.",
            ],
        },
        {
            title: "Backend Intern",
            date: "June 2022 – February 2023",
            place: "Celepar",
            description: "Java · JSP · PostgreSQL",
            advancedDescription: [
                "Helped develop and test internal management systems for the state government.",
                "Worked with the MVC pattern on Java applications with JSP views.",
            ],
        },
    ],
    pt: [
        {
            title: "Desenvolvedor Full Stack",
            date: "Março 2023 – Atual",
            place: "Sumersoft",
            description: "C# (.NET) · React · SQL Server",
            advancedDescription: [
                "Ajustei o banco de dados do sistema de empréstimos para reduzir divergências nos relatórios.",
                "Automatizei os relatórios semanais e mensais, eliminando a compilação manual dos dados.",
            ],
        },
        {
            title: "Estagiário de Backend",
            date: "Junho 2022 – Fevereiro 2023",
            place: "Celepar",
            description: "Java · JSP · PostgreSQL",
            advancedDescription: [
                "Contribuí para o desenvolvimento e os testes de sistemas internos de gestão do governo estadual.",
                "Trabalhei com o padrão MVC em aplicações Java com telas em JSP.",
            ],
        },
    ],
}

export default function Professional() {
    const { lang } = useLanguage()

    return (
        <HomeSection id="experience" command="cat ~/.career/experience.log">
            <div className="git-log-wrapper">
                {jobs[lang].map(job => (
                    <DetailItem key={job.place} {...job} />
                ))}
            </div>
        </HomeSection>
    )
}
