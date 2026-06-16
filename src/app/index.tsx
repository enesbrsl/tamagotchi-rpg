import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// TypeScript Arayüz Tanımı
interface EvcilHayvanProps {
  isim: string;
  tur: string;
}

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>🎮 Tamagotchi RPG v1.0</Text>
      <DijitalEvcilHayvan isim="Pati" tur="Kedi" />
    </View>
  );
}

const DijitalEvcilHayvan = ({ isim, tur }: EvcilHayvanProps) => {
  // --- OYUN STATELERİ ---
  const [aclik, setAclik] = useState<number>(50);
  const [mutluluk, setMutluluk] = useState<number>(50);
  const [xp, setXp] = useState<number>(0);
  const [seviye, setSeviye] = useState<number>(1);
  const [altin, setAltin] = useState<number>(30);
  const [logMesaji, setLogMesaji] = useState<string>(
    "Macera başladı! Pati seni bekliyor.",
  );

  // --- OYUN FONKSİYONLARI ---

  // XP Ekleme ve Seviye Atlama Algoritması
  const xpEkle = (gelenXp: number, mevcutXp: number, mevcutSeviye: number) => {
    let yeniXp = mevcutXp + gelenXp;
    if (yeniXp >= 100) {
      setSeviye(mevcutSeviye + 1);
      setXp(yeniXp - 100);
      setLogMesaji(`🎉 TEBRİKLER! ${isim} Seviye ${mevcutSeviye + 1} oldu!`);
    } else {
      setXp(yeniXp);
    }
  };

  // Besle Butonu (Yemek satın alır)
  const besle = () => {
    if (altin < 15) {
      setLogMesaji("❌ Yetersiz Altın! Yemek almak için önce oyun oyna.");
      return;
    }
    setAltin((prev) => prev - 15);
    setAclik((prev) => Math.max(0, prev - 25));
    setLogMesaji(`🍛 ${isim}'ye Sporcu Pilavı yedirdin! (-15 Altın, +20 XP)`);
    xpEkle(20, xp, seviye);
  };

  // Oyna Butonu (Enerji harcar, altın kazandırır)
  const oyna = () => {
    setMutluluk((prev) => Math.min(100, prev + 20));
    setAclik((prev) => Math.min(100, prev + 15));
    setAltin((prev) => prev + 12);
    setLogMesaji(
      `🕹️ ${isim} ile oyun oynadın! (+12 Altın, Acıkma +15, +15 XP)`,
    );
    xpEkle(15, xp, seviye);
  };

  // Dinamik Durum Hesaplamaları
  const hayvanModu =
    mutluluk > 70 && aclik < 30 ? "😻" : aclik > 70 ? "😿" : "😺";

  // DİNAMİK GÖREV KONTROLLERİ (Boşluklar kaldırıldı ve camelCase yapıldı)
  const gorev1TamamMi = altin >= 50;
  const gorev2TamamMi = seviye >= 3;

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        {/* Karakter Bölümü */}
        <Text style={styles.petEmoji}>{hayvanModu}</Text>
        <Text style={styles.header}>
          {isim} ({tur})
        </Text>
        <Text style={styles.levelBadge}>Lv. {seviye}</Text>

        {/* XP Progress Bar */}
        <View style={styles.xpBarContainer}>
          <View style={[styles.xpBarProgress, { width: `${xp}%` }]} />
          <Text style={styles.xpText}>XP: %{xp} / 100</Text>
        </View>

        {/* Cüzdan / Ekonomi */}
        <View style={styles.coinContainer}>
          <Text style={styles.coinText}>
            💰 Cüzdan: <Text style={styles.boldText}>{altin} Altın</Text>
          </Text>
        </View>

        {/* Temel İstatistikler */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>🍕 Açlık</Text>
            <Text
              style={[
                styles.statValue,
                { color: aclik > 70 ? "#e74c3c" : "#2ecc71" },
              ]}
            >
              {aclik}/100
            </Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statLabel}>🧠 Mutluluk</Text>
            <Text
              style={[
                styles.statValue,
                { color: mutluluk < 30 ? "#e74c3c" : "#2ecc71" },
              ]}
            >
              {mutluluk}/100
            </Text>
          </View>
        </View>

        {/* Canlı Oyun Günlüğü */}
        <View style={styles.logContainer}>
          <Text style={styles.logText}>{logMesaji}</Text>
        </View>

        {/* Eylem Butonları */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[
              styles.button,
              styles.feedButton,
              altin < 15 && styles.disabledButton,
            ]}
            onPress={besle}
          >
            <Text style={styles.buttonText}>🍛 Pilav Satın Al (-15 Gold)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.playButton]}
            onPress={oyna}
          >
            <Text style={styles.buttonText}>🎾 Oyun Oyna (+12 Gold)</Text>
          </TouchableOpacity>
        </View>

        {/* GÖREVLER SİSTEMİ */}
        <View style={styles.missionContainer}>
          <Text style={styles.missionTitle}>🎯 Aktif Görevler</Text>

          <View style={styles.missionRow}>
            <Text style={styles.missionText}>
              • Milyoner: 50 Altın biriktir
            </Text>
            <Text style={styles.missionStatus}>
              {gorev1TamamMi ? "✅" : "⏳"}
            </Text>
          </View>

          <View style={styles.missionRow}>
            <Text style={styles.missionText}>
              • Profesyonel: Seviye 3'e ulaş
            </Text>
            <Text style={styles.missionStatus}>
              {gorev2TamamMi ? "✅" : "⏳"}
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

