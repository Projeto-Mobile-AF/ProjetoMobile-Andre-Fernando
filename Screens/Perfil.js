import { View, Switch, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import React, { useState } from 'react';
import { Grid3x3, User } from 'lucide-react-native'
import { useNavigation } from '@react-navigation/native';

import NavBar from '../Components/NavBar';
import CardGroupPerfil from '../Components/CardGrupoPerfil';
import CardRepoPerfil from '../Components/CardRepoPerfil';
const meusGrupos = [
  {
    id: 1,
    groupName: "Cálculo II - 2024.1",
    members: 45,
    isPrivate: true,
    iconColor: "#4A90E2",
    iconBg: "#EAEFF5"
  },
  {
    id: 2,
    groupName: "Estruturas de Dados",
    members: 32,
    isPrivate: false,
    iconColor: "#10B981",
    iconBg: "#D1FAE5"
  },
  {
    id: 3,
    groupName: "Eng. Software - 5º Período",
    members: 28,
    isPrivate: true,
    iconColor: "#9B51E0",
    iconBg: "#F3E8FF"
  }
];
const meusRepositorios = [
  {
    id: 1,
    title: "Prova de Cálculo II",
    subject: "Cálculo II",
    type: "Prova",
    downloads: 156,
    isPrivate: false
  },
  {
    id: 2,
    title: "Projeto Final - Web",
    subject: "Desenvolvimento Web",
    type: "Projeto",
    downloads: 89,
    isPrivate: false
  },
  {
    id: 3,
    title: "Lista de Algoritmos",
    subject: "Algoritmos",
    type: "Atividade",
    downloads: 45,
    isPrivate: true
  }
];

export default function Perfil() {
  const navigation = useNavigation();
  const [isHab, setIsHab] = useState(false);
  

  return (
    <View style={styles.container}>

      <View style={styles.topo}>
        <View style={styles.perfil}>

          {/* Bolinha da Foto */}
          <View style={styles.foto}>
            <Text style={styles.textoFoto}>MS</Text>
          </View>

          {/* Textos ao lado da foto */}
          <View>
            <Text style={styles.nome}>Maria Santos</Text>
            <Text style={styles.textoCinza}>Engenharia de Software</Text>
            <Text style={styles.textoCinza}>5º Período</Text>
          </View>

        </View>

        {/* Área dos Números */}
        <View style={styles.estatisticas}>

          <View style={styles.itemEst}>
            <Text style={styles.numero}>3</Text>
            <Text style={styles.textoCinza}>Postagens</Text>
          </View>

          <View style={styles.itemEst}>
            <Text style={styles.numero}>12</Text>
            <Text style={styles.textoCinza}>Grupos</Text>
          </View>

          <View style={styles.itemEst}>
            <Text style={styles.numero}>290</Text>
            <Text style={styles.textoCinza}>Downloads</Text>
          </View>
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.button, isHab && styles.activeButton]} onPress={() => setIsHab(true)}>
          <Grid3x3 size={18} />
          <Text style={styles.buttonText}>Repositorio</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, !isHab && styles.activeButton]} onPress={() => setIsHab(false)}>
          <User />
          <Text style={styles.buttonText}>Grupos</Text>
        </TouchableOpacity>
      </View>
      <View style={{flex: 1}}>
        {isHab ? (
          <FlatList
          style={{ flex: 1 }}
          data={meusRepositorios}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <CardRepoPerfil 
              post={item}
              onPress={() => console.log("Clicou no repositório: " + item.title)} 
            />
          )}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        />

        ) : (
          <FlatList
            style={{ flex: 1 }}
            data={meusGrupos}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <CardGroupPerfil
                post={item}
                onPress={() => {navigation.navigate('Grupo', { idDoGrupo: 7 });}}
              />
            )}
            contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10 }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
      <View style={styles.navBarFixa}>
        <NavBar />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  buttonContainer: {
    flexDirection: 'row',
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
    padding: 5,
    marginHorizontal: 20,
    marginTop: 20,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 15
  },
  activeButton: {
    backgroundColor: '#4A90E2',
  },
  buttonText: {
    fontWeight: '600',
    marginLeft: 5,
    color: '#333',
  },

  topo: {

    backgroundColor: '#3b4d6b',
    padding: 20,
    paddingTop: 40
  },

  // Título "Perfil"
  titulo: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 25
  },

  perfil: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30
  },

  foto: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15
  },
  textoFoto: {
    color: '#3b4d6b',
    fontSize: 24,
    fontWeight: 'bold'
  },


  nome: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5
  },
  textoCinza: {
    color: '#A0B0C0',
    fontSize: 14
  },


  estatisticas: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#506080',
    paddingTop: 15
  },
  itemEst: {
    alignItems: 'center'
  },
  numero: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold'
  },
  navBarFixa: {
    position: 'absolute', // Faz ela ignorar os outros elementos da tela
    bottom: 0,            // Cola ela exatamente no limite de baixo (chão)
    left: 0,              // Estica até o canto esquerdo
    right: 0,             // Estica até o canto direito
    backgroundColor: '#FFF', // Garante que não fique transparente
  }
});
