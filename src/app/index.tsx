import { useRouter } from 'expo-router'
import React from 'react'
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

export default function Index() {
  const r = useRWD()
  const s = styles(r)
  const router = useRouter()

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView
        contentContainerStyle={s.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={s.container}>
          <Image source={require('@/assets/images/logo.png')} style={s.image} />
          <Text style={s.title}>Boas Vindas ao MAPIFRA!</Text>

          <Text style={s.text}>{pt.mapIntro}</Text>

          <Text style={s.textCalltoAction}>
            Vamos Juntos? Seu caminho começa aqui.
          </Text>

          <View style={s.btnWrap}>
            <Pressable 
              style={s.btnPrimary} 
              onPress={() => router.push('mode-selection' as any)}
              accessibilityLabel="Modo Acessibilidade"
              accessibilityRole="button"
            >
              <Text style={s.btnPrimaryText}>MODO ACESSIBILIDADE</Text>
            </Pressable>

            <Pressable 
              style={s.btnPrimary} 
              onPress={() => router.push('mode-selection' as any)}
              accessibilityLabel="Começar"
              accessibilityRole="button"
            >
              <Text style={s.btnPrimaryText}>COMEÇAR</Text>
            </Pressable>

            <Pressable 
              style={s.btnGhost} 
              onPress={() => { /* TODO: Admin login */ }}
              accessibilityLabel="Sou Administrador"
              accessibilityRole="button"
            >
              <Text style={s.btnGhostText}>SOU ADMINISTRADOR</Text>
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
      width: r.scale(140),
      height: undefined,
      aspectRatio: 1,
      resizeMode: 'contain',
      marginBottom: r.vscale(12),
    },
    title: {
      fontWeight: '700',
      fontSize: r.mscale(22),
      textAlign: 'center',
      marginTop: r.vscale(8),
      marginBottom: r.vscale(12),
      color: '#111',
    },
    text: {
      fontSize: r.mscale(16),
      lineHeight: r.mscale(22),
      textAlign: 'left',
      alignSelf: 'stretch',
      color: '#202020ff',
      marginBottom: r.vscale(16),
    },
    textCalltoAction: {
      fontSize: r.mscale(16),
      lineHeight: r.mscale(22),
      textAlign: 'left',
      alignSelf: 'stretch',
      color: '#202020ff',
      marginBottom: r.vscale(12),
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
      fontSize: r.mscale(18),
      color: '#121212ff',
      textDecorationLine: 'underline',
      fontWeight: '600',
    },
  })