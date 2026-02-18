
import React, { useEffect } from 'react';
import { View, FlatList, StyleSheet, Alert } from 'react-native';
import { List, Swipeable } from 'react-native-gesture-handler'; // if using gesture handler for swipes, but react-native-paper List.Item is simpler
// Swipeable requires heavier setup. Let's stick to context menu or simple buttons.
import { Appbar, List as PaperList, IconButton, Menu, Divider } from 'react-native-paper';
import { useAppContext } from '../context/AppContext';
import { useNavigation } from '@react-navigation/native';
import { formatCurrency } from '../utils/formatters';

const HistoryScreen = () => {
    const { expenses, deleteExpense, currency } = useAppContext();
    const navigation = useNavigation();

    const handleDelete = (id: number) => {
        Alert.alert(
            "Delete Expense",
            "Are you sure you want to delete this expense?",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Delete", onPress: () => deleteExpense(id), style: "destructive" }
            ]
        );
    };

    const renderItem = ({ item }) => (
        <PaperList.Item
            title={`${formatCurrency(item.amount, currency)} - ${item.category}`}
            description={`${new Date(item.date).toLocaleDateString()} ${item.note ? '- ' + item.note : ''}`}
            left={props => <PaperList.Icon {...props} icon="currency-usd" />}
            right={props => (
                <View style={styles.row}>
                    <IconButton icon="pencil" onPress={() => navigation.navigate('Add', { expense: item })} />
                    <IconButton icon="delete" onPress={() => handleDelete(item.id)} color="red" />
                </View>
            )}
        />
    );

    return (
        <View style={styles.container}>
            <Appbar.Header>
                <Appbar.Content title="Expense History" />
            </Appbar.Header>

            <FlatList
                data={expenses}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                ItemSeparatorComponent={() => <Divider />}
                contentContainerStyle={{ paddingBottom: 80 }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    row: {
        flexDirection: 'row',
    },
});

export default HistoryScreen;
