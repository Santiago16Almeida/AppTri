import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert, SafeAreaView } from 'react-native';

export default function HomeScreen({ navigation }) {

    const handlePress = () => {
        navigation.navigate('Details');
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Encabezado */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>SELECCIÓN NACIONAL</Text>
            </View>

            {/* Contenido Principal */}
            <View style={styles.content}>
                <Image
                    source={require('../assets/logo.png')}
                    style={styles.shield}
                    resizeMode="contain"
                />

                <Text style={styles.teamTitle}>Ecuador "La Tri"</Text>

                {/* Tarjeta de Datos Básicos */}
                <View style={styles.card}>
                    <View style={styles.infoRow}>
                        <Text style={styles.label}>Confederación:</Text>
                        <Text style={styles.value}>CONMEBOL</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={styles.label}>Entrenador:</Text>
                        <Text style={styles.value}>Sebastián Beccacece</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Text style={styles.label}>Estadio:</Text>
                        <Text style={styles.value}>Estadio Rodrigo Paz Delgado (Quito)</Text>
                    </View>
                </View>

                {/* Botón Interactivo */}
                <TouchableOpacity style={styles.button} onPress={handlePress}>
                    <Text style={styles.buttonText}>Ver Detalles del Equipo</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        backgroundColor: '#003DA5',
        paddingVertical: 15,
        alignItems: 'center',
        borderBottomWidth: 4,
        borderBottomColor: '#FFCC00',
    },
    headerTitle: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    shield: {
        width: 130,
        height: 130,
        marginBottom: 15,
    },
    teamTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#003DA5',
        marginBottom: 25,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 10,
        padding: 20,
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        marginBottom: 30,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
    },
    label: {
        fontWeight: 'bold',
        color: '#555',
        fontSize: 15,
    },
    value: {
        color: '#333',
        fontSize: 15,
        textAlign: 'right',
        maxWidth: '60%',
    },
    button: {
        backgroundColor: '#FFCC00',
        paddingVertical: 14,
        paddingHorizontal: 35,
        borderRadius: 25,
        borderWidth: 1.5,
        borderColor: '#003DA5',
    },
    buttonText: {
        color: '#003DA5',
        fontSize: 16,
        fontWeight: 'bold',
    },
});