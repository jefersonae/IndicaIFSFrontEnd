# 🗺️ MAPIFRA - Estrutura de Telas

## Fluxo de Navegação

```
┌─────────────────────────────────────────────────────────────┐
│                      TELA INICIAL                            │
│                     (index.tsx)                              │
│                                                              │
│   ┌────────────────────────────────────────┐                │
│   │         Logo MAPIFRA                    │                │
│   │  "Boas Vindas ao MAPIFRA!"             │                │
│   └────────────────────────────────────────┘                │
│                                                              │
│   ┌────────────────────────────────────────┐                │
│   │   [MODO ACESSIBILIDADE]                │ ────┐          │
│   └────────────────────────────────────────┘     │          │
│                                                   │          │
│   ┌────────────────────────────────────────┐     │          │
│   │         [COMEÇAR]                      │ ────┤          │
│   └────────────────────────────────────────┘     │          │
│                                                   │          │
│   ┌────────────────────────────────────────┐     │          │
│   │    [SOU ADMINISTRADOR]                 │     │          │
│   └────────────────────────────────────────┘     │          │
└──────────────────────────────────────────────────┼──────────┘
                                                    │
                                                    ▼
┌─────────────────────────────────────────────────────────────┐
│                   SELEÇÃO DE MODO                            │
│                (mode-selection.tsx)                          │
│                                                              │
│   "Escolha seu Modo de Navegação"                           │
│                                                              │
│   ┌────────────────────────────────────────┐                │
│   │  📱 MODO NORMAL                        │                │
│   │  Interface padrão com todos os         │                │
│   │  recursos do mapa e AR                 │                │
│   └────────────────────────────────────────┘                │
│                                                              │
│   ┌────────────────────────────────────────┐                │
│   │  ♿ MODO ALTA ACESSIBILIDADE            │                │
│   │  Interface otimizada com alto          │                │
│   │  contraste e leitores de tela          │                │
│   └────────────────────────────────────────┘                │
│                                                              │
│   Recursos: AR, Voz, Rotas Adaptadas...                     │
│                                                              │
│   ┌────────────────────────────────────────┐                │
│   │         [CONTINUAR]                    │ ────┐          │
│   └────────────────────────────────────────┘     │          │
└──────────────────────────────────────────────────┼──────────┘
                                                    │
                                                    ▼
┌─────────────────────────────────────────────────────────────┐
│                  NAVEGAÇÃO PRINCIPAL                         │
│                   (Tabs Layout)                              │
│                                                              │
│  ┌──────────┬──────────┬──────────┬──────────┐             │
│  │   📍     │   🔍     │   📅     │    ℹ️    │             │
│  │  MAPA    │  BUSCAR  │ EVENTOS  │   INFO   │             │
│  └──────────┴──────────┴──────────┴──────────┘             │
└─────────────────────────────────────────────────────────────┘
      │            │           │            │
      ▼            ▼           ▼            ▼
   ┌─────┐    ┌─────┐    ┌─────┐     ┌─────┐
   │MAP  │    │SEARCH│   │EVENTS│    │INFO │
   └─────┘    └─────┘    └─────┘     └─────┘
```

## 📍 Tela de Mapa (map.tsx)

```
┌─────────────────────────────────────────┐
│  Mapa do Campus              📍         │
├─────────────────────────────────────────┤
│                                         │
│  Selecione o Campus:                    │
│  ┌─────────┐  ┌─────────┐              │
│  │ 🏫      │  │ 🏫      │              │
│  │Aracaju  │  │Itabaiana│              │
│  └─────────┘  └─────────┘              │
│  ┌─────────┐  ┌─────────┐              │
│  │ 🏫      │  │ 🏫      │              │
│  │Lagarto  │  │Estância │              │
│  └─────────┘  └─────────┘              │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │                                   │ │
│  │     [MAPA INTERATIVO AQUI]        │ │
│  │                                   │ │
│  └───────────────────────────────────┘ │
│                                         │
│  ┌─────────────┐  ┌─────────────┐     │
│  │ 📦 MODO AR  │  │ ♿ ROTAS     │     │
│  └─────────────┘  └─────────────┘     │
└─────────────────────────────────────────┘
```

## 🔍 Tela de Busca (search.tsx)

```
┌─────────────────────────────────────────┐
│  Buscar Local                           │
├─────────────────────────────────────────┤
│  ┌─────────────────────────┐  ┌────┐   │
│  │ 🔍 Digite o local...    │  │ 🎤 │   │
│  └─────────────────────────┘  └────┘   │
│                                         │
│  Categorias:                            │
│  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐      │
│  │ 🏫  │ │ 🔬  │ │ 🚽  │ │ ♿  │      │
│  │Salas│ │Labs │ │Banh.│ │Aces.│      │
│  └─────┘ └─────┘ └─────┘ └─────┘      │
│                                         │
│  Locais Populares:                      │
│  ┌───────────────────────────────────┐ │
│  │ 📍 Bloco A - Coordenação       ›  │ │
│  ├───────────────────────────────────┤ │
│  │ 📍 Biblioteca Central          ›  │ │
│  ├───────────────────────────────────┤ │
│  │ 📍 Laboratório de Informática  ›  │ │
│  └───────────────────────────────────┘ │
│                                         │
│  Buscas Recentes:                       │
│  ┌───────────────────────────────────┐ │
│  │ 🕐 Bloco C - Sala 201             │ │
│  ├───────────────────────────────────┤ │
│  │ 🕐 Laboratório de Química         │ │
│  └───────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

## 📅 Tela de Eventos (events.tsx)

```
┌─────────────────────────────────────────┐
│  Eventos no Campus                      │
├─────────────────────────────────────────┤
│  ┌─────────┐  ┌─────────┐              │
│  │  HOJE   │  │PRÓXIMOS │              │
│  └─────────┘  └─────────┘              │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ 🎓 Semana de Tecnologia IFS 2025  │ │
│  │                                   │ │
│  │ 📅 20/11/2025 às 14:00            │ │
│  │ 📍 Auditório Principal - Bloco A  │ │
│  │                                   │ │
│  │ Palestras e workshops sobre       │ │
│  │ tecnologias emergentes            │ │
│  │                                   │ │
│  │ [📍 Ver Local] [➕ Calendário]    │ │
│  └───────────────────────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ 🔬 Feira de Ciências              │ │
│  │                                   │ │
│  │ 📅 22/11/2025 às 09:00            │ │
│  │ 📍 Pátio Central                  │ │
│  │                                   │ │
│  │ Exposição de projetos dos         │ │
│  │ estudantes                        │ │
│  │                                   │ │
│  │ [📍 Ver Local] [➕ Calendário]    │ │
│  └───────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

