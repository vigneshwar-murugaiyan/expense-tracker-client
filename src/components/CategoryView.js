import React from 'react';
import {
  Box,
  Container,
  Heading,
  SimpleGrid,
  Text,
  VStack,
  HStack,
  Badge,
  Progress,
  useColorModeValue
} from '@chakra-ui/react';

const categories = [
  { name: 'Food', color: 'red', icon: '🍔' },
  { name: 'Transportation', color: 'blue', icon: '🚗' },
  { name: 'Entertainment', color: 'purple', icon: '🎮' },
  { name: 'Shopping', color: 'pink', icon: '🛍️' },
  { name: 'Utilities', color: 'green', icon: '💡' },
  { name: 'Other', color: 'gray', icon: '📦' }
];

function CategoryView({ expenses }) {
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  // Calculate totals
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  // Group expenses by category
  const categoryExpenses = expenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = {
        total: 0,
        count: 0,
        expenses: []
      };
    }
    acc[expense.category].total += expense.amount;
    acc[expense.category].count += 1;
    acc[expense.category].expenses.push(expense);
    return acc;
  }, {});

  return (
    <Container maxW="container.xl" py={8}>
      <Heading mb={6}>Expenses by Category</Heading>
      
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
        {categories.map((category) => {
          const categoryData = categoryExpenses[category.name] || { total: 0, count: 0, expenses: [] };
          const percentage = totalAmount ? (categoryData.total / totalAmount) * 100 : 0;
          
          return (
            <Box
              key={category.name}
              bg={bgColor}
              p={6}
              rounded="lg"
              shadow="base"
              borderWidth="1px"
              borderColor={borderColor}
            >
              <VStack align="stretch" spacing={4}>
                <HStack justify="space-between">
                  <HStack>
                    <Text fontSize="2xl">{category.icon}</Text>
                    <Heading size="md">{category.name}</Heading>
                  </HStack>
                  <Badge colorScheme={category.color.split('.')[0]} fontSize="sm">
                    {categoryData.count} items
                  </Badge>
                </HStack>
                
                <Box>
                  <Text fontSize="2xl" fontWeight="bold" color={category.color}>
                    ${categoryData.total.toFixed(2)}
                  </Text>
                  <Text fontSize="sm" color="gray.500">
                    {percentage.toFixed(1)}% of total expenses
                  </Text>
                </Box>
                
                <Progress
                  value={percentage}
                  colorScheme={category.color.split('.')[0]}
                  size="sm"
                  rounded="full"
                />
                
                <VStack align="stretch" spacing={2}>
                  {categoryData.expenses.slice(0, 3).map((expense) => (
                    <HStack key={expense._id} justify="space-between">
                      <Text fontSize="sm" noOfLines={1}>{expense.title}</Text>
                      <Text fontSize="sm" fontWeight="bold">${expense.amount.toFixed(2)}</Text>
                    </HStack>
                  ))}
                </VStack>
              </VStack>
            </Box>
          );
        })}
      </SimpleGrid>
    </Container>
  );
}

export default CategoryView;