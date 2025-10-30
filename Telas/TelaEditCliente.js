import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import api from '../components/Api';

export default function TelaEditCliente() {
  const navigation = useNavigation();
  const route = useRoute();

  const { cliente } = route.params || {};

  const [id, setId] = useState(String(cliente?.id ?? ''));
  const [nome, setNome] = useState(String(cliente?.nome ?? ''));
  const [cpf, setCpf] = useState(String(cliente?.cpf ?? ''))
  const [saldo, setSaldo] = useState(String(cliente?.saldo ?? ''))

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Editar Cliente</Text>
      
      <View style={styles.bloco}>
        <TextInput
          placeholder="Digite o nome do cliente..."
          value={nome}
          onChangeText={(value) => setNome(value)}
          style={styles.input}
        />
        <TextInput
          placeholder="Digite o CPF do cliente..."
          value={cpf}
          onChangeText={(value) => setCpf(value)}
          style={styles.input}
          keyboardType="numeric"
        />
        <TextInput
          placeholder="Digite o valor de saldo para cliente..."
          value={saldo}
          onChangeText={(value) => setSaldo(value)}
          style={styles.input}
          keyboardType="numeric"
        />
      </View>

      <TouchableOpacity
        style={styles.btn}
        onPress={async () => {
          try {
            const resp = await api.put('clientes', {
              id: id,
              nome: nome,
              cpf: cpf,
              saldo: saldo,
            });
            Alert.alert(JSON.stringify(resp.data.message));
            navigation.navigate('ListarClientes');
            } catch {
              Alert.alert('Deu Erro!');
            }
        }}
      >
        <Text style={styles.txtBtn}>Salvar Alterações</Text>
        </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A', // fundo preto
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#FFD700', // dourado
    textTransform: 'uppercase',
    letterSpacing: 1,
    textShadowColor: '#B30000', // brilho vermelho
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  bloco: {
    width: '100%',
  },
  input: {
    borderWidth: 2,
    borderColor: '#B30000', // vermelho sangue
    backgroundColor: '#1A1A1A', // cinza metálico escuro
    color: '#EAEAEA',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#FFD700',
    elevation: 4,
  },
  btn: {
    backgroundColor: '#B30000', // vermelho intenso
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
    borderWidth: 2,
    borderColor: '#FFD700', // dourado metálico
    shadowColor: '#FFD700',
    elevation: 5,
  },
  txtBtn: {
    color: '#EAEAEA', // texto claro
    textAlign: 'center',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});