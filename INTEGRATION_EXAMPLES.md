# 🔌 Exemplos de Integração - MAPIFRA

Este arquivo contém exemplos práticos de código para as próximas integrações do projeto.

## 📍 1. React Native Maps

### Instalação
```bash
pnpm add react-native-maps
```

### Exemplo de Implementação

Atualize `src/app/(tabs)/map.tsx`:

```tsx
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'
import * as Location from 'expo-location'

// Coordenadas dos campi
const campusLocations = {
  1: { latitude: -10.9472, longitude: -37.0731, name: 'Campus Aracaju' },
  2: { latitude: -10.6818, longitude: -37.4256, name: 'Campus Itabaiana' },
  3: { latitude: -10.9167, longitude: -37.6333, name: 'Campus Lagarto' },
  4: { latitude: -11.2667, longitude: -37.4333, name: 'Campus Estância' },
}

export default function MapScreen() {
  const [location, setLocation] = useState(null)
  const [selectedCampus, setSelectedCampus] = useState(1)

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync()
      if (status !== 'granted') {
        Alert.alert('Permissão negada', 'Precisamos de acesso à localização')
        return
      }

      let location = await Location.getCurrentPositionAsync({})
      setLocation(location)
    })()
  }, [])

  return (
    <View style={{ flex: 1 }}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={{ flex: 1 }}
        initialRegion={{
          latitude: campusLocations[selectedCampus].latitude,
          longitude: campusLocations[selectedCampus].longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        showsUserLocation
        showsMyLocationButton
      >
        <Marker
          coordinate={{
            latitude: campusLocations[selectedCampus].latitude,
            longitude: campusLocations[selectedCampus].longitude,
          }}
          title={campusLocations[selectedCampus].name}
          description="Você está aqui"
        />
      </MapView>
    </View>
  )
}
```

## 🎤 2. Busca por Voz

### Instalação
```bash
pnpm add @react-native-voice/voice
```

### Exemplo de Implementação

Atualize `src/app/(tabs)/search.tsx`:

```tsx
import Voice from '@react-native-voice/voice'

export default function SearchScreen() {
  const [isListening, setIsListening] = useState(false)
  const [voiceResult, setVoiceResult] = useState('')

  useEffect(() => {
    Voice.onSpeechStart = onSpeechStart
    Voice.onSpeechResults = onSpeechResults
    Voice.onSpeechError = onSpeechError

    return () => {
      Voice.destroy().then(Voice.removeAllListeners)
    }
  }, [])

  const onSpeechStart = () => {
    setIsListening(true)
  }

  const onSpeechResults = (event: any) => {
    const text = event.value[0]
    setVoiceResult(text)
    setSearchText(text)
    setIsListening(false)
  }

  const onSpeechError = (error: any) => {
    console.error('Erro de voz:', error)
    setIsListening(false)
    Alert.alert('Erro', 'Não consegui entender. Tente novamente.')
  }

  const startListening = async () => {
    try {
      await Voice.start('pt-BR')
    } catch (error) {
      console.error(error)
    }
  }

  const stopListening = async () => {
    try {
      await Voice.stop()
      setIsListening(false)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    // ... resto do componente
    <Pressable
      style={[s.voiceButton, isListening && s.voiceButtonActive]}
      onPress={isListening ? stopListening : startListening}
    >
      <Ionicons 
        name={isListening ? 'stop' : 'mic'} 
        size={24} 
        color="#fff" 
      />
      {isListening && (
        <ActivityIndicator size="small" color="#fff" style={{ marginLeft: 8 }} />
      )}
    </Pressable>
  )
}
```

## 🌐 3. API Backend

### Estrutura de API Sugerida

Crie `src/services/api.ts`:

```tsx
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.indicaifs.com.br'

interface ApiResponse<T> {
  data: T
  error?: string
  status: number
}

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      })

      const data = await response.json()

      return {
        data,
        status: response.status,
      }
    } catch (error) {
      return {
        data: null as T,
        error: error instanceof Error ? error.message : 'Erro desconhecido',
        status: 500,
      }
    }
  }

  // Eventos
  async getEvents(filter?: 'today' | 'upcoming') {
    return this.request<Event[]>(`/events?filter=${filter || 'all'}`)
  }

  async getEventById(id: number) {
    return this.request<Event>(`/events/${id}`)
  }

  // Locais
  async searchLocations(query: string) {
    return this.request<Location[]>(`/locations/search?q=${encodeURIComponent(query)}`)
  }

  async getLocationsByCategory(category: string) {
    return this.request<Location[]>(`/locations/category/${category}`)
  }

  async getPopularLocations() {
    return this.request<Location[]>('/locations/popular')
  }

  // Campus
  async getCampuses() {
    return this.request<Campus[]>('/campuses')
  }

  async getCampusById(id: number) {
    return this.request<Campus>(`/campuses/${id}`)
  }

  async getCampusBuildings(campusId: number) {
    return this.request<Building[]>(`/campuses/${campusId}/buildings`)
  }

  // Rotas
  async getRoute(from: string, to: string, accessible: boolean = false) {
    return this.request<Route>(
      `/routes?from=${from}&to=${to}&accessible=${accessible}`
    )
  }
}

export const api = new ApiService()
```

