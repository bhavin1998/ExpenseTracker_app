
import React, { useState } from 'react';
import { View, StyleSheet, Alert, Platform } from 'react-native';
import { List, Switch, Button, Dialog, Portal, TextInput, Divider } from 'react-native-paper';
import { useAppContext } from '../context/AppContext';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import Share from 'react-native-share';
import RNFS from 'react-native-fs';

const SettingsScreen = () => {
    const { currency, setCurrency, darkMode, toggleDarkMode, expenses } = useAppContext();
    const [currencyDialogVisible, setCurrencyDialogVisible] = useState(false);
    const [newCurrency, setNewCurrency] = useState(currency);

    const handleExportCSV = async () => {
        try {
            const headerString = 'Date,Category,Amount,Note\n';
            const rowString = expenses.map(e => `${e.date},${e.category},${e.amount},${e.note}`).join('\n');
            const csvString = `${headerString}${rowString}`;

            const path = `${RNFS.DocumentDirectoryPath}/expenses.csv`;
            await RNFS.writeFile(path, csvString, 'utf8');

            await Share.open({
                url: `file://${path}`,
                type: 'text/csv',
                title: 'Export Expenses CSV'
            });
        } catch (e) {
            Alert.alert('Error', 'Failed to export CSV');
        }
    };

    const handleExportPDF = async () => {
        try {
            let html = `<h1>Expense Report</h1><table style="width:100%; border: 1px solid black; border-collapse: collapse;">
        <tr><th>Date</th><th>Category</th><th>Amount</th><th>Note</th></tr>`;

            expenses.forEach(e => {
                html += `<tr>
          <td>${new Date(e.date).toLocaleDateString()}</td>
          <td>${e.category}</td>
          <td>${currency}${e.amount}</td>
          <td>${e.note}</td>
        </tr>`;
            });
            html += `</table>`;

            const options = {
                html,
                fileName: 'expenses_report',
                directory: 'Documents',
            };

            const file = await RNHTMLtoPDF.convert(options);

            await Share.open({
                url: `file://${file.filePath}`,
                type: 'application/pdf',
                title: 'Export Expenses PDF'
            });
        } catch (e) {
            console.log(e);
            Alert.alert('Error', 'Failed to export PDF');
        }
    };

    return (
        <View style={styles.container}>
            <List.Section>
                <List.Subheader>Appearance</List.Subheader>
                <List.Item
                    title="Dark Mode"
                    right={() => <Switch value={darkMode} onValueChange={toggleDarkMode} />}
                />
                <Divider />
                <List.Subheader>General</List.Subheader>
                <List.Item
                    title="Currency Symbol"
                    description={currency}
                    onPress={() => setCurrencyDialogVisible(true)}
                    right={props => <List.Icon {...props} icon="pencil" />}
                />
                <Divider />
                <List.Subheader>Data</List.Subheader>
                <List.Item
                    title="Export as CSV"
                    onPress={handleExportCSV}
                    left={props => <List.Icon {...props} icon="file-delimited" />}
                />
                <List.Item
                    title="Export as PDF"
                    onPress={handleExportPDF}
                    left={props => <List.Icon {...props} icon="file-pdf-box" />}
                />
            </List.Section>

            <Portal>
                <Dialog visible={currencyDialogVisible} onDismiss={() => setCurrencyDialogVisible(false)}>
                    <Dialog.Title>Set Currency Symbol</Dialog.Title>
                    <Dialog.Content>
                        <TextInput
                            label="Currency"
                            value={newCurrency}
                            onChangeText={setNewCurrency}
                            maxLength={3}
                        />
                    </Dialog.Content>
                    <Dialog.Actions>
                        <Button onPress={() => setCurrencyDialogVisible(false)}>Cancel</Button>
                        <Button onPress={() => {
                            setCurrency(newCurrency);
                            setCurrencyDialogVisible(false);
                        }}>Save</Button>
                    </Dialog.Actions>
                </Dialog>
            </Portal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
});

export default SettingsScreen;
