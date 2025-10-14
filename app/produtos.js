import React, { useState } from 'react';
import {
  Alert,
  Button,
  FlatList,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

// Componente separado para cada item da lista
function ProdutoItem({ item, temaEscuro }) {
  const [erroImagem, setErroImagem] = useState(false);

  return (
    <View style={getStyles(temaEscuro).card}>
      {!erroImagem ? (
        <Image
          source={{ uri: item.imagem }}
          style={getStyles(temaEscuro).imagem}
          resizeMode="cover"
          onError={() => setErroImagem(true)}
        />
      ) : (
        <View
          style={[
            getStyles(temaEscuro).imagem,
            { justifyContent: 'center', alignItems: 'center' },
          ]}
        >
          <Text style={{ color: 'red', textAlign: 'center' }}>
            Imagem não carregou
          </Text>
        </View>
      )}
      <Text style={getStyles(temaEscuro).nome}>{item.nome}</Text>
      <Text style={getStyles(temaEscuro).preco}>
        R$ {parseFloat(item.preco).toFixed(2)}
      </Text>
    </View>
  );
}

export default function App() {
  const [temaEscuro, setTemaEscuro] = useState(false);
  const [produtos, setProdutos] = useState([
    {
      id: '1',
      nome: 'Camisa',
      preco: 59.99,
      imagem:
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300', // nova imagem de camisa
    },
    {
      id: '2',
      nome: 'Calça Jeans',
      preco: 89.99,
      imagem:
        'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=300', // Calça jeans atualizada
    },
    {
      id: '3',
      nome: 'Tênis',
      preco: 199.99,
      imagem:
        'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=300', // Tênis atualizado
    },
    {
      id: '4',
      nome: 'Computador',
      preco: 1999.99,
      imagem:
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300',
    },
  ]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [novoNome, setNovoNome] = useState('');
  const [novoPreco, setNovoPreco] = useState('');
  const [imagemUrl, setImagemUrl] = useState('');

  const validarUrl = (url) => {
    return url.startsWith('http://') || url.startsWith('https://');
  };

  const adicionarProduto = () => {
    if (!novoNome.trim() || !novoPreco.trim() || !imagemUrl.trim()) {
      Alert.alert('Erro', 'Preencha o nome, o preço e o link da imagem!');
      return;
    }

    if (isNaN(parseFloat(novoPreco)) || parseFloat(novoPreco) <= 0) {
      Alert.alert('Erro', 'Preço inválido!');
      return;
    }

    if (!validarUrl(imagemUrl.trim())) {
      Alert.alert(
        'Erro',
        'Informe uma URL válida para a imagem (comece com http ou https)'
      );
      return;
    }

    const novoProduto = {
      id: (produtos.length + 1).toString(),
      nome: novoNome.trim(),
      preco: parseFloat(novoPreco),
      imagem: imagemUrl.trim(),
    };

    setProdutos([...produtos, novoProduto]);
    setNovoNome('');
    setNovoPreco('');
    setImagemUrl('');
    setMostrarFormulario(false);
  };

  const styles = getStyles(temaEscuro);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={temaEscuro ? 'light-content' : 'dark-content'} />
      <Text style={styles.totalProdutos}>Total de produtos: {produtos.length}</Text>

      <View style={styles.botoesContainer}>
        <Button
          title={mostrarFormulario ? 'Cancelar' : 'Adicionar Produto'}
          onPress={() => setMostrarFormulario(!mostrarFormulario)}
        />
        <Button
          title={temaEscuro ? 'Modo Claro' : 'Modo Escuro'}
          onPress={() => setTemaEscuro(!temaEscuro)}
          color={temaEscuro ? '#888' : '#333'}
        />
      </View>

      {mostrarFormulario && (
        <View style={styles.formulario}>
          <TextInput
            placeholder="Nome do Produto"
            placeholderTextColor={temaEscuro ? '#aaa' : '#555'}
            style={styles.input}
            value={novoNome}
            onChangeText={setNovoNome}
          />
          <TextInput
            placeholder="Preço"
            placeholderTextColor={temaEscuro ? '#aaa' : '#555'}
            style={styles.input}
            value={novoPreco}
            onChangeText={setNovoPreco}
            keyboardType="numeric"
          />
          <TextInput
            placeholder="URL da Imagem"
            placeholderTextColor={temaEscuro ? '#aaa' : '#555'}
            style={styles.input}
            value={imagemUrl}
            onChangeText={setImagemUrl}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <Button title="Salvar Produto" onPress={adicionarProduto} />
        </View>
      )}

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProdutoItem item={item} temaEscuro={temaEscuro} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.lista}
      />
    </SafeAreaView>
  );
}

const getStyles = (temaEscuro) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: temaEscuro ? '#121212' : '#f0f0f0',
      paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 30,
    },
    lista: {
      paddingHorizontal: 10,
      paddingBottom: 20,
    },
    card: {
      backgroundColor: temaEscuro ? '#1e1e1e' : '#fff',
      borderRadius: 10,
      padding: 15,
      marginBottom: 15,
      alignItems: 'center',
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 5,
        },
        android: {
          elevation: 3,
        },
        web: {
          boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
        },
      }),
    },
    imagem: {
      width: 150,
      height: 150,
      borderRadius: 10,
      marginBottom: 10,
      backgroundColor: '#ddd',
      borderWidth: 2,
      // borderColor: 'red', // para diagnosticar
    },
    nome: {
      fontSize: 16,
      fontWeight: 'bold',
      marginBottom: 5,
      color: temaEscuro ? '#fff' : '#000',
    },
    preco: {
      fontSize: 14,
      color: temaEscuro ? '#ccc' : '#333',
    },
    totalProdutos: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 10,
      textAlign: 'center',
      color: temaEscuro ? '#fff' : '#000',
    },
    botoesContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginBottom: 15,
      paddingHorizontal: 10,
    },
    formulario: {
      paddingHorizontal: 20,
      marginBottom: 20,
    },
    input: {
      backgroundColor: temaEscuro ? '#333' : '#fff',
      color: temaEscuro ? '#fff' : '#000',
      borderColor: '#ccc',
      borderWidth: 1,
      borderRadius: 5,
      padding: 10,
      marginBottom: 10,
    },
  });
