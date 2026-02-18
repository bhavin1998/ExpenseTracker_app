
import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { Title, Card } from 'react-native-paper';
import { useAppContext } from '../context/AppContext';
import { Database } from '../database/Database';
import { CATEGORIES } from '../models/types';
import AdBanner from '../components/AdBanner';

const screenWidth = Dimensions.get('window').width;

const ReportsScreen = () => {
    const { expenses } = useAppContext();
    const [chartData, setChartData] = useState<any[]>([]);
    const db = Database.getInstance();

    useEffect(() => {
        generateChartData();
    }, [expenses]);

    const generateChartData = async () => {
        const data = await db.getCategoryReport();
        // Transform to chart kit format
        const colors = ['#f44336', '#E91E63', '#9C27B0', '#673AB7', '#3F51B5', '#2196F3', '#03A9F4', '#00BCD4'];

        const formattedData = data.map((item, index) => ({
            name: item.category,
            population: item.total,
            color: colors[index % colors.length],
            legendFontColor: '#7F7F7F',
            legendFontSize: 15,
        }));

        setChartData(formattedData);
    };

    return (
        <ScrollView style={styles.container}>
            <Title style={styles.title}>Monthly Expense Breakdown</Title>

            {chartData.length > 0 ? (
                <Card style={styles.card}>
                    <PieChart
                        data={chartData}
                        width={screenWidth - 40}
                        height={220}
                        chartConfig={{
                            backgroundColor: '#1cc910',
                            backgroundGradientFrom: '#eff3ff',
                            backgroundGradientTo: '#efefef',
                            decimalPlaces: 2,
                            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                            style: {
                                borderRadius: 16,
                            },
                        }}
                        accessor={'population'}
                        backgroundColor={'transparent'}
                        paddingLeft={'15'}
                        center={[10, 0]}
                        absolute
                    />
                </Card>
            ) : (
                <Title style={styles.empty}>No Data Available</Title>
            )}
            <AdBanner />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: '#fff',
        flex: 1,
    },
    title: {
        fontSize: 24,
        marginBottom: 20,
        textAlign: 'center',
    },
    card: {
        padding: 10,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
    },
    empty: {
        textAlign: 'center',
        marginTop: 50,
        color: '#888',
    },
});

export default ReportsScreen;
