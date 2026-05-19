import React from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

const comentarios = [
  { id: '1', usuario: 'Ana', texto: 'Essa prova salvou, valeu!' },
  { id: '2', usuario: 'Lucas', texto: 'Essa prova é do Diego?' },
  { id: '3', usuario: 'Ana', texto: 'Essa prova salvou, valeu!' },
  { id: '4', usuario: 'Lucas', texto: 'Essa prova é do Diego?' },
  { id: '5', usuario: 'Ana', texto: 'Essa prova salvou, valeu!' },
  { id: '6', usuario: 'Lucas', texto: 'Essa prova é do Diego?' },
];

export default function Comentario() {
  return (
    <View style={styles.container}>

      <FlatList
        data={comentarios}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.balaoComentario}>
            <Text style={styles.nome}>{item.usuario}</Text>
            <Text>{item.texto}</Text>
          </View>
        )}
      />

      <View style={styles.rodape}>
        <TextInput 
          style={styles.input} 
          placeholder="Comente..." 
        />
        <TouchableOpacity style={styles.botao}>
          <Text style={styles.textoBotao}>Enviar</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

// Estilos resumidos
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff',
  },
  balaoComentario: { 
    backgroundColor: '#F3F4F6', 
    padding: 15, 
    marginHorizontal: 15, 
    marginBottom: 10, 
    borderRadius: 8 
  },
  nome: { 
    fontWeight: 'bold', 
    marginBottom: 5 
  },
  rodape: { 
    flexDirection: 'row', 
    padding: 15, 
    borderTopWidth: 1, 
    borderColor: '#E5E7EB' 
  },
  input: { 
    flex: 1, 
    backgroundColor: '#eee', 
    borderRadius: 20, 
    paddingHorizontal: 15,
    height: 40
  },
  botao: { 
    justifyContent: 'center', 
    marginLeft: 10, 
    backgroundColor: '#3d4d6d', 
    paddingHorizontal: 15, 
    borderRadius: 20 
  },
  textoBotao: { 
    color: '#fff', 
    fontWeight: 'bold' 
  }
});