import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { X, Check } from 'lucide-react-native';

export default function CardMember({ member, isAdminView = false, isMember = true }) {

    const { 
        name = "Usuário", 
        cargo = "Membro", 
        avatar = "US"
    } = member || {};

    const isCargoAdmin = cargo.toLowerCase() === 'admin';

    return (
        <View style={styles.cardContainer}>
            <View style={styles.avatarContainer}>
                <Text style={styles.avatarText}>{avatar}</Text>
            </View>

            <View style={styles.textContainer}>
                <Text style={styles.nameText}>{name}</Text>
                <Text style={[
                    styles.cargoText, 
                    { color: isCargoAdmin ? '#4A90E2' : '#6B7280' }
                ]}>
                    {cargo}
                </Text>
            </View>

            {isAdminView && !isCargoAdmin && (
                <View style={styles.actionsContainer}>
                    {isMember ? (
                        <TouchableOpacity 
                            style={styles.actionButton} 
                            onPress={() => alert("Deseja mesmo excluir?")}
                        >
                            <X size={22} color="#EF4444" />
                        </TouchableOpacity>
                    ) : (
                        <>
                            <TouchableOpacity 
                                style={[styles.actionButton, styles.acceptButton]} 
                                onPress={() => alert("Deseja mesmo aceitar?")}
                            >
                                <Check size={22} color="#10B981" />
                            </TouchableOpacity>

                            <TouchableOpacity 
                                style={styles.actionButton} 
                                onPress={() => alert("Deseja mesmo excluir?")}
                            >
                                <X size={22} color="#EF4444" />
                            </TouchableOpacity>
                        </>
                    )}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    cardContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 12,
        marginBottom: 12,
    },
    avatarContainer: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#3d4d6d',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    avatarText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    textContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    nameText: {
        fontSize: 16,
        color: '#1F2937',
        fontWeight: '500',
        marginBottom: 2,
    },
    cargoText: {
        fontSize: 14,
    },
    actionsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionButton: {
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    acceptButton: {
        marginRight: 4,
    }
});