import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { ArrowLeft, Share, Users, FileText, User, Settings } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

import CardFeed from '../Components/CardFeed';
import CardMember from '../Components/CardMember';
import NavBar from '../Components/NavBar';

import { respostaBuscarGrupo } from '../Data/data'

export default function GrupoScreen({ route }) {

    const navigation = useNavigation();

    const { idDoGrupo } = route.params;
    const [isHab, setIsHab] = useState(true);
    const grupo = respostaBuscarGrupo[0];
    const isAdmin = true;

    if (!grupo) {
        return <Text>Grupo não encontrado!</Text>;
    }



    return (<View style={styles.container}>

        <View style={styles.blueHeader}>
            <View style={styles.headerTopRow}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ArrowLeft color="#FFF" size={24} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{grupo.groupName}</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Upload', { idDoGrupo })}>
                    <Share color="#FFF" size={22} />
                </TouchableOpacity>
            </View>

            <Text style={styles.groupDesc}>
                {grupo.description}
            </Text>

            <View style={styles.groupStatsRow}>
                <View style={styles.statItem}>
                    <Users color="#FFF" size={16} />
                    <Text style={styles.statItemText}>{grupo.members ? grupo.members.length : 0} membros</Text>
                </View>
                <View style={styles.statItem}>
                    <FileText color="#FFF" size={16} />
                    <Text style={styles.statItemText}>{grupo.post ? grupo.post.length : 0} arquivos</Text>
                </View>

                {isAdmin && (
                        <TouchableOpacity style={{ position: 'absolute', right: 0 }} onPress={() => navigation.navigate('Configuração', { idDoGrupo })}>
                            <Settings color="#FFF" size={22} />
                        </TouchableOpacity>
                    )}

            </View>

        </View>

        <View style={styles.buttonContainer}>
            <TouchableOpacity style={[styles.button, isHab && styles.activeButton]} onPress={() => setIsHab(true)}>
                <FileText size={18} />
                <Text style={styles.buttonText}>Arquivos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.button, !isHab && styles.activeButton]} onPress={() => setIsHab(false)}>
                <User />
                <Text style={styles.buttonText}>Membros</Text>
            </TouchableOpacity>
        </View>

        {isHab ? (
            <FlatList
                data={grupo.post}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <CardFeed post={item} />}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        ) : (
            <FlatList
                data={grupo.members}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => <CardMember member={item} />}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        )}
        <NavBar />

    </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F6F8',
    },
    listContent: {
        paddingVertical: 12,
    },
    blueHeader: {
        backgroundColor: '#3d4d6d',
        padding: 20,
        paddingTop: 40,
    },
    headerTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    headerTitle: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: 'bold'
    },
    groupDesc: {
        color: '#E0E7FF',
        fontSize: 14, marginTop: 15
    },
    groupStatsRow: {
        flexDirection: 'row',
        marginTop: 15,
        gap: 20
    },
    statItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    statItemText: {
        color: '#FFF',
        fontSize: 13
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
});