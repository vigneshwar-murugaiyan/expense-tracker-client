import React from 'react';
import {
  Box,
  Grid,
  Heading,
  Stat,
  StatLabel,
  StatNumber,
  Container,
  SimpleGrid,
  useColorModeValue
} from '@chakra-ui/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

function Dashboard({ expenses }) {
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  // Calculate total expenses
  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  // Calculate category-wise totals
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  // Prepare data for charts
  const pieChartData = Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value,
  }));

  // Get monthly totals
  const monthlyData = expenses.reduce((acc, curr) => {
    const month = new Date(curr.date).toLocaleString('default', { month: 'short' });
    acc[month] = (acc[month] || 0) + curr.amount;
    return acc;
  }, {});

  const barChartData = Object.entries(monthlyData).map(([month, amount]) => ({
    month,
    amount,
  }));

  return (
    <Container maxW="container.xl" py={8}>
      <Heading mb={6}>Dashboard</Heading>
      
      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6} mb={8}>
        <Stat
          px={4}
          py={5}
          bg={bgColor}
          shadow="base"
          rounded="lg"
          borderWidth="1px"
          borderColor={borderColor}
        >
          <StatLabel fontSize="md">Total Expenses</StatLabel>
          <StatNumber fontSize="2xl" color="teal.500">
            ₹{totalExpenses.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </StatNumber>
        </Stat>
        
        <Stat
          px={4}
          py={5}
          bg={bgColor}
          shadow="base"
          rounded="lg"
          borderWidth="1px"
          borderColor={borderColor}
        >
          <StatLabel fontSize="md">Categories</StatLabel>
          <StatNumber fontSize="2xl" color="purple.500">
            {Object.keys(categoryTotals).length}
          </StatNumber>
        </Stat>
        
        <Stat
          px={4}
          py={5}
          bg={bgColor}
          shadow="base"
          rounded="lg"
          borderWidth="1px"
          borderColor={borderColor}
        >
          <StatLabel fontSize="md">This Month</StatLabel>
          <StatNumber fontSize="2xl" color="blue.500">
            ₹{(monthlyData[new Date().toLocaleString('default', { month: 'short' })] || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </StatNumber>
        </Stat>
      </SimpleGrid>

      <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={8}>
        <Box
          bg={bgColor}
          p={6}
          rounded="lg"
          shadow="base"
          borderWidth="1px"
          borderColor={borderColor}
        >
          <Heading size="md" mb={4}>Monthly Expenses</Heading>
          <Box overflow="auto">
            <BarChart width={500} height={300} data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip 
                formatter={(value) => `₹${value.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
              />
              <Legend />
              <Bar dataKey="amount" fill="#8884d8" name="Amount (₹)" />
            </BarChart>
          </Box>
        </Box>

        <Box
          bg={bgColor}
          p={6}
          rounded="lg"
          shadow="base"
          borderWidth="1px"
          borderColor={borderColor}
        >
          <Heading size="md" mb={4}>Expenses by Category</Heading>
          <Box overflow="auto">
            <PieChart width={400} height={300}>
              <Pie
                data={pieChartData}
                cx={200}
                cy={150}
                labelLine={false}
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </Box>
        </Box>
      </Grid>
    </Container>
  );
}

export default Dashboard;