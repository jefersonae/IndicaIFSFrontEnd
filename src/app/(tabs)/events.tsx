import { Ionicons } from '@expo/vector-icons'
import React, { useState } from 'react'
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View
} from 'react-native'
import pt from '../../locales/pt.json'

const BASE_W = 375
const BASE_H = 812
const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max)

function useRWD() {
  const { width, height } = useWindowDimensions()
  const scale = (size: number) => (width / BASE_W) * size
  const vscale = (size: number) => (height / BASE_H) * size
  const mscale = (size: number, factor = 0.5) => size + (scale(size) - size) * factor

  const fw = clamp(width, 320, 1024)
  const fh = clamp(height, 480, 1366)

  return { width: fw, height: fh, scale, vscale, mscale }
}

interface Event {
  id: number
  title: string
  date: string
  time: string
  location: string
  description: string
  type: 'academic' | 'cultural' | 'sports' | 'administrative'
}

const events: Event[] = [
  {
    id: 1,
    title: 'Semana de Tecnologia IFS 2025',
    date: '20/11/2025',
    time: '14:00',
    location: 'Auditório Principal - Bloco A',
    description: 'Palestras e workshops sobre tecnologias emergentes',
    type: 'academic',
  },
  {
    id: 2,
    title: 'Feira de Ciências',
    date: '22/11/2025',
    time: '09:00',
    location: 'Pátio Central',
    description: 'Exposição de projetos dos estudantes',
    type: 'academic',
  },
  {
    id: 3,
    title: 'Festival Cultural',
    date: '25/11/2025',
    time: '18:00',
    location: 'Área de Convivência',
    description: 'Apresentações musicais e artísticas',
    type: 'cultural',
  },
  {
    id: 4,
    title: 'Torneio Interclasses',
    date: '28/11/2025',
    time: '15:00',
    location: 'Quadra Esportiva',
    description: 'Competição esportiva entre turmas',
    type: 'sports',
  },
]

const getEventIcon = (type: Event['type']) => {
  switch (type) {
    case 'academic':
      return 'school-outline'
    case 'cultural':
      return 'color-palette-outline'
    case 'sports':
      return 'basketball-outline'
    case 'administrative':
      return 'briefcase-outline'
    default:
      return 'calendar-outline'
  }
}

const getEventColor = (type: Event['type']) => {
  switch (type) {
    case 'academic':
      return '#0B9768'
    case 'cultural':
      return '#9C27B0'
    case 'sports':
      return '#FF9800'
    case 'administrative':
      return '#2196F3'
    default:
      return '#666'
  }
}

