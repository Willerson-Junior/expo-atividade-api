import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.titulo}>
        <Text style={styles.txtTitulo}>Gerenciador de Festas</Text>
      </View>
      <View style={styles.bloco}>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate ('ListarClientes')}>
          <Text style={styles.txtBtn}>Clientes</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate ('TelaCadCliente')}>
          <Text style={styles.txtBtn}>Cadastrar Cliente</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 35,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#FFD700',
    textTransform: 'uppercase',
    letterSpacing: 2,
    textShadowColor: '#B30000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  txtTitulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#EAEAEA',
    textTransform: 'uppercase',
    letterSpacing: 1,
    textShadowColor: '#B30000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
  },
  bloco: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderRadius: 10,
    paddingVertical: 20,
    borderWidth: 2,
    borderColor: '#B30000',
    shadowColor: '#FFD700',
    elevation: 6,
  },
  btn: {
    backgroundColor: '#B30000',
    padding: 15,
    borderRadius: 12,
    marginVertical: 10,
    width: '80%',
    borderWidth: 2,
    borderColor: '#FFD700',
    shadowColor: '#FFD700',
    elevation: 5,
  },
  txtBtn: {
    color: '#EAEAEA',
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
