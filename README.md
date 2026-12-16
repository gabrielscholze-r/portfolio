# 🔖 Portfólio Profissional - Gabriel Scholze

[![Website](https://img.shields.io/badge/🌐_Website-https%3A%2F%2Fgabrielscholze.tech-%2300ac47?style=for-the-badge)](https://gabrielscholze.tech)
[![GitHub](https://img.shields.io/badge/🐙_Repositório-black?style=for-the-badge&logo=github)](https://github.com/gabrielscholze-r/portfolio)
[![Node](https://img.shields.io/badge/Node-22.14-339933?style=for-the-badge&logo=nodedotjs)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)

## 🎯 Sobre o Projeto
**SPA moderna** apresentando:
- 👨💻 Perfil profissional e trajetória acadêmica
- 🛠️ Habilidades técnicas com classificação por nível
- 📂 Portfólio de projetos com detalhes técnicos
- 📈 Experiências profissionais cronológicas
- 🎨 Design responsivo e interativo

## 🛠 Stack Tecnológica

### Principais Dependências
| Tecnologia | Versão | Finalidade |
|------------|--------|------------|
| React | 19.0.0 | Biblioteca principal |
| React Router | 7.18.8 | Navegação SPA |
| Bootstrap | 5.3.3 | Framework CSS |
| Devicon | 2.18.0 | Ícones locais das tecnologias |
| Vite | 6.4.6 | Build tool |

### Ambiente de Desenvolvimento
```bash
Node.js: v22.14.0
npm: 10.9.2
OS: Qualquer sistema compatível com Node.js
```

## 📦 Dependências Chave

### Core Framework
```json
"react": "^19.0.0"            # Biblioteca principal para construção de UI
"react-dom": "^19.0.0"        # Integração React com DOM
"react-router-dom": "^7.18.8"  # Sistema de roteamento SPA
"bootstrap": "^5.3.3"         # Framework CSS para layout responsivo
"devicon": "2.18.0"           # Ícones locais das tecnologias
"bootstrap-icons": "^1.11.3"  # Kit de ícones modernos
"react-toastify": "^11.0.5"   # Sistema de notificações toast animadas
```

## 🚀 Execução Local
- git clone https://github.com/gabrielscholze-r/portfolio.git
- npm ci --ignore-scripts
- npm run dev

## Publicação e segurança

O [workflow de deploy](.github/workflows/deploy.yml) roda na branch `master`, por push ou acionamento manual. O GitHub Actions instala as versões do lockfile com `npm ci --ignore-scripts`, gera o build com Node.js 24 e envia apenas o conteúdo de `dist/` por rsync e SSH via Tailscale. O arquivo `index.html` vai por último.

O Vite inclui no HTML de produção uma política de segurança de conteúdo (CSP) que permite scripts, estilos e fontes locais. Teste as mudanças com `npm run build` e `npm run preview`. O servidor de desenvolvimento usa recarga automática e não aplica essa política.

### Cabeçalhos no Caddy

O deploy da aplicação não altera a configuração do servidor. Para ativar os cabeçalhos, copie [portfolio-headers.caddy](deploy/portfolio-headers.caddy) para `/etc/caddy/portfolio-headers.caddy` no servidor e adicione a linha abaixo dentro do bloco existente de `gabrielscholze.tech`, preservando as rotas e os demais sites.

```caddyfile
import /etc/caddy/portfolio-headers.caddy
```

Esse trecho bloqueia a inclusão do site em frames e ativa HSTS por um ano apenas para o domínio configurado. Confira se o HTTPS está funcionando antes de habilitá-lo. Para uma instalação com systemd e o Caddyfile em `/etc/caddy`, valide a configuração completa antes de recarregar e confira a resposta pública.

```bash
sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy
curl -fsSI https://gabrielscholze.tech/
```

# ✨ Destaques Técnicos

- **Responsividade**: Layout adaptável para todos os dispositivos

- **Segurança**: HTTPS implementado com certificado válido

- **CI/CD**: Deploy automatizado com atualização zero-downtime

# 📬 Contato
**Para oportunidades ou colaborações:**

- **Website**: https://gabrielscholze.tech

- **GitHub**: github.com/gabrielscholze-r

- **LinkedIn**: linkedin.com/in/gabrielscholze (exemplo)