export default function EventsScreen() {
  const r = useRWD()
  const s = styles(r)
  const [filter, setFilter] = useState<'today' | 'upcoming'>('today')

  const todayEvents = events.slice(0, 2)
  const upcomingEvents = events.slice(2)

  const displayedEvents = filter === 'today' ? todayEvents : upcomingEvents

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.headerTitle}>{pt.events.title}</Text>
      </View>

      <View style={s.filterContainer}>
        <Pressable
          style={[s.filterButton, filter === 'today' && s.filterButtonActive]}
          onPress={() => setFilter('today')}
          accessibilityLabel={pt.events.today}
          accessibilityRole="button"
          accessibilityState={{ selected: filter === 'today' }}
        >
          <Text
            style={[
              s.filterButtonText,
              filter === 'today' && s.filterButtonTextActive,
            ]}
          >
            {pt.events.today}
          </Text>
        </Pressable>

        <Pressable
          style={[s.filterButton, filter === 'upcoming' && s.filterButtonActive]}
          onPress={() => setFilter('upcoming')}
          accessibilityLabel={pt.events.upcoming}
          accessibilityRole="button"
          accessibilityState={{ selected: filter === 'upcoming' }}
        >
          <Text
            style={[
              s.filterButtonText,
              filter === 'upcoming' && s.filterButtonTextActive,
            ]}
          >
            {pt.events.upcoming}
          </Text>
        </Pressable>
      </View>

      <ScrollView style={s.content} showsVerticalScrollIndicator={false}>
        {displayedEvents.length === 0 ? (
          <View style={s.emptyContainer}>
            <Ionicons name="calendar-outline" size={64} color="#ccc" />
            <Text style={s.emptyText}>{pt.events.noEvents}</Text>
          </View>
        ) : (
          displayedEvents.map((event) => (
            <View key={event.id} style={s.eventCard}>
              <View
                style={[
                  s.eventIconContainer,
                  { backgroundColor: getEventColor(event.type) + '20' },
                ]}
              >
                <Ionicons
                  name={getEventIcon(event.type) as any}
                  size={r.scale(32)}
                  color={getEventColor(event.type)}
                />
              </View>

              <View style={s.eventContent}>
                <Text style={s.eventTitle}>{event.title}</Text>
                <View style={s.eventDetail}>
                  <Ionicons name="calendar" size={16} color="#666" />
                  <Text style={s.eventDetailText}>
                    {event.date} às {event.time}
                  </Text>
                </View>
                <View style={s.eventDetail}>
                  <Ionicons name="location" size={16} color="#666" />
                  <Text style={s.eventDetailText}>{event.location}</Text>
                </View>
                <Text style={s.eventDescription}>{event.description}</Text>

                <View style={s.eventActions}>
                  <Pressable
                    style={s.actionButton}
                    accessibilityLabel={pt.events.viewLocation}
                    accessibilityRole="button"
                  >
                    <Ionicons name="map-outline" size={20} color="#0B9768" />
                    <Text style={s.actionButtonText}>
                      {pt.events.viewLocation}
                    </Text>
                  </Pressable>

                  <Pressable
                    style={s.actionButton}
                    accessibilityLabel={pt.events.addToCalendar}
                    accessibilityRole="button"
                  >
                    <Ionicons
                      name="add-circle-outline"
                      size={20}
                      color="#0B9768"
                    />
                    <Text style={s.actionButtonText}>
                      {pt.events.addToCalendar}
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = (r: ReturnType<typeof useRWD>) =>
  StyleSheet.create({
    safe: {
      flex: 1,
      backgroundColor: '#ebeaffff',
    },
    header: {
      paddingHorizontal: r.scale(16),
      paddingVertical: r.vscale(12),
      backgroundColor: '#fff',
      borderBottomWidth: 1,
      borderBottomColor: '#e0e0e0',
    },
    headerTitle: {
      fontSize: r.mscale(20),
      fontWeight: '700',
      color: '#111',
    },
    filterContainer: {
      flexDirection: 'row',
      gap: r.scale(12),
      paddingHorizontal: r.scale(16),
      paddingVertical: r.vscale(12),
      backgroundColor: '#fff',
    },
    filterButton: {
      flex: 1,
      paddingVertical: r.vscale(10),
      paddingHorizontal: r.scale(16),
      borderRadius: 12,
      backgroundColor: '#f5f5f5',
      alignItems: 'center',
    },
    filterButtonActive: {
      backgroundColor: '#0B9768',
    },
    filterButtonText: {
      fontSize: r.mscale(14),
      fontWeight: '600',
      color: '#666',
    },
    filterButtonTextActive: {
      color: '#fff',
    },
    content: {
      flex: 1,
      padding: r.scale(16),
    },
    eventCard: {
      backgroundColor: '#fff',
      borderRadius: 16,
      padding: r.scale(16),
      marginBottom: r.vscale(16),
      flexDirection: 'row',
    },
    eventIconContainer: {
      width: r.scale(60),
      height: r.scale(60),
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: r.scale(12),
    },
    eventContent: {
      flex: 1,
    },
    eventTitle: {
      fontSize: r.mscale(16),
      fontWeight: '700',
      color: '#111',
      marginBottom: r.vscale(8),
    },
    eventDetail: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: r.scale(6),
      marginBottom: r.vscale(4),
    },
    eventDetailText: {
      fontSize: r.mscale(13),
      color: '#666',
    },
    eventDescription: {
      fontSize: r.mscale(13),
      color: '#666',
      marginTop: r.vscale(8),
      lineHeight: r.mscale(18),
    },
    eventActions: {
      flexDirection: 'row',
      gap: r.scale(12),
      marginTop: r.vscale(12),
    },
    actionButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: r.scale(4),
      paddingVertical: r.vscale(6),
      paddingHorizontal: r.scale(10),
      borderRadius: 8,
      backgroundColor: '#f0fff9',
    },
    actionButtonText: {
      fontSize: r.mscale(12),
      fontWeight: '600',
      color: '#0B9768',
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: r.vscale(60),
    },
    emptyText: {
      fontSize: r.mscale(16),
      color: '#999',
      marginTop: r.vscale(16),
      textAlign: 'center',
    },
  })
