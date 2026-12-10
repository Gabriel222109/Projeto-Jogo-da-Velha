import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

function calcularVencedor(casas: (string | null)[]) {
  const linhas = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const [a, b, c] of linhas) {
    if (casas[a] && casas[a] === casas[b] && casas[a] === casas[c]) {
      return casas[a];
    }
  }
  return null;
}

export default function Jogo() {
  const router = useRouter();

  const [nomeX, setNomeX] = useState("");
  const [nomeO, setNomeO] = useState("");
  const [jogoIniciado, setJogoIniciado] = useState(false);

  const [casas, setCasas] = useState<(string | null)[]>(Array(9).fill(null));
  const [xProximo, setXProximo] = useState(true);
  const [vitoriasX, setVitoriasX] = useState(0);
  const [vitoriasO, setVitoriasO] = useState(0);

  const vencedor = calcularVencedor(casas);
  const empate = !vencedor && casas.every((casa) => casa !== null);

  function iniciarPartida() {
    if (nomeX.trim() === "" || nomeO.trim() === "") return;
    setJogoIniciado(true);
    setCasas(Array(9).fill(null));
    setXProximo(true);
  }

  function jogar(indice: number) {
    if (casas[indice] || vencedor || empate) return;

    const novasCasas = [...casas];
    novasCasas[indice] = xProximo ? "X" : "O";
    setCasas(novasCasas);
    setXProximo(!xProximo);

    const novoVencedor = calcularVencedor(novasCasas);
    if (novoVencedor === "X") {
      setVitoriasX((anterior) => anterior + 1);
    } else if (novoVencedor === "O") {
      setVitoriasO((anterior) => anterior + 1);
    }
  }

  function novaPartida() {
    setCasas(Array(9).fill(null));
    setXProximo(true);
  }

  function voltarIdentificacao() {
    setJogoIniciado(false);
    setCasas(Array(9).fill(null));
    setXProximo(true);
    setVitoriasX(0);
    setVitoriasO(0);
  }

  const jogadorAtual = xProximo ? nomeX || "Jogador X" : nomeO || "Jogador O";
  const simboloAtual = xProximo ? "X" : "O";

  if (!jogoIniciado) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.titulo}>Identificação dos Jogadores</Text>
        <Text style={styles.texto}>
          Digite o nome de cada jogador para começar.
        </Text>

        <Text style={styles.label}>Jogador X</Text>
        <TextInput
          style={styles.campo}
          value={nomeX}
          onChangeText={setNomeX}
          placeholder="Nome do Jogador X"
          placeholderTextColor="#94a3b8"
          maxLength={30}
        />

        <Text style={styles.label}>Jogador O</Text>
        <TextInput
          style={styles.campo}
          value={nomeO}
          onChangeText={setNomeO}
          placeholder="Nome do Jogador O"
          placeholderTextColor="#94a3b8"
          maxLength={30}
        />

        <Pressable
          style={[
            styles.botao,
            (nomeX.trim() === "" || nomeO.trim() === "") &&
              styles.botaoDesabilitado,
          ]}
          onPress={iniciarPartida}
          disabled={nomeX.trim() === "" || nomeO.trim() === ""}
        >
          <Text style={styles.textoBotao}>Começar Partida</Text>
        </Pressable>

        <Pressable style={styles.botaoSecundario} onPress={() => router.back()}>
          <Text style={styles.textoBotaoSecundario}>Voltar</Text>
        </Pressable>
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Jogo da Velha</Text>

      <View style={styles.placar}>
        <Text style={styles.jogador}>
          X: <Text style={styles.nomeJogador}>{nomeX}</Text> ({vitoriasX})
        </Text>
        <Text style={styles.jogador}>
          O: <Text style={styles.nomeJogador}>{nomeO}</Text> ({vitoriasO})
        </Text>
      </View>

      {vencedor ? (
        <Text style={styles.resultado}>
          Vitória de {vencedor === "X" ? nomeX : nomeO} ({vencedor})!
        </Text>
      ) : empate ? (
        <Text style={styles.resultado}>Empate!</Text>
      ) : (
        <Text style={styles.vez}>
          Vez de {jogadorAtual} ({simboloAtual})
        </Text>
      )}

      <View style={styles.tabuleiro}>
        {casas.map((casa, indice) => (
          <Pressable
            key={indice}
            style={[
              styles.casa,
              casa === "X" && styles.casaX,
              casa === "O" && styles.casaO,
            ]}
            onPress={() => jogar(indice)}
            disabled={!!casa || !!vencedor || empate}
            accessibilityRole="button"
            accessibilityLabel={
              casa ? `Casa ${indice + 1}: ${casa}` : `Casa ${indice + 1} vazia`
            }
          >
            <Text style={styles.simbolo}>{casa}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.botao} onPress={novaPartida}>
        <Text style={styles.textoBotao}>Nova Partida</Text>
      </Pressable>

      <Pressable style={styles.botaoSecundario} onPress={voltarIdentificacao}>
        <Text style={styles.textoBotaoSecundario}>Alterar Jogadores</Text>
      </Pressable>

      <Pressable style={styles.botaoSecundario} onPress={() => router.back()}>
        <Text style={styles.textoBotaoSecundario}>Voltar ao Início</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#f8fafc",
    alignItems: "center",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#172554",
    marginBottom: 16,
    textAlign: "center",
  },
  texto: {
    fontSize: 16,
    color: "#334155",
    textAlign: "center",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1f2937",
    alignSelf: "flex-start",
    marginTop: 8,
    marginBottom: 4,
  },
  campo: {
    borderWidth: 1,
    borderColor: "#64748b",
    borderRadius: 8,
    padding: 12,
    width: "100%",
    marginBottom: 16,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  placar: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 12,
  },
  jogador: {
    fontSize: 16,
    color: "#1f2937",
  },
  nomeJogador: {
    fontWeight: "bold",
    color: "#1d4ed8",
  },
  vez: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ff0000",
    marginBottom: 16,
  },
  resultado: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#17d239",
    marginBottom: 16,
    textAlign: "center",
  },
  tabuleiro: {
    width: 300,
    height: 300,
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 24,
  },
  casa: {
    width: 100,
    height: 100,
    borderWidth: 2,
    borderColor: "#cbd5e1",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  casaX: {
    backgroundColor: "#dbeafe",
  },
  casaO: {
    backgroundColor: "#fef3c7",
  },
  simbolo: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#172554",
  },
  botao: {
    backgroundColor: "#1d4ed8",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 10,
    marginBottom: 12,
    minWidth: 220,
    alignItems: "center",
  },
  botaoDesabilitado: {
    backgroundColor: "#94a3b8",
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  botaoSecundario: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  textoBotaoSecundario: {
    color: "#1d4ed8",
    fontSize: 16,
    fontWeight: "600",
  },
});
