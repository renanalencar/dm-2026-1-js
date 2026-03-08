import {
  View,
  Switch,
  ScrollView,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Updates from "expo-updates";

const MOCK_NEWS = [
  {
    id: "1",
    category: "Tecnologia",
    title: "React Native 0.83 traz melhorias significativas de performance",
    summary:
      "A nova versão do React Native introduz o novo sistema de renderização Fabric por padrão, reduzindo o tempo de inicialização em até 30%.",
    author: "Equipe React Native",
    date: "08 Mar 2026",
  },
  {
    id: "2",
    category: "Expo",
    title: "Expo SDK 55 disponível com suporte ao React 19",
    summary:
      "O Expo SDK 55 chega com suporte completo ao React 19, novas APIs de câmera e melhorias no fluxo de build com EAS.",
    author: "Equipe Expo",
    date: "05 Mar 2026",
  },
  {
    id: "3",
    category: "Mobile",
    title: "Atualizações OTA: como entregar fixes sem passar pela loja",
    summary:
      "Com o expo-updates e o EAS Update, é possível publicar correções de JavaScript diretamente para os usuários em segundos, sem nova submissão.",
    author: "Renan Alencar",
    date: "01 Mar 2026",
  },
  {
    id: "4",
    category: "JavaScript",
    title: "Novidades do ECMAScript 2025 que você precisa conhecer",
    summary:
      "Decorators estáveis, pattern matching e melhorias em iteradores são alguns dos destaques da especificação ECMAScript 2025.",
    author: "TC39",
    date: "25 Fev 2026",
  },
  {
    id: "5",
    category: "Disciplina",
    title: "Desenvolvimento Mobile 2026/1 — Cronograma e projetos",
    summary:
      "Confira o cronograma atualizado da disciplina, os critérios de avaliação e os temas disponíveis para o projeto final do semestre.",
    author: "Prof. Coordenação",
    date: "20 Fev 2026",
  },
];

const ArticleCard = ({ article, theme }) => {
  return (
    <View style={[styles.card, theme.card]}>
      <Text style={[styles.cardCategory, { color: theme.accent }]}>
        {article.category.toUpperCase()}
      </Text>
      <Text style={[styles.cardTitle, theme.text]}>{article.title}</Text>
      <Text style={[styles.cardSummary, theme.subtext]}>{article.summary}</Text>
      <View style={styles.cardFooter}>
        <Text style={[styles.cardMeta, theme.subtext]}>{article.author}</Text>
        <Text style={[styles.cardMeta, theme.subtext]}>{article.date}</Text>
      </View>
    </View>
  );
};

const OtaBanner = ({ onUpdate, onDismiss, theme }) => {
  return (
    <View style={[styles.otaBanner, theme.otaBanner]}>
      <View style={styles.otaBannerContent}>
        <Text style={[styles.otaBannerTitle, theme.otaBannerText]}>
          Atualização disponível
        </Text>
        <Text style={[styles.otaBannerSub, theme.otaBannerText]}>
          Uma nova versão do app está pronta para ser aplicada.
        </Text>
      </View>
      <View style={styles.otaBannerActions}>
        <TouchableOpacity style={styles.otaButtonUpdate} onPress={onUpdate}>
          <Text style={styles.otaButtonUpdateText}>Atualizar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.otaButtonDismiss} onPress={onDismiss}>
          <Text style={[styles.otaButtonDismissText, theme.otaBannerText]}>
            Agora não
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const News = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [otaAvailable, setOtaAvailable] = useState(false);
  const [otaDismissed, setOtaDismissed] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const theme = darkMode ? darkTheme : lightTheme;

  useEffect(() => {
    // Verifica atualizações OTA ao montar o componente
    const checkForUpdates = async () => {
      try {
        // Em desenvolvimento (Expo Go), Updates.checkForUpdateAsync() lança erro;
        // ignoramos silenciosamente e não exibimos o banner.
        const update = await Updates.checkForUpdateAsync();
        if (update.isAvailable) {
          setOtaAvailable(true);
        }
      } catch {
        // Ambiente de desenvolvimento ou sem conectividade — sem ação necessária
      }
    };

    checkForUpdates();
  }, []);

  const handleOtaUpdate = async () => {
    try {
      setIsUpdating(true);
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    } catch (error) {
      console.error("Falha ao aplicar atualização OTA:", error);
      setIsUpdating(false);
      setOtaDismissed(true);
    }
  };

  const handleOtaDismiss = () => {
    setOtaDismissed(true);
  };

  const showOtaBanner = otaAvailable && !otaDismissed;

  return (
    <SafeAreaView style={[styles.safeArea, theme.background]}>
      <StatusBar
        barStyle={darkMode ? "light-content" : "dark-content"}
        backgroundColor={darkMode ? "#121212" : "#ffffff"}
      />

      {/* Cabeçalho */}
      <View style={[styles.header, theme.header]}>
        <Text style={[styles.headerTitle, theme.text]}>Notícias</Text>
        <View style={styles.headerRight}>
          <Text style={[styles.headerThemeLabel, theme.subtext]}>
            {darkMode ? "Escuro" : "Claro"}
          </Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: "#ccc", true: "#4a9eff" }}
            thumbColor={darkMode ? "#ffffff" : "#ffffff"}
          />
        </View>
      </View>

      {/* Banner OTA */}
      {showOtaBanner && !isUpdating && (
        <OtaBanner
          onUpdate={handleOtaUpdate}
          onDismiss={handleOtaDismiss}
          theme={theme}
        />
      )}

      {/* Indicador de atualização em andamento */}
      {isUpdating && (
        <View style={[styles.updatingBanner, theme.otaBanner]}>
          <ActivityIndicator color={theme.accent} size="small" />
          <Text style={[styles.updatingText, theme.otaBannerText]}>
            Aplicando atualização...
          </Text>
        </View>
      )}

      {/* Lista de notícias */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.sectionLabel, theme.subtext]}>
          ÚLTIMAS NOTÍCIAS
        </Text>

        {MOCK_NEWS.map((article) => (
          <ArticleCard key={article.id} article={article} theme={theme} />
        ))}

        <Text style={[styles.footer, theme.subtext]}>
          Desenvolvimento Mobile 2026/1 · Expo SDK 55
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

