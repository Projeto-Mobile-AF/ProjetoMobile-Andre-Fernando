import React, { useState } from 'react';
import { TextInput, TouchableOpacity, View, Text, StyleSheet, Image } from 'react-native';
import { GraduationCap } from 'lucide-react-native';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      
      <Image 
        source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/f/fd/Logo_CEFET-MG.png' }} 
        style={styles.logo}
      />

      <View style={styles.iconContainer}>
        <GraduationCap color="#3d4d6d" size={32} />
      </View>

      <Text style={styles.title}>CEFET Repository</Text>
      <Text style={styles.subtitle}>Compartilhe provas, atividades e projetos</Text>

      <View style={styles.containerLogin}>
        <Text style={styles.label}>Email:</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Senha:</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry 
        />

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Feed")}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Não tem uma conta? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Cadastro")}>
            <Text style={styles.linkText}>Cadastrar</Text>
          </TouchableOpacity>
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3d4d6d',
  },
  logo: {
    width: 200,
    height: 60,
    resizeMode: 'contain',
    marginBottom: 30,
  },
  iconContainer: {
    marginBottom: 16,
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 50,
  },
  containerLogin: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 20,
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#E5E7EB',
    marginBottom: 32,
    textAlign: 'center',
  },
  label: {
    marginBottom: 4,
    color: '#333',
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#3d4d6d',
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    color: '#333',
  },
  linkText: {
    color: '#3d4d6d',
    fontWeight: 'bold',
  },
});