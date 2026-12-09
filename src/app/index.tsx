import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Jogo da Velha</Text>
      <Text style={styles.subtitulo}>
        Dois jogadores no mesmo dispositivo.{"\n"}
        Identifique-se e dispute a partida!
      </Text>

      <Pressable
        style={styles.botao}
        onPress={() => router.push("/jogo")}
        accessibilityRole="button"
      >
        <Text style={styles.textoBotao}>Iniciar Jogo</Text>
      </Pressable>

      <Pressable
        style={[styles.botao, styles.botaoSecundario]}
        onPress={() => router.push("/sobre")}
        accessibilityRole="button"
      >
        <Text style={styles.textoBotao}>Sobre o Grupo</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#f8fafc",
  },
  titulo: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 16,
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 18,
    color: "#334155",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 26,
  },
  botao: {
    backgroundColor: "#1d4ed8",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    marginBottom: 16,
    minWidth: 220,
    alignItems: "center",
  },
  botaoSecundario: {
    backgroundColor: "#15803d",
  },
  textoBotao: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
