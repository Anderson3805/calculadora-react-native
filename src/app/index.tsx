import { useState } from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Home() {
  // 🔢 Valor atual do visor
  const [valor, setValor] = useState("0");

  // 🧾 Expressão completa (ex: 45 - 3 * 2)
  const [expressao, setExpressao] = useState("");

  // 🔄 Controla quando limpar visor ao digitar
  const [limparTela, setLimparTela] = useState(false);

  // 👉 Adiciona número
  function adicionarNumero(numero) {
    if (valor === "0" || limparTela) {
      setValor(numero);
      setExpressao((prev) => prev + numero);
      setLimparTela(false);
    } else {
      setValor(valor + numero);
      setExpressao((prev) => prev + numero);
    }
  }

  // 👉 Adiciona operador (+ - * /)
  function escolherOperacao(op) {
    setExpressao((prev) => prev + " " + op + " ");
    setLimparTela(true);
  }

  // 👉 Calcula respeitando prioridade matemática
  function calcular() {
    try {
      const resultado = eval(expressao); // 🧠 resolve tudo corretamente

      setValor(String(resultado));
      setExpressao(expressao + " =");
      setLimparTela(true);
    } catch {
      setValor("Erro");
    }
  }

  // 👉 Limpa tudo
  function limpar() {
    setValor("0");
    setExpressao("");
    setLimparTela(false);
  }

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("./fundo.jpg")}
        style={styles.calculadora}
        imageStyle={{ borderRadius: 20 }}
        resizeMode="cover"
      >
        {/* 📺 Visor */}
        <View style={styles.visor}>
          <Text style={styles.expressao}>{expressao}</Text>
          <Text style={styles.textoVisor}>{valor}</Text>
        </View>

        {/* 🔘 Botões */}
        <View style={styles.botoes}>
          {/* Linha 1 */}
          <View style={styles.linha}>
            <Botao texto="C" onPress={limpar} operador />
            <Botao texto="/" onPress={() => escolherOperacao("/")} operador />
            <Botao texto="*" onPress={() => escolherOperacao("*")} operador />
            <Botao texto="-" onPress={() => escolherOperacao("-")} operador />
          </View>

          {/* Linha 2 */}
          <View style={styles.linha}>
            <Botao texto="7" onPress={() => adicionarNumero("7")} />
            <Botao texto="8" onPress={() => adicionarNumero("8")} />
            <Botao texto="9" onPress={() => adicionarNumero("9")} />
            <Botao texto="+" onPress={() => escolherOperacao("+")} operador />
          </View>

          {/* Linha 3 */}
          <View style={styles.linha}>
            <Botao texto="4" onPress={() => adicionarNumero("4")} />
            <Botao texto="5" onPress={() => adicionarNumero("5")} />
            <Botao texto="6" onPress={() => adicionarNumero("6")} />
            <Botao texto="=" onPress={calcular} operador />
          </View>

          {/* Linha 4 */}
          <View style={styles.linha}>
            <Botao texto="1" onPress={() => adicionarNumero("1")} />
            <Botao texto="2" onPress={() => adicionarNumero("2")} />
            <Botao texto="3" onPress={() => adicionarNumero("3")} />
          </View>

          {/* Linha 5 */}
          <View style={styles.linha}>
            <Botao texto="0" onPress={() => adicionarNumero("0")} grande />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

// 🔥 Botão reutilizável
function Botao({ texto, onPress, operador, grande }) {
  return (
    <TouchableOpacity
      style={[
        styles.botao,
        operador && styles.botaoOperador,
        grande && styles.botaoGrande,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.textoBotao}>{texto}</Text>
    </TouchableOpacity>
  );
}

// 🎨 Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111",
  },

  calculadora: {
    width: "95%",
    padding: 15,
    borderRadius: 20,
    overflow: "hidden",
  },

  visor: {
    width: "100%",
    height: 100,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "flex-end",
    padding: 20,
    borderRadius: 15,
    marginBottom: 10,
  },

  expressao: {
    color: "#aaa",
    fontSize: 18,
  },

  textoVisor: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "bold",
  },

  botoes: {
    width: "100%",
  },

  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  botao: {
    flex: 1,
    margin: 5,
    backgroundColor: "#333",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },

  botaoGrande: {
    flex: 2,
  },

  botaoOperador: {
    backgroundColor: "#ff9500",
  },

  textoBotao: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
});