### Exemplo de Uso

```tsx
import { api } from '@/services/api'
import { useEffect, useState } from 'react'

export default function EventsScreen() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadEvents()
  }, [])

  const loadEvents = async () => {
    setLoading(true)
    const response = await api.getEvents('today')
    
    if (response.error) {
      Alert.alert('Erro', 'Não foi possível carregar os eventos')
    } else {
      setEvents(response.data)
    }
    
    setLoading(false)
  }

  // ... resto do componente
}
```

## 💾 4. Persistência de Dados (AsyncStorage)

### Instalação
```bash
pnpm add @react-native-async-storage/async-storage
```

### Exemplo de Implementação

Crie `src/services/storage.ts`:

```tsx
import AsyncStorage from '@react-native-async-storage/async-storage'

class StorageService {
  // Preferências do usuário
  async saveUserMode(mode: 'normal' | 'accessibility') {
    try {
      await AsyncStorage.setItem('userMode', mode)
    } catch (error) {
      console.error('Erro ao salvar modo:', error)
    }
  }

  async getUserMode(): Promise<'normal' | 'accessibility' | null> {
    try {
      return await AsyncStorage.getItem('userMode') as any
    } catch (error) {
      console.error('Erro ao carregar modo:', error)
      return null
    }
  }

  // Campus favorito
  async saveFavoriteCampus(campusId: number) {
    try {
      await AsyncStorage.setItem('favoriteCampus', campusId.toString())
    } catch (error) {
      console.error('Erro ao salvar campus:', error)
    }
  }

  async getFavoriteCampus(): Promise<number | null> {
    try {
      const campus = await AsyncStorage.getItem('favoriteCampus')
      return campus ? parseInt(campus) : null
    } catch (error) {
      console.error('Erro ao carregar campus:', error)
      return null
    }
  }

  // Histórico de buscas
  async addRecentSearch(search: string) {
    try {
      const searches = await this.getRecentSearches()
      const updated = [search, ...searches.filter(s => s !== search)].slice(0, 10)
      await AsyncStorage.setItem('recentSearches', JSON.stringify(updated))
    } catch (error) {
      console.error('Erro ao adicionar busca:', error)
    }
  }

  async getRecentSearches(): Promise<string[]> {
    try {
      const searches = await AsyncStorage.getItem('recentSearches')
      return searches ? JSON.parse(searches) : []
    } catch (error) {
      console.error('Erro ao carregar buscas:', error)
      return []
    }
  }

  async clearRecentSearches() {
    try {
      await AsyncStorage.removeItem('recentSearches')
    } catch (error) {
      console.error('Erro ao limpar buscas:', error)
    }
  }

  // Limpar todos os dados
  async clearAll() {
    try {
      await AsyncStorage.clear()
    } catch (error) {
      console.error('Erro ao limpar dados:', error)
    }
  }
}

export const storage = new StorageService()
```

### Exemplo de Uso

```tsx
import { storage } from '@/services/storage'

// No mode-selection.tsx
const handleContinue = async () => {
  if (selectedMode) {
    await storage.saveUserMode(selectedMode)
    router.push('(tabs)/map' as any)
  }
}

// No map.tsx
useEffect(() => {
  loadFavoriteCampus()
}, [])

const loadFavoriteCampus = async () => {
  const campus = await storage.getFavoriteCampus()
  if (campus) {
    setSelectedCampus(campus)
  }
}

const handleCampusSelect = async (campusId: number) => {
  setSelectedCampus(campusId)
  await storage.saveFavoriteCampus(campusId)
}
```

## 🔊 5. VLibras

### Implementação via WebView

Crie `src/components/VLibras.tsx`:

```tsx
import React from 'react'
import { View, StyleSheet } from 'react-native'
import { WebView } from 'react-native-webview'

interface VLibrasProps {
  enabled: boolean
}

export const VLibras: React.FC<VLibrasProps> = ({ enabled }) => {
  if (!enabled) return null

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
      </head>
      <body>
        <div vw class="enabled">
          <div vw-access-button class="active"></div>
          <div vw-plugin-wrapper>
            <div class="vw-plugin-top-wrapper"></div>
          </div>
        </div>
        <script>
          new window.VLibras.Widget('https://vlibras.gov.br/app');
        </script>
      </body>
    </html>
  `

  return (
    <View style={styles.container}>
      <WebView
        source={{ html: htmlContent }}
        style={styles.webview}
        javaScriptEnabled
        domStorageEnabled
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    width: 80,
    height: 80,
    zIndex: 9999,
  },
  webview: {
    backgroundColor: 'transparent',
  },
})
```

### Uso nos Layouts

```tsx
// No _layout.tsx principal
import { VLibras } from '@/components/VLibras'

