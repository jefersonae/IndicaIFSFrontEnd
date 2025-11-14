import { Ionicons } from '@expo/vector-icons'
import React from 'react'
import {
  Linking,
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

interface InfoItem {
  id: string
  title: string
  icon: string
  description: string
  action?: () => void
}

export default function InfoScreen() {
  const r = useRWD()
  const s = styles(r)

  const infoItems: InfoItem[] = [
    {
      id: 'about',
      title: pt.info.about,
      icon: 'school-outline',
      description: 'História, missão e valores do Instituto Federal de Sergipe',
      action: () => {
        Linking.openURL('https://www.ifs.edu.br/sobre')
      },
    },
    {
      id: 'campuses',
      title: pt.info.campuses,
      icon: 'business-outline',
      description: 'Conheça todos os campi do IFS em Sergipe',
    },
    {
      id: 'courses',
      title: pt.info.courses,
      icon: 'book-outline',
      description: 'Cursos técnicos, graduação e pós-graduação oferecidos',
    },
    {
      id: 'accessibility',
      title: pt.info.accessibility,
      icon: 'accessibility-outline',
      description: 'Recursos de acessibilidade: VLibras, leitores de tela, rotas adaptadas',
    },
    {
      id: 'contact',
      title: pt.info.contact,
      icon: 'call-outline',
      description: 'Telefones, e-mails e endereços dos campi',
    },
    {
      id: 'help',
      title: pt.info.help,
      icon: 'help-circle-outline',
      description: 'Tutorial de uso do aplicativo e suporte técnico',
    },
  ]

  const accessibilityFeatures = [
    {
      icon: 'volume-high-outline',
      title: 'Audiodescrição',
      description: 'Navegação com orientação por voz',
    },
    {
      icon: 'hand-left-outline',
      title: 'VLibras',
      description: 'Tradução automática para Libras',
    },
    {
      icon: 'contrast-outline',
      title: 'Alto Contraste',
      description: 'Ajuste de cores para melhor visualização',
    },
    {
      icon: 'resize-outline',
      title: 'Textos Ampliados',
      description: 'Aumento do tamanho das fontes',
    },
  ]

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.headerTitle}>{pt.info.title}</Text>
      </View>

      <ScrollView style={s.content} showsVerticalScrollIndicator={false}>
        {/* Sobre o App */}
        <View style={s.appInfoCard}>
          <View style={s.appIconContainer}>
            <Ionicons name="map" size={r.scale(40)} color="#0B9768" />
          </View>
          <Text style={s.appName}>MAPIFRA</Text>
          <Text style={s.appDescription}>
            Mapa Interativo e Acessível do Instituto Federal de Sergipe
          </Text>
          <Text style={s.appVersion}>Versão 1.0.0</Text>
        </View>

        {/* Menu de Informações */}
        <View style={s.section}>
          {infoItems.map((item) => (
            <Pressable
              key={item.id}
              style={s.infoItem}
              onPress={item.action}
              accessibilityLabel={item.title}
              accessibilityHint={item.description}
              accessibilityRole="button"
            >
              <View style={s.infoIconContainer}>
                <Ionicons
                  name={item.icon as any}
                  size={r.scale(24)}
                  color="#0B9768"
                />
              </View>
              <View style={s.infoContent}>
                <Text style={s.infoTitle}>{item.title}</Text>
                <Text style={s.infoDescription}>{item.description}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </Pressable>
          ))}
        </View>

        {/* Recursos de Acessibilidade */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Recursos de Acessibilidade Disponíveis</Text>
          <View style={s.featuresGrid}>
            {accessibilityFeatures.map((feature, index) => (
              <View key={index} style={s.featureCard}>
                <Ionicons
                  name={feature.icon as any}
                  size={r.scale(32)}
                  color="#0B9768"
                />
                <Text style={s.featureTitle}>{feature.title}</Text>
                <Text style={s.featureDescription}>{feature.description}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Contato e Redes Sociais */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>Redes Sociais</Text>
          <View style={s.socialContainer}>
            <Pressable
              style={s.socialButton}
              onPress={() => Linking.openURL('https://www.instagram.com/ifs.se')}
              accessibilityLabel="Instagram do IFS"
              accessibilityRole="button"
            >
              <Ionicons name="logo-instagram" size={28} color="#E4405F" />
            </Pressable>
            <Pressable
              style={s.socialButton}
              onPress={() => Linking.openURL('https://www.facebook.com/ifssergipe')}
              accessibilityLabel="Facebook do IFS"
              accessibilityRole="button"
            >
              <Ionicons name="logo-facebook" size={28} color="#1877F2" />
            </Pressable>
            <Pressable
              style={s.socialButton}
              onPress={() => Linking.openURL('https://www.ifs.edu.br')}
              accessibilityLabel="Site do IFS"
              accessibilityRole="button"
            >
              <Ionicons name="globe-outline" size={28} color="#0B9768" />
            </Pressable>
          </View>
        </View>

        {/* Créditos */}
        <View style={s.creditsContainer}>
          <Text style={s.creditsText}>
            Desenvolvido por estudantes do IFS
          </Text>
          <Text style={s.creditsSubtext}>
            Projeto de Extensão e Inovação Tecnológica
          </Text>
          <Text style={s.creditsSubtext}>© 2025 Instituto Federal de Sergipe</Text>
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
    content: {
      flex: 1,
    },
    appInfoCard: {
      backgroundColor: '#fff',
      margin: r.scale(16),
      padding: r.scale(24),
      borderRadius: 16,
      alignItems: 'center',
    },
    appIconContainer: {
      width: r.scale(80),
      height: r.scale(80),
      borderRadius: 20,
      backgroundColor: '#f0fff9',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: r.vscale(12),
    },
    appName: {
      fontSize: r.mscale(24),
      fontWeight: '700',
      color: '#111',
      marginBottom: r.vscale(8),
    },
    appDescription: {
      fontSize: r.mscale(14),
      color: '#666',
      textAlign: 'center',
      marginBottom: r.vscale(8),
    },
    appVersion: {
      fontSize: r.mscale(12),
      color: '#999',
    },
    section: {
      marginBottom: r.vscale(16),
    },
    sectionTitle: {
      fontSize: r.mscale(18),
      fontWeight: '700',
      color: '#111',
      paddingHorizontal: r.scale(16),
      marginBottom: r.vscale(12),
    },
    infoItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#fff',
      marginHorizontal: r.scale(16),
      marginBottom: r.vscale(8),
      padding: r.scale(16),
      borderRadius: 12,
    },
    infoIconContainer: {
      width: r.scale(48),
      height: r.scale(48),
      borderRadius: 12,
      backgroundColor: '#f0fff9',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: r.scale(12),
    },
    infoContent: {
      flex: 1,
    },
    infoTitle: {
      fontSize: r.mscale(15),
      fontWeight: '600',
      color: '#111',
      marginBottom: r.vscale(4),
    },
    infoDescription: {
      fontSize: r.mscale(12),
      color: '#666',
      lineHeight: r.mscale(16),
    },
    featuresGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      paddingHorizontal: r.scale(16),
      gap: r.scale(12),
    },
    featureCard: {
      width: (r.width - r.scale(44)) / 2,
      backgroundColor: '#fff',
      padding: r.scale(16),
      borderRadius: 12,
      alignItems: 'center',
    },
    featureTitle: {
      fontSize: r.mscale(13),
      fontWeight: '600',
      color: '#111',
      marginTop: r.vscale(8),
      marginBottom: r.vscale(4),
      textAlign: 'center',
    },
    featureDescription: {
      fontSize: r.mscale(11),
      color: '#666',
      textAlign: 'center',
      lineHeight: r.mscale(15),
    },
    socialContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: r.scale(16),
      paddingHorizontal: r.scale(16),
    },
    socialButton: {
      width: r.scale(60),
      height: r.scale(60),
      borderRadius: 30,
      backgroundColor: '#fff',
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    creditsContainer: {
      alignItems: 'center',
      paddingVertical: r.vscale(24),
      paddingHorizontal: r.scale(16),
    },
    creditsText: {
      fontSize: r.mscale(13),
      color: '#666',
      textAlign: 'center',
      marginBottom: r.vscale(4),
    },
    creditsSubtext: {
      fontSize: r.mscale(11),
      color: '#999',
      textAlign: 'center',
      marginBottom: r.vscale(2),
    },
  })
