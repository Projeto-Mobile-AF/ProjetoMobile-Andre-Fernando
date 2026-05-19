import React from 'react';
import { TouchableOpacity, View, StyleSheet, Text } from 'react-native';
import { User, Users, House, Bell } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export default function NavBar() {

    const iconColor = "#fff";
    const textColor = "#fff";

    const navigation = useNavigation();
  
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate("Feed")}>
                <House size={24} color={iconColor} />
                <Text style={[styles.navText, { color: textColor }]}>Feed</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate("Grupos")}>
                <Users size={24} color={iconColor} />
                <Text style={[styles.navText, { color: textColor }]}>Grupos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate("Notificacao")}>
                <Bell size={24} color={iconColor} />
                <Text style={[styles.navText, { color: textColor }]}>Notificações</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate("Perfil")}>
                <User size={24} color={iconColor} />
                <Text style={[styles.navText, { color: textColor }]}>Perfil</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#3d4d6d',
        paddingVertical: 12,
        width: '100%',
        borderTopWidth: 1, 
        borderTopColor: '#EAEAEA',
    },
    navItem: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 8,
    },
    navText: {
        fontSize: 12,
        marginTop: 4,
        fontWeight: '500',
    }
});
