import React, { useState } from 'react';
import { View, StyleSheet, Text, SectionList, TextInput, Modal, TouchableOpacity , Alert} from 'react-native';

import { Plus, Search} from 'lucide-react-native';
import NavBar from '../Components/NavBar';
import CardGroup from '../Components/CardGroup';
import CardAddGrupo from '../Components/CardAddGrupo';

import { meusGrupos, descobrirGrupos } from '../Data/data';

export default function GruposScreen({ navigation }) {

    const [search, setSearch] = useState('');
    const [filteredDescobrirGrupos, setFilteredDescobrirGrupos] = useState(descobrirGrupos);
    const [filteredMeusGrupos, setFilteredMeusGrupos] = useState(meusGrupos);
    const [isModalVisible, setModalVisible] = useState(false);

    const sections = [
        { title: 'Meus Grupos', data: filteredMeusGrupos },
        { title: 'Descobrir Novos Grupos', data: filteredDescobrirGrupos },
    ];

    const handleSearch = (text) => {
        setSearch(text);
        if (text) {
            const textData = text.toUpperCase();
            const novosMeusGrupos = meusGrupos.filter((item) => {
                const itemData = item.groupName ? item.groupName.toUpperCase() : '';
                return itemData.includes(textData);
            });

            const novosDescobrirGrupos = descobrirGrupos.filter((item) => {
                const itemData = item.groupName ? item.groupName.toUpperCase() : '';
                return itemData.includes(textData);
            });
            
            setFilteredMeusGrupos(novosMeusGrupos);
            setFilteredDescobrirGrupos(novosDescobrirGrupos);
        } else {
            setFilteredMeusGrupos(meusGrupos);
            setFilteredDescobrirGrupos(descobrirGrupos);
        }
    };
    const handleSairDoGrupo = (grupo) => {
        Alert.alert("Sair", "Deseja sair?", [
            { text: "Não" }, 
            { text: "Sim", onPress: () => console.log("Confirmou a saida do grupo") }
        ]);
    };

   return (
        <View style={styles.container}>
            <Modal 
                visible={isModalVisible} 
                animationType="slide" 
                transparent={true} 
                onRequestClose={() => setModalVisible(false)} 
            >
                <View style={styles.modalOverlay}>  
                    <View style={styles.modalContentWrapper}>
                        <CardAddGrupo onClose={() => setModalVisible(false)} />
                    </View>
                </View>
            </Modal>

            <View style={styles.customHeader}>
                <View style={styles.headerTopRow}>
                    <Text style={styles.headerTitle}>Grupos</Text>
                    <TouchableOpacity onPress={() => setModalVisible(true)} style={styles.addButton}>
                        <Plus color="#FFFFFF" size={24} />
                    </TouchableOpacity>
                </View>

                <View style={styles.searchContainer}>
                    <Search color="#9CA3AF" size={20} style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Buscar grupos..."
                        placeholderTextColor="#9CA3AF"
                        value={search}
                        onChangeText={handleSearch}
                    />
                </View>
            </View>

            <SectionList
                sections={sections}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item, section }) => 
                    <CardGroup 
                        post={item}
                        isMember={section.title === 'Meus Grupos'}
                        onPress={() => {
                            navigation.navigate('Grupo', { idDoGrupo: item.id});
                        }}
                        onLeavePress={() => handleSairDoGrupo(item)}
                    />
                }
                renderSectionHeader={({ section: { title } }) => (
                    <Text style={styles.sectionTitle}>{title}</Text>
                )}
                renderSectionFooter={({ section }) => {
                    if (section.data.length === 0) {
                        return (
                            <View style={styles.emptyContainer}>
                                <Text style={styles.emptyText}>
                                    Nenhum grupo encontrado nesta categoria.
                                </Text>
                            </View>
                        );
                    }
                    return null;
                }}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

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
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#313D5A',
        marginTop: 10,
        marginBottom: 12,
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    modalContentWrapper: {
        width: '100%',
    },
    customHeader: {
        backgroundColor: '#3d4d6d',
        paddingHorizontal: 20,
        paddingBottom: 25,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        paddingTop: 40,
    },
    headerTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    addButton: {
        padding: 4,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        paddingHorizontal: 12,
        height: 45,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#333333',
        height: '100%',
    },
    emptyContainer: {
        paddingVertical: 15,
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 14,
        color: '#6B7280',
        fontStyle: 'italic',
    }
});