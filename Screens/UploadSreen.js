import React, { useState } from 'react';
import { TouchableOpacity, View, Text, StyleSheet, TextInput, ScrollView } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';

import { Upload, FileText } from 'lucide-react-native';

export default function UploadScreen({ idDoGrupo }) {

    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(null);
    const [items, setItems] = useState([
        { label: 'Prova', value: 'prova' },
        { label: 'Atividade/Lista', value: 'atividadeLista' },
        { label: 'Projeto', value: 'projeto' },
        { label: 'Resumo', value: 'resumo' },
        { label: 'Slide', value: 'slide' },
        { label: 'Outros', value: 'outros' },
    ]);

    return (
        <View style={styles.container}>

            <ScrollView 
                contentContainerStyle={styles.scrollViewContent}
                nestedScrollEnabled={true}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.formContainer}>

                    <Text style={styles.label}>Título do Material</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: Prova de Cálculo II - 2024.1"
                        placeholderTextColor="#9CA3AF"
                    />

                    <Text style={styles.label}>Matéria</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: Cálculo II"
                        placeholderTextColor="#9CA3AF"
                    />

                    <View style={styles.inputRow}>
                        <View style={styles.inputCol}>
                            <Text style={styles.label}>Semestre</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="2024.1"
                                placeholderTextColor="#9CA3AF"
                            />
                        </View>

                        <View style={styles.inputCol}>
                            <Text style={styles.label}>Professor</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Prof. João"
                                placeholderTextColor="#9CA3AF"
                            />
                        </View>
                    </View>

                    <Text style={styles.label}>Tipo de Material</Text>
                    <DropDownPicker
                        open={open}
                        value={value}
                        items={items}
                        setOpen={setOpen}
                        setValue={setValue}
                        setItems={setItems}
                        placeholder="Selecione..."
                        style={styles.dropDownPickerStyle}
                        dropDownContainerStyle={styles.dropDownContainerStyle}
                        zIndex={2000}
                        zIndexInverse={1000}
                        listMode="SCROLLVIEW" 
                        scrollViewProps={{
                            nestedScrollEnabled: true,
                        }}
                    />

                    <Text style={styles.label}>Descrição (Opcional)</Text>
                    <TextInput
                        style={[styles.input, styles.multilineInput]}
                        placeholder="Adicione detalhes sobre o material..."
                        placeholderTextColor="#9CA3AF"
                        multiline={true}
                        numberOfLines={4}
                    />

                    <Text style={styles.label}>Arquivo</Text>
                    <TouchableOpacity style={styles.fileUploadArea}>
                        <FileText size={40} color="#9CA3AF" style={styles.fileIcon} />
                        <Text style={styles.fileText}>Clique para selecionar o arquivo</Text>
                        <Text style={styles.fileSubtext}>PDF, DOC, ZIP (máx. 50MB)</Text>
                    </TouchableOpacity>

                </View>
            </ScrollView>

            <TouchableOpacity style={styles.uploadButton}>
                <Upload size={20} color="#FFFFFF" />
                <Text style={styles.uploadButtonText}>Fazer Upload</Text>
            </TouchableOpacity>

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
    inputRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    inputCol: {
        width: '48%',
    },
    multilineInput: {
        height: 120,
        textAlignVertical: 'top',
        paddingTop: 15,
    },
    dropDownPickerStyle: {
        backgroundColor: '#FFFFFF',
        borderColor: '#D1D5DB',
        borderRadius: 8,
        height: 50,
        marginBottom: 15,
    },
    dropDownContainerStyle: {
        borderColor: '#D1D5DB',
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
    },
    fileUploadArea: {
        height: 180,
        backgroundColor: '#E5E7EB',
        borderRadius: 8,
        borderStyle: 'dashed',
        borderWidth: 1,
        borderColor: '#9CA3AF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
        padding: 20,
    },
    fileIcon: {
        marginBottom: 15,
    },
    fileText: {
        color: '#333333',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 5,
    },
    fileSubtext: {
        color: '#666666',
        fontSize: 14,
        textAlign: 'center',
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
});