// Temas

const lightTheme = {
  accent: "#1a73e8",
  background: { backgroundColor: "#f5f5f5" },
  header: { backgroundColor: "#ffffff", borderBottomColor: "#e0e0e0" },
  card: { backgroundColor: "#ffffff" },
  text: { color: "#111111" },
  subtext: { color: "#666666" },
  otaBanner: { backgroundColor: "#e8f0fe" },
  otaBannerText: { color: "#1a3c6e" },
};

const darkTheme = {
  accent: "#4a9eff",
  background: { backgroundColor: "#121212" },
  header: { backgroundColor: "#1e1e1e", borderBottomColor: "#333333" },
  card: { backgroundColor: "#1e1e1e" },
  text: { color: "#f1f1f1" },
  subtext: { color: "#999999" },
  otaBanner: { backgroundColor: "#1a2c4e" },
  otaBannerText: { color: "#a8c8ff" },
};

// Estilos

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerThemeLabel: {
    fontSize: 13,
  },
  otaBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  otaBannerContent: {
    flex: 1,
    marginRight: 12,
  },
  otaBannerTitle: {
    fontSize: 13,
    fontWeight: "700",
  },
  otaBannerSub: {
    fontSize: 12,
    marginTop: 2,
  },
  otaBannerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  otaButtonUpdate: {
    backgroundColor: "#1a73e8",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  otaButtonUpdateText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "700",
  },
  otaButtonDismiss: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  otaButtonDismissText: {
    fontSize: 12,
  },
  updatingBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 10,
  },
  updatingText: {
    fontSize: 13,
    fontWeight: "600",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 12,
  },
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardCategory: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 22,
    marginBottom: 8,
  },
  cardSummary: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardMeta: {
    fontSize: 12,
  },
  footer: {
    textAlign: "center",
    fontSize: 12,
    marginTop: 8,
  },
});

export default News;
