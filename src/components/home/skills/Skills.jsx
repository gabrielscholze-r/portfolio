import HomeSection from '../HomeSection'
import { useLayoutEffect, useRef } from 'react'
import './Skills.css'
import projects from '../../../assets/projects/projects.json'
import SkillIcon from '../skill-icon/SkillIcon'
import { useLanguage } from '../../../context/Language.jsx'

const skills = [
    {
        title: 'C# (.NET)', icon: 'devicon-csharp-plain', context: 'Sumersoft',
        pt: 'Desenvolvi e mantive o backend do sistema de gestão de empréstimos para clientes dos EUA.',
        en: 'I developed and maintained the backend of a loan management system for US clients.',
    },
    {
        title: 'React', icon: 'devicon-react-original', context: 'Sumersoft · SpendZero',
        pt: 'Usei React na interface do sistema de empréstimos e no SpendZero, meu projeto de controle financeiro.',
        en: 'I used React for the loan management interface and SpendZero, my personal finance app.',
        project: 'spendzero',
    },
    {
        title: 'Java', icon: 'devicon-java-plain', context: 'Celepar · TapTake E-Sports',
        pt: 'Na Celepar, trabalhei com JSP e PostgreSQL. No TapTake, usei Java em um sistema de pontuação de e-sports.',
        en: 'I worked with JSP and PostgreSQL at Celepar and used Java to build the scoring system for TapTake.',
        project: 'taptake',
    },
    {
        title: 'SQL Server', icon: 'devicon-microsoftsqlserver-plain', context: 'Sumersoft',
        pt: 'Trabalhei com stored procedures e ajustes de consistência dos dados usados nos relatórios.',
        en: 'I worked with stored procedures and improved consistency in the data used for reports.',
    },
    {
        title: 'CI/CD', icon: 'devicon-githubactions-plain', context: 'GitHub Actions · Caddy',
        pt: 'Para poupar recursos do servidor, movi o build para o GitHub Actions. O fluxo envia os arquivos por rsync e SSH via Tailscale. O Caddy serve o site com HTTPS.',
        en: 'I moved the build to GitHub Actions to save server resources. The workflow transfers files using rsync and SSH over Tailscale. Caddy serves the site over HTTPS.',
        link: 'https://github.com/gabrielscholze-r/portfolio/blob/master/.github/workflows/deploy.yml',
    },
    {
        title: 'Docker', icon: 'devicon-docker-plain', context: { pt: 'Projetos pessoais', en: 'Personal projects' },
        pt: 'Uso contêineres Docker para executar aplicações nos meus projetos pessoais.',
        en: 'I use Docker containers to run applications in my personal projects.',
    },
    {
        title: 'Go', icon: 'devicon-go-original-wordmark', context: 'SpendZero',
        pt: 'Pratico Go no backend do SpendZero, que inclui autenticação e controle financeiro pessoal.',
        en: 'I practice Go on the SpendZero backend, which handles authentication and personal finances.',
        project: 'spendzero',
    },
    {
        title: 'Spring Boot', icon: 'devicon-spring-original', context: 'WellFit · Academic Management',
        pt: 'Usei Spring Boot no WellFit e no sistema acadêmico em Kotlin, com permissões para usuários e administradores.',
        en: 'I used Spring Boot for WellFit and a Kotlin academic management app with user and administrator roles.',
        project: 'backend',
    },
    {
        title: 'React Native', icon: 'devicon-reactnative-original', context: 'WellFit',
        pt: 'Desenvolvi a interface de treinos do WellFit com temporizadores de descanso e retomada da sessão.',
        en: 'I developed the WellFit workout interface with rest timers and the ability to resume a session.',
    },
    {
        title: 'Flutter', icon: 'devicon-flutter-plain', context: 'PUC-PR',
        pt: 'Usei Flutter em projetos da pós-graduação em desenvolvimento de aplicativos móveis.',
        en: 'I used Flutter for projects in my postgraduate program in mobile application development.',
    },
]

export default function Skills() {
    const { lang } = useLanguage()
    const grid = useRef(null)

    useLayoutEffect(() => {
        if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue
                entry.target.classList.add('skill-scanned')
                observer.unobserve(entry.target)
            }
        })
        const container = grid.current
        container.classList.add('skill-scanning')
        for (const row of container.children) observer.observe(row)
        return () => {
            observer.disconnect()
            container.classList.remove('skill-scanning')
        }
    }, [])

    return (
        <HomeSection id="skills" command="skill-scan --verbose">
            <div className="skills-grid" ref={grid}>
                {skills.map(skill => (
                    <SkillIcon
                        key={skill.title}
                        title={skill.title}
                        icon={skill.icon}
                        context={skill.context[lang] ?? skill.context}
                        description={skill[lang]}
                        link={skill.link ?? projects.find(project => project.imgPath === skill.project)?.github}
                    />
                ))}
            </div>
        </HomeSection>
    )
}
