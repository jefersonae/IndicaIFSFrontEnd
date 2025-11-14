import { Ionicons } from '@expo/vector-icons'
import React, { useState } from 'react'
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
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

const campuses = [
  { id: 1, name: 'Campus Aracaju', location: 'Aracaju - SE' },
  { id: 2, name: 'Campus Itabaiana', location: 'Itabaiana - SE' },
  { id: 3, name: 'Campus Lagarto', location: 'Lagarto - SE' },
  { id: 4, name: 'Campus Estância', location: 'Estância - SE' },
]

export default function MapScreen() {
  const r = useRWD()
  const s = styles(r)
  const [selectedCampus, setSelectedCampus] = useState<number | null>(null)
  const [arEnabled, setArEnabled] = useState(false)
  const [accessibleRoutes, setAccessibleRoutes] = useState(false)

  const handleLocationPress = () => {
    Alert.alert('Localização', 'Buscando sua localização...')
  }

  const handleArToggle = () => {
    setArEnabled(!arEnabled)
    Alert.alert(
      'Realidade Aumentada',
      arEnabled ? 'Modo AR desativado' : 'Modo AR ativado'
    )
  }

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.headerTitle}>{pt.map.title}</Text>
        <Pressable
          style={s.iconButton}
          onPress={handleLocationPress}
          accessibilityLabel={pt.map.myLocation}
          accessibilityRole="button"
        >
          <Ionicons name="locate" size={24} color="#0B9768" />
        </Pressable>
      </View>

      <ScrollView style={s.content}>
        {/* Seleção de Campus */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>{pt.map.selectCampus}</Text>
          <View style={s.campusGrid}>
            {campuses.map((campus) => (
              <Pressable
                key={campus.id}
                style={[
                  s.campusCard,
                  selectedCampus === campus.id && s.campusCardSelected,
                ]}
                onPress={() => setSelectedCampus(campus.id)}
                accessibilityLabel={campus.name}
                accessibilityRole="button"
                accessibilityState={{ selected: selectedCampus === campus.id }}
              >
                <Ionicons
                  name="school-outline"
                  size={r.scale(32)}
                  color={selectedCampus === campus.id ? '#0B9768' : '#666'}
                />
                <Text
                  style={[
                    s.campusName,
                    selectedCampus === campus.id && s.campusNameSelected,
                  ]}
                >
                  {campus.name}
                </Text>
                <Text style={s.campusLocation}>{campus.location}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Área do Mapa - Placeholder */}
        {selectedCampus && (
          <>
            <View style={s.mapContainer}>
              <View style={s.mapPlaceholder}>
                <Ionicons name="map-outline" size={64} color="#ccc" />
                <Text style={s.mapPlaceholderText}>
                  Mapa Interativo será exibido aqui
                </Text>
                <Text style={s.mapPlaceholderSubtext}>
                  Integração com biblioteca de mapas em desenvolvimento
                </Text>
              </View>
            </View>

            {/* Controles do Mapa */}
            <View style={s.controlsContainer}>
              <Pressable
                style={[s.controlButton, arEnabled && s.controlButtonActive]}
                onPress={handleArToggle}
                accessibilityLabel={pt.map.arMode}
                accessibilityRole="button"
                accessibilityState={{ checked: arEnabled }}
              >
                <Ionicons
                  name="cube-outline"
                  size={24}
                  color={arEnabled ? '#fff' : '#0B9768'}
                />
                <Text
                  style={[
                    s.controlButtonText,
                    arEnabled && s.controlButtonTextActive,
                  ]}
                >
                  {pt.map.arMode}
                </Text>
              </Pressable>

              <Pressable
                style={[
                  s.controlButton,
                  accessibleRoutes && s.controlButtonActive,
                ]}
                onPress={() => setAccessibleRoutes(!accessibleRoutes)}
                accessibilityLabel={pt.map.accessibleRoutes}
                accessibilityRole="button"
                accessibilityState={{ checked: accessibleRoutes }}
              >
                <Ionicons
                  name="accessibility-outline"
                  size={24}
                  color={accessibleRoutes ? '#fff' : '#0B9768'}
                />
                <Text
                  style={[
                    s.controlButtonText,
                    accessibleRoutes && s.controlButtonTextActive,
                  ]}
                >
                  {pt.map.accessibleRoutes}
                </Text>
              </Pressable>
            </View>
          </>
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
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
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
    iconButton: {
      padding: r.scale(8),
    },
    content: {
      flex: 1,
    },
    section: {
      padding: r.scale(16),
    },
    sectionTitle: {
      fontSize: r.mscale(18),
      fontWeight: '700',
      color: '#111',
      marginBottom: r.vscale(12),
    },
    campusGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: r.scale(12),
    },
    campusCard: {
      width: (r.width - r.scale(44)) / 2,
      backgroundColor: '#fff',
      borderRadius: 12,
      padding: r.scale(16),
      alignItems: 'center',
      borderWidth: 2,
      borderColor: '#e0e0e0',
    },
    campusCardSelected: {
      borderColor: '#0B9768',
      backgroundColor: '#f0fff9',
    },
    campusName: {
      fontSize: r.mscale(14),
      fontWeight: '600',
      color: '#333',
      marginTop: r.vscale(8),
      textAlign: 'center',
    },
    campusNameSelected: {
      color: '#0B9768',
    },
    campusLocation: {
      fontSize: r.mscale(12),
      color: '#666',
      marginTop: r.vscale(4),
    },
    mapContainer: {
      marginHorizontal: r.scale(16),
      marginBottom: r.vscale(16),
      borderRadius: 12,
      overflow: 'hidden',
      backgroundColor: '#fff',
    },
    mapPlaceholder: {
      height: r.vscale(300),
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#f5f5f5',
      padding: r.scale(20),
    },
    mapPlaceholderText: {
      fontSize: r.mscale(16),
      fontWeight: '600',
      color: '#666',
      marginTop: r.vscale(12),
      textAlign: 'center',
    },
    mapPlaceholderSubtext: {
      fontSize: r.mscale(12),
      color: '#999',
      marginTop: r.vscale(8),
      textAlign: 'center',
    },
    controlsContainer: {
      flexDirection: 'row',
      gap: r.scale(12),
      paddingHorizontal: r.scale(16),
      paddingBottom: r.vscale(16),
    },
    controlButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#fff',
      borderRadius: 12,
      padding: r.scale(12),
      gap: r.scale(8),
      borderWidth: 2,
      borderColor: '#0B9768',
    },
    controlButtonActive: {
      backgroundColor: '#0B9768',
    },
    controlButtonText: {
      fontSize: r.mscale(12),
      fontWeight: '600',
      color: '#0B9768',
    },
    controlButtonTextActive: {
      color: '#fff',
    },
  })
