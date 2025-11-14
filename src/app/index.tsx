import { styles, useRWD } from '@/app/styles'
import { router } from 'expo-router'
import React from 'react'
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  Text,
  View
} from 'react-native'
import pt from '../locales/pt.json'

function letsStart() {
  router.navigate('/choosecampus')
}
export default function Index() {
  const r = useRWD()
  const s = styles(r)

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView
        contentContainerStyle={s.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={s.container}>
          <Image source={require('@/../assets/images/logo.png')} style={s.image} />
          <Text style={s.title}>Boas Vindas ao MAPIFRA !</Text>
          <Text style={s.text}>{pt.mapIntro}</Text>

          <Text style={s.textCalltoAction}>
            Vamos Juntos? Seu caminho começa aqui.
          </Text>

          <View style={s.btnWrap}>
            <Pressable style={s.btnPrimary} onPress={() => {}}>
              <Text style={s.btnPrimaryText}>MODO ACESSIBILIDADE</Text>
            </Pressable>

            <Pressable style={s.btnPrimary} onPress={letsStart}>
              <Text style={s.btnPrimaryText}>COMEÇAR</Text>
            </Pressable>

            <Pressable style={s.btnGhost} onPress={() => {}}>
              <Text style={s.btnGhostText}>SOU ADMINISTRADOR</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

