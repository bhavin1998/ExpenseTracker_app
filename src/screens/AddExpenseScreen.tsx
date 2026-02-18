
import React, { useState, useEffect } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Chip, Title } from 'react-native-paper';
import DatePicker from 'react-native-date-picker';
import { useAppContext } from '../context/AppContext';
import { CATEGORIES } from '../models/types';
import { useNavigation, useRoute } from '@react-navigation/native';

const AddExpenseScreen = () => {
    const { addExpense, updateExpense } = useAppContext();
    const navigation = useNavigation();
    const route = useRoute();

    const editExpense = (route.params as any)?.expense;

    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [date, setDate] = useState(new Date());
    const [note, setNote] = useState('');
    const [openDate, setOpenDate] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (editExpense) {
            setAmount(editExpense.amount.toString());
            setCategory(editExpense.category);
            setDate(new Date(editExpense.date));
            setNote(editExpense.note || '');
        }
    }, [editExpense]);

    const handleSubmit = async () => {
        if (!amount || isNaN(parseFloat(amount))) {
            Alert.alert('Error', 'Please enter a valid amount');
            return;
        }

        setLoading(true);
        try {
            const expenseData = {
                amount: parseFloat(amount),
                category,
                date: date.toISOString(),
                note,
            };

            if (editExpense) {
                await updateExpense({ ...expenseData, id: editExpense.id });
                Alert.alert('Success', 'Expense updated');
            } else {
                await addExpense(expenseData);
                Alert.alert('Success', 'Expense added');
            }
            navigation.goBack();
        } catch (e) {
            Alert.alert('Error', 'Failed to save expense');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Title style={styles.title}>{editExpense ? 'Edit Expense' : 'Add New Expense'}</Title>

            <TextInput
                label="Amount"
                value={amount}
                onChangeText={setAmount}
                mode="outlined"
                keyboardType="numeric"
                style={styles.input}
                left={<TextInput.Icon icon="currency-usd" />}
            />

            <Title style={styles.label}>Select Category</Title>
            <View style={styles.chipContainer}>
                {CATEGORIES.map((cat) => (
                    <Chip
                        key={cat}
                        selected={category === cat}
                        onPress={() => setCategory(cat)}
                        style={styles.chip}
                        mode="outlined"
                        showSelectedOverlay
                    >
                        {cat}
                    </Chip>
                ))}
            </View>

            <Button mode="outlined" onPress={() => setOpenDate(true)} style={styles.input} icon="calendar">
                {date.toDateString()}
            </Button>
            <DatePicker
                modal
                open={openDate}
                date={date}
                mode="date"
                onConfirm={(d) => {
                    setOpenDate(false);
                    setDate(d);
                }}
                onCancel={() => setOpenDate(false)}
            />

            <TextInput
                label="Note (Optional)"
                value={note}
                onChangeText={setNote}
                mode="outlined"
                multiline
                numberOfLines={3}
                style={styles.input}
            />

            <Button mode="contained" onPress={handleSubmit} loading={loading} style={styles.button}>
                {editExpense ? 'Update Expense' : 'Save Expense'}
            </Button>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#fff',
        flexGrow: 1,
    },
    title: {
        fontSize: 24,
        marginBottom: 20,
        textAlign: 'center',
        fontWeight: 'bold',
    },
    input: {
        marginBottom: 16,
        backgroundColor: '#fff',
    },
    label: {
        fontSize: 16,
        marginBottom: 8,
        marginTop: 8,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 16,
    },
    chip: {
        margin: 4,
    },
    button: {
        marginTop: 16,
        paddingVertical: 6,
        backgroundColor: '#6200ee',
    },
});

export default AddExpenseScreen;
