
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AdBanner = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Ad Space (Banner)</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 50,
        backgroundColor: '#eee',
        justifyContent: 'center',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#ccc',
        marginTop: 10,
    },
    text: {
        color: '#888',
    }
});

export default AdBanner;
