# Guia de Desenvolvimento - MAPIFRA

## 🎯 Visão Geral das Telas Criadas

### 1. **Tela Inicial (index.tsx)**
- **Localização**: `src/app/index.tsx`
- **Função**: Apresentação do aplicativo e entrada principal
- **Navegação**: 
  - Botões "MODO ACESSIBILIDADE" e "COMEÇAR" → `mode-selection`
  - Botão "SOU ADMINISTRADOR" → Funcionalidade futura

### 2. **Seleção de Modo (mode-selection.tsx)**
- **Localização**: `src/app/mode-selection.tsx`
- **Função**: Escolha entre modo normal ou alta acessibilidade
- **Navegação**: 
  - Botão "CONTINUAR" → `(tabs)/map`
  - Botão "VOLTAR" → Tela anterior

### 3. **Navegação em Tabs**
- **Layout**: `src/app/(tabs)/_layout.tsx`
- **Tabs disponíveis**:
  - 📍 Mapa
  - 🔍 Buscar
  - 📅 Eventos
  - ℹ️ Informações

#### 3.1 **Tela de Mapa (map.tsx)**
- Seleção de campus (4 opções)
- Placeholder para mapa interativo
- Controles de AR e rotas acessíveis

#### 3.2 **Tela de Busca (search.tsx)**
- Campo de busca com texto
- Botão de busca por voz
- Categorias de locais
- Locais populares
- Histórico de buscas

#### 3.3 **Tela de Eventos (events.tsx)**
- Lista de eventos do campus
- Filtros: Hoje / Próximos
- Detalhes completos dos eventos
- Ações: Ver localização / Adicionar ao calendário

#### 3.4 **Tela de Informações (info.tsx)**
- Informações sobre o IFS
- Recursos de acessibilidade
- Links para redes sociais
- Créditos da equipe

## 📦 Componentes Reutilizáveis

### AccessibleButton
**Localização**: `src/components/AccessibleButton.tsx`

```tsx
import { AccessibleButton } from '@/components'

<AccessibleButton
  title="Clique Aqui"
  onPress={handlePress}
  variant="primary" // 'primary' | 'secondary' | 'ghost'
  icon="checkmark-circle"
  iconPosition="left" // 'left' | 'right'
  size="medium" // 'small' | 'medium' | 'large'
  disabled={false}
  loading={false}
  fullWidth={true}
  accessibilityLabel="Descrição do botão"
  accessibilityHint="O que acontece ao pressionar"
/>
```

**Variantes**:
- `primary`: Botão verde preenchido
- `secondary`: Botão branco com borda verde
- `ghost`: Botão transparente com texto sublinhado

### AccessibleCard
**Localização**: `src/components/AccessibleCard.tsx`

```tsx
import { AccessibleCard } from '@/components'

<AccessibleCard
  title="Título do Card"
  description="Descrição opcional"
  icon="information-circle"
  iconColor="#0B9768"
  iconBackgroundColor="#f0fff9"
  accessibilityLabel="Card de informação"
>
  {/* Conteúdo adicional */}
</AccessibleCard>
```

## 🎨 Sistema de Design

### Cores
```typescript
const colors = {
  primary: '#0B9768',      // Verde principal
  background: '#ebeaffff', // Fundo claro azulado
  white: '#fff',           // Cards e superfícies
  text: '#111',            // Texto principal
  textSecondary: '#666',   // Texto secundário
  textLight: '#999',       // Texto claro
  border: '#e0e0e0',       // Bordas
  success: '#0B9768',      // Sucesso
  error: '#DC3545',        // Erro
  warning: '#FF9800',      // Aviso
}
```

### Sistema Responsivo (useRWD)

Todas as telas utilizam o hook `useRWD` para responsividade:

```typescript
const r = useRWD()

// Uso:
fontSize: r.mscale(16)    // Escala moderada
width: r.scale(100)       // Escala horizontal
height: r.vscale(50)      // Escala vertical
```

### Espaçamento
- **Pequeno**: 8px
- **Médio**: 12-16px
- **Grande**: 20-24px
- **Extra Grande**: 32px+

### Bordas
- **Botões**: `borderRadius: 50` (fully rounded)
- **Cards**: `borderRadius: 12-16`
- **Inputs**: `borderRadius: 12`

## ♿ Boas Práticas de Acessibilidade

### 1. Labels Descritivos
```tsx
<Pressable
  accessibilityLabel="Botão para abrir o mapa"
  accessibilityHint="Toque para visualizar o mapa do campus"
  accessibilityRole="button"
>
```

### 2. Estados de Componentes
```tsx
<Pressable
  accessibilityState={{ 
    disabled: isDisabled,
    selected: isSelected,
    checked: isChecked 
  }}
>
```

### 3. Áreas de Toque Mínimas
- Sempre garantir **44x44 pontos** mínimos
- Adicionar padding adequado em botões pequenos

