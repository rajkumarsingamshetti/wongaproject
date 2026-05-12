// test-data/bankData.js

export const bankData = [

    {
        bankName: 'ABSA',
        accountNumber: '4051123345',
        accountType: 'Savings account'
    },

    {
        bankName: 'Capitec',
        accountNumber: '1526347895',
        accountType: 'Savings account'
    },

    {
        bankName: 'First National Bank',
        accountNumber: '62123456789',
        accountType: 'Current account'
    },

    {
        bankName: 'Nedbank',
        accountNumber: '1234567890',
        accountType: 'Current account'
    },

    {
    bankName: 'Standard Bank',
    accountNumber: '051234567',
    accountType: 'Current account'
}
];

export const getRandomBankData = () =>
    bankData[Math.floor(Math.random() * bankData.length)];