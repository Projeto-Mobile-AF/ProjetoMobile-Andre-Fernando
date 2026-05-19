import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Users, Lock, Globe} from 'lucide-react-native';


export default function CardGroup({post, onPress, isMember, onLeavePress}) {
    const { groupName, description, members, subject, isPrivate} = post;

    return (
        <TouchableOpacity style={styles.cardContainer} activeOpacity={0.7} onPress={onPress}>
            
            <View style={styles.iconContainer}>
                <Users size={24} color="#313D5A" />
            </View>

            <View style={styles.contentContainer}>
                
                <View style={styles.headerRow}>
                    <Text style={styles.title} numberOfLines={1}>{groupName}</Text>
                    {isPrivate ? (
                        <Lock size={14} color="#6B7280" />
                    ) : (
                        <Globe size={14} color="#6B7280" />
                    )}
                </View>

                <Text style={styles.description} numberOfLines={2}>
                    {description}
                </Text>

                <View style={styles.footerRow}>
                    <View style={styles.tag}>
                        <Text style={styles.tagText}>{subject}</Text>
                    </View>
                    <Text style={styles.membersText}>{members} membros</Text>
                </View>

            </View>

            {!isMember && 
            (<TouchableOpacity
                style={styles.botaoAcao}
                onPress={() => alert("Solicitação enviada")}
                activeOpacity={0.8}
            >

                <Text style={styles.textoBotaoAcao}>
                    {isPrivate ? 'Solicitar' : 'Entrar'}
                </Text>
            </TouchableOpacity>)
            }
            {isMember && (
                <TouchableOpacity
                    style={styles.botaoSair}
                    onPress={onLeavePress}
                    activeOpacity={0.8}
                >
                    <Text style={styles.textoBotaoSair}>Sair</Text>
                </TouchableOpacity>
            )}

        </TouchableOpacity>
    );
}


const styles = StyleSheet.create({
    cardContainer: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        padding: 16,
        marginBottom: 12,
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25, 
        backgroundColor: '#EAEFF5',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0F172A',
        marginRight: 6,
    },
    description: {
        fontSize: 14,
        color: '#4B5563',
        marginBottom: 10,
    },
    footerRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    tag: {
        backgroundColor: '#F3F4F6',
        borderRadius: 8,
        paddingVertical: 4,
        paddingHorizontal: 10,
        marginRight: 12,
    },
    tagText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#0F172A',
    },
    membersText: {
        fontSize: 13,
        color: '#6B7280',
    },
    botaoAcao: {
        marginTop: 12,
        alignSelf: 'flex-end',
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#D1D5DB',
        backgroundColor: '#FFFFFF',
        alignSelf: 'center'
    },
    textoBotaoAcao: {
        color: '#0F172A',
        fontSize: 14,
        fontWeight: '500',
    },
    botaoSair: {
        marginTop: 12,
        alignSelf: 'center',
        paddingVertical: 6,
        paddingHorizontal: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#EF4444', 
        backgroundColor: '#FEF2F2', 
    },
    textoBotaoSair: {
        color: '#EF4444', 
        fontSize: 14,
        fontWeight: '500',
    }
});