## ℹ️ Tela de Informações (info.tsx)

```
┌─────────────────────────────────────────┐
│  Informações Institucionais             │
├─────────────────────────────────────────┤
│  ┌───────────────────────────────────┐ │
│  │         🗺️                        │ │
│  │       MAPIFRA                     │ │
│  │  Mapa Interativo e Acessível      │ │
│  │     do IFS                        │ │
│  │     Versão 1.0.0                  │ │
│  └───────────────────────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ 🏫 Sobre o IFS                 ›  │ │
│  ├───────────────────────────────────┤ │
│  │ 🏢 Campi                       ›  │ │
│  ├───────────────────────────────────┤ │
│  │ 📚 Cursos                      ›  │ │
│  ├───────────────────────────────────┤ │
│  │ ♿ Recursos de Acessibilidade   ›  │ │
│  ├───────────────────────────────────┤ │
│  │ 📞 Contato                     ›  │ │
│  ├───────────────────────────────────┤ │
│  │ ❓ Ajuda e Suporte             ›  │ │
│  └───────────────────────────────────┘ │
│                                         │
│  Recursos de Acessibilidade:            │
│  ┌─────────┐  ┌─────────┐              │
│  │ 🔊      │  │ 👋      │              │
│  │Audiodes.│  │VLibras  │              │
│  └─────────┘  └─────────┘              │
│  ┌─────────┐  ┌─────────┐              │
│  │ ◐       │  │ 🔍      │              │
│  │Contraste│  │Ampliado │              │
│  └─────────┘  └─────────┘              │
│                                         │
│  Redes Sociais:                         │
│   📷  📘  🌐                            │
│                                         │
│  Desenvolvido por estudantes do IFS     │
│  © 2025 Instituto Federal de Sergipe    │
└─────────────────────────────────────────┘
```

## 🎨 Paleta de Cores

```
┌─────────────────────────────────────────┐
│  CORES DO APLICATIVO                    │
├─────────────────────────────────────────┤
│                                         │
│  🟢 Verde Principal: #0B9768            │
│     → Botões, ações primárias           │
│                                         │
│  ⬜ Fundo: #ebeaffff                    │
│     → Cor de fundo geral                │
│                                         │
│  ⬜ Branco: #fff                        │
│     → Cards, superfícies                │
│                                         │
│  ⬛ Texto Principal: #111               │
│     → Títulos, textos importantes       │
│                                         │
│  🔘 Texto Secundário: #666              │
│     → Descrições, labels                │
│                                         │
│  🔘 Texto Claro: #999                   │
│     → Placeholders, info secundária     │
│                                         │
│  ─  Bordas: #e0e0e0                    │
│     → Separadores, bordas               │
└─────────────────────────────────────────┘
```

## 📊 Estatísticas do Projeto

```
┌─────────────────────────────────────────┐
│  ARQUIVOS CRIADOS                       │
├─────────────────────────────────────────┤
│  📄 Telas:                         8    │
│  📄 Componentes Reutilizáveis:     2    │
│  📄 Arquivos de Configuração:      4    │
│  📄 Documentação:                  3    │
│                                         │
│  Total de Linhas de Código:    ~2,500  │
├─────────────────────────────────────────┤
│  RECURSOS IMPLEMENTADOS                 │
├─────────────────────────────────────────┤
│  ✅ Navegação completa                  │
│  ✅ Sistema responsivo (useRWD)         │
│  ✅ Acessibilidade (labels, roles)      │
│  ✅ Internacionalização (pt.json)       │
│  ✅ Componentes reutilizáveis           │
│  ✅ TypeScript configurado              │
│  ✅ Design System definido              │
└─────────────────────────────────────────┘
```

## 🚀 Próximos Passos

```
┌─────────────────────────────────────────┐
│  INTEGRAÇÕES NECESSÁRIAS                │
├─────────────────────────────────────────┤
│  🔲 React Native Maps                   │
│  🔲 Geolocalização (expo-location)      │
│  🔲 Busca por Voz                       │
│  🔲 Realidade Aumentada                 │
│  🔲 VLibras                             │
│  🔲 Backend/API                         │
│  🔲 Persistência de dados               │
│  🔲 Notificações Push                   │
│  🔲 Analytics                           │
└─────────────────────────────────────────┘
```

---

**Projeto**: MAPIFRA - Mapa Interativo e Acessível do IFS  
**Versão**: 1.0.0  
**Data**: Novembro 2025  
**Status**: ✅ Telas Iniciais Completas
