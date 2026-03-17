import React, { useState, useEffect } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  FlatList, 
  ActivityIndicator,  
} from 'react-native';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [produtos, setProdutos] = useState([]);

  // Simulando uma chamada de API (banco de dados da indústria)
  useEffect(() => {
    setTimeout(() => {
      const dadosSimulados = Array.from({ length: 50 }, (_, i) => ({
        id: i.toString(),
        nome: `Peça Automotiva Ref: ${1000 + i}`,
        estoque: Math.floor(Math.random() * 100),
      }));
      setProdutos(dadosSimulados);
      setLoading(false);
    }, 2000); // 2 segundos de delay para mostrar o ActivityIndicator
  }, []);

  // Componente para renderizar cada item da FlatList
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.itemTitle}>{item.nome}</Text>
      <Text>Quantidade em estoque: {item.estoque}</Text>
    </View>
  );

  return (
    <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      {/* 1. ScrollView: Usado para conteúdos menores ou fixos */}
      <ScrollView style={styles.headerArea}>
        <Text style={styles.title}>Painel de Inventário - SENAI</Text>
        <Text style={styles.subtitle}>
          Avisos Importantes: Manutenção programada no Setor B às 14h. 
          Use sempre os EPIs obrigatórios ao manusear as peças.
        </Text>
      </ScrollView>

      {/* 2. ActivityIndicator: Feedback visual de carregamento */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
          <Text>Carregando catálogo...</Text>
        </View>
      ) : (
        /* 3. FlatList: Performance para listas longas */
        <FlatList
          data={produtos}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listPadding}
        />
      )}
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  headerArea: { padding: 20, backgroundColor: '#fff', maxHeight: 150 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#e30613' }, // Vermelho SENAI
  subtitle: { fontSize: 14, color: '#666', marginTop: 5 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    elevation: 3, // Sombra para Android
  },
  itemTitle: { fontSize: 16, fontWeight: 'bold' },
  listPadding: { paddingBottom: 20 }
});