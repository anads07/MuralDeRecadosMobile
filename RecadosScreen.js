// RecadosScreen.js
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Modal,
  SafeAreaView,
  ScrollView, // Importado ScrollView
} from 'react-native';
import AdicionarRecadoModal from './AdicionarRecadoModal';

const postItImages = {
  roxo: require('./assets/recadoroxo.png'),
  azul: require('./assets/recadoazul.png'),
  verde: require('./assets/recadoverde.png'),
  rosa: require('./assets/recadorosa.png'),
};

const getCorAleatoria = () => {
  const cores = Object.keys(postItImages);
  const index = Math.floor(Math.random() * cores.length);
  return postItImages[cores[index]];
};

const getRotacaoAleatoria = () => {
  const angulo = Math.floor(Math.random() * 10) - 5;
  return { transform: [{ rotate: `${angulo}deg` }] };
};

const formatarData = (dataString) => {
  const data = new Date(dataString);
  const dia = data.getDate().toString().padStart(2, '0');
  const mes = (data.getMonth() + 1).toString().padStart(2, '0');
  const ano = data.getFullYear();
  return `${dia}/${mes}/${ano}`;
};

export default function RecadosScreen({ apiUrl }) {
  const [recados, setRecados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSorted, setIsSorted] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const fetchRecados = async () => {
    try {
      setLoading(true);
      const response = await fetch(apiUrl);
      const data = await response.json();
      const recadosComEstilo = data.map(recado => ({
        ...recado,
        imagem: getCorAleatoria(),
        rotacao: getRotacaoAleatoria(),
      }));
      setRecados(recadosComEstilo);
    } catch (error) {
      console.error('Erro ao buscar recados:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecados();
  }, []);

  const handleSort = () => {
    setIsSorted(!isSorted);
  };

  const renderPostIt = ({ item }) => {
    const dataFormatada = formatarData(item.data_criacao);

    return (
      <ImageBackground
        source={item.imagem}
        style={[styles.postItCard, item.rotacao]}
        resizeMode="stretch"
      >
        <View style={styles.postItContent}>
          <Text style={styles.postItAutor}>{item.autor}</Text>
          <ScrollView contentContainerStyle={styles.postItMensagemScroll}>
            <Text style={styles.postItMensagem}>{item.mensagem}</Text>
          </ScrollView>
          <Text style={styles.postItData}>{dataFormatada}</Text>
        </View>
      </ImageBackground>
    );
  };

  const recadosOrdenados = [...recados].sort((a, b) => {
    if (isSorted) {
      return a.autor.localeCompare(b.autor);
    }
    return recados.indexOf(a) - recados.indexOf(b);
  });

  return (
    <ImageBackground
      source={require('./assets/quadro.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Image source={require('./assets/alfinete.png')} style={[styles.alfinete, styles.alfineteEsquerda]} />
          <Text style={styles.title}>MURAL DE RECADOS</Text>
          <Image source={require('./assets/alfinete.png')} style={styles.alfinete} />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity onPress={handleSort} style={styles.button}>
            <Text style={styles.buttonText}>
              {isSorted ? 'Desordenar' : 'Ordenar Autores'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setIsModalVisible(true)} style={styles.button}>
            <Text style={styles.buttonText}>Adicionar Recado</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#fff" style={styles.loader} />
        ) : (
          <FlatList
            data={recadosOrdenados}
            renderItem={renderPostIt}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            contentContainerStyle={styles.postItList}
          />
        )}

        <AdicionarRecadoModal
          isVisible={isModalVisible}
          onClose={() => setIsModalVisible(false)}
          onAddSuccess={fetchRecados}
          apiUrl={apiUrl}
        />
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  title: {
    fontFamily: 'TANHEADLINE',
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 10,
    marginHorizontal: 2,
    textAlign: 'center'
  },
  alfinete: {
    width: 35,
    height: 35,
    tintColor: '#fff',
    resizeMode: 'contain',
    filter: "drop-shadow(4px 4px 6px rgba(0,0,0,0.4))"
  },
  alfineteEsquerda: {
    transform: [{ scaleX: -1 }], 
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginVertical: 12,
    paddingHorizontal: 10,
  },
  button: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: '#fff',
    borderRadius: 8,
    marginBottom: -20,
    marginTop: -15,
    paddingVertical: 10,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontFamily: 'TANHEADLINE',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 10,
  },
  loader: {
    flex: 1,
  },
  postItList: {
    paddingTop: 10,
    alignItems: 'center',
    margin: 20
  },
  postItCard: {
    width: 180,
    height: 200, 
    margin: 8,
    position: 'relative',
    filter: "drop-shadow(4px 4px 6px rgba(0,0,0,0.4))"
  },
  postItContent: {
    flex: 1,
    padding: 15,
    justifyContent: 'space-between',
  },
  postItAutor: {
    fontFamily: 'TANHEADLINE',
    fontSize: 15,
    marginTop: 15,
    marginBottom: 5,
    color: '#333',
    textAlign: 'center'
  },
  postItMensagemScroll: {
    flexGrow: 1,
    justifyContent: 'center', 
  },
  postItMensagem: {
    fontFamily: 'IndieFlower',
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#202020',
  },
  postItData: {
    fontFamily: 'IndieFlower',
    fontWeight: 'bold',
    fontSize: 12,
    textAlign: 'right',
    marginTop: 5,
    color: '#5e5e5e',
  },
});
