# Instruções para Deploy no Netlify

## Arquivos Preparados para Deploy Estático

### 📁 Estrutura do Projeto
```
dist/public/           # Pasta com arquivos estáticos compilados
├── index.html        # Página principal
├── _redirects        # Configuração de roteamento SPA
└── assets/           # Assets otimizados (JS, CSS, imagens, vídeo)
```

### 🔧 Arquivos de Configuração

1. **netlify.toml** - Configuração principal do Netlify
   - Define comando de build: `npm run build`
   - Diretório de publicação: `dist/public`
   - Headers de cache e segurança
   - Redirects para SPA routing

2. **_redirects** - Roteamento de Single Page Application
   - Redireciona todas as rotas para index.html
   - Mantém funcionalidade de navegação client-side

### 🚀 Como Fazer o Deploy

#### Opção 1: Deploy Via Git (Recomendado)
1. Conecte seu repositório ao Netlify
2. Configure as variáveis de build:
   - **Build command**: `npm run build && cp client/_redirects dist/public/`
   - **Publish directory**: `dist/public`
   - **Node.js version**: `20`

#### Opção 2: Deploy Manual
1. Execute o build localmente:
   ```bash
   npm run build
   cp client/_redirects dist/public/
   ```
2. Faça upload da pasta `dist/public/` no Netlify

### ✅ Assets Incluídos no Build
- ✅ Logo da Yala (14.51 kB)
- ✅ Vídeo hero otimizado (923.37 kB)
- ✅ Todas as imagens de produtos e branding
- ✅ CSS otimizado (92.54 kB - gzipped: 15.33 kB)
- ✅ JavaScript chunks otimizados
- ✅ Fontes e ícones
- ✅ Configuração de roteamento SPA

### 🔒 Recursos de Segurança
- Headers de segurança configurados
- Cache otimizado para assets estáticos
- Proteção contra XSS e clickjacking

### 📱 Funcionalidades Incluídas
- ✅ Site totalmente responsivo
- ✅ Vídeo hero com controlo de scroll
- ✅ Logo oficial da Yala
- ✅ Filtros de produtos
- ✅ Formulários de contacto
- ✅ Páginas de Realidade Aumentada
- ✅ Roteamento client-side
- ✅ Otimização de performance

### 🌐 Domínio Personalizado
Para usar domínio personalizado:
1. Configure o domínio no painel do Netlify
2. Atualize os DNS para apontar para Netlify
3. SSL será configurado automaticamente

---

**O site está pronto para deploy estático no Netlify!** 🎉