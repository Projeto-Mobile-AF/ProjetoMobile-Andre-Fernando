import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Users, Lock, Globe} from 'lucide-react-native';


export default function CardGroupPerfil({ post, onPress}) {
    const { 
        groupName, 
        members, 
        isPrivate, 
        iconColor = "#4A90E2",
        iconBg = "#EAEFF5"
    } = post;

    return (
        <TouchableOpacity style={styles.cardContainer} activeOpacity={0.7} onPress={onPress}>
            
            <View style={[styles.iconContainer, { backgroundColor: iconBg }]}>
                <Users size={24} color={iconColor} />
            </View>

            <View style={styles.contentContainer}>
                <Text style={styles.title} numberOfLines={1}>{groupName}</Text>
                <Text style={styles.membersText}>{members} membros</Text>
            </View>

            <View style={styles.privacyContainer}>
                {isPrivate ? (
                    <Lock size={18} color="#9CA3AF" />
                ) : (
                    <Globe size={18} color="#9CA3AF" />
                )}
            </View>

        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    cardContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#F3F4F6',
        padding: 16,
        marginBottom: 12,
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25, 
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1F2937', 
        marginBottom: 4,
    },
    membersText: {
        fontSize: 14,
        color: '#6B7280', 
    },
    privacyContainer: {
        marginLeft: 12,
    }
});