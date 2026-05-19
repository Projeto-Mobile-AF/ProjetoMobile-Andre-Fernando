import React, { useState } from 'react';
import { TouchableOpacity, View, Text, StyleSheet, TextInput, ScrollView, Switch, SectionList } from 'react-native';
import { User, Users, Search } from 'lucide-react-native';

import { respostaBuscarGrupo, membrosDoGrupo, solicitacoes } from '../Data/data'
import CardMember from '../Components/CardMember';

export default function ConfigScreen({ idDoGrupo }) {

    const grupo = respostaBuscarGrupo[0];

    const [isPrivate, setIsPrivate] = useState(grupo.isPrivate);
    const [isHab, setIsHab] = useState(true);

    const [search, setSearch] = useState('');
    const [filteredSolicitacoes, setFilteredSolicitacoes] = useState(solicitacoes);
    const [filteredMembros, setFilteredMembros] = useState(membrosDoGrupo);

    const sections = [
        { title: 'Membros', data: filteredMembros },
        { title: 'Solicitações', data: filteredSolicitacoes },
    ];

    const handleSearch = (text) => {
        setSearch(text);
        if (text) {
            const textData = text.toUpperCase();

            const novosmembrosDoGrupo = membrosDoGrupo.filter((item) => {
                const itemData = item.name ? item.name.toUpperCase() : '';
                return itemData.includes(textData);
            });

            const novossolicitacoes = solicitacoes.filter((item) => {
                const itemData = item.name ? item.name.toUpperCase() : '';
                return itemData.includes(textData);
            });

            setFilteredMembros(novosmembrosDoGrupo);
            setFilteredSolicitacoes(novossolicitacoes);
        } else {
            setFilteredMembros(membrosDoGrupo);
            setFilteredSolicitacoes(solicitacoes);
        }
    };


    return (
        <View style={styles.container}>

            <View style={styles.buttonContainer}>
                <TouchableOpacity style={[styles.button, isHab && styles.activeButton]} onPress={() => setIsHab(true)}>
                    <Users size={18} />
                    <Text style={styles.buttonText}>Grupo</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.button, !isHab && styles.activeButton]} onPress={() => setIsHab(false)}>
                    <User size={18} />
                    <Text style={styles.buttonText}>Membros</Text>
                </TouchableOpacity>
            </View>

            {isHab ? (
                <View>
                    <ScrollView
                        contentContainerStyle={styles.scrollViewContent}
                        nestedScrollEnabled={true}
                    >
                        <View style={styles.formContainer}>

                            <Text style={styles.label}>Nome do Grupo</Text>
                            <TextInput
                                style={styles.input}
                                placeholder={grupo.groupName}
                                placeholderTextColor="#000"
                            />

                            <Text style={styles.label}>Matéria</Text>
                            <TextInput
                                style={styles.input}
                                placeholder={grupo.subject}
                                placeholderTextColor="#000"
                            />

                            <Text style={styles.label}>Descrição (Opcional)</Text>
                            <TextInput
                                style={[styles.input, styles.multilineInput]}
                                placeholder={grupo.description}
                                placeholderTextColor="#000"
                                multiline={true}
                                numberOfLines={4}
                            />

                            <View style={styles.switchContainer}>
                                <View>
                                    <Text style={styles.labelSwitch}>Grupo Privado</Text>
                                    <Text style={styles.subLabelSwitch}>Requer aprovação para entrar</Text>
                                </View>
                                <Switch
                                    trackColor={{ false: "#D1D5DB", true: "#3d4d6d" }}
                                    thumbColor={isPrivate ? "#FFFFFF" : "#F4F3F4"}
                                    onValueChange={setIsPrivate}
                                    value={isPrivate}
                                />
                            </View>


                        </View>
                    </ScrollView>

                    <TouchableOpacity style={styles.uploadButton}>
                        <Text style={styles.uploadButtonText}>Salvar Alterações</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View>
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
                    <SectionList

                        sections={sections}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item, section }) =>
                            <CardMember
                                isAdminView={true}
                                isMember={section.title === 'Membros'}
                                member={item}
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
                                            Nenhum membro encontrado com este nome.
                                        </Text>
                                    </View>
                                );
                            }
                            return null;
                        }}

                        contentContainerStyle={styles.listContent}
                        showsVerticalScrollIndicator={false}
                    />
                </View>
            )}

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    scrollViewContent: {
        padding: 20,
        paddingBottom: 100,
    },
    formContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#333333',
    },
    input: {
        height: 50,
        backgroundColor: '#E5E7EB',
        borderRadius: 8,
        paddingHorizontal: 15,
        fontSize: 16,
        color: '#333333',
        marginBottom: 15,
    },
    multilineInput: {
        height: 120,
        textAlignVertical: 'top',
    },
    uploadButton: {
        height: 50,
        backgroundColor: '#313D5A',
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
    },
    uploadButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 28,
    },
    labelSwitch: {
        fontSize: 16,
        fontWeight: '600',
        color: '#4B5563',
    },
    subLabelSwitch: {
        fontSize: 14,
        color: '#6B7280',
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
    listContent: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 150
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#313D5A',
        marginTop: 10,
        marginBottom: 12,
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