// --- STİLLER (UI DESIGN) ---
const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
    backgroundColor: "#f1f5f9",
  },
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },
  mainTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1e293b",
    textAlign: "center",
    marginTop: 20,
    letterSpacing: 1,
  },
  card: {
    width: "92%",
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  petEmoji: {
    fontSize: 74,
  },
  header: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0f172a",
  },
  levelBadge: {
    backgroundColor: "#6366f1",
    color: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    fontSize: 14,
    fontWeight: "bold",
    marginTop: 6,
  },
  xpBarContainer: {
    width: "100%",
    height: 20,
    backgroundColor: "#e2e8f0",
    borderRadius: 10,
    marginTop: 15,
    overflow: "hidden",
    justifyContent: "center",
  },
  xpBarProgress: {
    height: "100%",
    backgroundColor: "#10b981",
    position: "absolute",
    left: 0,
  },
  xpText: {
    textAlign: "center",
    fontSize: 11,
    fontWeight: "bold",
    color: "#1e293b",
    zIndex: 1,
  },
  coinContainer: {
    backgroundColor: "#fef3c7",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    marginTop: 12,
    width: "100%",
    alignItems: "center",
  },
  coinText: {
    color: "#b45309",
    fontSize: 15,
  },
  boldText: {
    fontWeight: "bold",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 15,
  },
  statBox: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#f8fafc",
    padding: 12,
    borderRadius: 16,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  statLabel: {
    fontSize: 14,
    color: "#64748b",
    fontWeight: "600",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 2,
  },
  logContainer: {
    backgroundColor: "#f1f5f9",
    padding: 12,
    borderRadius: 12,
    width: "100%",
    marginTop: 15,
    borderLeftWidth: 4,
    borderLeftColor: "#6366f1",
  },
  logText: {
    fontSize: 13,
    color: "#334155",
    fontStyle: "italic",
  },
  buttonContainer: {
    width: "100%",
    marginTop: 15,
    gap: 8,
  },
  button: {
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  feedButton: {
    backgroundColor: "#d97706",
  },
  playButton: {
    backgroundColor: "#2563eb",
  },
  disabledButton: {
    backgroundColor: "#cbd5e1",
  },
  buttonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "bold",
  },
  missionContainer: {
    width: "100%",
    backgroundColor: "#f8fafc",
    borderRadius: 16,
    padding: 15,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  missionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 8,
  },
  missionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    
    paddingVertical: 4,
  },
  missionText: {
    fontSize: 13,
    color: "#475569",
  },
  missionStatus: {
    fontSize: 14,
  },
});
