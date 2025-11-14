import { styles, useRWD } from "@/app/styles";
import { Image, Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';

function getCampusList() {
    return [
        { id: 1, name: 'CAMPUS LAGARTO' },
        { id: 2, name: 'CAMPUS ESTÂNCIA' },
        { id: 3, name: 'CAMPUS ITABAIANA' },
        { id: 4, name: 'CAMPUS GLORIA' },
        { id: 5, name: 'CAMPUS ARACAJU' },
        { id: 6, name: 'CAMPUS SOCORRO' },
        { id: 7, name: 'CAMPUS PROPIÁ' },
    ];
}
function selectCampusHandler(campusId: number) {
    return () => {
        console.log(`Campus selecionado: ${campusId}`);
        
    }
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
          <Text style={s.textCalltoAction}>
            Escolha seu Campus:
          </Text>
          <View style={s.btnWrap}>
            {getCampusList().map(({ id, name }) => (
              <Pressable key={id} style={(s.btnPrimary)} onPress= {selectCampusHandler(id)}>
                <Text style={(s.btnPrimaryText)}>{name}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
    )
}
