import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  Image,
  ScrollView,
} from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('login');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  const products = [
    {
      id: '1',
      name: 'Notebook Gamer',
      price: 4500,
      image: 'https://picsum.photos/300/200?1',
      description: 'Notebook ideal para jogos e programação.',
    },
    {
      id: '2',
      name: 'Mouse Gamer',
      price: 180,
      image: 'https://picsum.photos/300/200?2',
      description: 'Mouse RGB de alta precisão.',
    },
    {
      id: '3',
      name: 'Teclado Mecânico',
      price: 350,
      image: 'https://picsum.photos/300/200?3',
      description: 'Teclado mecânico com iluminação RGB.',
    },
    {
      id: '4',
      name: 'Monitor 24"',
      price: 900,
      image: 'https://picsum.photos/300/200?4',
      description: 'Monitor Full HD para produtividade.',
    },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
    Alert.alert('Sucesso', 'Produto adicionado ao carrinho!');
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // LOGIN
  if (screen === 'login') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Loja Virtual</Text>

        <TextInput
          placeholder="E-mail"
          style={styles.input}
        />

        <TextInput
          placeholder="Senha"
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={() => setScreen('home')}
        >
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setScreen('cadastro')}>
          <Text style={styles.link}>
            Criar uma conta
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // CADASTRO
  if (screen === 'cadastro') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Cadastro</Text>

        <TextInput
          placeholder="Nome"
          style={styles.input}
        />

        <TextInput
          placeholder="E-mail"
          style={styles.input}
        />

        <TextInput
          placeholder="Senha"
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            Alert.alert('Sucesso', 'Cadastro realizado!');
            setScreen('login');
          }}
        >
          <Text style={styles.buttonText}>Cadastrar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // HOME
  if (screen === 'home') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Produtos</Text>

        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => {
                setSelectedProduct(item);
                setScreen('detalhes');
              }}
            >
              <Image
                source={{ uri: item.image }}
                style={styles.productImage}
              />

              <Text style={styles.productName}>
                {item.name}
              </Text>

              <Text style={styles.price}>
                R$ {item.price}
              </Text>
            </TouchableOpacity>
          )}
        />

        <View style={styles.menu}>
          <TouchableOpacity onPress={() => setScreen('carrinho')}>
            <Text style={styles.menuText}>
              Carrinho ({cart.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setScreen('perfil')}>
            <Text style={styles.menuText}>Perfil</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // DETALHES
  if (screen === 'detalhes') {
    return (
      <ScrollView style={styles.container}>
        <Image
          source={{ uri: selectedProduct.image }}
          style={styles.detailImage}
        />

        <Text style={styles.title}>
          {selectedProduct.name}
        </Text>

        <Text style={styles.price}>
          R$ {selectedProduct.price}
        </Text>

        <Text style={styles.description}>
          {selectedProduct.description}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => addToCart(selectedProduct)}
        >
          <Text style={styles.buttonText}>
            Adicionar ao Carrinho
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setScreen('home')}
        >
          <Text>Voltar</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  // CARRINHO
  if (screen === 'carrinho') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Carrinho</Text>

        <FlatList
          data={cart}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text>{item.name}</Text>
              <Text>R$ {item.price}</Text>
            </View>
          )}
        />

        <Text style={styles.total}>
          Total: R$ {total}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            Alert.alert(
              'Compra Finalizada',
              'Pedido realizado com sucesso!'
            )
          }
        >
          <Text style={styles.buttonText}>
            Finalizar Compra
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setScreen('home')}
        >
          <Text>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // PERFIL
  if (screen === 'perfil') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Perfil do Usuário</Text>

        <Text style={styles.profileText}>
          Nome: João da Silva
        </Text>

        <Text style={styles.profileText}>
          E-mail: joao@email.com
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => setScreen('home')}
        >
          <Text style={styles.buttonText}>
            Voltar para Loja
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => setScreen('login')}
        >
          <Text>Sair</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },

  button: {
    backgroundColor: '#1E88E5',
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  secondaryButton: {
    marginTop: 10,
    padding: 12,
    alignItems: 'center',
  },

  link: {
    textAlign: 'center',
    color: 'blue',
    marginTop: 15,
  },

  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
  },

  productImage: {
    width: '100%',
    height: 150,
    borderRadius: 8,
  },

  detailImage: {
    width: '100%',
    height: 250,
    borderRadius: 10,
    marginBottom: 20,
  },

  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },

  price: {
    fontSize: 18,
    color: 'green',
    marginTop: 5,
  },

  description: {
    fontSize: 16,
    marginVertical: 15,
  },

  total: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
  },

  profileText: {
    fontSize: 18,
    marginBottom: 10,
  },

  menu: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
  },

  menuText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E88E5',
  },
});
