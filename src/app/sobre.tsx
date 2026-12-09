import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const MEMBROS = [
  { nome: "Francisco Porto" },
  { nome: "Gabriel dos Santos" },
  { nome: "João Guilherme" },
];

export default function Sobre() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Sobre o Grupo</Text>
      <Text style={styles.descricao}>
        Este aplicativo foi desenvolvido como atividade da disciplina de
        Programação Mobile / React Native.
      </Text>

      <Text style={styles.subtitulo}>Membros do Grupo</Text>

      {MEMBROS.map((membro, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.nome}>{membro.nome}</Text>
        </View>
      ))}

      <Pressable
        style={styles.botao}
        onPress={() => router.back()}
        accessibilityRole="button"
      >
        <Text style={styles.textoBotao}>Voltar</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f8fafc",
    alignItems: "center",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 12,
  },
  descricao: {
    fontSize: 16,
    color: "#334155",
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 22,
  },
  subtitulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1d4ed8",
    marginBottom: 16,
    alignSelf: "flex-start",
  },
  card: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    width: "100%",
  },
  nome: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 4,
  },
  info: {
    fontSize: 15,
    color: "#1f2937",
  },
  botao: {
    backgroundColor: "#1d4ed8",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
    marginTop: 24,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
