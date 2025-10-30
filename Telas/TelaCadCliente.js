import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import api from '../components/Api';

export default function TelaCadCliente() {
  const navigation = useNavigation();
  
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [saldo, setSaldo] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro de Cliente</Text>
      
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
            const resp = await api.post('clientes', {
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
        <Text style={styles.txtBtn}>Salvar Cliente</Text>
        </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A', // preto profundo
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: '5%',
    color: '#FFD700', // dourado
    textTransform: 'uppercase',
    letterSpacing: 1,
    textShadowColor: '#B30000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  bloco: {
    width: '100%',
  },
  input: {
    marginLeft: '5%',
    marginRight: '5%',
    marginBottom: 10,
    marginTop: 10,
    backgroundColor: 'white', // fundo escuro
    borderRadius: 10,
    padding: 10,
    borderWidth: 2,
    borderColor: '#B30000',
    color: '#EAEAEA',
    shadowColor: '#FFD700',
    elevation: 4,
  },
  btn: {
    backgroundColor: '#B30000', // vermelho intenso
    marginLeft: '10%',
    marginRight: '10%',
    marginTop: 20,
    borderRadius: 20,
    width: '80%',
    padding: 12,
    borderWidth: 2,
    borderColor: '#FFD700',
    shadowColor: '#FFD700',
    elevation: 5,
  },
  txtBtn: {
    textAlign: 'center',
    fontSize: 20,
    color: '#EAEAEA', // texto claro
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
