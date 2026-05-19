import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import NavBar from '../Components/NavBar';

const notificacoesNovas = [
    { id: 1, user: 'CS', text: 'Carlos postou material em Cálculo II', tempo: '2h atrás', nova: true },
    { id: 2, user: '👥', text: 'Sua solicitação foi aceita', tempo: '4h atrás', nova: true },
];

const notificacoesAnteriores = [
    { id: 3, user: 'JM', text: 'Julia comentou no seu material', tempo: '6h atrás', nova: false },
    { id: 4, user: 'RC', text: 'Roberto entrou no grupo Estruturas de Dados', tempo: '1d atrás', nova: false },
];

export default function Notificacao() {
    const CardNotificacao = (item) => (
        <View key={item.id} style={[styles.card, item.nova ? styles.fundoAzul : styles.fundoBranco]}>
            <View style={styles.bolinhaFoto}>
                <Text style={{ color: '#fff', fontWeight: 'bold' }}>{item.user}</Text>
            </View>
            <View style={{ flex: 1 }}>
                <Text>{item.text}</Text>
                <Text style={styles.tempo}>{item.tempo}</Text>
            </View>
            {item.nova && <View style={styles.pontoAzul} />}
        </View>
    );

    return (
        <View style={styles.container}>

            <ScrollView style={{ padding: 15 }}>
                <Text style={styles.tituloSecao}>Novas</Text>
                {notificacoesNovas.map(CardNotificacao)}

                <Text style={styles.tituloSecao}>Anteriores</Text>
                {notificacoesAnteriores.map(CardNotificacao)}

                <View style={{ height: 50 }} />
            </ScrollView>

            <NavBar />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA'
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#3b4b6b',
        padding: 20
    },

    titulo: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: 'bold'
    },

    tituloSecao: {
        color: '#65676b',
        fontSize: 16,
        marginVertical: 10
    },

    card: {
        flexDirection: 'row',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#ddd'
    },
    fundoAzul: { backgroundColor: '#EAEFF5' },
    fundoBranco: { backgroundColor: '#FFF' },

    bolinhaFoto: {
        width: 40,
        height: 40,
        borderRadius: 20, backgroundColor: '#3b4b6b',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10
    },

    tempo: {
        fontSize: 12,
        color: '#888',
        marginTop: 5
    },

    pontoAzul: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#3b4b6b',
        marginTop: 5
    }
});