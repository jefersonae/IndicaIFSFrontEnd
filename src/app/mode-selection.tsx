import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import {
    Image,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from 'react-native'
import pt from '../locales/pt.json'

const BASE_W = 375
const BASE_H = 812
const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max)

function useRWD() {
  const { width, height } = useWindowDimensions()
  const isLandscape = width > height
  const scale = (size: number) => (width / BASE_W) * size
  const vscale = (size: number) => (height / BASE_H) * size
  const mscale = (size: number, factor = 0.5) => size + (scale(size) - size) * factor

  const fw = clamp(width, 320, 1024)
  const fh = clamp(height, 480, 1366)

  return { width: fw, height: fh, isLandscape, scale, vscale, mscale }
}

export default function ModeSelection() {
  const r = useRWD()
  const s = styles(r)
  const router = useRouter()
  const [selectedMode, setSelectedMode] = useState<'normal' | 'accessibility' | null>(null)

  const handleContinue = () => {
    if (selectedMode) {
      // TODO: Salvar preferência do usuário
      router.push('(tabs)/map' as any)
    }
  }

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView
        contentContainerStyle={s.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={s.container}>
          <Image source={require('@/assets/images/logo.png')} style={s.image} />
          <Text style={s.title}>{pt.modeSelection.title}</Text>
          <Text style={s.subtitle}>{pt.modeSelection.subtitle}</Text>

          <View style={s.modesContainer}>
            {/* Modo Normal */}
            <Pressable
              style={[
                s.modeCard,
                selectedMode === 'normal' && s.modeCardSelected,
              ]}
              onPress={() => setSelectedMode('normal')}
              accessibilityLabel={pt.modeSelection.normalMode}
              accessibilityRole="button"
              accessibilityState={{ selected: selectedMode === 'normal' }}
            >
              <View style={s.modeIconContainer}>
                <Ionicons
                  name="phone-portrait-outline"
                  size={r.scale(48)}
                  color={selectedMode === 'normal' ? '#0B9768' : '#666'}
                />
              </View>
              <Text style={[s.modeTitle, selectedMode === 'normal' && s.modeTitleSelected]}>
                {pt.modeSelection.normalMode}
              </Text>
              <Text style={s.modeDescription}>
                {pt.modeSelection.normalModeDesc}
              </Text>
              {selectedMode === 'normal' && (
                <View style={s.checkmark}>
                  <Ionicons name="checkmark-circle" size={r.scale(24)} color="#0B9768" />
                </View>
              )}
            </Pressable>

            {/* Modo Acessibilidade */}
            <Pressable
              style={[
                s.modeCard,
                selectedMode === 'accessibility' && s.modeCardSelected,
              ]}
              onPress={() => setSelectedMode('accessibility')}
              accessibilityLabel={pt.modeSelection.accessibilityMode}
              accessibilityRole="button"
              accessibilityState={{ selected: selectedMode === 'accessibility' }}
            >
              <View style={s.modeIconContainer}>
                <Ionicons
                  name="accessibility-outline"
                  size={r.scale(48)}
                  color={selectedMode === 'accessibility' ? '#0B9768' : '#666'}
                />
              </View>
              <Text style={[s.modeTitle, selectedMode === 'accessibility' && s.modeTitleSelected]}>
                {pt.modeSelection.accessibilityMode}
              </Text>
              <Text style={s.modeDescription}>
                {pt.modeSelection.accessibilityModeDesc}
              </Text>
              {selectedMode === 'accessibility' && (
                <View style={s.checkmark}>
                  <Ionicons name="checkmark-circle" size={r.scale(24)} color="#0B9768" />
                </View>
              )}
            </Pressable>
          </View>

          <View style={s.featuresContainer}>
            <Text style={s.featuresTitle}>{pt.modeSelection.features.title}</Text>
            <View style={s.featuresList}>
              {pt.modeSelection.features.list.map((feature, index) => (
                <View key={index} style={s.featureItem}>
                  <Ionicons name="checkmark-circle" size={r.scale(20)} color="#0B9768" />
                  <Text style={s.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={s.btnWrap}>
            <Pressable
              style={[s.btnPrimary, !selectedMode && s.btnDisabled]}
              onPress={handleContinue}
              disabled={!selectedMode}
              accessibilityLabel={pt.continue}
              accessibilityRole="button"
              accessibilityState={{ disabled: !selectedMode }}
            >
              <Text style={s.btnPrimaryText}>{pt.continue}</Text>
            </Pressable>

            <Pressable
              style={s.btnGhost}
              onPress={() => router.back()}
              accessibilityLabel={pt.back}
              accessibilityRole="button"
            >
              <Text style={s.btnGhostText}>{pt.back}</Text>
            </Pressable>
          </View>
        </View>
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
    scroll: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: r.scale(16),
      paddingVertical: r.vscale(16),
    },
    container: {
      width: '100%',
      maxWidth: 720,
      alignItems: 'center',
    },
    image: {
      width: r.scale(100),
      height: undefined,
      aspectRatio: 1,
      resizeMode: 'contain',
      marginBottom: r.vscale(12),
    },
    title: {
      fontWeight: '700',
      fontSize: r.mscale(24),
      textAlign: 'center',
      marginBottom: r.vscale(8),
      color: '#111',
    },
    subtitle: {
      fontSize: r.mscale(16),
      lineHeight: r.mscale(22),
      textAlign: 'center',
      color: '#505050',
      marginBottom: r.vscale(24),
    },
    modesContainer: {
      width: '100%',
      gap: r.vscale(16),
      marginBottom: r.vscale(24),
    },
    modeCard: {
      width: '100%',
      backgroundColor: '#fff',
      borderRadius: 16,
      padding: r.scale(20),
      borderWidth: 2,
      borderColor: '#e0e0e0',
      position: 'relative',
    },
    modeCardSelected: {
      borderColor: '#0B9768',
      backgroundColor: '#f0fff9',
    },
    modeIconContainer: {
      alignItems: 'center',
      marginBottom: r.vscale(12),
    },
    modeTitle: {
      fontWeight: '700',
      fontSize: r.mscale(20),
      textAlign: 'center',
      color: '#333',
      marginBottom: r.vscale(8),
    },
    modeTitleSelected: {
      color: '#0B9768',
    },
    modeDescription: {
      fontSize: r.mscale(14),
      lineHeight: r.mscale(20),
      textAlign: 'center',
      color: '#666',
    },
    checkmark: {
      position: 'absolute',
      top: r.scale(12),
      right: r.scale(12),
    },
    featuresContainer: {
      width: '100%',
      backgroundColor: '#fff',
      borderRadius: 16,
      padding: r.scale(20),
      marginBottom: r.vscale(24),
    },
    featuresTitle: {
      fontWeight: '700',
      fontSize: r.mscale(18),
      color: '#111',
      marginBottom: r.vscale(12),
    },
    featuresList: {
      gap: r.vscale(10),
    },
    featureItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: r.scale(10),
    },
    featureText: {
      flex: 1,
      fontSize: r.mscale(14),
      lineHeight: r.mscale(20),
      color: '#333',
    },
    btnWrap: {
      width: '100%',
      alignItems: 'center',
      gap: r.vscale(12),
    },
    btnPrimary: {
      width: '100%',
      borderRadius: 50,
      backgroundColor: '#0B9768',
      paddingVertical: r.vscale(14),
      paddingHorizontal: r.scale(16),
      alignItems: 'center',
      justifyContent: 'center',
    },
    btnDisabled: {
      backgroundColor: '#ccc',
      opacity: 0.6,
    },
    btnPrimaryText: {
      color: '#fff',
      fontWeight: '700',
      fontSize: r.mscale(18),
    },
    btnGhost: {
      width: '100%',
      borderRadius: 50,
      paddingVertical: r.vscale(12),
      paddingHorizontal: r.scale(16),
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'transparent',
    },
    btnGhostText: {
      fontSize: r.mscale(16),
      color: '#121212ff',
      textDecorationLine: 'underline',
      fontWeight: '600',
    },
  })
