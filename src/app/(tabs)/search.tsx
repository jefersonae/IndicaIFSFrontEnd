import { Ionicons } from '@expo/vector-icons'
import React, { useState } from 'react'
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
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

const categories = [
  { id: 'classrooms', name: pt.search.categories.classrooms, icon: 'school-outline' },
  { id: 'labs', name: pt.search.categories.labs, icon: 'flask-outline' },
  { id: 'bathrooms', name: pt.search.categories.bathrooms, icon: 'water-outline' },
  { id: 'accessible', name: pt.search.categories.accessible, icon: 'accessibility-outline' },
  { id: 'food', name: pt.search.categories.food, icon: 'restaurant-outline' },
  { id: 'administration', name: pt.search.categories.administration, icon: 'business-outline' },
]

const popularPlaces = [
  { id: 1, name: 'Bloco A - Coordenação', type: 'administration' },
  { id: 2, name: 'Biblioteca Central', type: 'classrooms' },
  { id: 3, name: 'Laboratório de Informática', type: 'labs' },
  { id: 4, name: 'Cantina', type: 'food' },
  { id: 5, name: 'Auditório Principal', type: 'classrooms' },
]

const recentSearches = [
  'Bloco C - Sala 201',
  'Laboratório de Química',
  'Banheiro Acessível Bloco B',
]

export default function SearchScreen() {
  const r = useRWD()
  const s = styles(r)
  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const handleVoiceSearch = () => {
    Alert.alert('Busca por Voz', 'Funcionalidade de reconhecimento de voz será implementada')
  }

  const handleSearch = (text: string) => {
    setSearchText(text)
    // TODO: Implementar busca
  }

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.headerTitle}>{pt.search.title}</Text>
      </View>

      <View style={s.searchContainer}>
        <View style={s.searchBar}>
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            style={s.searchInput}
            placeholder={pt.search.placeholder}
            value={searchText}
            onChangeText={handleSearch}
            placeholderTextColor="#999"
            accessibilityLabel="Campo de busca"
            accessibilityHint="Digite o nome do local que deseja encontrar"
          />
          {searchText.length > 0 && (
            <Pressable onPress={() => setSearchText('')}>
              <Ionicons name="close-circle" size={20} color="#666" />
            </Pressable>
          )}
        </View>

        <Pressable
          style={s.voiceButton}
          onPress={handleVoiceSearch}
          accessibilityLabel={pt.search.voiceSearch}
          accessibilityRole="button"
        >
          <Ionicons name="mic" size={24} color="#fff" />
        </Pressable>
      </View>

      <ScrollView style={s.content}>
        {/* Categorias */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>{pt.search.categories.title}</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={s.categoriesScroll}
          >
            {categories.map((category) => (
              <Pressable
                key={category.id}
                style={[
                  s.categoryCard,
                  selectedCategory === category.id && s.categoryCardSelected,
                ]}
                onPress={() =>
                  setSelectedCategory(
                    selectedCategory === category.id ? null : category.id
                  )
                }
                accessibilityLabel={category.name}
                accessibilityRole="button"
                accessibilityState={{ selected: selectedCategory === category.id }}
              >
                <Ionicons
                  name={category.icon as any}
                  size={r.scale(28)}
                  color={selectedCategory === category.id ? '#fff' : '#0B9768'}
                />
                <Text
                  style={[
                    s.categoryName,
                    selectedCategory === category.id && s.categoryNameSelected,
                  ]}
                >
                  {category.name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        {/* Locais Populares */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>{pt.search.popularPlaces}</Text>
          {popularPlaces.map((place) => (
            <Pressable
              key={place.id}
              style={s.placeItem}
              accessibilityLabel={place.name}
              accessibilityRole="button"
            >
              <View style={s.placeIcon}>
                <Ionicons name="location" size={24} color="#0B9768" />
              </View>
              <View style={s.placeInfo}>
                <Text style={s.placeName}>{place.name}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </Pressable>
          ))}
        </View>

        {/* Buscas Recentes */}
        {recentSearches.length > 0 && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>{pt.search.recentSearches}</Text>
            {recentSearches.map((search, index) => (
              <Pressable
                key={index}
                style={s.recentItem}
                onPress={() => setSearchText(search)}
                accessibilityLabel={search}
                accessibilityRole="button"
              >
                <Ionicons name="time-outline" size={20} color="#666" />
                <Text style={s.recentText}>{search}</Text>
              </Pressable>
            ))}
          </View>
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
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: r.scale(12),
      paddingHorizontal: r.scale(16),
      paddingVertical: r.vscale(12),
      backgroundColor: '#fff',
    },
    searchBar: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#f5f5f5',
      borderRadius: 12,
      paddingHorizontal: r.scale(12),
      gap: r.scale(8),
      height: r.vscale(48),
    },
    searchInput: {
      flex: 1,
      fontSize: r.mscale(16),
      color: '#111',
    },
    voiceButton: {
      width: r.scale(48),
      height: r.scale(48),
      borderRadius: 12,
      backgroundColor: '#0B9768',
      justifyContent: 'center',
      alignItems: 'center',
    },
    content: {
      flex: 1,
    },
    section: {
      marginTop: r.vscale(16),
      marginBottom: r.vscale(8),
    },
    sectionTitle: {
      fontSize: r.mscale(18),
      fontWeight: '700',
      color: '#111',
      paddingHorizontal: r.scale(16),
      marginBottom: r.vscale(12),
    },
    categoriesScroll: {
      paddingHorizontal: r.scale(16),
      gap: r.scale(12),
    },
    categoryCard: {
      width: r.scale(110),
      backgroundColor: '#fff',
      borderRadius: 12,
      padding: r.scale(16),
      alignItems: 'center',
      borderWidth: 2,
      borderColor: '#0B9768',
    },
    categoryCardSelected: {
      backgroundColor: '#0B9768',
    },
    categoryName: {
      fontSize: r.mscale(12),
      fontWeight: '600',
      color: '#0B9768',
      marginTop: r.vscale(8),
      textAlign: 'center',
    },
    categoryNameSelected: {
      color: '#fff',
    },
    placeItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#fff',
      marginHorizontal: r.scale(16),
      marginBottom: r.vscale(8),
      padding: r.scale(12),
      borderRadius: 12,
    },
    placeIcon: {
      width: r.scale(40),
      height: r.scale(40),
      borderRadius: 20,
      backgroundColor: '#f0fff9',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: r.scale(12),
    },
    placeInfo: {
      flex: 1,
    },
    placeName: {
      fontSize: r.mscale(15),
      fontWeight: '600',
      color: '#111',
    },
    recentItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#fff',
      marginHorizontal: r.scale(16),
      marginBottom: r.vscale(8),
      padding: r.scale(12),
      borderRadius: 12,
      gap: r.scale(12),
    },
    recentText: {
      flex: 1,
      fontSize: r.mscale(14),
      color: '#333',
    },
  })
