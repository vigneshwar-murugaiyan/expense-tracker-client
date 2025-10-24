import React, { useState } from 'react';
import {
  Box,
  Heading,
  VStack,
  HStack,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Select,
  useColorModeValue,
  Stat,
  StatLabel,
  StatNumber,
  StatGroup
} from '@chakra-ui/react';
import { DownloadIcon } from '@chakra-ui/icons';
import * as XLSX from 'xlsx';

function Reports({ expenses }) {
  const [timeFrame, setTimeFrame] = useState('monthly');
  const bgColor = useColorModeValue('white', 'gray.800');

  // Calculate total expenses
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  // Group expenses by category
  const categoryTotals = expenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = 0;
    }
    acc[expense.category] += expense.amount;
    return acc;
  }, {});

  // Format date for display
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN');
  };

  // Generate Excel report
  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(expenses.map(expense => ({
      Date: formatDate(expense.date),
      Title: expense.title,
      Category: expense.category,
      Amount: `₹${expense.amount.toLocaleString('en-IN')}`,
      Status: expense.status || 'N/A'
    })));

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Expenses");
    XLSX.writeFile(workbook, "Expense_Report.xlsx");
  };

  return (
    <Box p={4}>
      <VStack spacing={6} align="stretch">
        <HStack justify="space-between">
          <Heading size="lg">Expense Reports</Heading>
          <Button
            leftIcon={<DownloadIcon />}
            colorScheme="green"
            onClick={downloadExcel}
          >
            Download Excel
          </Button>
        </HStack>

        <StatGroup bg={bgColor} p={4} borderRadius="lg" shadow="base">
          <Stat>
            <StatLabel>Total Expenses</StatLabel>
            <StatNumber>₹{totalAmount.toLocaleString('en-IN')}</StatNumber>
          </Stat>
          <Stat>
            <StatLabel>Total Transactions</StatLabel>
            <StatNumber>{expenses.length}</StatNumber>
          </Stat>
          <Stat>
            <StatLabel>Categories</StatLabel>
            <StatNumber>{Object.keys(categoryTotals).length}</StatNumber>
          </Stat>
        </StatGroup>

        <Box overflowX="auto">


          <Table variant="simple" bg={bgColor} borderRadius="lg" shadow="base">
            <Thead>
              <Tr>
                <Th>Date</Th>
                <Th>Title</Th>
                <Th>Category</Th>
                <Th isNumeric>Amount</Th>
                <Th>Status</Th>
              </Tr>
            </Thead>
            <Tbody>
              {expenses.map((expense) => (
                <Tr key={expense._id}>
                  <Td>{formatDate(expense.date)}</Td>
                  <Td>{expense.title}</Td>
                  <Td>{expense.category}</Td>
                  <Td isNumeric>₹{expense.amount.toLocaleString('en-IN')}</Td>
                  <Td>{expense.status || 'N/A'}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Box>
      </VStack>
    </Box>
  );
}

export default Reports;