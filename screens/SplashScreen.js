import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet, StatusBar } from 'react-native';

export default function SplashScreen({ navigation }) {
    useEffect(() => {
        // Temporizador de 2.5 
        const timer = setTimeout(() => {
            navigation.replace('Home'); // 'replace' 
        }, 2500);

        return () => clearTimeout(timer);
    }, [navigation]);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#003DA5" />

            {/* Logo Oficial Centrado */}
            <Image
                source={require('../assets/logo.png')}
                style={styles.logo}
                resizeMode="contain"
            />

            {/* Texto debajo del logo */}
            <Text style={styles.title}>Ecuador - La Tri</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#003DA5',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: 180,
        height: 180,
        marginBottom: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#FFCC00',
        letterSpacing: 1.5,
    },
});