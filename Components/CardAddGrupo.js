import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Switch, ScrollView } from 'react-native';
import { X } from 'lucide-react-native';

export default function CardAddGrupo({ onClose }) {
    const [nome, setNome] = useState('');
    const [materia, setMateria] = useState('');
    const [descricao, setDescricao] = useState('');
    const [isPrivate, setIsPrivate] = useState(false);

    return (
        <View style={styles.modalContainer}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Criar Novo Grupo</Text>
                <TouchableOpacity onPress={onClose}>
                    <X size={24} color="#6B7280" />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.label}>Nome do Grupo</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: Cálculo II - 2024.1"
                    placeholderTextColor="#9CA3AF"
                    value={nome}
                    onChangeText={setNome}
                />

                <Text style={styles.label}>Matéria</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Ex: Cálculo II"
                    placeholderTextColor="#9CA3AF"
                    value={materia}
                    onChangeText={setMateria}
                />

                <Text style={styles.label}>Descrição</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    placeholder="Descrição do grupo..."
                    placeholderTextColor="#9CA3AF"
                    multiline={true}
                    numberOfLines={4}
                    value={descricao}
                    onChangeText={setDescricao}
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

                <TouchableOpacity style={styles.createButton}>
                    <Text style={styles.createButtonText}>Criar Grupo</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    modalContainer: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1F2937',
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4B5563',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#F3F4F6',
        borderRadius: 10,
        padding: 14,
        fontSize: 16,
        color: '#1F2937',
        marginBottom: 18,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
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
    createButton: {
        backgroundColor: '#3d4d6d',
        borderRadius: 12,
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
    },
    createButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});