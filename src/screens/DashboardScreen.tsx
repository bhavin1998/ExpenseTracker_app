
import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Text, Card, Title, Paragraph, Button, FAB } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useAppContext } from '../context/AppContext';
import { Database } from '../database/Database';

import { formatCurrency } from '../utils/formatters';
import AdBanner from '../components/AdBanner';

const DashboardScreen = () => {
    const navigation = useNavigation();
    const { expenses, refreshExpenses, currency } = useAppContext();
    const [todayTotal, setTodayTotal] = useState(0);
    const [monthTotal, setMonthTotal] = useState(0);
    const db = Database.getInstance();

    useEffect(() => {
        const loadTotals = async () => {
            const today = await db.getTotalExpenseToday();
            const month = await db.getTotalExpenseMonth(
                new Date().getFullYear().toString(),
                (new Date().getMonth() + 1).toString().padStart(2, '0')
            );
            setTodayTotal(today);
            setMonthTotal(month);
        };
        loadTotals();
    }, [expenses]);
    // Trigger on expenses change (e.g. after add/delete)

    const recentExpenses = expenses.slice(0, 5);

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Title style={styles.header}>Dashboard</Title>

                <View style={styles.summaryContainer}>
                    <Card style={styles.card}>
                        <Card.Content>
                            <Paragraph>Today's Spend</Paragraph>
                            <Title>{formatCurrency(todayTotal, currency)}</Title>
                        </Card.Content>
                    </Card>
                    <Card style={styles.card}>
                        <Card.Content>
                            <Paragraph>This Month</Paragraph>
                            <Title>{formatCurrency(monthTotal, currency)}</Title>
                        </Card.Content>
                    </Card>
                </View>

                <Title style={styles.sectionTitle}>Recent Transactions</Title>
                {recentExpenses.map((expense) => (
                    <Card key={expense.id} style={styles.expenseCard} onPress={() => { }}>
                        <Card.Content>
                            <View style={styles.row}>
                                <View>
                                    <Title style={styles.amount}>{formatCurrency(expense.amount, currency)}</Title>
                                    <Paragraph style={styles.category}>{expense.category}</Paragraph>
                                </View>
                                <View>
                                    <Paragraph>{new Date(expense.date).toLocaleDateString()}</Paragraph>
                                </View>
                            </View>
                            {expense.note ? <Paragraph style={styles.note}>{expense.note}</Paragraph> : null}
                        </Card.Content>
                    </Card>
                ))}
                <AdBanner />
            </ScrollView>
            <FAB
                style={styles.fab}
                icon="plus"
                onPress={() => navigation.navigate('Add')}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 80,
    },
    header: {
        marginBottom: 16,
        fontSize: 24,
        fontWeight: 'bold',
    },
    summaryContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    card: {
        width: '48%',
        elevation: 4,
    },
    sectionTitle: {
        marginBottom: 8,
        fontSize: 18,
    },
    expenseCard: {
        marginBottom: 8,
        elevation: 2,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    amount: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#D32F2F',
    },
    category: {
        fontSize: 14,
        color: '#666',
    },
    note: {
        fontSize: 12,
        color: '#888',
        marginTop: 4,
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
        backgroundColor: '#6200ee',
    },
});

export default DashboardScreen;
