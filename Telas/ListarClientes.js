import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, FlatList, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import api from '../components/Api';

export default function ListarClientes() {
  const navigation = useNavigation();
  const [clientes, setClientes] = useState([]);

  async function buscaClientes() {
    try {
      const response = await api.get('/clientes');
      setClientes(response.data);
    } catch (error) {
      Alert.alert('Erro ao buscar clientes', error.message || 'Erro desconhecido');
    }
  }

  async function excluir(id) {
    try {
      await api.delete(`/clientes/${id}`);
      buscaClientes();
    } catch (error) {
      Alert.alert('Erro ao excluir cliente', error.message || 'Erro desconhecido');
    }
  }

  useEffect(() => {
    buscaClientes();
  }, []);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('TelaCadCliente')}>
        <Text style={styles.txtBtn}>Cadastrar Novo Cliente</Text>
      </TouchableOpacity>
      <FlatList
        data={clientes}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.lista}>
            <Text>Nome: {item.nome}</Text>
            <Text>CPF: {item.cpf}</Text>
            <Text>Saldo: {item.saldo}</Text>
            <TouchableOpacity onPress={() => navigation.navigate('TelaEditCliente', { cliente: item })}>
              <Text style={styles.editar}>Editar</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => excluir(item.id)}>
              <Text style={styles.excluir}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A', // fundo preto
    alignItems: 'center',
    padding: 10,
  },
  btn: {
    backgroundColor: '#B30000', // vermelho intenso
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#FFD700', // borda dourada
    shadowColor: '#FFD700',
    elevation: 5,
  },
  txtBtn: {
    color: '#EAEAEA', // texto claro
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  lista: {
    backgroundColor: 'white', // bloco escuro metálico
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    width: '100%',
    borderWidth: 2,
    borderColor: '#B30000',
    shadowColor: '#FFD700',
    elevation: 4,
  },
  editar: {
    color: '#FFD700', // dourado
    marginTop: 5,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  excluir: {
    color: '#B30000', // vermelho sangue
    marginTop: 5,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});