### 4. Contraste de Cores
- Razão mínima de 4.5:1 para textos
- Usar cores distintas para estados (hover, pressed, disabled)

### 5. Navegação por Teclado
- Testar toda navegação com Tab
- Garantir ordem lógica de foco

## 📝 Traduções (Internacionalização)

Todas as strings estão centralizadas em `src/locales/pt.json`:

```typescript
import pt from '@/locales/pt.json'

// Uso:
<Text>{pt.map.title}</Text>
<Text>{pt.search.placeholder}</Text>
```

### Estrutura do arquivo pt.json:
```json
{
  "mapIntro": "...",
  "continue": "CONTINUAR",
  "back": "VOLTAR",
  "modeSelection": { ... },
  "tabs": { ... },
  "map": { ... },
  "search": { ... },
  "events": { ... },
  "info": { ... }
}
```

## 🔧 Próximas Integrações

### 1. Mapa Interativo
**Biblioteca sugerida**: `react-native-maps`

```bash
pnpm add react-native-maps
```

**Integração básica**:
```tsx
import MapView, { Marker } from 'react-native-maps'

<MapView
  style={{ flex: 1 }}
  initialRegion={{
    latitude: -10.9472,
    longitude: -37.0731,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  }}
>
  <Marker
    coordinate={{ latitude: -10.9472, longitude: -37.0731 }}
    title="Campus Aracaju"
  />
</MapView>
```

### 2. Busca por Voz
**Biblioteca sugerida**: `@react-native-voice/voice`

```bash
pnpm add @react-native-voice/voice
```

### 3. Realidade Aumentada
**Biblioteca sugerida**: `react-native-viro`

```bash
pnpm add @viro-community/react-viro
```

### 4. VLibras
**Integração**: WebView com script do VLibras

```tsx
import { WebView } from 'react-native-webview'

<WebView
  source={{ uri: 'https://vlibras.gov.br/app' }}
  style={{ width: 100, height: 100 }}
/>
```

### 5. Geolocalização
**Biblioteca nativa do Expo**: `expo-location`

```bash
pnpm add expo-location
```

```tsx
import * as Location from 'expo-location'

const getLocation = async () => {
  const { status } = await Location.requestForegroundPermissionsAsync()
  if (status === 'granted') {
    const location = await Location.getCurrentPositionAsync({})
    console.log(location.coords)
  }
}
```

### 6. Backend API
**Estrutura sugerida**:

```typescript
// services/api.ts
const API_BASE_URL = 'https://api.indicaifs.com.br'

export const api = {
  getEvents: async () => {
    const response = await fetch(`${API_BASE_URL}/events`)
    return response.json()
  },
  
  searchLocation: async (query: string) => {
    const response = await fetch(`${API_BASE_URL}/locations/search?q=${query}`)
    return response.json()
  },
  
  getCampusInfo: async (campusId: number) => {
    const response = await fetch(`${API_BASE_URL}/campuses/${campusId}`)
    return response.json()
  }
}
```

## 🧪 Testando as Telas

### Teste Manual
1. Iniciar o app: `pnpm start`
2. Testar fluxo completo:
   - Tela inicial → Seleção de modo → Tabs
   - Navegação entre todas as tabs
   - Busca e filtros
   - Seleção de campus

### Teste de Acessibilidade

#### No iOS:
1. Ativar VoiceOver: Settings → Accessibility → VoiceOver
2. Navegar pelo app com gestos

#### No Android:
1. Ativar TalkBack: Settings → Accessibility → TalkBack
2. Navegar pelo app com gestos

### Teste de Performance
```bash
# Modo de produção
pnpm start --no-dev --minify
```

## 📱 Build para Produção

### Android
```bash
# Build APK
eas build --platform android --profile preview

# Build AAB (Google Play)
eas build --platform android --profile production
```

### iOS
```bash
# Build para TestFlight
eas build --platform ios --profile production
```

## 🐛 Troubleshooting

### Problema: Erro de navegação
**Solução**: Verificar se todas as rotas estão definidas em `_layout.tsx`

### Problema: Ícones não aparecem
**Solução**: 
```bash
pnpm add @expo/vector-icons
```

### Problema: Imagens não carregam
**Solução**: Verificar path das imagens em `assets/`

### Problema: Hot reload não funciona
**Solução**: 
```bash
# Limpar cache
pnpm start --clear
```

## 📚 Recursos Úteis

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
- [React Native Accessibility](https://reactnative.dev/docs/accessibility)
- [Expo Icons Directory](https://icons.expo.fyi/)
- [VLibras](https://www.gov.br/governodigital/pt-br/vlibras)

## 👥 Contribuindo

1. Criar branch para feature: `git checkout -b feature/nome-da-feature`
2. Fazer commits descritivos
3. Testar acessibilidade antes de commit
4. Criar Pull Request com descrição detalhada

---

**Última atualização**: Novembro 2025  
**Versão do Guia**: 1.0.0
