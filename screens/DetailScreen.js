import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';

const PARTIDOS = [
    { id: '1', rival: 'Guatemala', tipo: 'Amistoso Internacional', fecha: 'Hoy - Domingo 7 de Junio', hora: '15:00 (Hora EC)', estadio: 'Scotts Miracle-Gro Field (EE.UU.)' },
    { id: '2', rival: 'Costa de Marfil', tipo: 'Amistoso Internacional', fecha: 'Lunes 15 de Junio', hora: '14:00 (Hora EC)', estadio: 'Por definir' },
    { id: '3', rival: 'Curazao', tipo: 'Fase de Grupos / Prep.', fecha: 'Domingo 21 de Junio', hora: '21:00 (Hora EC)', estadio: 'Estadio Nacional' },
    { id: '4', rival: 'Alemania', tipo: 'Copa del Mundo - Grupo', fecha: 'Jueves 25 de Junio', hora: '13:00 (Hora EC)', estadio: 'Estadio Mundialista' },
];

export default function DetailScreen({ navigation }) {

    // Renderizador
    const renderPartido = ({ item }) => (
        <View style={styles.matchCard}>
            <View style={styles.badgeContainer}>
                <Text style={styles.badgeText}>{item.tipo}</Text>
            </View>

            <Text style={styles.versusText}>Ecuador vs. {item.rival}</Text>

            <View style={styles.infoContainer}>
                <Text style={styles.detailText}> {item.fecha}</Text>
                <Text style={styles.detailText}> {item.hora}</Text>
                <Text style={styles.detailText}> {item.estadio}</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Encabezado */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>⬅ Volver</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Calendario de La Tri</Text>
            </View>

            {/* Lista de partidos */}
            <FlatList
                data={PARTIDOS}
                keyExtractor={(item) => item.id}
                renderItem={renderPartido}
                contentContainerStyle={styles.listContent}
            />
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
        paddingHorizontal: 15,
        flexDirection: 'row',
        alignItems: 'center',
        borderBottomWidth: 4,
        borderBottomColor: '#FFCC00',
    },
    backButton: {
        marginRight: 15,
    },
    backButtonText: {
        color: '#FFCC00',
        fontSize: 16,
        fontWeight: 'bold',
    },
    headerTitle: {
        color: '#FFF',
        fontSize: 20,
        fontWeight: 'bold',
    },
    listContent: {
        padding: 20,
    },
    matchCard: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        borderLeftWidth: 5,
        borderLeftColor: '#003DA5',
    },
    badgeContainer: {
        backgroundColor: '#FFF1C5',
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 5,
        marginBottom: 8,
    },
    badgeText: {
        color: '#A37000',
        fontSize: 12,
        fontWeight: 'bold',
    },
    versusText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    infoContainer: {
        gap: 4,
    },
    detailText: {
        fontSize: 14,
        color: '#666',
    },
});