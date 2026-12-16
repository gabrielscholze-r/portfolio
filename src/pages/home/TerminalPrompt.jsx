import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../../context/Language'
import { useTheme } from '../../context/Theme'
import { email, linkedin } from '../../util/contact'

const commands = [
  ['projects', 'projetos'], ['sites'], ['devlog'], ['skills', 'habilidades'],
  ['experience', 'experiência', 'experiencia'], ['contact', 'contato'], ['theme', 'tema'],
]

export default function TerminalPrompt() {
  const { lang, t } = useLanguage()
  const { toggleTheme } = useTheme()
  const navigate = useNavigate()
  const consoleRef = useRef(null)
  const [value, setValue] = useState('')
  const [output, setOutput] = useState('')
  const help = lang === 'pt' ? 'ajuda' : 'help'

  useEffect(() => {
    if (output) consoleRef.current.scrollIntoView({ block: 'nearest' })
  }, [output])

  function run(input) {
    const name = input.toLowerCase().trim().replace(/^cd\s+/, '').replace(/\/$/, '')
    const command = commands.find(names => names.includes(name))?.[0] ?? name
    setValue('')
    switch (command) {
      case 'projects':
      case 'devlog':
      case 'sites':
        navigate('/' + command)
        break
      case 'whoami':
      case 'skills':
      case 'experience': {
        setOutput('')
        // Wait for the help row to collapse before measuring the destination.
        requestAnimationFrame(() => {
          const section = document.getElementById(command)
          section?.focus({ preventScroll: true })
          section?.scrollIntoView()
        })
        break
      }
      case 'theme':
        setOutput('')
        toggleTheme()
        break
      case 'contact':
        setOutput('contact')
        break
      case 'limpar':
      case 'clear':
        setOutput('')
        break
      case '':
      case 'ajuda':
      case 'help':
        setOutput('help')
        break
      default:
        setOutput('unknown')
    }
  }

  return (
    <div ref={consoleRef} className="terminal-console" onKeyDown={e => {
      if (e.key === 'Escape') {
        setOutput('')
        setValue('')
        e.currentTarget.querySelector('input').focus()
      }
    }}>
      <form className="terminal-input-line" onSubmit={e => { e.preventDefault(); run(value) }}>
        <label htmlFor="command">
          <span aria-hidden="true">
            <span className="t-user">gabriel@portfolio</span><span className="t-sep">:</span>
            <span className="t-dir">~/about</span><span className="t-dollar">$</span>
          </span>
          <span className="visually-hidden">{t('home.command')}</span>
        </label>
        <input id="command" value={value} onChange={e => setValue(e.target.value)}
          autoComplete="off" autoCapitalize="off" spellCheck="false" enterKeyHint="go"
          placeholder={t('home.hint')} />
        {value.trim() ? (
          <button type="submit" aria-label={t('home.run')}><i className="bi bi-arrow-return-left" /></button>
        ) : (
          <button type="button" aria-expanded={Boolean(output)} aria-controls="terminal-output"
            onClick={() => setOutput(output ? '' : 'help')}>
            <i className={output ? 'bi bi-x-lg' : 'bi bi-question-circle'} />
            {output ? t('common.close') : help}
          </button>
        )}
      </form>
      <div id="terminal-output" aria-live="polite" className="terminal-output">
        {output === 'unknown' && <span>{t('home.unknown')}</span>}
        {(output === 'help' || output === 'unknown') && commands.map(names =>
          <button key={names[0]} onClick={() => run(names[0])}>
            {lang === 'pt' ? names[1] ?? names[0] : names[0]}
          </button>
        )}
        {output === 'contact' && <>
          <a href={'mailto:' + email}>{email}</a>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </>}
      </div>
    </div>
  )
}
