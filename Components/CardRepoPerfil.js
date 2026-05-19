import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { FileText, Lock, Globe } from 'lucide-react-native';

export default function CardRepoPerfil({ post, onPress }) {
    // Desestruturando os dados que o card vai receber
    const { 
        title, 
        subject, 
        type, 
        downloads, 
        isPrivate 
    } = post;

    return (
        <TouchableOpacity style={styles.cardContainer} activeOpacity={0.7} onPress={onPress}>
            
            {/* 1. Cabeçalho: Ícone, Título e Privacidade */}
            <View style={styles.headerRow}>
                <FileText size={20} color="#6B7280" style={styles.fileIcon} />
                <Text style={styles.title} numberOfLines={1}>{title}</Text>
                {isPrivate ? (
                    <Lock size={16} color="#9CA3AF" />
                ) : (
                    <Globe size={16} color="#9CA3AF" />
                )}
            </View>

            {/* 2. Linha de Tags: Matéria (fundo cinza) e Tipo (com borda) */}
            <View style={styles.tagsRow}>
                <View style={styles.tagSubject}>
                    <Text style={styles.tagText}>{subject}</Text>
                </View>
                <View style={styles.tagType}>
                    <Text style={styles.tagText}>{type}</Text>
                </View>
            </View>

            {/* 3. Rodapé: Quantidade de Downloads */}
            <Text style={styles.downloadsText}>{downloads} downloads</Text>

        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 16,
        marginBottom: 12,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    fileIcon: {
        marginRight: 8,
    },
    title: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1F2937',
        marginRight: 8,
    },
    tagsRow: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    tagSubject: {
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        paddingVertical: 4,
        paddingHorizontal: 12,
        marginRight: 8,
    },
    tagText: {
        fontSize: 13,
        color: '#374151',
        fontWeight: '500',
    },
    tagType: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        borderRadius: 12,
        paddingVertical: 4,
        paddingHorizontal: 12,
    },
    downloadsText: {
        fontSize: 13,
        color: '#9CA3AF',
    }
});