export default function RootLayout() {
  const [accessibilityMode, setAccessibilityMode] = useState(false)

  return (
    <>
      <Stack>
        {/* ... rotas */}
      </Stack>
      <VLibras enabled={accessibilityMode} />
    </>
  )
}
```

## 🔔 6. Notificações Push

### Instalação
```bash
pnpm add expo-notifications
```

### Configuração

Crie `src/services/notifications.ts`:

```tsx
import * as Notifications from 'expo-notifications'
import { Platform } from 'react-native'

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
})

class NotificationService {
  async requestPermissions() {
    const { status } = await Notifications.requestPermissionsAsync()
    return status === 'granted'
  }

  async schedulEventReminder(event: Event) {
    const trigger = new Date(event.date)
    trigger.setHours(trigger.getHours() - 1) // 1 hora antes

    await Notifications.scheduleNotificationAsync({
      content: {
        title: '📅 Evento em 1 hora!',
        body: event.title,
        data: { eventId: event.id },
      },
      trigger,
    })
  }

  async cancelEventReminder(notificationId: string) {
    await Notifications.cancelScheduledNotificationAsync(notificationId)
  }

  async sendLocalNotification(title: string, body: string) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
      },
      trigger: null, // Imediatamente
    })
  }
}

export const notifications = new NotificationService()
```

## 🧪 7. Testes com Jest

### Instalação
```bash
pnpm add -D jest @testing-library/react-native @types/jest
```

### Exemplo de Teste

Crie `src/components/__tests__/AccessibleButton.test.tsx`:

```tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { AccessibleButton } from '../AccessibleButton'

describe('AccessibleButton', () => {
  it('renderiza com título correto', () => {
    const { getByText } = render(
      <AccessibleButton title="Clique Aqui" onPress={() => {}} />
    )
    
    expect(getByText('Clique Aqui')).toBeTruthy()
  })

  it('chama onPress quando pressionado', () => {
    const mockOnPress = jest.fn()
    const { getByText } = render(
      <AccessibleButton title="Botão" onPress={mockOnPress} />
    )
    
    fireEvent.press(getByText('Botão'))
    expect(mockOnPress).toHaveBeenCalledTimes(1)
  })

  it('não chama onPress quando disabled', () => {
    const mockOnPress = jest.fn()
    const { getByText } = render(
      <AccessibleButton title="Botão" onPress={mockOnPress} disabled />
    )
    
    fireEvent.press(getByText('Botão'))
    expect(mockOnPress).not.toHaveBeenCalled()
  })
})
```

## 📊 8. Analytics com Firebase

### Instalação
```bash
pnpm add @react-native-firebase/app @react-native-firebase/analytics
```

### Configuração

Crie `src/services/analytics.ts`:

```tsx
import analytics from '@react-native-firebase/analytics'

class AnalyticsService {
  async logScreenView(screenName: string) {
    await analytics().logScreenView({
      screen_name: screenName,
      screen_class: screenName,
    })
  }

  async logSearch(query: string, searchType: 'text' | 'voice') {
    await analytics().logEvent('search', {
      search_term: query,
      search_type: searchType,
    })
  }

  async logEventView(eventId: number, eventName: string) {
    await analytics().logEvent('view_event', {
      event_id: eventId,
      event_name: eventName,
    })
  }

  async logCampusSelection(campusId: number, campusName: string) {
    await analytics().logEvent('select_campus', {
      campus_id: campusId,
      campus_name: campusName,
    })
  }

  async logAccessibilityModeEnabled(enabled: boolean) {
    await analytics().logEvent('accessibility_mode', {
      enabled,
    })
  }
}

export const analyticsService = new AnalyticsService()
```

---

## 📝 Notas Importantes

1. **Variáveis de Ambiente**: Crie `.env` para armazenar chaves de API
2. **Permissões**: Atualize `app.json` com permissões necessárias
3. **Testes**: Sempre teste em dispositivos reais para funcionalidades nativas
4. **Performance**: Use React.memo e useMemo para otimizações
5. **Erros**: Implemente tratamento de erros global com Error Boundary

## 🔗 Links Úteis

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Maps](https://github.com/react-native-maps/react-native-maps)
- [Expo Location](https://docs.expo.dev/versions/latest/sdk/location/)
- [React Native Voice](https://github.com/react-native-voice/voice)
- [VLibras](https://www.gov.br/governodigital/pt-br/vlibras)

---

**Última atualização**: Novembro 2025
